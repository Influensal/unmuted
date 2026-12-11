import Link from "next/link";
import { CTA, LINKS } from "@/lib/offer";

/* real backers and client companies, each in a fixed white chip (real brand
   marks need a guaranteed-contrast background in either theme). The name is
   the alt text, so screen readers and crawlers still get it. */
const LOGOS = [
  { name: "Y Combinator", src: "/logo-yc.svg" },
  { name: "a16z", src: "/logo-a16z.svg" },
  { name: "Founders, Inc.", src: "/logo-founders-inc.png" },
  { name: "Vendo", src: "/logo-vendo.svg" },
  { name: "TimeAlign", src: "/logo-timealign.png" },
  { name: "Meadow", src: "/logo-meadow.png" },
];

/* The hero fills the first screen and says only four things: who it's for,
   the outcome (before and after Demo Day), one sentence on how, and one
   button. Everything is in the first HTML: no fade-ins, nothing JS-gated. */
export default function Hero() {
  return (
    <section className="ember-glow grain relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-10 pt-28 sm:pb-14 sm:pt-32">
      <div className="relative z-[2] mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-center justify-center text-center">
        <p
          className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[0.82rem] font-medium text-paper sm:px-5 sm:text-[0.9rem]"
          style={{ background: "var(--surface-grad-2)" }}
        >
          <span className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-signal" />
          For YC founders, in the batch or just raised
        </p>

        <h1
          className="font-display mt-9 text-paper sm:mt-10"
          style={{ fontSize: "clamp(2.7rem, 7.6vw, 6.4rem)", lineHeight: 1.0 }}
        >
          Be known by <span className="glow-word">Demo Day.</span>{" "}
          <span className="mt-3 block text-mist sm:mt-4" style={{ fontSize: "0.62em", lineHeight: 1.1 }}>
            Stay known after the raise.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-[30rem] text-balance text-lg text-fog sm:mt-10 sm:text-xl">
          One hour a week on camera. We handle LinkedIn and X.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4 sm:mt-11 sm:flex-row sm:gap-7">
          <Link href={LINKS.pilot} className="btn-signal rounded-full px-9 py-4 text-base font-semibold sm:text-[1.05rem]">
            {CTA.pilot}
          </Link>
          <Link
            href={LINKS.call}
            className="link-orange text-[0.95rem] text-fog transition-colors hover:text-paper"
          >
            or book a 20-min call
          </Link>
        </div>
      </div>

      {/* proof, anchored to the bottom of the first screen */}
      <div className="relative z-[2] mx-auto mt-14 w-full max-w-4xl text-center">
        <p className="mono-label mx-auto max-w-[19rem] text-balance text-steel sm:max-w-none">trusted by founders from YC S26 and F26</p>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          {LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="flex h-11 w-24 items-center justify-center rounded-xl bg-white p-2.5 shadow-sm sm:h-14 sm:w-28"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- brand logos, arbitrary source sizes; tiny files, so no lazy-load */}
              <img src={logo.src} alt={logo.name} className="max-h-8 max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
