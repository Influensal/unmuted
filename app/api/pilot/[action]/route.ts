/* What a founder sends from their pilot page (/welcome/<checkout id>).

   POST /api/pilot/intake   the four questions, plus links and time zone
   POST /api/pilot/booked   the page saw Cal.com confirm a booking (backup for the Cal webhook)
   POST /api/pilot/refund   "I'd like my refund", with an optional reason

   Each call carries the checkout id, which is checked with Stripe: it must be one of our
   pilots and paid. Saved through pilot_event (docs/pilot-onboarding/migration.sql), which
   also queues the alert for Abhinav. If the database can't take it, the intake is written onto
   the Stripe payment instead, so an answer is never lost. */
import { getPilotSession, pilotRpc, pingAgent, stripePost } from "../../_pilot/shared";

export const dynamic = "force-dynamic";

const ACTIONS = new Set(["intake", "booked", "refund"]);
const txt = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

function intakeFrom(b: Record<string, unknown>) {
  const links = (b.links ?? {}) as Record<string, unknown>;
  return {
    known_for: txt(b.known_for, 600),
    reach: txt(b.reach, 600),
    links: {
      linkedin: txt(links.linkedin, 300),
      x: txt(links.x, 300),
      website: txt(links.website, 300),
      other: txt(links.other, 600),
    },
    off_limits: txt(b.off_limits, 600),
    approver: txt(b.approver, 200),
    time_zone: txt(b.time_zone, 60),
  };
}

export async function POST(req: Request, ctx: { params: Promise<{ action: string }> }) {
  const { action } = await ctx.params;
  if (!ACTIONS.has(action)) return Response.json({ ok: false }, { status: 404 });

  let b: Record<string, unknown>;
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "bad request" }, { status: 400 });
  }
  const id = txt(b.id, 220);
  const s = await getPilotSession(id);
  if (!s || s.payment_status !== "paid") return Response.json({ ok: false, error: "not found" }, { status: 404 });

  if (action === "intake") {
    const answers = intakeFrom(b);
    if (!answers.known_for && !answers.reach) return Response.json({ ok: false, error: "empty" }, { status: 400 });
    const saved = await pilotRpc("pilot_event", { p_payment_id: id, p_kind: "intake", p_data: answers });
    if (saved === null) {
      // the database couldn't take it: keep it on the Stripe payment (500 characters a field)
      const pi = typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id;
      if (!pi) return Response.json({ ok: false, error: "could not save" }, { status: 500 });
      const f = new URLSearchParams({
        "metadata[intake_known_for]": answers.known_for.slice(0, 500),
        "metadata[intake_reach]": answers.reach.slice(0, 500),
        "metadata[intake_links]": [answers.links.linkedin, answers.links.x, answers.links.website, answers.links.other].filter(Boolean).join(" ").slice(0, 500),
        "metadata[intake_off_limits]": answers.off_limits.slice(0, 500),
        "metadata[intake_approver]": answers.approver.slice(0, 500),
        "metadata[intake_time_zone]": answers.time_zone.slice(0, 500),
      });
      const r = await stripePost(`payment_intents/${pi}`, f);
      if (!r.ok) return Response.json({ ok: false, error: "could not save" }, { status: 500 });
    }
    await pingAgent();
    return Response.json({ ok: true });
  }

  if (action === "booked") {
    const start = txt(b.start, 40);
    if (start && Number.isNaN(Date.parse(start))) return Response.json({ ok: false }, { status: 400 });
    await pilotRpc("pilot_event", { p_payment_id: id, p_kind: "booked", p_data: { start: start || null, via: "page" } });
    await pingAgent();
    return Response.json({ ok: true });
  }

  // refund
  const saved = await pilotRpc("pilot_event", { p_payment_id: id, p_kind: "refund_requested", p_data: { reason: txt(b.reason, 1000) } });
  await pingAgent();
  // without the database the page falls back to email
  return Response.json({ ok: saved !== null });
}
