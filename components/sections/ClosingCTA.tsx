import Link from "next/link";
import { Waveform, Chevron } from "../premium";
import DemoDayLine from "../DemoDayLine";
import { CTA, LINKS, START_LINE } from "@/lib/offer";

/* the close: a quiet panel with the waveform behind a soft scrim, so the
   line stays readable. Used at the bottom of every page. */
export default function ClosingCTA() {
  return (
    <section className="px-3 pb-6 pt-10 sm:px-5">
      <div
        data-reveal
        className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-6 py-24 text-center sm:py-36"
        style={{ background: "var(--close)", boxShadow: "inset 0 0 0 1px var(--line), var(--card-drop)", transition: "background .6s" }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ WebkitMaskImage: "radial-gradient(55% 70% at 50% 55%, #000 25%, transparent 80%)", maskImage: "radial-gradient(55% 70% at 50% 55%, #000 25%, transparent 80%)" }}
        >
          <Waveform name="close" />
        </div>
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(34% 30% at 50% 50%, var(--scrim-a), var(--scrim-b) 55%, transparent 100%)" }} />
        <div className="relative">
          <h2 className="up-display mx-auto max-w-[820px] text-balance" style={{ fontSize: "clamp(2.6rem, 6.4vw, 5.4rem)", lineHeight: 1 }}>
            Demo Day is coming. <span className="up-serif up-metal">Be known first.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-[30rem]" style={{ color: "var(--mute)" }}>
            {START_LINE}
          </p>
          <DemoDayLine className="mx-auto mt-3 max-w-[30rem]" />
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={LINKS.pilot} className="up-btn up-btn-light px-6 py-3.5">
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
