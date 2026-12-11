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
    <section className="ember-glow grain vignette relative overflow-hidden pb-14 pt-28 text-center sm:pb-20 sm:pt-40">
      <div className="relative z-[2] mx-auto max-w-3xl px-5 sm:px-8">
        <p className="mono-label text-signal">{eyebrow}</p>
        <h1
          className="font-display mt-5 text-balance text-paper"
          style={{ fontSize: "clamp(2.1rem, 5.4vw, 4.2rem)", lineHeight: 1.06 }}
        >
          {title}
        </h1>
        {lede && (
          <p className="measure mx-auto mt-6 text-balance text-lg text-fog sm:text-xl">
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
