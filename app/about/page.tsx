/* eslint-disable @next/next/no-img-element -- one local portrait, arbitrary source size */
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { Eyebrow, H2, em } from "@/components/premium";
import { JsonLd, breadcrumbs, person } from "@/lib/jsonld";
import { ABOUT, BRAND, FOUNDER_TIME } from "@/lib/offer";

const TITLE = `About ${BRAND.name}`;
const DESC = `${BRAND.name} is ${BRAND.descriptor}. Founded by ${ABOUT.founderName}. Formerly called ${BRAND.formerName}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph("/about", TITLE, DESC),
};

/* Photo: put abhinav.jpg in /public. Story: fill ABOUT.story in lib/offer.ts.
   Until then a missing photo shows as a labelled space, and made-up drafts are
   tagged, in development only. The live site simply leaves them out. */
const DEV = process.env.NODE_ENV !== "production";
const PHOTO = "abhinav.jpg";
const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", PHOTO));
const story = ABOUT.story.filter((s) => s.a || DEV);
const showPortrait = hasPhoto || DEV;

const RULES = [
  { h: "No AI avatars.", p: "It's you on camera, every time." },
  { h: "No made-up stories.", p: "We write from what you already say on calls." },
  { h: "No follower or revenue promises.", p: "Nobody controls those, so we don't sell them." },
  { h: "Nothing goes out unseen.", p: `You approve the week in about ${FOUNDER_TIME.approvalMinutes} minutes, and you own everything we make.` },
];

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
        title={<>Who is behind {em(`${BRAND.name}?`)}</>}
        lede={`${BRAND.name} is ${BRAND.descriptor}. It is run by ${ABOUT.founderName}.`}
      />

      <section className="px-5 pb-24 sm:pb-36">
        <div className={`mx-auto grid max-w-[1200px] gap-12 lg:gap-20 ${showPortrait ? "lg:grid-cols-[minmax(0,440px)_1fr]" : "max-w-[760px]"}`}>
          {showPortrait && (
            <figure className="up-card self-start rounded-[28px] p-2.5">
              {hasPhoto ? (
                <img src={`/${PHOTO}`} alt={`${ABOUT.founderName}, founder of ${BRAND.name}`} className="aspect-[4/5] w-full rounded-[22px] object-cover" />
              ) : (
                <div className="up-stage grid aspect-[4/5] w-full place-items-center rounded-[22px] px-6 text-center">
                  <div>
                    <p className="font-medium">Your photo goes here</p>
                    <p className="mt-1 text-[0.85rem]" style={{ color: "var(--mute)" }}>Placeholder, only visible in dev</p>
                  </div>
                </div>
              )}
              <figcaption className="flex flex-wrap items-baseline gap-x-3 px-3 pb-2 pt-4">
                <span className="font-medium">{ABOUT.founderName}</span>
                <span className="text-[0.85rem]" style={{ color: "var(--mute)" }}>
                  {ABOUT.founderRole}{ABOUT.basedIn ? `, ${ABOUT.basedIn}` : ""}
                </span>
              </figcaption>
            </figure>
          )}

          <div className="self-center">
            <Eyebrow n="01">Who runs it</Eyebrow>
            <H2 className="mt-5">Hi, {em(`I'm ${ABOUT.founderName}.`)}</H2>
            <p className="mt-7 max-w-[36rem] text-[1.1rem] leading-relaxed">
              I run {BRAND.name}. Founders give us one hour a week to record. We make
              sure the investors, buyers and hires they need know who they are.
            </p>
            {story.length > 0 && (
              <dl className="mt-10" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
                {story.map((s) => (
                  <div key={s.q} className="py-6" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
                    <dt className="flex items-center gap-3 font-medium">
                      {s.q}
                      {!s.a && <span className="rounded-full px-2.5 py-0.5 text-[0.72rem] font-normal" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>Made up, dev only</span>}
                    </dt>
                    <dd className="mt-2 max-w-[36rem] leading-relaxed" style={{ color: "var(--mute)" }}>
                      {s.a ?? s.draft}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {ABOUT.profiles.length > 0 && (
              <p className="mt-8 flex flex-wrap gap-5">
                {ABOUT.profiles.map((p) => (
                  <a key={p.href} href={p.href} rel="me noopener noreferrer" target="_blank" className="up-link underline underline-offset-4">{p.label}</a>
                ))}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div data-reveal>
            <Eyebrow n="02">How we work</Eyebrow>
            <H2 className="mt-5">What we {em("won't do.")}</H2>
          </div>
          <ul data-reveal style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
            {RULES.map((r) => (
              <li key={r.h} className="py-7" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
                <h3 className="text-[1.15rem] font-medium">{r.h}</h3>
                <p className="mt-1.5 leading-relaxed" style={{ color: "var(--mute)" }}>{r.p}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-14 max-w-[1200px] leading-relaxed" style={{ color: "var(--mute)" }}>
          {BRAND.name} used to be called {BRAND.formerName}, so some older client videos
          mention that name. See <Link href="/work" className="up-link underline underline-offset-4">the work</Link>, or
          email <a href={`mailto:${BRAND.email}`} className="up-link underline underline-offset-4">{BRAND.email}</a>.
        </p>
      </section>

      <ClosingCTA />
    </main>
  );
}
