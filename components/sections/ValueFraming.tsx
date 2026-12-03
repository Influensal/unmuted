import Reveal from "../Reveal";

/* The old version counted up to "$8,500/mo" for a junior hire — the same
   number as the Broadcast plan, so the claim was false at the top tier, and
   the counter read $0 without JavaScript. The comparison is now about what
   one hire can't do, with the real entry price in plain text. */
export default function ValueFraming() {
  return (
    <section className="grain ember-glow vignette relative overflow-hidden px-5 py-28 text-center sm:px-8 sm:py-44">
      <div className="relative z-[2] mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-display text-section text-balance text-paper">
            One content hire can&rsquo;t write, edit video and run three
            channels. Unmuted is the whole team, from{" "}
            <span className="font-mono font-medium text-signal">$2,500/mo</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="measure mx-auto mt-8 text-lg text-fog sm:text-xl">
            No recruiting, no managing, no ramp-up. You record on Sunday, and
            your first posts go live the week after.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
