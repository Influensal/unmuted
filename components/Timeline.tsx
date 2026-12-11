/* A vertical timeline: a glowing rail on the left, one dot per moment, and
   a soft card for each step. Used for the pilot's 14 days and the example
   week on /how-it-works. Server-rendered, no fade-in: the content is the
   point of these pages.

   `accent` marks the steps that matter most (an orange dot with a glow);
   the rest get a quieter dot. No borders anywhere, per the design system. */
export type TimelineItem = { label: string; title?: string; body: string; accent?: boolean };

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative mx-auto max-w-[760px] text-left">
      {/* the rail */}
      <span
        aria-hidden="true"
        className="absolute bottom-8 left-[15px] top-8 w-[2px] rounded-full sm:left-[19px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(232,93,17,0.9), rgba(232,93,17,0.35) 60%, rgba(232,93,17,0.08))",
        }}
      />
      {items.map((it, i) => (
        <li key={`${it.label}-${i}`} className="relative flex gap-5 pb-4 last:pb-0 sm:gap-7">
          {/* the dot, in a fixed slot so every marker shares one centre line */}
          <span className="relative z-[1] mt-6 flex h-8 w-8 shrink-0 items-center justify-center sm:h-10 sm:w-10">
            {it.accent ? (
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-[0.72rem] font-medium text-[#0B0C0D] sm:h-10 sm:w-10 sm:text-xs"
                style={{
                  background: "linear-gradient(180deg, #F06A1D, #D95208)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3), 0 0 24px rgba(232,93,17,0.55)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            ) : (
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-[0.72rem] font-medium text-paper sm:h-10 sm:w-10 sm:text-xs"
                style={{
                  background: "var(--surface-grad-2)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07), 0 8px 20px rgba(0,0,0,0.4)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
          </span>

          <div className="card-surface min-w-0 flex-1 rounded-2xl px-5 py-5 sm:px-7 sm:py-6">
            <p className={`mono-label ${it.accent ? "text-signal" : "text-mist"}`}>{it.label}</p>
            {it.title && <p className="font-display mt-2 text-lg text-paper sm:text-xl">{it.title}</p>}
            <p className={`${it.title ? "mt-1.5 text-fog" : "mt-2 text-paper"} leading-relaxed`}>{it.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
