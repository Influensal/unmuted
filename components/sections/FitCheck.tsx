import Reveal from "../Reveal";

const FOR = [
  "you raised pre-seed, seed or Series A in the last 12 months",
  "you sell to businesses, and your buyers are on LinkedIn or X",
  "you're hiring and want candidates who already know you",
  "you can give one hour a week on camera",
];

const NOT = [
  "you haven't launched and have nothing to show",
  "you won't go on camera",
  "you want an AI avatar or made-up stories",
  "you care more about follower counts than pipeline",
];

export default function FitCheck() {
  return (
    <section className="bg-ink pb-24 text-center sm:pb-36">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">fit check</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mt-4 text-paper">
            Built for founders who just raised.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.1} className="flex">
            <div
              className="flex w-full flex-col items-center rounded-3xl p-8 sm:p-10"
              style={{
                background:
                  "radial-gradient(120% 130% at 50% -30%, rgba(67,165,108,0.14), transparent 60%), var(--surface-grad)",
                boxShadow: "var(--card-shadow)",
              }}
            >
              <p className="mono-label text-positive">this is for you if</p>
              <ul className="mt-6 space-y-4">
                {FOR.map((f) => (
                  <li
                    key={f}
                    className="group -mx-1 flex items-center justify-center gap-3 rounded-xl px-3 py-2 text-lg text-paper transition-colors duration-200 hover:bg-white/[0.05]"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4 shrink-0 text-positive transition-transform duration-200 group-hover:scale-125"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 8.5 6 12l7.5-8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.16} className="flex">
            <div className="card-surface flex w-full flex-col items-center rounded-3xl p-8 sm:p-10">
              <p className="mono-label text-steel">not yet, if</p>
              <ul className="mt-6 space-y-4">
                {NOT.map((f) => (
                  <li
                    key={f}
                    className="group -mx-1 flex items-center justify-center gap-3 rounded-xl px-3 py-2 text-lg text-mist transition-colors duration-200 hover:bg-white/[0.04]"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4 shrink-0 text-steel transition-transform duration-200 group-hover:scale-125"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="m3 3 10 10M13 3 3 13"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
