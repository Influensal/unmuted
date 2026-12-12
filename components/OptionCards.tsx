import type { Option } from "@/data/compare";

/* Side-by-side option cards: the readable way to compare two or three ways
   of getting content done. Unmuted Studio's card is lit gold; the others
   are plain. Each fact has a small label, so the cards line up
   row by row without a table or a single hairline. */
const ROWS: { label: string; key: "cost" | "founderTime" | "output" | "bestFor" }[] = [
  { label: "cost", key: "cost" },
  { label: "your time", key: "founderTime" },
  { label: "what you get", key: "output" },
  { label: "best for", key: "bestFor" },
];

export default function OptionCards({
  options,
  rows = ["cost", "founderTime", "output"],
}: {
  options: Option[];
  rows?: Array<(typeof ROWS)[number]["key"]>;
}) {
  const shown = ROWS.filter((r) => rows.includes(r.key));

  return (
    <ul className="mx-auto max-w-[760px] space-y-5 text-left">
      {options.map((o) => {
        const us = o.key === "unmuted";
        return (
          <li
            key={o.key}
            className={`${us ? "" : "up-card "}relative rounded-[28px] p-7 sm:p-10`}
            style={
              us
                ? {
                    background: "radial-gradient(120% 80% at 50% 0%, var(--accent-soft), transparent 60%), linear-gradient(180deg, var(--plan-a), var(--plan-b))",
                    boxShadow: "inset 0 0 0 1px var(--accent-line)",
                  }
                : undefined
            }
          >
            <p className="text-[0.85rem]" style={{ color: us ? "var(--accent)" : "var(--mute)" }}>{us ? "Us" : "The alternative"}</p>
            <h3 className="up-display mt-3 text-[1.8rem]">{o.name}</h3>
            <dl className="mt-6 space-y-4">
              {shown.map((r) => (
                <div key={r.key} className="sm:flex sm:gap-6">
                  <dt className="shrink-0 pt-1 text-[0.85rem] first-letter:uppercase sm:w-32" style={{ color: "var(--mute)" }}>{r.label}</dt>
                  <dd className="mt-1.5 leading-relaxed sm:mt-0" style={us ? undefined : { color: "var(--fg-2)" }}>{o[r.key]}</dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}
