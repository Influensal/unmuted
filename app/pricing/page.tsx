import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Pricing from "@/components/sections/Pricing";
import ClosingCTA from "@/components/sections/ClosingCTA";
import FAQAccordion from "@/components/FAQAccordion";
import PayLine from "@/components/PayLine";
import Rows from "@/components/sections/Rows";
import { Chevron, Eyebrow, H2, Section, em } from "@/components/premium";
import OptionCards from "@/components/OptionCards";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { OPTIONS, COMPARE_READ_ON } from "@/data/compare";
import { JsonLd, breadcrumbs, faqPage, service } from "@/lib/jsonld";
import { BRAND, PLAN, PILOT, NOT_INCLUDED, PRICE_LINE, PILOT_LINE, usd } from "@/lib/offer";

const TITLE = `How much does ${BRAND.name} cost? ${usd(PLAN.monthlyPrice)} a month`;
const DESC = `${BRAND.name} costs ${PRICE_LINE}, with ${PLAN.noticeDays} days' notice and no setup fee. Start with a ${PILOT_LINE}, refunded if you wouldn't post the work.`;

/* the money questions first, then the pilot ones */
const PRICING_QA = ["money", "pilot"].flatMap((id) => FAQ_CATEGORIES.find((c) => c.id === id)?.items ?? []);

const COMPARE_LINKS = [
  { href: "/compare/ghostwriter", label: "vs a ghostwriter" },
  { href: "/compare/in-house-hire", label: "vs an in-house hire" },
  { href: "/compare/diy", label: "vs doing it yourself" },
  { href: "/best-content-agencies-for-yc-founders", label: "Agencies for YC founders" },
];

const ROWS = [OPTIONS.unmuted, OPTIONS.ghostwriter, OPTIONS["in-house-hire"]];

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/pricing" },
  openGraph: pageOpenGraph("/pricing", TITLE, DESC),
};

export default function PricingPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd
        data={[
          service,
          faqPage(PRICING_QA, "/pricing"),
          breadcrumbs([{ name: "Pricing", path: "/pricing" }]),
        ]}
      />
      <PageHero
        eyebrow="pricing"
        title={<>How much does {em(BRAND.name)} cost?</>}
        lede={`${usd(PLAN.monthlyPrice)} a month for ${PLAN.termDays} days, then ${PLAN.afterTerm} with ${PLAN.noticeDays} days' notice. No setup fee. Start with a ${PILOT_LINE}.`}
      />

      <PayLine />

      <Pricing bare />

      <Rows
        n="01"
        label="Good to know"
        title={<>What the price {em("covers.")}</>}
        rows={[
          { q: "What if we have two founders?", a: `Add a second founder for ${usd(PLAN.secondFounderMonthly)} a month, on the same account.` },
          {
            q: "What's not included?",
            a: (
              <>
                <p>We leave these out on purpose. Each one costs a lot to do well, or can&rsquo;t be promised honestly.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {NOT_INCLUDED.map((item) => (
                    <li key={item} className="rounded-full px-3.5 py-1.5 text-[0.9rem]" style={{ background: "var(--ghost)", boxShadow: "inset 0 0 0 1px var(--line)" }}>{item}</li>
                  ))}
                </ul>
              </>
            ),
          },
        ]}
      />

      <Section rule>
        <div data-reveal className="mx-auto max-w-[760px] text-center">
          <div className="flex justify-center"><Eyebrow n="02">The alternatives</Eyebrow></div>
          <H2 className="mt-5">How does it {em("compare?")}</H2>
          <p className="mt-6" style={{ color: "var(--mute)" }}>
            {`Prices for the others are published rates we read on ${COMPARE_READ_ON}.`}
          </p>
        </div>
        <div className="mt-14">
          <OptionCards options={ROWS} />
        </div>
        <p className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-center" style={{ color: "var(--mute)" }}>
          {COMPARE_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="up-link underline underline-offset-4">{l.label}</Link>
          ))}
        </p>
      </Section>

      <Section rule>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <Eyebrow n="03">Questions</Eyebrow>
            <H2 className="mt-5">Before {em("you pay.")}</H2>
            <Link href="/faq" className="up-link mt-6 inline-flex items-center gap-1.5 text-[0.95rem]">Every question <Chevron /></Link>
          </div>
          <FAQAccordion items={PRICING_QA} />
        </div>
      </Section>

      <ClosingCTA />
    </main>
  );
}
