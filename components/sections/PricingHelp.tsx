import Reveal from "../Reveal";

const INCLUDED = [
  "built from your own recorded words, not a house style",
  "one hour of recording, one Sunday a week",
  "an 8-minute weekly approval, nothing ships unseen",
  "published across every channel for you",
  "a monthly results report",
];

const PICKER = [
  {
    name: "Signal",
    when: "you want to start showing up while your raise is still news",
    detail:
      "Video plus LinkedIn and X, published every week. The smallest way to hear your own voice working before going further.",
  },
  {
    name: "Engine",
    when: "you're selling and hiring at the same time",
    detail:
      "Adds the newsletter and daily engagement, the two things that turn one-off posts into a growing audience.",
  },
  {
    name: "Broadcast",
    when: "you're heading into your Series A",
    detail:
      "Everything in Engine, plus long-form pieces, podcast bookings, and a dedicated senior strategist running the whole channel with you.",
  },
];

export default function PricingHelp() {
  return (
    <section className="bg-ink py-24 text-center sm:py-36">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* what every tier shares, regardless of plan */}
        <Reveal>
          <p className="mono-label text-signal">every plan, no exceptions</p>
        </Reveal>
        <Reveal delay={0.06}>
          <ul className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-[0.95rem] text-fog"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 shrink-0 text-signal"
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
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* which tier to pick, in plain language, not just a feature diff */}
        <Reveal delay={0.1}>
          <h2 className="font-display text-section mx-auto mt-24 max-w-2xl text-paper">
            Not sure which one is you?
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
          {PICKER.map((p, i) => (
            <Reveal key={p.name} delay={0.1 + i * 0.07} className="flex">
              <div className="card-surface flex w-full flex-col rounded-3xl p-7 sm:p-8">
                <p className="mono-label text-signal">{p.name.toLowerCase()}</p>
                <h3 className="font-display mt-2 text-lg text-paper">
                  Best if {p.when}
                </h3>
                <p className="mt-3 text-[0.95rem] text-fog">{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
