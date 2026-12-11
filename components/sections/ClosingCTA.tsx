import Link from "next/link";
import Reveal from "../Reveal";
import { CTA, LINKS, CAPACITY_LINE } from "@/lib/offer";

export default function ClosingCTA() {
  return (
    <section className="ember-glow grain relative overflow-hidden px-5 py-28 text-center sm:px-8 sm:py-48">
      <div className="relative z-[2] mx-auto max-w-3xl">
        <Reveal>
          <h2 className="font-display text-hero text-balance text-paper">
            Your raise is still news.{" "}
            <span className="glow-word">Use it.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="measure mx-auto mt-7 text-lg text-fog">
            {CAPACITY_LINE}
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-col items-center gap-5">
            <Link
              href={LINKS.pilot}
              className="btn-signal inline-block rounded-full px-10 py-4 text-lg font-semibold"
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
        </Reveal>
      </div>
    </section>
  );
}
