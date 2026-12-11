import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import Link from "next/link";
import Pricing from "@/components/sections/Pricing";
import Guarantee from "@/components/sections/Guarantee";
import ValueFraming from "@/components/sections/ValueFraming";
import ClosingCTA from "@/components/sections/ClosingCTA";
import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { JsonLd, breadcrumbs, service } from "@/lib/jsonld";
import { PLAN, PILOT, NOT_INCLUDED, usd } from "@/lib/offer";

const TITLE = `Pricing: ${PLAN.name}, ${usd(PLAN.monthlyPrice)} a month`;
const DESC = `${PLAN.name} is ${usd(PLAN.monthlyPrice)} a month for ${PLAN.termDays} days, then month to month. Start with a ${PILOT.weeks}-week pilot for ${usd(PILOT.price)}, refunded if you wouldn't post the work. No setup fee.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/pricing" },
  openGraph: pageOpenGraph("/pricing", TITLE, DESC),
};

const PRICING_QA = FAQ_CATEGORIES.filter((c) => c.id === "pilot" || c.id === "money").flatMap(
  (c) => c.items,
);

export default function PricingPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={[service, breadcrumbs([{ name: "Pricing", path: "/pricing" }])]} />
      <Pricing standalone />

      {/* what's left out, said plainly: it's part of the price */}
      <section className="bg-ink pb-24 text-center sm:pb-36">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <p className="mono-label text-signal">left out on purpose</p>
          </Reveal>
          <Reveal delay={0.06}>
            <ul className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-fog">
              {NOT_INCLUDED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="measure mx-auto mt-6 text-[0.95rem] text-mist">
              Each one costs a lot to deliver or can&rsquo;t be promised honestly.
            </p>
          </Reveal>
        </div>
      </section>

      <Guarantee />
      <ValueFraming />

      <section className="bg-ink pb-24 pt-24 text-center sm:pb-36 sm:pt-36">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <p className="mono-label text-signal">before you start</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="font-display text-section mx-auto mt-4 max-w-2xl text-paper">
              Pricing questions, answered.
            </h2>
          </Reveal>
          <div className="mx-auto mt-14 max-w-[760px] text-left">
            <FAQAccordion items={PRICING_QA} />
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/faq"
              className="link-orange mt-10 inline-block text-fog transition-colors hover:text-paper"
            >
              See every question we get asked →
            </Link>
          </Reveal>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
