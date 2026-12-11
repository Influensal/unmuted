import Reveal from "../Reveal";
import { MONTHLY_TILES } from "@/lib/offer";

/* What a founder gets every month: one vertical panel, one row per item.
   The figure sits large on the left, the plain words on the right. Rows are
   separated by space, never by lines. No follower or revenue numbers. */
export default function MonthlyOutput() {
  return (
    <section className="ember-top grain relative py-20 text-center sm:py-32">
      <div className="relative z-[2] mx-auto max-w-[760px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">every month</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 text-paper">What do I get each month?</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <ul
            className="mt-14 rounded-[2rem] px-6 py-4 text-left sm:px-12 sm:py-8"
            style={{ background: "var(--surface-grad)", boxShadow: "var(--card-shadow)" }}
          >
            {MONTHLY_TILES.map((t) => (
              <li key={t.label} className="flex items-baseline gap-5 py-5 sm:gap-10 sm:py-6">
                <span
                  className="w-[5.5rem] shrink-0 font-mono text-2xl font-medium text-signal sm:w-36 sm:text-[2.1rem]"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  {t.figure}
                </span>
                <span>
                  <span className="font-display block text-xl text-paper sm:text-2xl">{t.label}</span>
                  <span className="mt-1 block text-fog">{t.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="measure mx-auto mt-10 text-fog">
            No promise on followers or revenue. Nobody controls those, so we
            don&rsquo;t sell them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
