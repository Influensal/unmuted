import Reveal from "../Reveal";
import { WEEK_STEPS, FOUNDER_TIME } from "@/lib/offer";

/* Your week, top to bottom on one vertical rail. The two steps that need the
   founder are lit orange; the two we do are quiet. One short line each. */
export default function HowItWorks() {
  return (
    <section id="how" className="ember-top grain relative scroll-mt-24 py-24 text-center sm:py-36">
      <div className="relative z-[2] mx-auto max-w-[760px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">your week</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-4 text-paper">
            How does my <span className="glow-word">week</span> work?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-fog sm:text-xl">
            Two steps need you. We handle the rest.
          </p>
        </Reveal>

        <ol className="relative mx-auto mt-16 max-w-[560px] text-left sm:mt-20">
          {/* the rail */}
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-[23px] top-6 w-[2px] rounded-full sm:left-[27px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(232,93,17,0.2), #E85D11 30%, #E85D11 70%, rgba(232,93,17,0.2))",
            }}
          />

          {WEEK_STEPS.map((s, i) => {
            const you = s.who === "you";
            return (
              <Reveal
                as="li"
                key={s.title}
                delay={0.08 * i}
                y={14}
                className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8"
              >
                <span
                  className={`relative z-[1] flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono text-sm font-medium sm:h-14 sm:w-14 ${
                    you ? "text-[#0B0C0D]" : "text-paper"
                  }`}
                  style={
                    you
                      ? {
                          background: "linear-gradient(180deg, #F06A1D, #D95208)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3), 0 0 32px rgba(232,93,17,0.6)",
                        }
                      : {
                          background: "var(--surface-grad-2)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 10px 24px rgba(0,0,0,0.45)",
                        }
                  }
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="pt-1 sm:pt-2">
                  <p className={`mono-label ${you ? "text-signal" : "text-mist"}`}>
                    {`${s.when} · ${you ? "you" : "us"}`}
                  </p>
                  <h3 className="font-display mt-2.5 text-2xl text-paper sm:text-[2rem]">{s.title}</h3>
                  <p className="mt-2 text-lg text-fog">{s.short}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={0.1}>
          <p className="mt-16 text-lg text-fog sm:mt-20">
            <span className="font-mono text-2xl font-medium text-signal">~70</span>{" "}
            minutes of your week. <span aria-hidden="true" className="text-signal">↻</span> Repeats every week.
          </p>
        </Reveal>
        <p className="sr-only">{`About 70 minutes a week: one recorded hour and a ${FOUNDER_TIME.approvalMinutes}-minute approval.`}</p>
      </div>
    </section>
  );
}
