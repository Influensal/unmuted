/* A vertical timeline: a fine rail on the left, a numbered marker per
   moment, and one quiet card per step. Used for the pilot's 14 days and
   the example week on /how-it-works. Server-rendered, no fade-in: the
   content is the point of these pages.

   `accent` marks the steps that matter most (gold marker); the rest are
   plain. */
export type TimelineItem = { label: string; title?: string; body: string; accent?: boolean };

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative mx-auto max-w-[760px] text-left">
      <span
        aria-hidden="true"
        className="absolute bottom-10 left-[19px] top-10 w-px sm:left-[23px]"
        style={{ background: "linear-gradient(180deg, var(--accent-line), var(--line) 70%, transparent)" }}
      />
      {items.map((it, i) => (
        <li key={`${it.label}-${i}`} className="relative flex gap-5 pb-4 last:pb-0 sm:gap-7">
          <span className="relative z-[1] mt-6 flex h-10 w-10 shrink-0 items-center justify-center sm:h-12 sm:w-12">
            <span
              className="up-serif grid h-10 w-10 place-items-center rounded-full text-[1.05rem] sm:h-12 sm:w-12 sm:text-[1.2rem]"
              style={
                it.accent
                  ? { background: "var(--bg)", color: "var(--accent)", boxShadow: "inset 0 0 0 1px var(--accent-line)" }
                  : { background: "var(--bg)", color: "var(--mute)", boxShadow: "inset 0 0 0 1px var(--line-strong)" }
              }
            >
              {i + 1}
            </span>
          </span>

          <div className="up-card min-w-0 flex-1 rounded-[22px] px-6 py-5 sm:px-8 sm:py-6">
            <p className="text-[0.85rem]" style={{ color: it.accent ? "var(--accent)" : "var(--mute)" }}>
              {it.label}
            </p>
            {it.title && <p className="up-display mt-2 text-lg sm:text-xl">{it.title}</p>}
            <p className="mt-2 leading-relaxed" style={{ color: it.title ? "var(--mute)" : "var(--fg)" }}>
              {it.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
