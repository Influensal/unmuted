import Link from "next/link";
import { CTA, LINKS, PLAN, PILOT, FOUNDER_TIME } from "@/lib/offer";

/* real backers and client companies. Each sits in a fixed white chip (real
   brand marks need a guaranteed-contrast background in either theme) with
   its name under it, so the lesser-known ones still read as names. */
const LOGOS = [
  { name: "Y Combinator", src: "/logo-yc.svg" },
  { name: "a16z", src: "/logo-a16z.svg" },
  { name: "Founders, Inc.", src: "/logo-founders-inc.png" },
  { name: "Vendo", src: "/logo-vendo.svg" },
  { name: "TimeAlign", src: "/logo-timealign.png" },
  { name: "Meadow", src: "/logo-meadow.png" },
];

/* The hero is text, buttons and proof only, all in the first HTML: no
   fade-ins, no intro overlay, nothing JS-gated. The old mock dashboard (made-up
   reaction, demo and follower counts, plus a YouTube icon for a channel we
   don't offer) is gone on purpose: it read as client results, and they
   weren't. */
export default function Hero() {
  return (
    <section className="ember-glow grain relative overflow-hidden px-5 pb-20 pt-24 sm:pb-28 sm:pt-36">
      <div className="relative z-[2] mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-6xl text-center">
          <p
            className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[0.8rem] font-medium text-paper sm:px-6 sm:py-3 sm:text-[0.92rem]"
            style={{ background: "var(--surface-grad-2)" }}
          >
            <span className="animate-pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-signal" />
            For YC founders, in the batch or just raised
          </p>

          {/* own size: a short four-word headline can run bigger than the shared
              --text-hero on phones (two lines there, one line on desktop) */}
          <h1
            className="font-display mt-8 text-balance text-paper"
            style={{ fontSize: "clamp(2.75rem, 6.8vw, 5.2rem)", lineHeight: 1.02 }}
          >
            Be known by <span className="glow-word">Demo Day.</span>
          </h1>

          <p className="measure mx-auto mt-6 text-balance text-lg leading-relaxed text-fog sm:text-xl">
            One recorded hour a week. We write, edit, post and reply on LinkedIn
            and X, in your voice. You approve in {FOUNDER_TIME.approvalMinutes}{" "}
            minutes.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row sm:gap-7">
            <Link
              href={LINKS.pilot}
              className="btn-signal rounded-full px-8 py-4 text-base font-semibold"
            >
              {CTA.pilot}
            </Link>
            <Link
              href={LINKS.call}
              className="link-orange text-[0.95rem] text-fog transition-colors hover:text-paper"
            >
              or book a 20-min call
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-fog sm:text-[0.8125rem]">
            <li>Pilot refunded if you wouldn&rsquo;t post it</li>
            <li aria-hidden="true" className="hidden text-signal sm:block">
              ·
            </li>
            <li>{`${PLAN.termDays} days, then ${PLAN.afterTerm}`}</li>
            <li aria-hidden="true" className="hidden text-signal sm:block">
              ·
            </li>
            <li>{`Pilots start ${PILOT.startDay}s`}</li>
          </ul>
        </div>

        {/* proof, on the first screen */}
        <div className="mx-auto mt-9 max-w-4xl text-center sm:mt-12">
          <p className="mono-label text-steel">
            trusted by founders from YC S26 and F26
          </p>
          <ul className="mt-5 flex flex-wrap items-start justify-center gap-x-5 gap-y-6">
            {LOGOS.map((logo) => (
              <li key={logo.name} className="flex w-28 flex-col items-center gap-2.5">
                <span className="flex h-14 w-28 items-center justify-center rounded-xl bg-white p-3 shadow-sm sm:h-16">
                  {/* eslint-disable-next-line @next/next/no-img-element -- brand logos, arbitrary source sizes; tiny files, so no lazy-load */}
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="max-h-9 max-w-full object-contain"
                  />
                </span>
                <span aria-hidden="true" className="text-xs text-mist">
                  {logo.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
