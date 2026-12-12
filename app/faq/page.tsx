import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import FAQAccordion from "@/components/FAQAccordion";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { JsonLd, breadcrumbs, faqPage } from "@/lib/jsonld";

const TITLE = "FAQ: Unmuted 90, the pilot, your time and the price";
const DESC =
  "Every question founders ask about Unmuted Studio, answered first in one line: the offer, the 2-week pilot, your time, the work, results, money and terms.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/faq" },
  openGraph: pageOpenGraph("/faq", TITLE, DESC),
};

export default function FAQPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd
        data={[
          faqPage(FAQ_CATEGORIES.flatMap((c) => c.items), "/faq"),
          breadcrumbs([{ name: "FAQ", path: "/faq" }]),
        ]}
      />
      <PageHero
        eyebrow="frequently asked"
        title={<>Every question, <span className="up-serif up-metal">answered.</span></>}
        lede="Each answer starts with yes, no or the number. The offer, the pilot, your time, the work, results, money and terms."
      />

      <section className="px-5 pb-24 sm:pb-36">
        <div className="mx-auto max-w-[1160px]">
          {/* jump nav — this page is long, let people skip straight to a category */}
          <nav
              aria-label="FAQ categories"
              className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2"
            >
              {FAQ_CATEGORIES.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="up-btn up-btn-ghost px-4 py-2 text-sm"
                >
                  {c.label}
                </a>
              ))}
            </nav>

          <div className="mx-auto mt-12 max-w-[760px] space-y-14 sm:mt-16 sm:space-y-20">
            {FAQ_CATEGORIES.map((cat, ci) => (
              <div key={cat.id} id={cat.id} className="scroll-mt-28 text-left">
                <h2 className="up-display text-[1.8rem] sm:text-[2.2rem]">{cat.label}</h2>
                <div className="mt-6">
                  {/* one numbering across the whole page, not 01 again per group */}
                  <FAQAccordion
                    items={cat.items}
                    start={FAQ_CATEGORIES.slice(0, ci).reduce((n, c) => n + c.items.length, 0)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
