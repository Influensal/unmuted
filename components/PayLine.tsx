import { PILOT, PLAN, usd } from "@/lib/offer";

/* what you pay and when, in order. Every figure is worked out from lib/offer.ts. */
const STEPS = [
  { when: "Today", amount: usd(PILOT.price), what: `The ${PILOT.weeks}-week pilot. Refunded if you wouldn't post the work.` },
  { when: "Day 14", amount: "You decide", what: "Stop here, or stay. Nothing is charged automatically.", decide: true },
  { when: "Month one", amount: usd(PLAN.monthlyPrice - PILOT.price), what: `${usd(PLAN.monthlyPrice)}, with your ${usd(PILOT.price)} taken off.` },
  { when: "Months two and three", amount: usd(PLAN.monthlyPrice), what: `Each month. After that, ${PLAN.afterTerm} with ${PLAN.noticeDays} days' notice.` },
];

export default function PayLine() {
  return (
    <section className="px-5 pb-20 sm:pb-28" aria-label="What you pay, and when">
      <ol className="up-card mx-auto grid max-w-[1200px] overflow-hidden rounded-[28px] sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <li key={s.when} className="p-7 sm:p-9" style={{ boxShadow: "inset -1px -1px 0 var(--line)", background: s.decide ? "var(--accent-soft)" : undefined }}>
            <p className="flex items-center gap-2.5 text-[0.85rem]" style={{ color: s.decide ? "var(--accent)" : "var(--mute)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.decide ? "var(--accent)" : "var(--line-strong)" }} />
              {s.when}
            </p>
            <p className={`${s.decide ? "up-serif" : "up-display"} mt-5 text-[2.1rem]`} style={{ lineHeight: 1.1 }}>{s.amount}</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--mute)" }}>{s.what}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
