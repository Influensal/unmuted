/* The header every inner page shares: eyebrow, H1 and a one-line answer.
   Rendered in the first HTML with no fade-in, so the H1 (the page's
   question) and its answer are what crawlers and readers see first. */
export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-36 text-center sm:pb-24 sm:pt-44">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(70% 55% at 50% 0%, var(--top-light), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[30%] h-[420px] w-[820px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)", filter: "blur(24px)" }}
      />
      <div className="relative mx-auto max-w-[860px]">
        <p className="text-[0.85rem] font-medium first-letter:uppercase" style={{ color: "var(--accent)" }}>
          {eyebrow}
        </p>
        <h1
          className="up-display mt-5 text-balance"
          style={{ fontSize: "clamp(2.5rem, 6.4vw, 5rem)", lineHeight: 1 }}
        >
          {title}
        </h1>
        {lede && (
          <p
            className="mx-auto mt-7 max-w-[40rem] text-balance text-[1.1rem] leading-relaxed sm:text-[1.2rem]"
            style={{ color: "var(--mute)" }}
          >
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
