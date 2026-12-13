/* Pilot start dates and the paid-pilot store, shared by /api/pilot-checkout
   and /api/stripe/webhook. Owned with the plan page template (scripts/plan-template).

   Rules, the same ones the prospecting agent uses (agent/pilot.py):
   pilots start on a Monday at least LEAD_DAYS away, at most SLOTS_PER_WEEK a week,
   and never on a Monday in BLOCKED. Paid pilots live in the tracking schema of the
   unmuted-portal Supabase project. */

export const SUPABASE_URL = "https://swdemmxqzfetsfxuivts.supabase.co";
// Supabase's PUBLISHABLE key: public by design. It can only read slot counts here;
// writing a paid pilot also needs PILOT_WRITER_TOKEN, which only the server has.
export const PUBLISHABLE_KEY = "sb_publishable_TIwiiNgi5MUKH30h4T9Bxw_Ay3hHAoS";

export const PILOT_PRICE_ID = "price_1UmDMxSAnv4qSisFFhyEeeZB"; // $1,000, two-week pilot
export const SLOTS_PER_WEEK = 2;
export const LEAD_DAYS = 3;
export const BLOCKED: string[] = []; // Mondays never offered, YYYY-MM-DD

export const SLUG = /^[a-z0-9-]{1,80}$/;
export const SITE = "https://www.unmutedstudio.com";

/** Today's date in India, where Unmuted runs, as YYYY-MM-DD. */
function todayIST(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function addDays(iso: string, n: number): string {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function isMonday(iso: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && new Date(iso + "T00:00:00Z").getUTCDay() === 1;
}

async function taken(from: string): Promise<Record<string, number>> {
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/pilot_slots_taken`, {
      method: "POST",
      headers: { apikey: PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_from: from }),
      cache: "no-store",
    });
    if (!r.ok) return {};
    const rows = (await r.json()) as { pilot_start: string; taken: number }[];
    return Object.fromEntries(rows.map((x) => [x.pilot_start, x.taken]));
  } catch {
    return {}; // never block a founder from paying because the count couldn't be read
  }
}

/** The next Monday with a free pilot slot. */
export async function nextStart(): Promise<string> {
  let d = addDays(todayIST(), LEAD_DAYS);
  while (!isMonday(d)) d = addDays(d, 1);
  const full = await taken(d);
  for (let i = 0; i < 26; i++) {
    if (!BLOCKED.includes(d) && (full[d] || 0) < SLOTS_PER_WEEK) return d;
    d = addDays(d, 7);
  }
  return d;
}

/** Store a paid pilot. Throws if it couldn't be stored, so Stripe retries the webhook. */
export async function recordPilot(p: { session: string; slug: string; start: string; amount: number | null; email: string | null }) {
  const token = process.env.PILOT_WRITER_TOKEN;
  if (!token) throw new Error("PILOT_WRITER_TOKEN is not set");
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/record_pilot`, {
    method: "POST",
    headers: { apikey: PUBLISHABLE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      p_token: token,
      p_session: p.session,
      p_slug: p.slug,
      p_start: p.start,
      p_amount: p.amount,
      p_email: p.email,
    }),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`record_pilot failed: ${r.status}`);
}
