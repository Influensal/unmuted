/* "Start my pilot" on a plan page (/plan/<slug>, and the older /for/<slug> pages).

   GET /api/pilot-checkout?slug=<slug>[&p=plan]  opens Stripe Checkout for the $1,000 pilot,
     with the slug and the pilot's start Monday in the payment's metadata.
   GET /api/pilot-checkout?peek=1                returns {"start": "YYYY-MM-DD"}, the next free Monday.

   After paying, Stripe sends the founder to /api/pilot-checkout/done, which opens the booking
   page for the Thursday recording hour. Needs STRIPE_SECRET_KEY; until it is set, the button
   goes to the booking form like before. Calls Stripe's API directly: no extra package. */
import { PILOT_PRICE_ID, PILOT_USD, SITE, SLUG, nextStart } from "../_pilot/shared";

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
  const page = url.searchParams.get("p") === "plan" ? "plan" : "for";
  const test = key.startsWith("sk_test_");

  const start = await nextStart();
  const form = new URLSearchParams({
    mode: "payment",
    "line_items[0][quantity]": "1",
    client_reference_id: slug,
    customer_creation: "always",
    "metadata[slug]": slug,
    "metadata[pilot_start]": start,
    "metadata[page]": page,
    "payment_intent_data[metadata][slug]": slug,
    "payment_intent_data[metadata][pilot_start]": start,
    success_url: `${SITE}/api/pilot-checkout/done?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE}/${page}/${slug}#pilot`,
  });
  const price = process.env.STRIPE_PILOT_PRICE_ID || (test ? "" : PILOT_PRICE_ID);
  if (price) {
    form.set("line_items[0][price]", price);
  } else {
    form.set("line_items[0][price_data][currency]", "usd");
    form.set("line_items[0][price_data][unit_amount]", String(PILOT_USD * 100));
    form.set("line_items[0][price_data][product_data][name]", "Unmuted two-week pilot");
  }

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      cache: "no-store",
    });
    const session = (await r.json()) as { url?: string; error?: { message?: string } };
    if (r.ok && session.url) return Response.redirect(session.url, 303);
    console.error("pilot checkout:", session.error?.message);
  } catch {
    // fall through to the booking form
  }
  return Response.redirect(new URL(FALLBACK, url.origin), 303);
}
