/* Stripe webhook for the $1,000 pilot.

   checkout.session.completed / async_payment_succeeded (paid)
     Records the pilot through record_pilot: the pilot row, the week's slot, the founder set to
     pilot_paid, their outreach cancelled and a loud payment alert. A pilot bought on the
     website's own /pilot page has no slug and is recorded by email. There is no start date:
     the pilot starts at the onboarding call. Then the extra
     details (name, company, country) go in through pilot_event, and the agent is asked to
     send the alert to Telegram straight away.
   checkout.session.expired             an abandoned checkout: quiet alert (and the agent's
                                         optional "anything I can answer?" email)
   checkout.session.async_payment_failed  quiet alert
   charge.refunded                       marks the pilot refunded, which frees its slot
   charge.dispute.created                loud alert

   Only our own payments are handled (metadata kind=pilot, or a slug from older checkouts);
   anything else on the Stripe account is ignored. record_pilot failing returns 500 so Stripe
   retries; the other events never block Stripe.

   Needs STRIPE_WEBHOOK_SECRET and PILOT_WRITER_TOKEN. AGENT_ALERT_URL and AGENT_ALERT_SECRET
   are optional. The signature is checked by hand with Node's crypto: no extra package. */
import { createHmac, timingSafeEqual } from "node:crypto";
import { track } from "@vercel/analytics/server";

import { SLUG, pilotRpc, pingAgent, recordPilot, stripeGet } from "../../_pilot/shared";

export const dynamic = "force-dynamic";

const TOLERANCE_SECONDS = 300;

function verified(body: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const parts = header.split(",").map((p) => p.split("=") as [string, string]);
  const t = parts.find(([k]) => k === "t")?.[1];
  const sigs = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > TOLERANCE_SECONDS) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${t}.${body}`).digest("hex"));
  return sigs.some((s) => {
    const got = Buffer.from(s);
    return got.length === expected.length && timingSafeEqual(got, expected);
  });
}

type Session = {
  id: string;
  object: "checkout.session";
  payment_status?: string;
  amount_total?: number | null;
  client_reference_id?: string | null;
  metadata?: Record<string, string>;
  customer_details?: { email?: string | null; name?: string | null; address?: { country?: string | null } | null } | null;
  custom_fields?: { key: string; text?: { value?: string | null } | null }[];
};
type Charge = { id: string; object: "charge"; payment_intent?: string | null; amount?: number; amount_refunded?: number; refunded?: boolean };
type Dispute = { id: string; object: "dispute"; payment_intent?: string | null; amount?: number; reason?: string | null };

const isOurs = (s: Session) => s.metadata?.kind === "pilot" || SLUG.test(s.metadata?.slug || s.client_reference_id || "");

/** The checkout session behind a payment, so refunds and disputes find their pilot. */
async function sessionFor(paymentIntent: string | null | undefined): Promise<Session | null> {
  if (!paymentIntent) return null;
  const list = await stripeGet<{ data: Session[] }>(`checkout/sessions?payment_intent=${encodeURIComponent(paymentIntent)}&limit=1`);
  const s = list?.data?.[0];
  return s && isOurs(s) ? s : null;
}

async function paid(s: Session, test: boolean, headers: Headers): Promise<Response> {
  const raw = s.metadata?.slug || s.client_reference_id || "";
  const slug = SLUG.test(raw) ? raw : null;
  let again = false;
  try {
    const r = (await recordPilot({ session: s.id, slug, email: s.customer_details?.email ?? null, test })) as { duplicate?: boolean } | null;
    again = !!r?.duplicate; // Stripe sent the same payment twice
  } catch {
    return new Response("could not store", { status: 500 }); // Stripe retries
  }
  await pilotRpc("pilot_event", {
    p_payment_id: s.id,
    p_kind: "details",
    p_data: {
      name: s.customer_details?.name ?? null,
      company: s.custom_fields?.find((f) => f.key === "company")?.text?.value ?? null,
      country: s.customer_details?.address?.country ?? null,
      source: s.metadata?.source ?? (slug ? "plan" : "site"),
    },
  });
  // the last step of the funnel in Vercel Analytics: no name, email or checkout id
  if (!test && !again) await track("pilot_paid", { source: s.metadata?.source ?? (slug ? "plan" : "site") }, { headers }).catch(() => undefined);
  await pingAgent();
  return new Response("ok", { status: 200 });
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response("not configured", { status: 500 });

  const body = await req.text();
  if (!verified(body, req.headers.get("stripe-signature"), secret)) {
    return new Response("bad signature", { status: 400 });
  }

  const event = JSON.parse(body) as { type: string; livemode?: boolean; data: { object: Session | Charge | Dispute } };
  const test = event.livemode === false;
  const o = event.data.object;

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const s = o as Session;
      if (!isOurs(s) || s.payment_status !== "paid") return new Response("ignored", { status: 200 });
      return paid(s, test, req.headers);
    }
    case "checkout.session.expired":
    case "checkout.session.async_payment_failed": {
      const s = o as Session;
      if (!isOurs(s)) return new Response("ignored", { status: 200 });
      await pilotRpc("pilot_event", {
        p_payment_id: s.id,
        p_kind: event.type === "checkout.session.expired" ? "abandoned" : "payment_failed",
        p_data: { slug: s.metadata?.slug ?? null, email: s.customer_details?.email ?? null, name: s.customer_details?.name ?? null, test },
      });
      await pingAgent();
      return new Response("ok", { status: 200 });
    }
    case "charge.refunded": {
      const c = o as Charge;
      const s = await sessionFor(c.payment_intent);
      if (!s) return new Response("ignored", { status: 200 });
      await pilotRpc("pilot_event", {
        p_payment_id: s.id,
        p_kind: "refunded",
        p_data: { amount_refunded: c.amount_refunded ?? null, full: !!c.refunded },
      });
      await pingAgent();
      return new Response("ok", { status: 200 });
    }
    case "charge.dispute.created": {
      const d = o as Dispute;
      const s = await sessionFor(d.payment_intent);
      if (!s) return new Response("ignored", { status: 200 });
      await pilotRpc("pilot_event", { p_payment_id: s.id, p_kind: "dispute", p_data: { amount: d.amount ?? null, reason: d.reason ?? null } });
      await pingAgent();
      return new Response("ok", { status: 200 });
    }
    default:
      return new Response("ignored", { status: 200 });
  }
}
