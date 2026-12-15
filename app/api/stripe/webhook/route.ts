/* Stripe webhook: a paid $1,000 pilot from a plan page.

   On checkout.session.completed (paid), records the pilot in the agent's database through
   record_pilot: the pilot row, the slot taken, the founder set to pilot_paid, their remaining
   outreach cancelled and a payment alert queued. Then it asks the agent to send that alert to
   Telegram straight away (the agent's hourly check sends it if that call fails).

   Needs STRIPE_WEBHOOK_SECRET (to check the call really came from Stripe) and
   PILOT_WRITER_TOKEN (to write the pilot). AGENT_ALERT_URL and AGENT_ALERT_SECRET are
   optional. The signature is checked by hand with Node's crypto: no extra package. */
import { createHmac, timingSafeEqual } from "node:crypto";

import { SLUG, isMonday, pingAgent, recordPilot } from "../../_pilot/shared";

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
  payment_status?: string;
  amount_total?: number | null;
  client_reference_id?: string | null;
  metadata?: Record<string, string>;
  customer_details?: { email?: string | null } | null;
};

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response("not configured", { status: 500 });

  const body = await req.text();
  if (!verified(body, req.headers.get("stripe-signature"), secret)) {
    return new Response("bad signature", { status: 400 });
  }

  const event = JSON.parse(body) as { type: string; livemode?: boolean; data: { object: Session } };
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return new Response("ignored", { status: 200 });
  }

  const s = event.data.object;
  const slug = s.metadata?.slug || s.client_reference_id || "";
  const start = s.metadata?.pilot_start || "";
  if (s.payment_status !== "paid" || !SLUG.test(slug) || !isMonday(start)) {
    return new Response("ignored", { status: 200 });
  }

  try {
    await recordPilot({
      session: s.id,
      slug,
      start,
      email: s.customer_details?.email ?? null,
      test: event.livemode === false,
    });
  } catch {
    return new Response("could not store", { status: 500 }); // Stripe retries
  }
  await pingAgent();
  return new Response("ok", { status: 200 });
}
