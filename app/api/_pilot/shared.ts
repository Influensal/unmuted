/* Pilot start dates and the paid-pilot store, shared by /api/pilot-checkout,
   /api/stripe/webhook and the /plan/<slug> pages.

   Everything lives in the Unmuted agent's database (Supabase project auevnygowujovpxvlfwq),
   so pilots are counted in one place, old /for pages included. The rules are in the
   database function pilot_next_start: a Monday at least 3 days away, at most 2 pilots a
   week, never in the holiday pause. */

export const PLAN_DB = "https://auevnygowujovpxvlfwq.supabase.co";
// Supabase's PUBLISHABLE key: public by design. It can only call four functions
// (plan_page, pilot_next_start, track_plan_event, record_pilot) and read no table.
// Writing a paid pilot also needs PILOT_WRITER_TOKEN, which only the server has.
export const PLAN_KEY = "sb_publishable_M8C2MRrFJNLEbGmI5FEYWg_vBzggb8t";

// The live $1,000 pilot price. With a Stripe test key, STRIPE_PILOT_PRICE_ID may name a
// test-mode price; without one, test checkouts use an inline $1,000 price instead.
export const PILOT_PRICE_ID = "price_1UmDMxSAnv4qSisFFhyEeeZB";
export const PILOT_USD = 1000;

export const SLUG = /^[a-z0-9-]{1,80}$/;
export const SITE = process.env.SITE_URL || "https://www.unmutedstudio.com";

async function rpc(fn: string, args: Record<string, unknown>) {
  return fetch(`${PLAN_DB}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: PLAN_KEY, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
}

export function isMonday(iso: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && new Date(iso + "T00:00:00Z").getUTCDay() === 1;
}

/** The next Monday with a free pilot slot. Falls back to the next Monday a week out. */
export async function nextStart(): Promise<string> {
  try {
    const r = await rpc("pilot_next_start", {});
    if (r.ok) {
      const d = (await r.json()) as string;
      if (isMonday(d)) return d;
    }
  } catch {
    // never block a founder from paying because the count couldn't be read
  }
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + 7 + ((8 - d.getUTCDay()) % 7));
  return d.toISOString().slice(0, 10);
}

/** Store a paid pilot. Throws if it couldn't be stored, so Stripe retries the webhook. */
export async function recordPilot(p: { session: string; slug: string; start: string; email: string | null; test: boolean }) {
  const token = process.env.PILOT_WRITER_TOKEN;
  if (!token) throw new Error("PILOT_WRITER_TOKEN is not set");
  const r = await rpc("record_pilot", {
    p_token: token,
    p_slug: p.slug,
    p_start: p.start,
    p_payment_id: p.session,
    p_email: p.email,
    p_test: p.test,
  });
  if (!r.ok) throw new Error(`record_pilot failed: ${r.status}`);
  return r.json();
}

/** Ask the agent to send the payment alert to Telegram now (the hourly check is the backup). */
export async function pingAgent() {
  const url = process.env.AGENT_ALERT_URL;
  const secret = process.env.AGENT_ALERT_SECRET;
  if (!url || !secret) return;
  await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${secret}` }, cache: "no-store" }).catch(() => undefined);
}
