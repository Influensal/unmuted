import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { JsonLd, breadcrumbs, person } from "@/lib/jsonld";
import { ABOUT, BRAND, CAPACITY, FOUNDER_TIME } from "@/lib/offer";

const TITLE = `About ${BRAND.name}`;
const DESC = `${BRAND.name} is ${BRAND.descriptor}. Founded by ${ABOUT.founderName}. Formerly called ${BRAND.formerName}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph("/about", TITLE, DESC),
};

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd
        data={[
          person({
            name: ABOUT.founderName,
            jobTitle: `${ABOUT.founderRole}, ${BRAND.name}`,
            sameAs: ABOUT.profiles.map((p) => p.href),
          }),
          breadcrumbs([{ name: "About", path: "/about" }]),
        ]}
      />
      <PageHero
        eyebrow="about"
        title={<>Who is behind {BRAND.name}?</>}
        lede={`${BRAND.name} is ${BRAND.descriptor}. It is run by ${ABOUT.founderName}.`}
      />

      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <h2>Why does it exist?</h2>
          <p className="answer">
            Founders give us one hour a week to record. We make sure the
            investors, buyers and hires they need know who they are.
          </p>
          <p>
            Founders in a batch or just after a raise have a short window of
            attention and no spare hours. Writing, filming and editing every
            day is a job of its own. So we take that job, and keep your part to
            one recorded hour and a {FOUNDER_TIME.approvalMinutes}-minute approval.
          </p>

          <h2>Who runs it?</h2>
          <p className="answer">
            {ABOUT.founderName}, {ABOUT.founderRole.toLowerCase()}
            {ABOUT.basedIn ? `, based in ${ABOUT.basedIn}` : ""}.
          </p>
          {ABOUT.bio && <p>{ABOUT.bio}</p>}
          {ABOUT.profiles.length > 0 && (
            <p>
              Find {ABOUT.founderName} on{" "}
              {ABOUT.profiles.map((p, i) => (
                <span key={p.href}>
                  {i > 0 && (i === ABOUT.profiles.length - 1 ? " and " : ", ")}
                  <a href={p.href} rel="me noopener noreferrer" target="_blank">
                    {p.label}
                  </a>
                </span>
              ))}
              .
            </p>
          )}

          <h2>How many founders do you take on?</h2>
          <p className="answer">
            {CAPACITY.min} to {CAPACITY.max} new founders a month.
          </p>
          <p>
            Every founder gets a directed recording hour each week, so the cap
            is real. When we&rsquo;re full, we say so.
          </p>

          <h2>What do you not do?</h2>
          <p>
            No AI avatars, no made-up stories, and no promises on followers or
            revenue. You own everything we make.
          </p>

          <h2>Wasn&rsquo;t this called something else?</h2>
          <p className="answer">
            Yes. {BRAND.name} used to be called {BRAND.formerName}.
          </p>
          <p>
            That&rsquo;s why some older client videos mention {BRAND.formerName}.
            Same team, same work, new name.
          </p>

          <p>
            See <Link href="/work">the work</Link>, read{" "}
            <Link href="/how-it-works">how it works</Link>, or email{" "}
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
          </p>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
