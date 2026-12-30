/* eslint-disable @next/next/no-img-element -- real reel stills */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, PILOT, LINKS, usd } from "@/lib/offer";
import { REELS } from "@/data/reels";
import { Chevron } from "@/components/premium";
import HeroBatch from "@/components/HeroBatch";

/* A side-by-side version of the homepage hero, to compare with the live one.
   Dev only: it is a 404 in production. Everything on the right is real. */
export const metadata: Metadata = { title: "Hero test", robots: { index: false, follow: false } };

const LEFT = REELS.find((r) => r.id === "yc-pov")!;
const RIGHT = REELS.find((r) => r.id === "meadow-update")!;

export default function HeroTest() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="relative overflow-hidden px-5 pb-28 pt-32 sm:pt-40 lg:pb-36">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(70% 50% at 50% 0%, var(--top-light), transparent 70%)" }} />

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
          <div className="text-center lg:text-left">
            <HeroBatch side />
            <div className="up-rise mx-auto mt-9 grid max-w-[21rem] gap-3 sm:max-w-[27rem] sm:grid-cols-2 lg:mx-0" style={{ ["--d" as string]: "360ms" }}>
              <Link href={LINKS.pilot} className="up-btn up-btn-light h-[3.25rem] justify-center text-[1rem]">
                {CTA.pilotShort} <Chevron />
              </Link>
              <Link href={LINKS.call} className="up-btn up-btn-ghost h-[3.25rem] justify-center text-[1rem]">{CTA.call}</Link>
            </div>
            <p className="up-rise mx-auto mt-5 max-w-[21rem] text-balance text-[0.9rem] leading-relaxed sm:max-w-none" style={{ color: "var(--mute)", ["--d" as string]: "420ms" }}>
              {`${usd(PILOT.price)} for ${PILOT.weeks} weeks. ${PILOT.refundShort}`}
            </p>
          </div>

          {/* a real founder in front, two real reels behind him */}
          <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[34rem]">
            <div className="pointer-events-none absolute inset-0 -m-16 rounded-full" style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }} />
            <div className="up-card absolute left-0 top-[8%] w-[41%] origin-bottom -rotate-6 rounded-[24px] p-1.5">
              <img src={LEFT.thumb} alt={LEFT.label} className="aspect-[9/16] w-full rounded-[18px] object-cover" />
            </div>
            <div className="up-card absolute right-0 top-[8%] w-[41%] origin-bottom rotate-6 rounded-[24px] p-1.5">
              <img src={RIGHT.thumb} alt={RIGHT.label} className="aspect-[9/16] w-full rounded-[18px] object-cover" />
            </div>
            <figure className="up-card relative mx-auto w-[47%] rounded-[28px] p-2" style={{ background: "var(--bg)" }}>
              <video
                controls
                playsInline
                preload="none"
                poster="/yousef-helal-poster.jpg"
                className="aspect-[478/850] w-full rounded-[21px] bg-black object-cover"
                aria-label="Yousef Helal, founder of Vendo (YC S26), on working with Unmuted Studio"
              >
                <source src="/yousef-helal-testimonial.mp4" type="video/mp4" />
              </video>
              <figcaption className="px-2 pb-1.5 pt-3 text-left">
                <span className="block text-[0.92rem] font-medium">Yousef Helal</span>
                <span className="block text-[0.8rem]" style={{ color: "var(--mute)" }}>Vendo (YC S26)</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </main>
  );
}
