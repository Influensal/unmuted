import { Eyebrow, H2, em } from "../premium";

const FOR = [
  "You're in a YC batch, or raised in the last 12 months",
  "Your buyers, hires or investors are on LinkedIn or X",
  "You want people to know you before the first call",
  "You can give one hour a week on camera",
];

const NOT = [
  "You haven't launched and have nothing to show",
  "You won't go on camera",
  "You want an AI avatar or made-up stories",
  "You care more about follower counts than buyers and hires",
];

function List({ items, yes }: { items: string[]; yes: boolean }) {
  return (
    <ul className="mt-7 grid gap-4">
      {items.map((t) => (
        <li key={t} className="flex gap-3.5 leading-snug">
          <span
            className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full"
            style={
              yes
                ? { background: "var(--accent-soft)", color: "var(--accent)", boxShadow: "inset 0 0 0 1px var(--accent-line)" }
                : { background: "var(--ghost)", color: "var(--mute)" }
            }
          >
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
              <path
                d={yes ? "m3.5 8.5 3 3 6-7" : "M4.5 4.5l7 7M11.5 4.5l-7 7"}
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span style={yes ? undefined : { color: "var(--mute)" }}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function FitCheck({ n }: { n?: string }) {
  return (
    <section className="px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto max-w-[1200px]">
        <div data-reveal className="max-w-[760px]">
          <Eyebrow n={n}>Fit check</Eyebrow>
          <H2 className="mt-5">Is this {em("for you?")}</H2>
        </div>
        <div data-reveal className="up-card mt-14 grid overflow-hidden rounded-[28px] md:grid-cols-2">
          <div className="p-8 sm:p-12">
            <p className="text-[0.85rem]" style={{ color: "var(--accent)" }}>This is for you if</p>
            <List items={FOR} yes />
          </div>
          <div className="p-8 sm:p-12" style={{ boxShadow: "inset 1px 0 0 var(--line)" }}>
            <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>Not yet, if</p>
            <List items={NOT} yes={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
