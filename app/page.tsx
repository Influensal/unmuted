/* eslint-disable @next/next/no-img-element -- real logo/reel assets, arbitrary source sizes */
import Link from "next/link";
import { JsonLd, service, faqPage } from "@/lib/jsonld";
import { PILOT, LINKS, usd } from "@/lib/offer";
import { REELS } from "@/data/reels";
import { FAQ_PREVIEW } from "@/data/faqData";
import { LOGOS } from "@/data/proof";
import { Waveform, Chevron, Eyebrow, H2, em } from "@/components/premium";
import ClientStory from "@/components/sections/ClientStory";
import HowItWorks from "@/components/sections/HowItWorks";
import MonthlyOutput from "@/components/sections/MonthlyOutput";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FitCheck from "@/components/sections/FitCheck";
import ClosingCTA from "@/components/sections/ClosingCTA";

/* The homepage, in the premium style (STYLE_GUIDE.md). Order follows the
   rebuild plan: buyer and proof first, then the argument, the deliverables,
   the week, the work, the price, and the close. */
export default function Home() {
  return (
    <>
      <JsonLd data={[service, faqPage(FAQ_PREVIEW, "/")]} />
      <main id="main-content" tabIndex={-1}>
      {/* ---------- hero ---------- */}
    <section className="relative overflow-hidden px-5 pb-56 pt-36 sm:pb-72 sm:pt-44">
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

        <div className="mx-auto max-w-[900px] text-center">
          <Link href={LINKS.pilot} className="up-chip up-rise text-[0.82rem]" style={{ color: "var(--mute)" }}>
            <img src="/logo-yc.svg" alt="" className="h-[20px] w-[20px] rounded-full" />
            <span style={{ color: "var(--fg)" }}>For YC founders</span>
            <span className="h-3 w-px" style={{ background: "var(--line-strong)" }} />
            <span className="up-dot" />
            <span className="hidden sm:inline">{`Pilots start every ${PILOT.startDay}`}</span>
            <span className="sm:hidden">{`Starts ${PILOT.startDay}s`}</span>
            <Chevron />
          </Link>

          <h1 className="up-display up-rise mt-9" style={{ fontSize: "clamp(3.1rem, 8.4vw, 6.9rem)", lineHeight: 0.97, ["--d" as string]: "120ms" }}>
            Be known by
            <br />
            <span className="up-serif up-metal" style={{ fontSize: "1.08em" }}>Demo Day.</span>
          </h1>

          <p className="up-rise mx-auto mt-8 max-w-[34rem] text-[1.08rem] leading-relaxed sm:text-[1.2rem]" style={{ color: "var(--mute)", ["--d" as string]: "240ms" }}>
            One hour a week on camera. We write, edit, post and reply on LinkedIn and X, in your voice.
          </p>

          <div className="up-rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ ["--d" as string]: "360ms" }}>
            <Link href={LINKS.pilot} className="up-btn up-btn-light px-6 py-3.5 text-[0.98rem]">
              {`Start the ${PILOT.weeks}-week pilot`} <Chevron />
            </Link>
            <a href="#work" className="up-btn up-btn-ghost px-6 py-3.5 text-[0.98rem]">See the work</a>
          </div>

          <div className="up-stats up-rise mx-auto mt-20 grid max-w-[640px] grid-cols-3 sm:mt-24" style={{ ["--d" as string]: "480ms" }}>
            {[
              ["1 hr", "a week on camera"],
              ["10 min", "to approve the week"],
              [usd(PILOT.price), `for the ${PILOT.weeks}-week pilot`],
            ].map(([n, l], i) => (
              <div key={n} className="px-3 sm:px-4" style={i ? { boxShadow: "inset 1px 0 0 var(--line)" } : undefined}>
                <p className="up-display text-[1.9rem] sm:text-[2.9rem]" style={{ lineHeight: 1 }}>{n}</p>
                <p className="mt-2 text-[0.8rem] sm:text-[0.88rem]" style={{ color: "var(--mute)" }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ---------- logo wall ---------- */}
    <section className="px-3 sm:px-5">
      <div data-reveal className="mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-5 py-16 sm:px-12 sm:py-20" style={{ background: "var(--panel)", color: "var(--panel-fg)", boxShadow: "var(--card-shadow)", transition: "background .6s" }}>
        <p className="text-center text-[0.9rem]" style={{ color: "var(--panel-mute)" }}>Trusted by founders from YC S26 and F26</p>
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

    <ClientStory />

    {/* ---------- the work ---------- */}
    <section id="work" className="scroll-mt-24 px-5 pb-28 sm:pb-40">
      <div className="mx-auto max-w-[1200px]">
        <div data-reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[640px]">
            <Eyebrow n="02">The work</Eyebrow>
            <H2 className="mt-5">Filmed in one hour. {em("Posted all week.")}</H2>
          </div>
          <Link href="/work" className="up-btn up-btn-ghost self-start px-5 py-3 text-[0.92rem] sm:self-auto">All work <Chevron /></Link>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {REELS.map((r, i) => (
            <li key={r.id} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <a href={r.url} target="_blank" rel="noreferrer" className="up-reel group block">
                <span className="up-card up-lift block overflow-hidden rounded-[24px] p-2">
                  <span className="relative block aspect-[9/16] overflow-hidden rounded-[18px] bg-black">
                    <img src={r.thumb} alt={r.label} loading="lazy" className="h-full w-full object-cover" />
                  </span>
                </span>
                <span className="mt-4 flex items-center justify-between px-1 text-[0.95rem]">
                  {r.purpose}
                  <span className="opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"><Chevron /></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <HowItWorks />

    <MonthlyOutput />

    <Pricing />

    <Testimonials />

    <FitCheck />

    {/* ---------- faq ---------- */}
    <section id="faq" className="scroll-mt-24 px-5 py-28 sm:py-40" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div data-reveal>
          <Eyebrow n="07">Questions</Eyebrow>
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
              <p className="max-w-[40rem] pb-7 leading-relaxed" style={{ color: "var(--mute)" }}>{f.a}</p>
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
