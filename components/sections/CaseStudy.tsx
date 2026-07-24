import Reveal from "../Reveal";
import CountUp from "../CountUp";

/* illustrative case — real client story lands here at launch */
const METRICS = [
  { value: 4, suffix: "×", label: "more inbound demos" },
  { value: 18, suffix: "k", label: "new followers in 90 days" },
  { value: 11, suffix: "", label: "investor & hiring conversations" },
];

export default function CaseStudy() {
  return (
    <section id="results" className="scroll-mt-24 bg-ink py-20 text-center sm:py-36">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">§04 / case study</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 max-w-3xl text-paper">
            From invisible to <span className="glow-word">inbound</span> in 90
            days.
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="card-surface mt-16 grid overflow-hidden rounded-[28px] lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-9 sm:p-14">
              <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 pb-8">
                {[
                  { k: "founder", v: "Maya K." },
                  { k: "company", v: "B2B SaaS · Series A" },
                  { k: "batch", v: "YC W25" },
                ].map((m) => (
                  <div key={m.k}>
                    <p className="mono-label text-mist">{m.k}</p>
                    <p className="mt-1.5 font-semibold text-paper">{m.v}</p>
                  </div>
                ))}
              </div>
              {[
                {
                  h: "The problem",
                  b: "Great product, invisible founder. Competitors with louder founders were winning deals they should have lost.",
                },
                {
                  h: "What we did",
                  b: "One hour of recording each Sunday became 20+ videos, daily LinkedIn and X, and a newsletter funnel, all in the founder's real voice, approved in minutes each week.",
                },
                {
                  h: "The result",
                  b: "Within 90 days, prospects were showing up to sales calls already sold. They'd quote the videos back on the call.",
                },
              ].map((block) => (
                <div key={block.h} className="mt-8">
                  <h3 className="font-display text-xl text-paper">
                    {block.h}
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-xl leading-relaxed text-fog">
                    {block.b}
                  </p>
                </div>
              ))}
            </div>
            <div
              className="flex flex-col items-center justify-center gap-12 p-9 sm:p-14"
              style={{
                background:
                  "radial-gradient(90% 70% at 50% 115%, rgba(232,93,17,0.18), transparent 70%), #0B0C0D",
              }}
            >
              {METRICS.map((m) => (
                <div key={m.label}>
                  <p
                    className="font-mono text-[3.4rem] font-medium leading-none text-[#F4F4F2]"
                    style={{ textShadow: "0 0 40px rgba(232,93,17,0.3)" }}
                  >
                    <CountUp value={m.value} suffix={m.suffix} duration={1.2} />
                  </p>
                  <p className="mono-label mt-3 text-[#7D828A]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mono-label mt-8 text-steel">
            illustrative case, a real client story lands here at launch
          </p>
        </Reveal>
      </div>
    </section>
  );
}
