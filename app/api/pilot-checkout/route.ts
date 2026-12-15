/* "Start my pilot": opens Stripe Checkout for the $1,000 pilot.

   GET /api/pilot-checkout?slug=<slug>[&p=plan]  from a founder's plan page (/plan/<slug>, older /for/<slug>)
   GET /api/pilot-checkout?src=site              from the website itself (/pilot, /start, pricing)
   GET /api/pilot-checkout?peek=1                returns {"start": "YYYY-MM-DD"}, the next free Monday

   The payment carries kind=pilot, the source, the slug (if any) and the start Monday. Checkout
   asks for the billing address (the Stripe account is Indian, so payments from abroad need it)
   and an optional company name, takes cards only (Apple Pay and Google Pay included), and
   expires after an hour so it never holds a start date for long.

   A founder who already paid is sent to their pilot page instead of a second checkout.
   After paying, Stripe sends them to /welcome/<checkout id>, their pilot page.
   Needs STRIPE_SECRET_KEY; until it is set (or if Stripe fails), the button opens the call booking on /start.
   STRIPE_INVOICES=1 also has Stripe email a proper invoice PDF. */
import { PILOT_PRICE_ID, PILOT_USD, SITE, SLUG, SESSION_ID, nextStart, pilotRpc, stripePost } from "../_pilot/shared";
import { addDays, longDate } from "@/lib/pilot-dates";

export const dynamic = "force-dynamic";

// if checkout cannot open, offer the call rather than a button that loops back here
const FALLBACK = "/start?path=call";
const EXPIRES_SECONDS = 60 * 60;

export async function GET(req: Request) {
  const url = new URL(req.url);

  if (url.searchParams.get("peek")) {
    return Response.json({ start: await nextStart() }, { headers: { "Cache-Control": "public, s-maxage=60" } });
  }

  const key = process.env.STRIPE_SECRET_KEY;
  const slug = url.searchParams.get("slug") || "";
  const fromSite = url.searchParams.get("src") === "site";
  if (!key || (!fromSite && !SLUG.test(slug))) {
    return Response.redirect(new URL(FALLBACK, url.origin), 303);
  }
  const page = url.searchParams.get("p") === "plan" ? "plan" : "for";
  const test = key.startsWith("sk_test_");

  // Paid already? Go to their pilot page, never a second checkout.
  if (!fromSite) {
    const paid = await pilotRpc<string | null>("pilot_paid_session", { p_slug: slug });
    if (typeof paid === "string" && SESSION_ID.test(paid)) {
      return Response.redirect(`${SITE}/welcome/${paid}`, 303);
    }
  }

  const start = await nextStart();
  const source = fromSite ? "site" : page;
  const meta: Record<string, string> = { kind: "pilot", source, pilot_start: start, page };
  if (!fromSite) meta.slug = slug;

  const form = new URLSearchParams({
    mode: "payment",
    "line_items[0][quantity]": "1",
    customer_creation: "always",
    billing_address_collection: "required",
    "payment_method_types[0]": "card",
    expires_at: String(Math.floor(Date.now() / 1000) + EXPIRES_SECONDS),
    "payment_intent_data[description]": "Unmuted Studio two-week pilot (content services)",
    "custom_text[submit][message]": `Your pilot starts ${longDate(addDays(start, 0))}. If you wouldn't post what we make, you get the full $1,000 back.`,
    "custom_fields[0][key]": "company",
    "custom_fields[0][label][type]": "custom",
    "custom_fields[0][label][custom]": "Company",
    "custom_fields[0][type]": "text",
    "custom_fields[0][optional]": "true",
    success_url: `${SITE}/welcome/{CHECKOUT_SESSION_ID}`,
    cancel_url: fromSite ? `${SITE}/pilot` : `${SITE}/${page}/${slug}#pilot`,
  });
  if (!fromSite) form.set("client_reference_id", slug);
  for (const [k, v] of Object.entries(meta)) {
    form.set(`metadata[${k}]`, v);
    form.set(`payment_intent_data[metadata][${k}]`, v);
  }
  if (process.env.STRIPE_INVOICES === "1") form.set("invoice_creation[enabled]", "true");

  const price = process.env.STRIPE_PILOT_PRICE_ID || (test ? "" : PILOT_PRICE_ID);
  if (price) {
    form.set("line_items[0][price]", price);
  } else {
    form.set("line_items[0][price_data][currency]", "usd");
    form.set("line_items[0][price_data][unit_amount]", String(PILOT_USD * 100));
    form.set("line_items[0][price_data][product_data][name]", "Unmuted two-week pilot");
  }

  const r = await stripePost<{ url?: string }>("checkout/sessions", form);
  if (r.ok && r.data?.url) return Response.redirect(r.data.url, 303);
  console.error("pilot checkout:", r.error);
  return Response.redirect(new URL(FALLBACK, url.origin), 303);
}
