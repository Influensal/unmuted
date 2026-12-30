import { MONTHLY_TILES } from "@/lib/offer";
import { Eyebrow, H2, em } from "../premium";

/* what a founder gets every month, in plain numbers, read straight from
   lib/offer.ts. On purpose: no dashboard, no follower or revenue numbers. */
export default function MonthlyOutput({ n }: { n: string }) {
  return (
    <section className="px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow n={n}>Every month</Eyebrow>
          <H2 className="mt-5">What you get, {em("in plain numbers.")}</H2>
          <p className="mt-6 max-w-[26rem] leading-relaxed" style={{ color: "var(--mute)" }}>
            No follower or revenue promises. Nobody controls those, so we don&rsquo;t sell them.
          </p>
        </div>
        <ul>
          {MONTHLY_TILES.map((t, i) => (
            <li
              key={t.label}
              data-reveal
              style={{ ["--d" as string]: `${i * 70}ms`, boxShadow: "inset 0 -1px 0 var(--line)" }}
              className="group grid grid-cols-[7.5rem_1fr] items-baseline gap-6 py-7 sm:grid-cols-[10rem_1fr]"
            >
              <span className="up-serif text-[2.4rem] transition-colors duration-500 group-hover:text-[color:var(--accent)] sm:text-[3rem]" style={{ lineHeight: 1 }}>
                {t.figure}
              </span>
              <span>
                <span className="block text-[1.15rem] font-medium first-letter:uppercase">{t.label}</span>
                <span className="mt-1 block first-letter:uppercase" style={{ color: "var(--mute)" }}>{t.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
