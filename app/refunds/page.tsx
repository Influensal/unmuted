import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { SHOW_LEGAL } from "@/lib/launch";
import { BRAND, PILOT, PLAN, usd } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Refunds",
  description: `When you get your ${usd(PILOT.price)} pilot payment back from ${BRAND.name}, and how to ask.`,
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <LegalPage title="How do refunds work?" lede={PILOT.refund} draft={false}>
      <h2>When do I get a refund?</h2>
      <p>{`If you wouldn't post what we make in your pilot, you get the full ${usd(PILOT.price)} back. You decide that, not us. You don't have to give a reason.`}</p>
      <h2>How do I ask?</h2>
      <p>Use the refund link on your pilot page, or reply to any email from Abhinav. Please ask by day 14, the day you decide whether to stay.</p>
      <h2>How long does it take?</h2>
      <p>The money goes back to the card you paid with. Banks usually take 5 to 10 business days to show it.</p>
      <h2>Do I keep the work?</h2>
      <p>Anything that already went out is yours to keep.</p>
      <h2>What about the monthly plan?</h2>
      <p>{`The refund promise covers the pilot. ${PLAN.name} runs for ${PLAN.termDays} days, then month to month with ${PLAN.noticeDays} days' notice.`}{SHOW_LEGAL && <> The details are in the <Link href="/terms">terms</Link>.</>}</p>
    </LegalPage>
  );
}
