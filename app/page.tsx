/* eslint-disable @next/next/no-img-element -- real logo/reel assets, arbitrary source sizes */
import Link from "next/link";
import { JsonLd, service, faqPage } from "@/lib/jsonld";
import { CTA, PILOT, LINKS, usd } from "@/lib/offer";
import { REELS } from "@/data/reels";
import { FAQ_PREVIEW } from "@/data/faqData";
import { LOGOS } from "@/data/proof";
import { Waveform, Chevron, Eyebrow, H2, em } from "@/components/premium";
import ClientStory from "@/components/sections/ClientStory";
import WhatChanges from "@/components/sections/WhatChanges";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import VSL from "@/components/sections/VSL";
import IdeasBand from "@/components/sections/IdeasBand";
import { SHOW_IDEAS } from "@/lib/launch";
import HeroBatch from "@/components/HeroBatch";
import ReelGrid from "@/components/ReelGrid";
import ClosingCTA from "@/components/sections/ClosingCTA";

/* The homepage, in the premium style (STYLE_GUIDE.md). Order follows the
   rebuild plan: who they are, what changes for them, the week, the work, proof, the price,
   a free way in, and the close. Longer lists live on their own pages. */
export default function Home() {
  return (
    <>
      <JsonLd data={[service, faqPage(FAQ_PREVIEW, "/")]} />
      <main id="main-content" tabIndex={-1}>
      {/* ---------- hero ---------- */}
    <section className="relative overflow-hidden px-5 pb-[17rem] pt-32 sm:pb-72 sm:pt-44">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(70% 50% at 50% 0%, var(--top-light), transparent 70%)" }} />
      <div className="pointer-events-none absolute left-1/2 top-[38%] h-[520px] w-[900px] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, var(--glow), transparent)", filter: "blur(20px)" }} />
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-[210px] h-[520px] sm:-bottom-[250px] sm:h-[600px]"
        style={{ WebkitMaskImage: "radial-gradient(60% 60% at 50% 50%, #000 30%, transparent 75%)", maskImage: "radial-gradient(60% 60% at 50% 50%, #000 30%, transparent 75%)" }}
      >
        <Waveform name="hero" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40" style={{ background: "linear-gradient(180deg, transparent, var(--bg))" }} />

      <div className="relative mx-auto max-w-[1200px]">
        <span className="up-rail left-0 hidden lg:block" />
        <span className="up-rail right-0 hidden lg:block" />

        <div className="mx-auto max-w-[1040px] text-center">
          <HeroBatch />

          {/* two buttons of one size: side by side, or stacked full width on a phone */}
          <div className="up-rise mx-auto mt-9 grid max-w-[21rem] gap-3 sm:mt-10 sm:max-w-[27rem] sm:grid-cols-2" style={{ ["--d" as string]: "360ms" }}>
            <Link href={LINKS.pilot} className="up-btn up-btn-light h-[3.25rem] justify-center text-[1rem]">
              {CTA.pilotShort} <Chevron />
            </Link>
            <Link href={LINKS.call} className="up-btn up-btn-ghost h-[3.25rem] justify-center text-[1rem]">{CTA.call}</Link>
          </div>
          <p className="up-rise mx-auto mt-5 max-w-[21rem] text-balance text-[0.9rem] leading-relaxed sm:max-w-none" style={{ color: "var(--mute)", ["--d" as string]: "420ms" }}>
            {`${usd(PILOT.price)} for ${PILOT.weeks} weeks. ${PILOT.refundShort}`}
          </p>

          <VSL />

        </div>
      </div>
    </section>

    {/* ---------- logo wall ---------- */}
    <section className="px-3 sm:px-5">
      <div data-reveal className="mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-5 py-16 sm:px-12 sm:py-20" style={{ background: "var(--panel)", color: "var(--panel-fg)", boxShadow: "var(--card-shadow)", transition: "background .6s" }}>
        <p className="text-center text-[0.9rem]" style={{ color: "var(--panel-mute)" }}>Founders we work with, and who backs them</p>
        <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3" style={{ boxShadow: "inset 0 0 0 1px var(--panel-line)" }}>
          {LOGOS.map((l) => {
            const cell = (
              <>
                <span className="flex h-10 w-full items-center justify-center sm:h-11">
                  <img
                    src={l.src}
                    alt=""
                    className="h-8 w-auto max-w-[110px] object-contain transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 sm:h-9"
                    style={{ filter: "grayscale(1) contrast(1.1)", opacity: 0.75 }}
                  />
                </span>
                <span className="mt-4 text-[0.95rem] font-medium">{l.name}</span>
                <span className="mt-2 h-6 rounded-full px-2.5 text-[0.72rem] leading-6" style={l.tag ? { background: "var(--panel-tag)", color: "var(--panel-mute)" } : { visibility: "hidden" }}>
                  {l.tag ?? "-"}
                </span>
              </>
            );
            const cls = "group flex h-44 flex-col items-center justify-center sm:h-52";
            return (
              <li key={l.name} style={{ boxShadow: "inset -1px -1px 0 var(--panel-line)" }}>
                {l.href ? <Link href={l.href} className={cls}>{cell}</Link> : <div className={cls}>{cell}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>

    <WhatChanges n="01" />

    <HowItWorks n="02" />

    {/* ---------- the work ---------- */}
    <section id="work" className="scroll-mt-24 px-5 pt-24 sm:pt-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto max-w-[1200px]">
        <div data-reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[640px]">
            <Eyebrow n="03">The work</Eyebrow>
            <H2 className="mt-5">Some of the videos {em("we\u2019ve made.")}</H2>
          </div>
          <Link href="/work" className="up-btn up-btn-ghost self-start px-5 py-3 text-[0.92rem] sm:self-auto">All work <Chevron /></Link>
        </div>

        <div className="mt-14">
          <ReelGrid reels={REELS} />
        </div>
      </div>
    </section>

    <ClientStory more study n="04" />

    <Pricing n="05" />

    {SHOW_IDEAS && <IdeasBand n="06" />}

    {/* ---------- faq ---------- */}
    <section id="faq" className="scroll-mt-24 px-5 py-28 sm:py-40" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div data-reveal>
          <Eyebrow n={SHOW_IDEAS ? "07" : "06"}>Questions</Eyebrow>
          <H2 className="mt-5">Before {em("you ask.")}</H2>
          <Link href="/faq" className="up-link mt-6 inline-flex items-center gap-1.5 text-[0.95rem]">Every question <Chevron /></Link>
        </div>
        <div data-reveal style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
          {FAQ_PREVIEW.map((f, i) => (
            <details key={f.q} className="up-faq group" open={i === 0} style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[1.1rem] font-medium">
                {f.q}
                <span className="up-plus grid h-8 w-8 shrink-0 place-items-center rounded-full text-[1.1rem] transition duration-300" style={{ background: "var(--ghost)" }}>+</span>
              </summary>
              <p className="max-w-[40rem] pb-7 leading-relaxed" style={{ color: "var(--mute)" }}>{f.a}{f.link && <>{" "}<Link href={f.link.href} className="up-link underline underline-offset-4">{f.link.label}</Link></>}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <ClosingCTA />

      </main>
    </>
  );
}
