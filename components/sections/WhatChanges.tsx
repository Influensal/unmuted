import Link from "next/link";
import { Eyebrow, H2, em } from "../premium";

/* What the work is for, before how it works. Describes who looks a founder up
   and what they find. No results are promised here (see PROMISE in the FAQ). */
const WHO = [
  { who: "Buyers", what: "They look you up and find you explaining the exact problem they have." },
  { who: "Hires", what: "They hear how you think, and what you're building, before they reply." },
  { who: "Investors", what: "They see your progress every week, not only when you're raising." },
];

export default function WhatChanges({ n }: { n?: string }) {
  return (
    <section className="px-5 py-24 sm:py-36">
      <div className="mx-auto max-w-[1200px]">
        <div data-reveal className="max-w-[760px]">
          <Eyebrow n={n}>What changes for you</Eyebrow>
          <H2 className="mt-5">Known before {em("the first call.")}</H2>
        </div>
        <ul className="mt-14 grid md:grid-cols-3 md:gap-10 lg:gap-16">
          {WHO.map((w, i) => (
            <li
              key={w.who}
              data-reveal
              style={{ ["--d" as string]: `${i * 90}ms`, boxShadow: "inset 0 1px 0 var(--line-strong)" }}
              className="py-8 md:pb-0"
            >
              <h3 className="up-serif text-[2rem] sm:text-[2.4rem]" style={{ lineHeight: 1.05 }}>{w.who}</h3>
              <p className="mt-4 max-w-[24rem] text-[1.05rem] leading-relaxed" style={{ color: "var(--mute)" }}>{w.what}</p>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-10 text-[0.95rem] leading-relaxed md:mt-14" style={{ color: "var(--mute)" }}>
          We can&rsquo;t promise who will see a post.{" "}
          <Link href="/guides/is-founder-led-content-working" className="up-link underline underline-offset-4">Here&rsquo;s how to tell if it&rsquo;s working</Link>.
        </p>
      </div>
    </section>
  );
}
