import Reveal from "../Reveal";
import { KEY_DATE } from "@/lib/offer";

/* seeded so heights are stable across renders. The bars start tall and
   decay to almost nothing: the attention a raise brings, fading out. */
function seededBars(seed: number, count: number) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, (_, i) => {
    const decay = 1 - (i / count) * 0.88;
    return Math.max(3, Math.round((4 + rand() * 22) * decay));
  });
}

function FadingWaveform() {
  const bars = seededBars(7, 48);
  return (
    <svg
      viewBox="0 0 288 28"
      className="mx-auto mt-10 h-6 w-full max-w-sm sm:max-w-md"
      aria-hidden="true"
    >
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 6}
          y={14 - h / 2}
          width="2.5"
          height={h}
          rx="1.25"
          fill="#0B0C0D"
          opacity={0.16 + (1 - i / bars.length) * 0.2}
        />
      ))}
    </svg>
  );
}

const WINDOW_CARDS = [
  {
    title: "Buyers.",
    body: "Buyers who've watched you for a month show up to the first call half-sold.",
  },
  {
    title: "Hires.",
    body: "Your first hires choose between founders. They pick the one they already know.",
  },
  {
    title: "Next round.",
    body: "Your next round starts before you send the deck. Investors who follow you are already warm.",
  },
];

export default function Problem() {
  return (
    <section
      className="px-5 py-28 text-center sm:px-8 sm:py-44"
      style={{
        background:
          "radial-gradient(90% 120% at 50% -20%, #F06A1D 0%, #E85D11 55%, #D14F07 100%)",
        boxShadow: "inset 0 -40px 120px rgba(0,0,0,0.18)",
      }}
    >
      <div className="mx-auto max-w-5xl text-[#0B0C0D]">
        <Reveal>
          <p className="mono-label opacity-70">the window</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-6 max-w-4xl text-balance">
            Your batch and your raise buy you a few weeks of attention.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <FadingWaveform />
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mx-auto mt-10 max-w-2xl text-lg font-medium leading-relaxed opacity-80 sm:text-xl">
            Demo Day and your announcement put your name in front of buyers,
            hires and investors. Then the feed moves on. The founders who keep
            showing up get the warmer calls.
          </p>
        </Reveal>

        {/* three cards, with room around them: wide gaps and generous inner
            padding keep them from crowding the paragraph above */}
        <div className="mx-auto mt-20 grid max-w-5xl gap-6 text-left sm:mt-24 md:grid-cols-3 md:gap-8">
          {WINDOW_CARDS.map((c, i) => (
            <Reveal key={c.title} delay={0.1 + i * 0.07} className="flex">
              <div
                className="flex w-full flex-col rounded-3xl p-8 sm:p-9"
                style={{
                  background: "rgba(11,12,13,0.1)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.22), 0 18px 40px rgba(120,40,0,0.18)",
                }}
              >
                <h3 className="font-display text-2xl">{c.title}</h3>
                <p className="mt-3 text-[1.02rem] font-medium leading-relaxed opacity-80">
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mono-label mt-16 opacity-80">
            {`${KEY_DATE.label} is ${KEY_DATE.display}`}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
