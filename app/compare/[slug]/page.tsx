import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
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

const ROWS: { label: string; key: "cost" | "founderTime" | "output" | "bestFor" }[] = [
  { label: "Cost", key: "cost" },
  { label: "Your time", key: "founderTime" },
  { label: "What you get", key: "output" },
  { label: "Best for", key: "bestFor" },
];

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

          <h2>Side by side</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">{us.name}</th>
                  <th scope="col">{them.name}</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.key}>
                    <td>{r.label}</td>
                    <td>{us[r.key]}</td>
                    <td>{them[r.key]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">Outside prices are published rates, read on {COMPARE_READ_ON}.</p>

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
