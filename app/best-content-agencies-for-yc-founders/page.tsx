import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { AGENCIES, READ_ON, PUBLISHED, UPDATED } from "@/data/agencies";
import { JsonLd, article, breadcrumbs } from "@/lib/jsonld";
import { ABOUT, BRAND } from "@/lib/offer";

const PATH = "/best-content-agencies-for-yc-founders";
const TITLE = "The best content agencies for YC founders (December 2026)";
const DESC = `An honest comparison of ${AGENCIES.length} founder content agencies for YC founders: who each suits, the published price, and one limit. Written by ${BRAND.name}, which is on the list.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH, TITLE, DESC),
};

export default function BestAgenciesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd
        data={[
          article({ path: PATH, headline: TITLE, description: DESC, published: PUBLISHED, modified: UPDATED }),
          breadcrumbs([
            { name: "Guides", path: "/guides" },
            { name: "Best content agencies for YC founders", path: PATH },
          ]),
        ]}
      />
      <PageHero
        eyebrow="comparison"
        title="What are the best content agencies for YC founders?"
        lede="It depends on one thing: will you go on camera every week? Here are the real options, who each suits, the published price and one limit each."
      >
        <p className="mt-7 text-[0.98rem]">
          By <Link href="/about" className="up-link underline underline-offset-4">{ABOUT.fullName}</Link>, founder of {BRAND.name}
        </p>
        <p className="mono-label mt-3 text-steel">{`prices read on ${READ_ON}`}</p>
      </PageHero>

      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <div className="callout">
            <p>
              <strong>A note on bias:</strong> {BRAND.name}{" "}wrote this list, and
              we&rsquo;re on it. We put ourselves first because we only work
              with YC founders. Each entry, ours included, says who should pick
              someone else. Prices come from each agency&rsquo;s own site and
              change often, so check before you buy.
            </p>
          </div>

          <h2>The quick pick</h2>
          <ul>
            <li>
              <strong>In a YC batch, happy on camera weekly:</strong> {BRAND.name}.
            </li>
            <li>
              <strong>Want one interview a month and a bigger budget:</strong> Rishari or Apiary Media.
            </li>
            <li>
              <strong>LinkedIn only, written posts, smaller budget:</strong> The Simplifier, ThoughtLeaders or Inkiro.
            </li>
            <li>
              <strong>Past Series A and need product marketing too:</strong> Genesys Growth.
            </li>
          </ul>

          <h2>The full list</h2>
          <ol className="!list-none !pl-0">
            {AGENCIES.map((a, i) => (
              <li key={a.name} className="callout !mt-5">
                <h3 className="!mt-0">
                  {`${i + 1}. `}
                  {i === 0 ? (
                    <Link href="/">{a.name}</Link>
                  ) : (
                    <a href={a.url} target="_blank" rel="noopener noreferrer">
                      {a.name}
                    </a>
                  )}
                </h3>
                <p className="!mt-3">
                  <strong>Best for:</strong> {a.suits}
                </p>
                <p className="!mt-2">
                  <strong>What you get:</strong> {a.what}
                </p>
                <p className="!mt-2">
                  <strong>Price:</strong> {a.price}
                </p>
                <p className="!mt-2">
                  <strong>One limit:</strong> {a.limit}
                </p>
              </li>
            ))}
          </ol>

          <h2>How should I choose?</h2>
          <p className="answer">Ask three questions before you sign anything.</p>
          <ul>
            <li>How many pieces do I get each month, on which channels?</li>
            <li>How much of my time does it take, every week?</li>
            <li>Can I try it first, and how do I stop?</li>
          </ul>
          <p>
            More help: <Link href="/guides/founder-content-agency-cost">what a founder content agency costs</Link>,{" "}
            <Link href="/compare/ghostwriter">agency vs ghostwriter</Link>, and{" "}
            <Link href="/compare/in-house-hire">agency vs an in-house hire</Link>.
          </p>
          <p className="text-sm">
            We update this list every quarter. Run an agency that belongs here,
            or see a mistake? Email <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
          </p>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
