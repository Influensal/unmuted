import Link from "next/link";
import Reveal from "../Reveal";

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
            Book 20 minutes. Bring your deck or your launch post, and
            we&rsquo;ll map your first month around it. No pitch, no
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
