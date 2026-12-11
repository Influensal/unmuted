/* Plan page view tracking. The tracker in public/t.js posts here when a
   founder opens their /for/<slug> plan, leaves it, clicks Book a call,
   copies a post or downloads the kit. Views are stored in the
   tracking schema of the unmuted-portal Supabase project through an
   insert-only function, and the local prospecting agent reads them from
   there with its own secret token.

   The key below is Supabase's PUBLISHABLE key: it is meant to be public and
   can only call the insert-only function. It can't read anything. */
const SUPABASE_URL = "https://swdemmxqzfetsfxuivts.supabase.co";
const PUBLISHABLE_KEY = "sb_publishable_TIwiiNgi5MUKH30h4T9Bxw_Ay3hHAoS";

const EVENTS = new Set(["open", "leave", "book_click", "copy", "download"]);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : null);
const str = (v: unknown, n: number) => (typeof v === "string" ? v.slice(0, n) : null);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    // sendBeacon posts text/plain, fetch posts JSON; both carry a JSON string
    body = JSON.parse(await req.text());
  } catch {
    return new Response(null, { status: 204 });
  }

  const slug = str(body.slug, 80);
  const event = str(body.event, 20);
  if (!slug || !/^[a-z0-9-]+$/.test(slug) || !event || !EVENTS.has(event)) {
    return new Response(null, { status: 204 });
  }

  // skip obvious bots and link-preview fetchers (X, Slack, LinkedIn unfurls)
  const ua = req.headers.get("user-agent") || "";
  if (/bot|crawl|spider|preview|facebookexternalhit|slackbot|twitterbot|linkedinbot|headless/i.test(ua)) {
    return new Response(null, { status: 204 });
  }

  try {
    await fetch(`${SUPABASE_URL}/rest/v1/rpc/track_plan_view`, {
      method: "POST",
      headers: { apikey: PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_slug: slug,
        p_event: event,
        p_visitor: str(body.visitor, 40),
        p_owner: body.owner === true,
        p_seconds: num(body.seconds),
        p_scroll: num(body.scroll),
        p_detail: str(body.detail, 80),
        p_country: req.headers.get("x-vercel-ip-country"),
        p_ua: ua.slice(0, 200),
      }),
    });
  } catch {
    // tracking must never break the page; drop the event
  }
  return new Response(null, { status: 204 });
}
