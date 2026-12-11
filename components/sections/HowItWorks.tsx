import Reveal from "../Reveal";
import { WEEK_STEPS, FOUNDER_TIME } from "@/lib/offer";

const MINUTES = FOUNDER_TIME.approvalMinutes;

/* the four steps of a normal week, from lib/offer.ts. "You record" is the
   one step that costs the founder time, so it gets the highlight. */
const STEPS = WEEK_STEPS.map((step, i) => ({ ...step, highlight: i === 1 }));

const SCHEDULE = [
  { day: "mon", label: "LinkedIn + X" },
  { day: "tue", label: "Short video on LinkedIn + X" },
  { day: "wed", label: "LinkedIn + X" },
  { day: "thu", label: "Short video on LinkedIn + X" },
  { day: "fri", label: "LinkedIn + X" },
];

function ApprovalChat() {
  return (
    <figure
      className="card-surface mx-auto mt-5 w-full overflow-hidden rounded-3xl text-left"
      aria-label={`Example of the ${MINUTES}-minute approval flow, and the week it unlocks`}
    >
      {/* window chrome — sells this as a screen, not just a chat log */}
      <figcaption className="mono-label flex items-center justify-between border-b border-white/5 px-5 py-4 text-steel sm:px-7">
        <span className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(244,244,242,0.14)" }} />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(244,244,242,0.14)" }} />
            <span className="h-2.5 w-2.5 rounded-full bg-signal" />
          </span>
          the approval flow
        </span>
        <span>mon 6:12 pm</span>
      </figcaption>

      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        {/* left — the number, not a fake screen: how little time this costs you */}
        <div className="flex flex-col justify-center gap-7 p-8 sm:p-10">
          <div>
            <p className="flex items-baseline gap-2.5">
              <span className="font-mono text-[3.2rem] font-medium leading-none text-paper">{MINUTES}</span>
              <span className="mono-label text-mist">minutes, start to finish</span>
            </p>
            <p className="mt-3 max-w-sm text-fog">
              You watch the batch once, tap approve, and it&rsquo;s live all
              week. Nothing else to do.
            </p>
          </div>

          {/* a plain timeline — three moments, building toward the payoff.
              Each dot sits in a fixed 20px slot so the big checkmark and the
              small dots share the same visual center, regardless of size. */}
          <div className="relative">
            <div
              className="absolute inset-x-0 top-2.5 h-px"
              style={{
                background:
                  "linear-gradient(90deg, rgba(232,93,17,0.15), #E85D11)",
              }}
            />
            <div className="relative flex justify-between">
              {[
                { t: "6:00 pm", l: "batch lands" },
                { t: "6:06 pm", l: "you scan it" },
                { t: `6:${String(MINUTES).padStart(2, "0")} pm`, l: "approved" },
              ].map((step, i) => {
                const isLast = i === 2;
                return (
                  <div key={step.l} className="flex flex-col items-center gap-2.5 text-center">
                    <span className="flex h-5 w-5 items-center justify-center">
                      {isLast ? (
                        <span
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-signal"
                          style={{ boxShadow: "0 0 16px rgba(232,93,17,0.75)" }}
                          aria-hidden="true"
                        >
                          <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="none">
                            <path
                              d="M2.5 8.5 6 12l7.5-8"
                              stroke="#0B0C0D"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      ) : (
                        <span
                          className="h-2.5 w-2.5 rounded-full bg-signal"
                          style={{ opacity: 0.35 + i * 0.3 }}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span className={`mono-label ${isLast ? "text-signal" : "text-steel"}`}>
                      {step.t}
                    </span>
                    <span className={`max-w-[80px] text-xs ${isLast ? "text-paper" : "text-fog"}`}>
                      {step.l}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* right — what that one approval actually unlocks */}
        <div className="border-t border-white/5 p-5 sm:p-8 lg:border-l lg:border-t-0">
          <p className="mono-label text-mist">this week, scheduled</p>
          <ul className="mt-4 space-y-3.5">
            {SCHEDULE.map((d) => (
              <li key={d.day} className="flex items-center gap-3 text-[0.95rem]">
                <span
                  className="animate-rec h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                  aria-hidden="true"
                />
                <span className="mono-label w-9 shrink-0 text-steel">{d.day}</span>
                <span className="text-fog">{d.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}

function StepCard({ s, i }: { s: (typeof STEPS)[number]; i: number }) {
  return (
    <Reveal as="li" delay={0.05 * i} y={14} className="relative h-full">
      <div
        className={`card-surface relative flex h-full flex-col rounded-3xl p-6 text-left sm:p-7 ${
          s.highlight ? "ring-1 ring-signal/40" : ""
        }`}
        style={
          s.highlight
            ? { boxShadow: "var(--glow-signal)" }
            : undefined
        }
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-sm font-medium ${
              s.highlight ? "text-[#0B0C0D]" : "text-paper"
            }`}
            style={
              s.highlight
                ? {
                    background: "linear-gradient(180deg, #F06A1D, #D95208)",
                    boxShadow:
                      "inset 0 1px 0 rgba(255,255,255,0.3), 0 0 28px rgba(232,93,17,0.5)",
                  }
                : {
                    background: "var(--surface-grad-2)",
                    boxShadow:
                      "inset 0 1px 0 rgba(255,255,255,0.07), 0 8px 20px rgba(0,0,0,0.4)",
                  }
            }
          >
            0{i + 1}
          </span>
          <p className={`mono-label ${s.highlight ? "text-signal" : "text-mist"}`}>
            {s.when}
          </p>
        </div>
        <h3 className="font-display mt-4 text-xl text-paper sm:text-[1.4rem]">
          {s.title}
        </h3>
        <p className="mt-2.5 text-[0.97rem] text-fog">{s.body}</p>
      </div>
      {/* connector to the next step — only bridges gaps within a row */}
      {i !== STEPS.length - 1 && (
        <span
          aria-hidden="true"
          className="absolute right-0 top-1/2 z-[3] hidden h-7 w-7 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full lg:flex"
          style={{
            background: "var(--surface-grad-2)",
            boxShadow: "var(--shadow-pill)",
            color: "#E85D11",
          }}
        >
          →
        </span>
      )}
    </Reveal>
  );
}

export default function HowItWorks() {
  return (
    <section id="how" className="ember-top grain relative scroll-mt-24 py-24 text-center sm:py-36">
      <div className="relative z-[2] mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">the weekly loop</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-4 max-w-3xl text-paper">
            One hour in.
            <br />A week of <span className="glow-word">content</span> out.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="measure mx-auto mt-6 text-lg text-fog">
            One recorded hour and a {MINUTES}-minute approval. Everything else
            is async, in one shared channel and by voice note.
          </p>
        </Reveal>

        {/* the loop: four steps, one row on desktop, with a small chip closing
            the cycle back to step one */}
        <ol className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <StepCard key={s.when} s={s} i={i} />
          ))}
        </ol>

        <Reveal delay={0.1}>
          <p className="mono-label mx-auto mt-8 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-mist" style={{ background: "rgba(255,255,255,0.04)" }}>
            <span aria-hidden="true" className="text-signal">↻</span>
            then it repeats, every week
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mono-label mt-16 text-mist">
            what &ldquo;you approve&rdquo; actually looks like
          </p>
          <ApprovalChat />
        </Reveal>

      </div>
    </section>
  );
}
