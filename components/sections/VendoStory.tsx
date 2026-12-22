import type { ReactNode } from "react";
import ClientStory from "./ClientStory";
import { Eyebrow, H2, Section, em } from "../premium";
import { BEFORE_AFTER, POSTS, PROBLEM, QUOTE, SAMPLE, STATS, STEPS } from "@/data/vendo";

/* the full Vendo case study (data/vendo.ts). app/work/vendo decides when it shows. */

function Tag({ children = "Sample" }: { children?: ReactNode }) {
  if (!SAMPLE) return null;
  return (
    <span className="inline-block rounded-full px-2.5 py-0.5 text-[0.72rem] font-medium" style={{ background: "var(--accent-soft)", color: "var(--accent)", boxShadow: "inset 0 0 0 1px var(--accent-line)" }}>
      {children}
    </span>
  );
}

const mute = { color: "var(--mute)" };

export default function VendoStory() {
  return (
    <>
      <section className="px-5">
        <div className="mx-auto max-w-[1200px]">
          {SAMPLE && (
            <p className="mb-6 rounded-[16px] px-5 py-4 text-center text-[0.92rem]" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
              Dev only. Every number, date and post marked Sample is made up. Yousef&rsquo;s video and the text screenshots are real.
            </p>
          )}
          <dl className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="up-card flex flex-col-reverse justify-end gap-3 rounded-[24px] p-6 sm:p-8">
                <dt className="text-[0.92rem] leading-snug" style={mute}>{s.label}</dt>
                <dd>
                  <Tag />
                  <span className="up-display mt-4 block text-[2.6rem] sm:text-[3.4rem]" style={{ lineHeight: 1 }}>{s.figure}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ClientStory />

      <Section rule>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <Eyebrow n="02">Before <Tag /></Eyebrow>
            <H2 className="mt-5">Building all day. {em("Silent online.")}</H2>
          </div>
          <div data-reveal className="space-y-5 text-[1.05rem] leading-relaxed lg:pt-10">
            <p className="text-[1.2rem] leading-snug">{PROBLEM.lede}</p>
            {PROBLEM.body.map((p) => <p key={p} style={mute}>{p}</p>)}
          </div>
        </div>
      </Section>

      <Section rule>
        <div data-reveal className="max-w-[720px]">
          <Eyebrow n="03">What we did <Tag /></Eyebrow>
          <H2 className="mt-5">Ninety days, {em("one hour a week.")}</H2>
        </div>
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.label} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }} className="up-card rounded-[24px] p-7">
              <p className="text-[0.85rem]" style={{ color: "var(--accent)" }}>{s.label}</p>
              <h3 className="up-display mt-4 text-[1.35rem]">{s.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed" style={mute}>{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section rule>
        <div data-reveal className="max-w-[720px]">
          <Eyebrow n="04">The posts <Tag /></Eyebrow>
          <H2 className="mt-5">Their stories, {em("in their words.")}</H2>
        </div>
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {POSTS.map((p, i) => (
            <li key={p.text} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }} className="up-card flex flex-col rounded-[28px] p-7 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[0.95rem] font-medium">{p.who} <span className="font-normal" style={mute}>{`on ${p.channel}`}</span></p>
                <Tag>Sample post</Tag>
              </div>
              <p className="mt-6 flex-1 whitespace-pre-line text-[1.05rem] leading-relaxed">{p.text}</p>
              <p className="mt-8 pt-5 text-[0.88rem]" style={{ ...mute, boxShadow: "inset 0 1px 0 var(--line)" }}>{`${p.views} views · ${p.replies} replies`}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section rule>
        <div data-reveal className="max-w-[720px]">
          <Eyebrow n="05">The result <Tag /></Eyebrow>
          <H2 className="mt-5">Buyers who already {em("know them.")}</H2>
        </div>
        <div data-reveal className="up-card mt-14 rounded-[28px] px-5 py-3 sm:px-10 sm:py-5">
          <table className="w-full table-fixed text-left">
            <thead>
              <tr className="text-[0.85rem]" style={mute}>
                <th scope="col" className="w-[40%] py-4 pr-3 font-normal"><span className="sr-only">Measure</span></th>
                <th scope="col" className="py-4 pr-3 font-normal">Before</th>
                <th scope="col" className="py-4 font-normal" style={{ color: "var(--accent)" }}>After 90 days</th>
              </tr>
            </thead>
            <tbody>
              {BEFORE_AFTER.map((r) => (
                <tr key={r.what} style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
                  <th scope="row" className="py-5 pr-3 text-[0.95rem] font-normal sm:text-[1.05rem]">{r.what}</th>
                  <td className="py-5 pr-3 text-[0.95rem] sm:text-[1.05rem]" style={mute}>{r.before}</td>
                  <td className="up-display py-5 text-[1.1rem] sm:text-[1.5rem]">{r.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {(QUOTE || SAMPLE) && (
          <figure data-reveal className="mx-auto mt-20 max-w-[820px] text-center">
            <blockquote className="up-display text-balance" style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.6rem)", lineHeight: 1.15 }}>
              {QUOTE ? <>&ldquo;{QUOTE.text}&rdquo;</> : <span style={mute}>[Yousef&rsquo;s own line about the result goes here]</span>}
            </blockquote>
            {QUOTE && <figcaption className="mt-6 text-[0.95rem]" style={mute}>{QUOTE.by}</figcaption>}
          </figure>
        )}
      </Section>
    </>
  );
}
