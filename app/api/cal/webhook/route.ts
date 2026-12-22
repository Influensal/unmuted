/* Cal.com webhook: a founder booked, moved or cancelled their pilot recording hour.

   Set up in Cal.com (Settings > Developer > Webhooks) with this URL and a secret, for
   Booking created, Booking rescheduled and Booking cancelled. Cal signs each call with
   HMAC-SHA256 of the body in the x-cal-signature-256 header; CAL_WEBHOOK_SECRET holds the
   same secret here.

   The pilot page passes the checkout id to Cal as metadata[pilot], so the booking finds its
   pilot. Bookings without it (someone booking from a plain link) are matched by email in the
   database, and other bookings (the 15-minute calls) are simply ignored there. */
import { createHmac, timingSafeEqual } from "node:crypto";
import { track } from "@vercel/analytics/server";

import { SESSION_ID, pilotRpc, pingAgent } from "../../_pilot/shared";

export const dynamic = "force-dynamic";

type Booking = {
  triggerEvent?: string;
  payload?: {
    uid?: string;
    type?: string;
    title?: string;
    startTime?: string;
    endTime?: string;
    metadata?: Record<string, string>;
    attendees?: { email?: string; name?: string; timeZone?: string }[];
  };
};

const KINDS: Record<string, string> = {
  BOOKING_CREATED: "booked",
  BOOKING_RESCHEDULED: "booked",
  BOOKING_CANCELLED: "booking_cancelled",
};

export async function POST(req: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  if (!secret) return new Response("not configured", { status: 500 });

  const body = await req.text();
  const sig = req.headers.get("x-cal-signature-256") || "";
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return new Response("bad signature", { status: 401 });
  }

  const b = JSON.parse(body) as Booking;
  const kind = KINDS[b.triggerEvent || ""];
  const p = b.payload;
  if (!kind || !p) return new Response("ignored", { status: 200 });

  const pilot = p.metadata?.pilot || "";
  const who = p.attendees?.[0];
  await pilotRpc("pilot_event", {
    p_payment_id: SESSION_ID.test(pilot) ? pilot : null,
    p_kind: kind,
    p_data: {
      via: "cal",
      email: who?.email ?? null,
      time_zone: who?.timeZone ?? null,
      start: p.startTime ?? null,
      uid: p.uid ?? null,
      event: p.type ?? null,
    },
  });
  // counted for Vercel Analytics, new bookings only, with nothing about who booked
  if (b.triggerEvent === "BOOKING_CREATED" && /^cs_live_/.test(pilot)) {
    await track("onboarding_booked", {}, { headers: req.headers }).catch(() => undefined);
  }
  await pingAgent();
  return new Response("ok", { status: 200 });
}
