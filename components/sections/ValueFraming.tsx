import Reveal from "../Reveal";
import CountUp from "../CountUp";

export default function ValueFraming() {
  return (
    <section className="grain ember-glow vignette relative overflow-hidden px-5 py-24 text-center sm:px-8 sm:py-44">
      <div className="relative z-[2] mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-display text-section text-balance text-paper">
            A junior content hire costs{" "}
            <span className="font-mono font-medium text-signal">
              <CountUp value={8500} prefix="$" suffix="/mo" duration={1.6} />
            </span>
            , needs managing, and quits.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="font-display mt-8 text-[clamp(1.4rem,3vw,2.1rem)] text-fog">
            Unmuted is a whole department for less.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
