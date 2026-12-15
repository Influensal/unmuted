/* Where Stripe sends a founder after paying for the pilot: straight to the booking page
   for the Thursday recording hour, with their name and email filled in. If the payment
   can't be read, back to their plan page with a "You're in" note and the booking link. */
import { SITE, SLUG } from "../../_pilot/shared";

export const dynamic = "force-dynamic";

const BOOKING = "https://cal.com/unmuted/unmuted";

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("session_id") || "";
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^cs_[A-Za-z0-9_]+$/.test(id)) return Response.redirect(BOOKING, 303);
  try {
    const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, {
      headers: { Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    const s = (await r.json()) as {
      payment_status?: string;
      metadata?: Record<string, string>;
      customer_details?: { email?: string | null; name?: string | null } | null;
    };
    const slug = s.metadata?.slug || "";
    if (r.ok && s.payment_status === "paid") {
      const b = new URL(BOOKING);
      if (s.customer_details?.name) b.searchParams.set("name", s.customer_details.name);
      if (s.customer_details?.email) b.searchParams.set("email", s.customer_details.email);
      return Response.redirect(b.toString(), 303);
    }
    if (SLUG.test(slug)) return Response.redirect(`${SITE}/${s.metadata?.page === "plan" ? "plan" : "for"}/${slug}?pilot=paid`, 303);
  } catch {
    // fall through
  }
  return Response.redirect(BOOKING, 303);
}
