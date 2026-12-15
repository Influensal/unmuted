/* The paid-pilot store and small Stripe helpers, shared by
   /api/pilot-checkout, /api/stripe/webhook, /api/pilot/*, /api/cal/webhook, the
   /plan/<slug> pages and the founder's pilot page at /welcome/<checkout id>.

   Everything lives in the Unmuted agent's database (Supabase project auevnygowujovpxvlfwq),
   old /for pages included. A pilot has no start date: it starts any day, at the onboarding
   call the founder books right after paying. */

export const PLAN_DB = "https://auevnygowujovpxvlfwq.supabase.co";
// Supabase's PUBLISHABLE key: public by design. It can call a few functions and read no
// table. Every function that writes or reads a paid pilot also needs PILOT_WRITER_TOKEN,
// which only the server has (record_pilot, and the onboarding functions in
// docs/pilot-onboarding/migration.sql).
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

/** Call one of the private pilot functions (they all check PILOT_WRITER_TOKEN).
    Returns null if the function is missing or fails: callers must cope with that. */
export async function pilotRpc<T = unknown>(fn: string, args: Record<string, unknown>): Promise<T | null> {
  const token = process.env.PILOT_WRITER_TOKEN;
  if (!token) return null;
  try {
    const r = await rpc(fn, { p_token: token, ...args });
    if (!r.ok) {
      console.error(`${fn} failed: ${r.status}`);
      return null;
    }
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

/* ——— Stripe, called directly over HTTPS: no extra package ——— */

const STRIPE = "https://api.stripe.com/v1";

export async function stripeGet<T>(path: string): Promise<T | null> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  try {
    const r = await fetch(`${STRIPE}/${path}`, { headers: { Authorization: `Bearer ${key}` }, cache: "no-store" });
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

export async function stripePost<T>(path: string, form: URLSearchParams): Promise<{ ok: boolean; data: T | null; error?: string }> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return { ok: false, data: null, error: "STRIPE_SECRET_KEY is not set" };
  try {
    const r = await fetch(`${STRIPE}/${path}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      cache: "no-store",
    });
    const data = (await r.json()) as T & { error?: { message?: string } };
    return { ok: r.ok, data, error: data?.error?.message };
  } catch (e) {
    return { ok: false, data: null, error: String(e) };
  }
}

export const SESSION_ID = /^cs_(live|test)_[A-Za-z0-9]{10,200}$/;

export type PaidSession = {
  id: string;
  payment_status?: string;
  status?: string;
  created?: number;
  metadata?: Record<string, string>;
  customer_details?: { email?: string | null; name?: string | null } | null;
  payment_intent?: string | { id: string; latest_charge?: { receipt_url?: string | null } | string | null } | null;
};

/** A checkout session, with its receipt link. Null if it isn't ours (no pilot marker). */
export async function getPilotSession(id: string): Promise<PaidSession | null> {
  if (!SESSION_ID.test(id)) return null;
  const s = await stripeGet<PaidSession>(`checkout/sessions/${id}?expand[]=payment_intent.latest_charge`);
  if (!s) return null;
  const ours = s.metadata?.kind === "pilot" || !!s.metadata?.slug;
  return ours ? s : null;
}

/** Store a paid pilot. Throws if it couldn't be stored, so Stripe retries the webhook.
    slug is null for a pilot bought on the website's own /pilot page. record_pilot still takes
    a p_start date from the Monday-start days; it gets the day of payment, and the updated
    function (docs/pilot-onboarding/migration.sql) ignores it. */
export async function recordPilot(p: { session: string; slug: string | null; email: string | null; test: boolean }) {
  const token = process.env.PILOT_WRITER_TOKEN;
  if (!token) throw new Error("PILOT_WRITER_TOKEN is not set");
  const r = await rpc("record_pilot", {
    p_token: token,
    p_slug: p.slug,
    p_start: new Date().toISOString().slice(0, 10),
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
