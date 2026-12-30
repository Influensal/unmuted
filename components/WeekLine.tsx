import { FOUNDER_TIME } from "@/lib/offer";

/* A founder's whole week as 168 fine lines, one per hour, with the time we need
   lit in gold: one recorded hour (Friday) and a short approval (Monday). */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const APPROVE = 9; // Monday, 9 am
const RECORD = 4 * 24 + 11; // Friday, 11 am
const STEP = 6;
const W = 168 * STEP;

export default function WeekLine() {
  return (
    <figure className="up-card mx-auto mt-14 max-w-[1000px] rounded-[28px] p-6 text-left sm:p-10">
      <svg viewBox={`0 0 ${W} 120`} preserveAspectRatio="none" className="h-24 w-full sm:h-32" role="img" aria-label={`Your week, one line per hour. One hour is for recording and ${FOUNDER_TIME.approvalMinutes} minutes are for approving.`}>
        {Array.from({ length: 168 }, (_, h) => {
          const x = h * STEP + STEP / 2;
          const midnight = h % 24 === 0;
          const top = h === RECORD ? 0 : midnight ? 34 : 52;
          return (
            <line key={h} x1={x} x2={x} y1={top} y2={120} vectorEffect="non-scaling-stroke" strokeWidth={h === RECORD ? 3 : 1} stroke={h === RECORD ? "var(--accent)" : midnight ? "var(--mute)" : "var(--line-strong)"} />
          );
        })}
        {/* the approval fills only its share of the hour */}
        <line x1={APPROVE * STEP + STEP / 2} x2={APPROVE * STEP + STEP / 2} y1={120 - (68 * FOUNDER_TIME.approvalMinutes) / 60} y2={120} vectorEffect="non-scaling-stroke" strokeWidth={3} stroke="var(--accent)" />
      </svg>
      <div className="mt-3 grid grid-cols-7 text-[0.8rem]" style={{ color: "var(--mute)" }} aria-hidden="true">
        {DAYS.map((d) => <span key={d}>{d}</span>)}
      </div>
      <figcaption className="mt-7 flex flex-col gap-2 text-[0.95rem] sm:flex-row sm:justify-between">
        <span>Every line is one hour of your week. <span style={{ color: "var(--accent)" }}>Gold is what we need from you.</span></span>
        <span style={{ color: "var(--mute)" }}>{`1 hour to record, ${FOUNDER_TIME.approvalMinutes} minutes to approve`}</span>
      </figcaption>
    </figure>
  );
}
