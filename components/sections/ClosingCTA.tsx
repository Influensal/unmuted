import Link from "next/link";
import { Waveform, Chevron } from "../premium";
import DemoDayLine from "../DemoDayLine";
import { CTA, LINKS, START_LINE } from "@/lib/offer";

/* the close: a quiet panel. One headline, one line, two buttons, with the
   waveform sitting low so it stays clear of the words. Used at the bottom of every page. */
export default function ClosingCTA() {
  return (
    <section className="px-3 pb-6 pt-10 sm:px-5">
      <div
        data-reveal
        className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-6 py-28 text-center sm:py-40"
        style={{ background: "var(--close)", boxShadow: "inset 0 0 0 1px var(--line), var(--card-drop)", transition: "background .6s" }}
      >
        <div
          className="pointer-events-none absolute inset-0 translate-y-[56%] opacity-70"
          style={{ WebkitMaskImage: "radial-gradient(55% 70% at 50% 55%, #000 25%, transparent 80%)", maskImage: "radial-gradient(55% 70% at 50% 55%, #000 25%, transparent 80%)" }}
        >
          <Waveform name="close" />
        </div>
        <div className="relative">
          <h2 className="up-display mx-auto max-w-[820px] text-balance" style={{ fontSize: "clamp(2.5rem, 5.6vw, 4.6rem)", lineHeight: 1.06 }}>
            Demo Day is coming. <span className="up-serif up-metal block">Be known first.</span>
          </h2>
          <DemoDayLine className="mx-auto mt-9 max-w-[46rem] text-balance" after={START_LINE} />
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={LINKS.pilot} className="up-btn up-btn-light whitespace-nowrap px-5 py-3.5 text-[0.95rem] sm:px-6 sm:text-base">
              {CTA.pilot} <Chevron />
            </Link>
            <Link href={LINKS.call} className="up-btn up-btn-ghost px-6 py-3.5">
              {CTA.call}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
