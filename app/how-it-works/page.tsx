import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Rows, { type Row } from "@/components/sections/Rows";
import HowItWorks from "@/components/sections/HowItWorks";
import MonthlyOutput from "@/components/sections/MonthlyOutput";
import InvestorUpdate from "@/components/sections/InvestorUpdate";
import WeekLine from "@/components/WeekLine";
import { em } from "@/components/premium";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { BRAND, FOUNDER_TIME, BONUSES } from "@/lib/offer";

const TITLE = "How it works: one recorded hour a week";
const DESC = `How ${BRAND.name} works: scripts arrive ${FOUNDER_TIME.scriptsBy}, you record one directed hour, approve in ${FOUNDER_TIME.approvalMinutes} minutes, and we post and reply on LinkedIn and X all week.`;

const ul = "up-link underline underline-offset-4";

const GOOD_TO_KNOW: Row[] = [
  { q: "Who writes the scripts?", a: `We do, from what you already say on sales and investor calls. They land ${FOUNDER_TIME.scriptsBy}, so you never face a blank page.` },
  { q: "What do I need to record?", a: "Your phone or laptop, a quiet room and a window in front of you. We set up your frame and sound with you, then direct each take live on a video call." },
  { q: "What about the rest of the week?", a: "Topics, edits and questions go through one shared channel, or a voice note. There are no other standing meetings." },
  { q: "What's in the monthly report?", a: <>One page: which posts and videos landed, the replies and messages they started, and the plan for next month. Our guide covers <Link href="/guides/is-founder-led-content-working" className={ul}>what to track yourself</Link>.</> },
  { q: "What else is included?", a: BONUSES.map((b) => <p key={b.name} className="mt-2 first:mt-0"><span style={{ color: "var(--fg)" }}>{b.name}.</span> {b.detail}</p>) },
  { q: "How do I try it?", a: <>Start with the <Link href="/pilot" className={ul}>two-week pilot</Link>, or see the <Link href="/pricing" className={ul}>full price</Link>.</> },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/how-it-works" },
  openGraph: pageOpenGraph("/how-it-works", TITLE, DESC),
};

export default function HowItWorksPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbs([{ name: "How it works", path: "/how-it-works" }])} />
      <PageHero
        eyebrow="how it works"
        title={<>How much of my time {em("does it take?")}</>}
        lede={`About 70 minutes a week: one recorded hour, plus a ${FOUNDER_TIME.approvalMinutes}-minute approval. ${FOUNDER_TIME.async}`}
      >
        <WeekLine />
      </PageHero>

      <HowItWorks full n="01" />

      <MonthlyOutput n="02" />

      <InvestorUpdate n="03" />

      <Rows n="04" label="Good to know" title={<>The details, {em("in short.")}</>} rows={GOOD_TO_KNOW} />

      <ClosingCTA />
    </main>
  );
}
