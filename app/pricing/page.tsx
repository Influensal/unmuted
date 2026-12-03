import type { Metadata } from "next";
import Link from "next/link";
import Pricing from "@/components/sections/Pricing";
import PricingHelp from "@/components/sections/PricingHelp";
import Guarantee from "@/components/sections/Guarantee";
import ValueFraming from "@/components/sections/ValueFraming";
import ClosingCTA from "@/components/sections/ClosingCTA";
import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
import { FAQ_CATEGORIES } from "@/data/faqData";

export const metadata: Metadata = {
  title: "pricing",
  description:
    "Three plans. Public and fixed. Founding rates are locked for life for the first 20 founders.",
};

const PRICING_QA = FAQ_CATEGORIES.filter(
  (c) => c.id === "pricing" || c.id === "contract",
).flatMap((c) => c.items);

export default function PricingPage() {
  return (
    <main id="main-content" tabIndex={-1}>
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
