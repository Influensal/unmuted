import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_LEGAL } from "@/lib/launch";
import LegalPage, { DRAFT, LEGAL, fill } from "@/components/LegalPage";
import { BRAND } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${BRAND.name} collects about you, who handles it and how to have it deleted.`,
  alternates: { canonical: "/privacy" },
  robots: DRAFT ? { index: false } : undefined,
};

export default function PrivacyPage() {
  if (!SHOW_LEGAL) notFound();
  return (
    <LegalPage title="What do we do with your data?" lede="We use it to do the work you asked for. We don't sell it.">
      <h2>What do you collect?</h2>
      <ul>
        <li><strong>When you pay:</strong> your name, email, company and billing address. Stripe handles your card. We never see the full number.</li>
        <li><strong>When you book a call:</strong> your name, email, time zone and the time you picked.</li>
        <li><strong>When you start:</strong> your answers, links and recordings, and anything else you send us for the work.</li>
        <li><strong>When you visit:</strong> which pages are viewed and which buttons are clicked, without cookies.</li>
        <li><strong>If we wrote to you first:</strong> public details about you and your company, and whether you opened the page we made for you.</li>
      </ul>
      <h2>What about the free post ideas?</h2>
      <p>What you type is sent to Anthropic, whose AI writes the ideas. We don&rsquo;t save it ourselves, unless you ask us to email you the ideas. Then we keep your email, your answers and the ideas for up to 12 months, and send you that one email. Anthropic may keep it for a limited time under its own policy, so please don&rsquo;t paste anything confidential.</p>
      <h2>Who else handles it?</h2>
      <p>Stripe for payments, Cal.com for bookings, Google for email, Supabase for our database, Vercel for this website, and Anthropic for AI tools. Videos from Instagram and YouTube load from those companies when you press play.</p>
      <h2>How long do you keep it?</h2>
      <p>As long as you work with us, then for {fill(null, "how long")}. Payment records stay as long as tax law requires.</p>
      <h2>How do I see or delete it?</h2>
      <p>Write to <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>. We&rsquo;ll send you what we have, fix it or delete it, unless the law says we must keep it.</p>
      <h2>Who is responsible?</h2>
      <p>{fill(LEGAL.entity, "registered business name")}, {fill(LEGAL.address, "business address")}.</p>
    </LegalPage>
  );
}
