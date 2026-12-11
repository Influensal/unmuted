import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import OptionCards from "@/components/OptionCards";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { COMPARE_PAGES, OPTIONS, COMPARE_READ_ON } from "@/data/compare";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARE_PAGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = COMPARE_PAGES.find((x) => x.slug === slug);
  if (!c) return {};
  const path = `/compare/${c.slug}`;
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: path },
    openGraph: pageOpenGraph(path, c.title, c.description),
  };
}


export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COMPARE_PAGES.find((x) => x.slug === slug);
  if (!c) notFound();
  const path = `/compare/${c.slug}`;
  const us = OPTIONS.unmuted;
  const them = OPTIONS[c.slug];
  const others = COMPARE_PAGES.filter((x) => x.slug !== c.slug);

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd
        data={breadcrumbs([
          { name: "Guides", path: "/guides" },
          { name: c.title, path },
        ])}
      />
      <PageHero eyebrow="compare" title={c.question} />

      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <p className="answer">{c.answer}</p>

        </div>
        <div className="mx-auto mt-14 max-w-[760px] px-5 sm:px-8">
          <OptionCards options={[us, them]} rows={["cost", "founderTime", "output", "bestFor"]} />
          <p className="mono-label mt-6 text-center text-steel">{`outside prices read on ${COMPARE_READ_ON}`}</p>
        </div>
        <div className="prose-u mt-4 px-5 sm:px-0">
          {c.points.map((p) => (
            <section key={p.h}>
              <h2>{p.h}</h2>
              <p>{p.p}</p>
            </section>
          ))}

          <h2>Our recommendation</h2>
          <div className="callout">
            <p>{c.recommendation}</p>
          </div>

          <h2>More comparisons</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/compare/${o.slug}`}>{o.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/best-content-agencies-for-yc-founders">The best content agencies for YC founders</Link>
            </li>
          </ul>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
