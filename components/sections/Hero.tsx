import Link from "next/link";
import { CTA, LINKS, PILOT, usd } from "@/lib/offer";

/* real backers and client companies, in fixed white chips (real brand marks
   need a guaranteed-contrast background in either theme). The name is the
   alt text, so screen readers and crawlers still get it. */
const LOGOS = [
  { name: "Y Combinator", src: "/logo-yc.svg" },
  { name: "a16z", src: "/logo-a16z.svg" },
  { name: "Founders, Inc.", src: "/logo-founders-inc.png" },
  { name: "Vendo", src: "/logo-vendo.svg" },
  { name: "TimeAlign", src: "/logo-timealign.png" },
  { name: "Meadow", src: "/logo-meadow.png" },
];

/* Simple on purpose: who it's for, the outcome, one line on how, one
   button, the risk removed, and proof. Nothing else. All in the first HTML,
   no fade-ins, nothing JS-gated. */
export default function Hero() {
  return (
    <section className="ember-glow grain relative overflow-hidden px-5 pb-24 pt-32 sm:pb-32 sm:pt-44">
      <div className="relative z-[2] mx-auto max-w-[1160px] text-center">
        <p className="mono-label text-signal">for YC founders</p>

        <h1
          className="font-display mt-6 text-balance text-paper"
          style={{ fontSize: "clamp(3rem, 7.6vw, 6rem)", lineHeight: 1.0 }}
        >
          Be known by <span className="glow-word">Demo Day.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-[32rem] text-balance text-lg text-fog sm:text-xl">
          One hour a week on camera. We write, post and reply on LinkedIn and X for you.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <Link href={LINKS.pilot} className="btn-signal rounded-full px-9 py-4 text-base font-semibold sm:text-[1.05rem]">
            {CTA.pilot}
          </Link>
          <p className="max-w-[20rem] text-balance text-[0.95rem] text-mist sm:max-w-none">
            {`Full ${usd(PILOT.price)} back if you wouldn’t post what we make.`}{" "}
            <Link href={LINKS.call} className="link-orange text-fog transition-colors hover:text-paper">
              Or book a call
            </Link>
          </p>
        </div>

        <div className="mt-20 sm:mt-24">
          <p className="mono-label mx-auto max-w-[17rem] text-balance text-steel sm:max-w-none">
            trusted by founders from YC S26 and F26
          </p>
          <ul className="mx-auto mt-6 flex max-w-[22rem] flex-wrap items-center justify-center gap-2.5 sm:max-w-none sm:gap-3.5">
            {LOGOS.map((logo) => (
              <li
                key={logo.name}
                className="flex h-11 w-[6.5rem] items-center justify-center rounded-xl bg-white p-2.5 shadow-sm sm:h-12 sm:w-28"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- brand logos, arbitrary source sizes; tiny files, so no lazy-load */}
                <img src={logo.src} alt={logo.name} title={logo.name} className="max-h-7 max-w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
