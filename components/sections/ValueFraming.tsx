import Reveal from "../Reveal";
import { PLAN, usd } from "@/lib/offer";

/* what one hire can't do, against the real price (from lib/offer.ts) */
export default function ValueFraming() {
  return (
    <section className="grain ember-glow vignette relative overflow-hidden px-5 py-28 text-center sm:px-8 sm:py-44">
      <div className="relative z-[2] mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-display text-section text-balance text-paper">
            One content hire can&rsquo;t write, film, edit and post every day.
            Unmuted Studio is the whole team, for{" "}
            <span className="font-mono font-medium text-signal">{usd(PLAN.monthlyPrice)}</span> a month.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="measure mx-auto mt-8 text-lg text-fog sm:text-xl">
            No recruiting, no managing, no ramp-up. You record one hour a week,
            and we do the rest.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
