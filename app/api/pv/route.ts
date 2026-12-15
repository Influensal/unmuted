/* Plan page tracking for /plan/<slug> pages (agent spec 10.3). The page's own script posts
   here when a founder opens their plan, leaves it (seconds on page and how far they
   scrolled), copies a piece or clicks a button. Stored in the agent's database through an
   insert-only function. Abhinav's own visits arrive marked owner and are never counted.
   (The older /for pages keep using /api/v.) */
import { PLAN_DB, PLAN_KEY, SLUG } from "../_pilot/shared";

const KINDS = new Set(["open", "leave", "copy", "button"]);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : null);
const str = (v: unknown, n: number) => (typeof v === "string" ? v.slice(0, n) : null);

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = JSON.parse(await req.text()); // sendBeacon posts text/plain, fetch posts JSON
  } catch {
    return new Response(null, { status: 204 });
  }
  const slug = str(b.slug, 80);
  const kind = str(b.kind, 10);
  const session = str(b.session, 64);
  if (!slug || !SLUG.test(slug) || !kind || !KINDS.has(kind) || !session) return new Response(null, { status: 204 });

  // skip bots and link-preview fetchers (X, Slack, LinkedIn unfurls)
  const ua = req.headers.get("user-agent") || "";
  if (/bot|crawl|spider|preview|facebookexternalhit|slackbot|twitterbot|linkedinbot|headless/i.test(ua)) {
    return new Response(null, { status: 204 });
  }
  try {
    await fetch(`${PLAN_DB}/rest/v1/rpc/track_plan_event`, {
      method: "POST",
      headers: { apikey: PLAN_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_slug: slug, p_session: session, p_kind: kind, p_detail: str(b.detail, 80),
        p_seconds: num(b.seconds), p_scroll: num(b.scroll), p_owner: b.owner === true,
      }),
    });
  } catch {
    // tracking must never break the page
  }
  return new Response(null, { status: 204 });
}
