import Reveal from "../Reveal";
import Section, { PANEL_STYLE } from "../Section";

const FOR = [
  "you're in a YC batch, or just raised after Demo Day",
  "your buyers, hires or investors are on LinkedIn or X",
  "you want to be known before Demo Day and after the raise",
  "you can give one hour a week on camera",
];

const NOT = [
  "you haven't launched and have nothing to show",
  "you won't go on camera",
  "you want an AI avatar or made-up stories",
  "you want follower counts more than buyers and hires",
];

const TICK = "M2.5 8.5 6 12l7.5-8";
const CROSS = "m3 3 10 10M13 3 3 13";

function List({ items, yes }: { items: string[]; yes: boolean }) {
  return (
    <ul className="mt-5 space-y-4">
      {items.map((f) => (
        <li key={f} className={`flex items-start gap-4 text-lg ${yes ? "text-paper" : "text-mist"}`}>
          <svg
            viewBox="0 0 16 16"
            className={`mt-[0.4em] h-4 w-4 shrink-0 ${yes ? "text-signal" : "text-steel"}`}
            fill="none"
            aria-hidden="true"
          >
            <path d={yes ? TICK : CROSS} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {f}
        </li>
      ))}
    </ul>
  );
}

/* one panel, read top to bottom: who it's for, then who it isn't for yet */
export default function FitCheck() {
  return (
    <Section tone="glow" eyebrow="fit check" title="Is this for you?">
      <Reveal>
        <div className="rounded-[2rem] p-8 text-left sm:p-12" style={PANEL_STYLE}>
          <p className="mono-label text-signal">this is for you if</p>
          <List items={FOR} yes />
          <p className="mono-label mt-12 text-steel">not yet, if</p>
          <List items={NOT} yes={false} />
        </div>
      </Reveal>
    </Section>
  );
}
