import { Eyebrow, H2, em } from "../premium";
import { WEEK_STEPS, FOUNDER_TIME } from "@/lib/offer";

const MINUTES = FOUNDER_TIME.approvalMinutes;

const SCHEDULE = [
  { day: "Mon", label: "LinkedIn + X" },
  { day: "Tue", label: "Short video on LinkedIn + X" },
  { day: "Wed", label: "LinkedIn + X" },
  { day: "Thu", label: "Short video on LinkedIn + X" },
  { day: "Fri", label: "LinkedIn + X" },
];

/* what "you approve" looks like: how little time it costs, and what it unlocks */
function ApprovalFlow() {
  return (
    <figure
      data-reveal
      className="up-card mt-6 grid overflow-hidden rounded-[28px] lg:grid-cols-[1.1fr_1fr]"
      aria-label={`The ${MINUTES}-minute approval, and the week it unlocks`}
    >
      <div className="p-8 sm:p-12">
        <p className="text-[0.85rem]" style={{ color: "var(--accent)" }}>What “you approve” looks like</p>
        <p className="mt-5 flex items-baseline gap-3">
          <span className="up-display text-[4rem] sm:text-[5rem]" style={{ lineHeight: 1 }}>{MINUTES}</span>
          <span style={{ color: "var(--mute)" }}>minutes, start to finish</span>
        </p>
        <p className="mt-5 max-w-sm leading-relaxed" style={{ color: "var(--mute)" }}>
          You watch the batch once, tap approve, and it’s live all week. Nothing else to do.
        </p>
      </div>
      <div className="p-8 sm:p-12" style={{ boxShadow: "inset 1px 0 0 var(--line)" }}>
        <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>This week, scheduled</p>
        <ul className="mt-5">
          {SCHEDULE.map((d) => (
            <li key={d.day} className="flex items-center gap-4 py-3.5" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
              <span className="w-10 shrink-0 text-[0.85rem]" style={{ color: "var(--accent)" }}>{d.day}</span>
              <span>{d.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

/* `full` adds the approval flow, for /how-it-works */
export default function HowItWorks({ full = false, n = "01" }: { full?: boolean; n?: string }) {
  return (
    <section id="how" className="scroll-mt-24 px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto max-w-[1200px]">
        <div data-reveal className="max-w-[760px]">
          <Eyebrow n={n}>How your week works</Eyebrow>
          <H2 className="mt-5">
            Two steps need you.
            <br />
            {em("We do the rest.")}
          </H2>
        </div>

        <ol data-reveal className="up-card mt-16 grid overflow-hidden rounded-[28px] sm:grid-cols-2 lg:grid-cols-4">
          {WEEK_STEPS.map((s, i) => (
            <li key={s.title} className="relative flex flex-col p-7 pb-9 sm:p-8 sm:pb-10" style={{ boxShadow: "inset -1px -1px 0 var(--line)" }}>
              <div className="flex items-center justify-between">
                <span className="up-serif text-[2rem]" style={{ color: "var(--mute)" }}>{String(i + 1).padStart(2, "0")}</span>
                <span
                  className="rounded-full px-2.5 py-1 text-[0.72rem] font-medium uppercase tracking-[0.1em]"
                  style={s.who === "you" ? { background: "var(--you-bg)", color: "var(--you-fg)" } : { background: "var(--ghost)", color: "var(--mute)" }}
                >
                  {s.who === "you" ? "You" : "Us"}
                </span>
              </div>
              <div className="pt-14">
                <p className="text-[0.82rem] first-letter:uppercase" style={{ color: "var(--mute)" }}>{s.when}</p>
                <h3 className="up-display mt-2 text-[1.5rem]" style={{ lineHeight: 1.1 }}>{s.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--mute)" }}>{s.short}</p>
              </div>
            </li>
          ))}
        </ol>

        {full && <ApprovalFlow />}
      </div>
    </section>
  );
}
