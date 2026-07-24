import Reveal from "../Reveal";

/* seeded so heights are stable across renders — same generator Work.tsx's
   Waveform uses, but rendered frozen and muted instead of lit: a literal
   flatlined signal sitting quietly behind "you've been on mute." */
function seededBars(seed: number, count: number) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, () => 4 + Math.round(rand() * 22));
}

function FlatWaveform() {
  const bars = seededBars(7, 48);
  return (
    <svg
      viewBox="0 0 288 28"
      className="mx-auto mt-7 h-6 w-full max-w-sm sm:max-w-md"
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
          opacity={0.16}
        />
      ))}
    </svg>
  );
}

export default function Problem() {
  return (
    <section
      className="px-5 py-24 text-center sm:px-8 sm:py-44"
      style={{
        background:
          "radial-gradient(90% 120% at 50% -20%, #F06A1D 0%, #E85D11 55%, #D14F07 100%)",
        boxShadow: "inset 0 -40px 120px rgba(0,0,0,0.18)",
      }}
    >
      <div className="mx-auto max-w-3xl text-[#0B0C0D]">
        <Reveal>
          <p className="mono-label opacity-70">§02 / the problem</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-hero mt-5">
            You&rsquo;ve been on mute since you founded the company.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <FlatWaveform />
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mx-auto mt-8 max-w-xl text-xl font-medium leading-relaxed opacity-80">
            The founders winning your category aren&rsquo;t smarter than you.
            They&rsquo;re just visible. Every week you stay heads-down,
            they&rsquo;re in the feed, in front of the exact buyers,
            investors, and hires you&rsquo;re both fighting for.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
