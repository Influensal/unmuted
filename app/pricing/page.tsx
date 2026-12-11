import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import Link from "next/link";
import Pricing from "@/components/sections/Pricing";
import PricingHelp from "@/components/sections/PricingHelp";
import Guarantee from "@/components/sections/Guarantee";
import ValueFraming from "@/components/sections/ValueFraming";
import ClosingCTA from "@/components/sections/ClosingCTA";
import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { JsonLd, breadcrumbs, service } from "@/lib/jsonld";

const TITLE = "Pricing: founder-led content from $2,500/mo";
const DESC =
  "Three public, fixed plans: Signal $2,500/mo, Engine $5,000/mo, Broadcast $8,500/mo. Quarterly commitment, no setup fees. Founding rates are locked for life for the first 20 founders.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/pricing" },
  openGraph: pageOpenGraph("/pricing", TITLE, DESC),
};

const PRICING_QA = FAQ_CATEGORIES.filter(
  (c) => c.id === "pricing" || c.id === "contract",
).flatMap((c) => c.items);

export default function PricingPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={[service, breadcrumbs([{ name: "Pricing", path: "/pricing" }])]} />
      <Pricing standalone />
      <PricingHelp />
      <Guarantee />
      <ValueFraming />

      <section className="bg-ink pb-24 pt-24 text-center sm:pb-36 sm:pt-36">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <p className="mono-label text-signal">before you book a call</p>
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
