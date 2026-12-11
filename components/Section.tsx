import Reveal from "./Reveal";

/* The one frame every homepage section (and inner-page block) goes through,
   so the whole site shares a rhythm:

   - the same vertical padding, top AND bottom, on every section
   - the same header: mono eyebrow, one H2, an optional one-line lede
   - the same gap between header and content
   - one content width: 760px ("narrow"), or 1080px ("wide") only for rows
     of video
   - two tones only: "plain" (the page ground) and "glow" (the same ground
     with the ember bleeding from the top). Sections alternate tones so
     neighbours separate by light, not by lines. */
export const PANEL_STYLE: React.CSSProperties = {
  background: "var(--surface-grad)",
  boxShadow: "var(--card-shadow)",
};

export default function Section({
  id,
  eyebrow,
  title,
  lede,
  width = "narrow",
  tone = "plain",
  children,
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  width?: "narrow" | "wide";
  tone?: "plain" | "glow";
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 py-24 text-center sm:py-32 ${
        tone === "glow" ? "ember-top grain" : "bg-ink"
      }`}
    >
      <div className="relative z-[2] mx-auto max-w-[760px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 text-paper">{title}</h2>
        </Reveal>
        {lede && (
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-[34rem] text-lg text-fog sm:text-xl">{lede}</p>
          </Reveal>
        )}
      </div>
      <div
        className={`relative z-[2] mx-auto mt-14 px-5 sm:mt-16 sm:px-8 ${
          width === "wide" ? "max-w-[1080px]" : "max-w-[760px]"
        }`}
      >
        {children}
      </div>
    </section>
  );
}
