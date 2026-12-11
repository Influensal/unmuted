import Reveal from "../Reveal";
import { MONTHLY_OUTPUT } from "@/lib/offer";

/* what a founder gets every month, as a plain list read straight from
   lib/offer.ts. On purpose: no dashboard, no follower or revenue numbers. */
export default function MonthlyOutput() {
  return (
    <section className="bg-ink py-20 text-center sm:py-32">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">every month</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 max-w-3xl text-balance text-paper">
            What do I get each month?
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="card-surface mx-auto mt-14 max-w-2xl divide-y divide-white/5 rounded-3xl px-7 text-left sm:px-10">
            {MONTHLY_OUTPUT.map((item) => (
              <li key={item} className="flex items-baseline gap-4 py-5 text-lg text-paper">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 -translate-y-0.5 rounded-full bg-signal" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="measure mx-auto mt-8 text-fog">
            No promise on followers or revenue. Nobody controls those, so we
            don&rsquo;t sell them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
