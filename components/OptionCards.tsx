import type { Option } from "@/data/compare";

/* Side-by-side option cards: the readable way to compare two or three ways
   of getting content done. Unmuted Studio's card is lit orange; the others
   are plain solids. Each fact has a small mono label, so the cards line up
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
            className="relative rounded-3xl p-7 sm:p-9"
            style={
              us
                ? {
                    background:
                      "radial-gradient(120% 80% at 50% -10%, rgba(232,93,17,0.2), rgba(232,93,17,0.04) 60%, transparent), var(--surface-grad-2)",
                    boxShadow: "var(--card-shadow), var(--glow-signal)",
                  }
                : { background: "var(--surface-grad)", boxShadow: "var(--card-shadow)" }
            }
          >
            <p className={`mono-label ${us ? "text-signal" : "text-mist"}`}>{us ? "us" : "the alternative"}</p>
            <h3 className="font-display mt-3 text-2xl text-paper">{o.name}</h3>
            <dl className="mt-6 space-y-4">
              {shown.map((r) => (
                <div key={r.key} className="sm:flex sm:gap-6">
                  <dt className="mono-label shrink-0 pt-1 text-steel sm:w-32">{r.label}</dt>
                  <dd className={`mt-1.5 leading-relaxed sm:mt-0 ${us ? "text-paper" : "text-fog"}`}>{o[r.key]}</dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}
