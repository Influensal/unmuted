import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Pricing from "@/components/sections/Pricing";
import ClosingCTA from "@/components/sections/ClosingCTA";
import FAQAccordion from "@/components/FAQAccordion";
import PayLine from "@/components/PayLine";
import { em } from "@/components/premium";
import OptionCards from "@/components/OptionCards";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { OPTIONS, COMPARE_READ_ON } from "@/data/compare";
import { JsonLd, breadcrumbs, faqPage, service } from "@/lib/jsonld";
import { BRAND, PLAN, PILOT, NOT_INCLUDED, PRICE_LINE, PILOT_LINE, usd } from "@/lib/offer";

const TITLE = `How much does ${BRAND.name} cost? ${usd(PLAN.monthlyPrice)} a month`;
const DESC = `${BRAND.name} costs ${PRICE_LINE}, with ${PLAN.noticeDays} days' notice and no setup fee. Start with a ${PILOT_LINE}, refunded if you wouldn't post the work.`;

const PRICING_QA = FAQ_CATEGORIES.filter((c) => c.id === "pilot" || c.id === "money").flatMap(
  (c) => c.items,
);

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

      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <h2>Is there a cheaper way to try it?</h2>
          <p className="answer">
            {`Yes. The ${PILOT_LINE}. ${PILOT.refund}`}
          </p>
          <p>
            {PILOT.rollover} Read exactly <Link href="/pilot">how the pilot works</Link>.
          </p>

          <h2>What if we have two founders?</h2>
          <p className="answer">
            {`Add a second founder for ${usd(PLAN.secondFounderMonthly)} a month on the same account.`}
          </p>

          <h2>What&rsquo;s not included?</h2>
          <p>Left out on purpose, because each costs a lot to deliver or can&rsquo;t be promised honestly:</p>
          <ul>
            {NOT_INCLUDED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

        </div>
      </section>

      <section className="ember-top grain relative py-20 sm:py-28">
        <div className="relative z-[2] mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="mono-label text-center text-signal">the alternatives</p>
          <h2 className="font-display text-section mt-4 text-center text-paper">How does it compare?</h2>
          <p className="measure mx-auto mt-5 text-center text-lg text-fog">
            {`The same job, done three ways. Outside prices are published rates, read on ${COMPARE_READ_ON}.`}
          </p>
          <div className="mt-14">
            <OptionCards options={ROWS} />
          </div>
          <p className="mt-10 text-center text-fog">
            More detail:{" "}
            <Link href="/compare/ghostwriter" className="link-orange text-paper">vs a ghostwriter</Link>
            {" · "}
            <Link href="/compare/in-house-hire" className="link-orange text-paper">vs an in-house hire</Link>
            {" · "}
            <Link href="/compare/diy" className="link-orange text-paper">vs doing it yourself</Link>
            {" · "}
            <Link href="/best-content-agencies-for-yc-founders" className="link-orange text-paper">best agencies for YC founders</Link>
          </p>
        </div>
      </section>


      <section className="bg-ink pb-20 pt-20 sm:pb-28 sm:pt-28">
        <div className="mx-auto max-w-[760px] px-5 sm:px-8">
          <h2 className="font-display text-section text-center text-paper">Pricing questions</h2>
          <div className="mt-12">
            <FAQAccordion items={PRICING_QA} />
          </div>
          <p className="mt-10 text-center">
            <Link href="/faq" className="link-orange text-fog transition-colors hover:text-paper">
              See every question we get asked →
            </Link>
          </p>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
