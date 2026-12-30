import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { GUIDES } from "@/data/guides";
import { JsonLd, article, breadcrumbs } from "@/lib/jsonld";
import { ABOUT, BRAND } from "@/lib/offer";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

const dateLabel = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return {};
  const path = `/guides/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: path },
    openGraph: pageOpenGraph(path, g.title, g.description),
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  // the next three in the list, looping round, so every guide gets linked to
  const at = GUIDES.indexOf(g);
  const others = [1, 2, 3].map((n) => GUIDES[(at + n) % GUIDES.length]);

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd
        data={[
          article({ path, headline: g.title, description: g.description, published: g.published, modified: g.modified }),
          breadcrumbs([
            { name: "Guides", path: "/guides" },
            { name: g.title, path },
          ]),
        ]}
      />
      <PageHero eyebrow="guide" title={g.title.replace("founder-led", "founder\u2011led") /* keep it on one line */}>
        <p className="mt-7 text-[0.98rem]">
          By <Link href="/about" className="up-link underline underline-offset-4">{ABOUT.fullName}</Link>, founder of {BRAND.name}
        </p>
        <p className="mono-label mt-3 text-steel">{`updated ${dateLabel(g.modified)}`}</p>
      </PageHero>

      <article className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <p className="answer">{g.answer}</p>

          {g.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((para) => (
                <p key={para}>{para}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <h2>{g.example.h}</h2>
          <p>{g.example.p}</p>

          <div className="callout">
            <p>{g.closing}</p>
            <p className="mt-3">
              <Link href="/pilot">See the pilot</Link> · <Link href="/pricing">See the price</Link> ·{" "}
              <Link href="/how-it-works">How it works</Link>
            </p>
          </div>

          {g.sources && (
            <>
              <h2>Sources</h2>
              <ul>
                {g.sources.map((src) => (
                  <li key={src.href}>
                    <a href={src.href} target="_blank" rel="noopener noreferrer">{src.label}</a>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2>More guides</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/guides/${o.slug}`}>{o.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/guides">All guides</Link>
            </li>
          </ul>
        </div>
      </article>

      <ClosingCTA />
    </main>
  );
}
