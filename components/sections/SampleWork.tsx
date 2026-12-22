import { SAMPLE_WORK } from "@/data/sample";
import { Eyebrow, H2, em } from "../premium";
import SampleTabs from "../SampleTabs";

/* one rough answer in, a week of pieces out. An example, and labelled as one. */
export default function SampleWork({ n }: { n: string }) {
  return (
    <section id="sample" className="scroll-mt-24 px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto max-w-[1200px]">
        <div data-reveal className="max-w-[760px]">
          <Eyebrow n={n}>How it&rsquo;s made</Eyebrow>
          <H2 className="mt-5">You ramble for a minute. {em("We make it land.")}</H2>
        </div>
        <figure data-reveal className="up-card mt-14 grid overflow-hidden rounded-[28px] lg:grid-cols-[1fr_1.2fr]">
          <div className="p-7 sm:p-12" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
            <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>What you say</p>
            <p className="mt-5 font-medium">{SAMPLE_WORK.question}</p>
            <p className="up-serif mt-5 text-[1.3rem] sm:text-[1.5rem]" style={{ lineHeight: 1.4, color: "var(--fg-2)" }}>
              &ldquo;{SAMPLE_WORK.answer}&rdquo;
            </p>
          </div>
          <div className="p-7 sm:p-12" style={{ boxShadow: "inset 1px 0 0 var(--line)" }}>
            <SampleTabs />
          </div>
          <figcaption className="px-7 py-5 text-[0.85rem] sm:px-12 lg:col-span-2" style={{ color: "var(--mute)", boxShadow: "inset 0 1px 0 var(--line)" }}>
            <span style={{ color: "var(--accent)" }}>{SAMPLE_WORK.label}</span> {SAMPLE_WORK.who}.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
