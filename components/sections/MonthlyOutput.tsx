import Reveal from "../Reveal";
import Section, { PANEL_STYLE } from "../Section";
import { MONTHLY_TILES } from "@/lib/offer";

/* What a founder gets every month: one panel, one row per item. The figure
   sits large on the left, the plain words on the right. No lines, no
   follower or revenue numbers. */
export default function MonthlyOutput() {
  return (
    <Section
      eyebrow="every month"
      title="What do I get each month?"
      lede="No promise on followers or revenue. Nobody controls those, so we don't sell them."
    >
      <Reveal>
        <ul className="rounded-[2rem] px-6 py-4 text-left sm:px-12 sm:py-8" style={PANEL_STYLE}>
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
    </Section>
  );
}
