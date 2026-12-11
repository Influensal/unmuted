import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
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
      <section className="ember-glow grain vignette relative overflow-hidden pb-16 pt-28 text-center sm:pb-28 sm:pt-40">
        <div className="relative z-[2] mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <p className="mono-label text-signal">frequently asked</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="font-display text-hero mt-4 text-paper">
              Every question, <span className="text-signal">answered.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="measure mx-auto mt-6 text-lg text-fog">
              Each answer starts with yes, no or the number. The offer, the
              pilot, your time, the work, results, money and terms.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-24 sm:pb-36">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          {/* jump nav — this page is long, let people skip straight to a category */}
          <Reveal>
            <nav
              aria-label="FAQ categories"
              className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2"
            >
              {FAQ_CATEGORIES.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="link-orange rounded-full px-4 py-2 text-sm text-fog transition-colors hover:text-paper"
                  style={{ background: "var(--surface-grad)" }}
                >
                  {c.label}
                </a>
              ))}
            </nav>
          </Reveal>

          <div className="mx-auto mt-12 max-w-[760px] space-y-14 sm:mt-16 sm:space-y-20">
            {FAQ_CATEGORIES.map((cat, ci) => (
              <div key={cat.id} id={cat.id} className="scroll-mt-28 text-left">
                <Reveal>
                  <h2 className="font-display text-2xl text-paper sm:text-3xl">
                    {cat.label}
                  </h2>
                </Reveal>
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
