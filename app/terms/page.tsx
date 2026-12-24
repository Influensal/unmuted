import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_LEGAL } from "@/lib/launch";
import Link from "next/link";
import LegalPage, { DRAFT, LEGAL, fill } from "@/components/LegalPage";
import { BRAND, GUARANTEES, PILOT, PLAN, usd } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Terms",
  description: `The agreement between you and ${BRAND.name}: what you pay, what you get, who owns the work and how to stop.`,
  alternates: { canonical: "/terms" },
  robots: DRAFT ? { index: false } : undefined,
};

export default function TermsPage() {
  if (!SHOW_LEGAL) notFound();
  return (
    <LegalPage title="What are you agreeing to?" lede="What you pay, what you get, who owns the work and how to stop.">
      <h2>Who is this with?</h2>
      <p>{BRAND.name} is run by {fill(LEGAL.entity, "registered business name")}, {fill(LEGAL.address, "business address")}. Paying for a pilot or a plan means you agree to these terms.</p>
      <h2>What do I pay?</h2>
      <ul>
        <li>{`The pilot is ${usd(PILOT.price)}, paid once, for ${PILOT.weeks} weeks from your onboarding call. It never renews by itself.`}</li>
        <li>{`${PLAN.name} is ${usd(PLAN.monthlyPrice)} a month for ${PLAN.termDays} days, then month to month. You can stop after that with ${PLAN.noticeDays} days' notice.`}</li>
        <li>{`If you stay after the pilot, the ${usd(PILOT.price)} comes off your first month.`}</li>
      </ul>
      <h2>Can I get my money back?</h2>
      <p>{PILOT.refund} See <Link href="/refunds">how refunds work</Link>.</p>
      <h2>What do you promise?</h2>
      <ul>{GUARANTEES.map((g) => <li key={g.name}><strong>{g.name}.</strong> {g.detail}</li>)}</ul>
      <p>We don&rsquo;t promise followers, revenue or investment. Nobody controls those.</p>
      <h2>What do you need from me?</h2>
      <p>Your recording time, your approval before posts go out, and facts that are true. You&rsquo;re responsible for claims you ask us to make about your company.</p>
      <h2>Who owns the content?</h2>
      <p>You do. Everything we make for you is yours to keep and reuse, even if you stop. We only show it as our work if you say yes.</p>
      <h2>What about my accounts?</h2>
      <p>We post and reply from your accounts only with your permission. You can take that access away at any time. LinkedIn and X have their own rules, and we can&rsquo;t control what they do.</p>
      <h2>What if something goes wrong?</h2>
      <p>Tell us first and we&rsquo;ll try to fix it. As far as the law allows, the most we owe you is what you paid us in the {fill(null, "number of months")} before the problem.</p>
      <h2>Which law applies?</h2>
      <p>The law of {fill(LEGAL.law, "country or state")}.</p>
    </LegalPage>
  );
}
