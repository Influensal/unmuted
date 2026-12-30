import type { ReactNode } from "react";
import { Eyebrow, H2 } from "../premium";

/* Short questions with short answers: heading on the left, ruled rows on the
   right. Every inner page uses this for "good to know" facts. */
export type Row = { q: string; a: ReactNode };

export default function Rows({ n, label, title, rows }: { n?: string; label: string; title: ReactNode; rows: Row[] }) {
  return (
    <section className="px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow n={n}>{label}</Eyebrow>
          <H2 className="mt-5">{title}</H2>
        </div>
        <div data-reveal style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
          {rows.map((r) => (
            <div key={r.q} className="py-7" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
              <h3 className="text-[1.15rem] font-medium">{r.q}</h3>
              <div className="mt-2 max-w-[38rem] leading-relaxed" style={{ color: "var(--mute)" }}>{r.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
