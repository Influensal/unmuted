import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { GUIDES } from "@/data/guides";
import { COMPARE_PAGES } from "@/data/compare";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { BRAND } from "@/lib/offer";

const TITLE = "Guides for YC founders on content";
const DESC = `Straight answers to the content questions YC founders ask: cost, timing, what to post, LinkedIn or X, and who should do the work. From ${BRAND.name}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/guides" },
  openGraph: pageOpenGraph("/guides", TITLE, DESC),
};

export default function GuidesIndex() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbs([{ name: "Guides", path: "/guides" }])} />
      <PageHero
        eyebrow="guides"
        title="Content questions founders ask, answered."
        lede="Each guide answers one question in its first two sentences."
      />

      <section className="bg-ink pb-20 sm:pb-28">
        <ul className="mx-auto grid max-w-5xl gap-5 px-5 sm:grid-cols-2 sm:px-8">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="card-surface group flex h-full flex-col rounded-3xl p-7 text-left transition-transform duration-300 hover:-translate-y-1"
              >
                <h2 className="font-display text-xl text-paper transition-colors group-hover:text-signal">
                  {g.title}
                </h2>
                <p className="mt-3 text-fog">{g.answer}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="prose-u mt-16 px-5 sm:px-0">
          <h2>Comparisons</h2>
          <ul>
            <li>
              <Link href="/best-content-agencies-for-yc-founders">The best content agencies for YC founders</Link>
            </li>
            {COMPARE_PAGES.map((c) => (
              <li key={c.slug}>
                <Link href={`/compare/${c.slug}`}>{c.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
