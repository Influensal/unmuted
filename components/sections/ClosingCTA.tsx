import Link from "next/link";
import Reveal from "../Reveal";

export default function ClosingCTA() {
  return (
    <section className="ember-glow grain relative overflow-hidden px-5 py-24 text-center sm:px-8 sm:py-48">
      <div className="relative z-[2] mx-auto max-w-3xl">
        <Reveal>
          <h2 className="font-display text-hero text-paper">
            Ready to be impossible to{" "}
            <span className="glow-word">ignore?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="measure mx-auto mt-7 text-lg text-fog">
            Book a 20-minute call. We&rsquo;ll show you exactly what your
            first month would look like. No pitch, no pressure, no
            obligation.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <Link
            href="/start"
            className="btn-signal mt-10 inline-block rounded-full px-10 py-4 text-lg font-semibold"
          >
            Book a 20-min call
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
