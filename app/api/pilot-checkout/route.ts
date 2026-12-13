/* "Start my pilot" on a /for/<slug> plan page.

   GET /api/pilot-checkout?slug=<slug>  opens Stripe Checkout for the $1,000 pilot,
     with the founder's slug and pilot start Monday in the session metadata.
   GET /api/pilot-checkout?peek=1       returns {"start": "YYYY-MM-DD"}, the next free
     Monday, so plan pages always show a current date.

   Needs STRIPE_SECRET_KEY. Until it is set, the button goes to the booking form
   like before, so nothing breaks. Calls Stripe's API directly: no extra package. */
import { PILOT_PRICE_ID, SITE, SLUG, nextStart } from "../_pilot/shared";

export const dynamic = "force-dynamic";

const FALLBACK = "/start?path=pilot";

export async function GET(req: Request) {
  const url = new URL(req.url);

  if (url.searchParams.get("peek")) {
    return Response.json({ start: await nextStart() }, { headers: { "Cache-Control": "public, s-maxage=60" } });
  }

  const key = process.env.STRIPE_SECRET_KEY;
  const slug = url.searchParams.get("slug") || "";
  if (!key || !SLUG.test(slug)) {
    return Response.redirect(new URL(FALLBACK, url.origin), 303);
  }

  const start = await nextStart();
  const form = new URLSearchParams({
    mode: "payment",
    "line_items[0][price]": PILOT_PRICE_ID,
    "line_items[0][quantity]": "1",
    client_reference_id: slug,
    "metadata[slug]": slug,
    "metadata[pilot_start]": start,
    "payment_intent_data[metadata][slug]": slug,
    "payment_intent_data[metadata][pilot_start]": start,
    success_url: `${SITE}/for/${slug}?pilot=paid`,
    cancel_url: `${SITE}/for/${slug}#pilot`,
  });

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      cache: "no-store",
    });
    const session = (await r.json()) as { url?: string };
    if (r.ok && session.url) return Response.redirect(session.url, 303);
  } catch {
    // fall through to the booking form
  }
  return Response.redirect(new URL(FALLBACK, url.origin), 303);
}
