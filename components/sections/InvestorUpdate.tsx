import type { ReactNode } from "react";
import { Eyebrow, H2, em } from "../premium";

/* What the "monthly investor update draft" bonus looks like. The update is
   invented to show the shape, and says so on the page. */
const PARTS: { h: string; rows: ReactNode[] }[] = [
  { h: "The month in one line", rows: ["We signed five new customers and learned that setup takes too long."] },
  { h: "Numbers", rows: ["Customers: 14, up from 9", "Monthly revenue: $11,200, up from $8,400", "Runway: 17 months"] },
  { h: "What went wrong", rows: ["Two pilots slipped a month. Security review took longer than we planned."] },
  { h: "Where you can help", rows: ["Intros to heads of operations at mid-size logistics companies", "One backend engineer who likes messy data"] },
];

export default function InvestorUpdate({ n }: { n: string }) {
  return (
    <section id="investor-update" className="scroll-mt-24 px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow n={n}>Included every month</Eyebrow>
          <H2 className="mt-5">Your investor update, {em("already drafted.")}</H2>
          <p className="mt-6 max-w-[27rem] leading-relaxed" style={{ color: "var(--mute)" }}>
            We write it from what you share each week. You add your numbers, change
            what you like and send it yourself.
          </p>
        </div>
        <figure data-reveal className="up-card rounded-[28px] p-7 sm:p-11">
          <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>Subject</p>
          <p className="mt-1 text-[1.15rem] font-medium">October: five new customers, one hard lesson</p>
          {PARTS.map((p) => (
            <div key={p.h} className="mt-6 pt-6" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
              <h3 className="text-[0.9rem] font-medium" style={{ color: "var(--accent)" }}>{p.h}</h3>
              <ul className="mt-2.5 grid gap-1.5 leading-relaxed">
                {p.rows.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          ))}
          <figcaption className="mt-8 text-[0.85rem]" style={{ color: "var(--mute)" }}>
            An example we wrote. Not a real company.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
