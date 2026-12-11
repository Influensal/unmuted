import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { JsonLd, breadcrumbs, faqPage } from "@/lib/jsonld";

const TITLE = "FAQ: how a founder-led content team works";
const DESC =
  "Every question founders ask about Unmuted, answered in full: what a founder-led content agency is, how it works, pricing, contracts, the guarantee, and whether it's a fit.";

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
              Everything a founder has ever asked us before signing up, the
              offer, the process, pricing, the guarantee, and whether
              it&rsquo;s actually a fit for you.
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
            {FAQ_CATEGORIES.map((cat) => (
              <div key={cat.id} id={cat.id} className="scroll-mt-28 text-left">
                <Reveal>
                  <h2 className="font-display text-2xl text-paper sm:text-3xl">
                    {cat.label}
                  </h2>
                </Reveal>
                <div className="mt-6">
                  <FAQAccordion items={cat.items} />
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
