import Link from "next/link";
import { PLAN, PILOT, MONTHLY_TILES, BONUSES, GUARANTEES, LINKS, usd } from "@/lib/offer";
import { Chevron, Eyebrow, H2, em } from "../premium";

/* one plan, one way in, and what we guarantee. Every number comes from
   lib/offer.ts. `bare`: just the cards, for /pricing, where the page's own
   H1 already asks "How much does Unmuted Studio cost?". */
export default function Pricing({ bare = false }: { bare?: boolean }) {
  return (
    <section id="pricing" className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
  <div className="pointer-events-none absolute left-1/2 top-[30%] h-[600px] w-[1000px] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, var(--glow), transparent)", filter: "blur(30px)" }} />
  <div className="relative mx-auto max-w-[1200px]">
    {!bare && (
          <div data-reveal className="mx-auto max-w-[760px] text-center">
            <div className="flex justify-center"><Eyebrow n="05">Pricing</Eyebrow></div>
            <H2 className="mt-5">One plan. {em("No call needed to see the price.")}</H2>
          </div>
        )}

    <div className={`${bare ? "" : "mt-16 "}grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:gap-6`}>
      <div data-reveal className="up-plan">
        <article className="relative overflow-hidden p-8 sm:p-11">
          <div className="flex items-center justify-between">
            <p className="text-[0.85rem]" style={{ color: "var(--accent)" }}>The plan</p>
            <span className="rounded-full px-3 py-1 text-[0.75rem]" style={{ background: "var(--accent-soft)", color: "var(--accent)", boxShadow: "inset 0 0 0 1px var(--accent-line)" }}>
              {`${PLAN.termDays} days, then ${PLAN.afterTerm}`}
            </span>
          </div>
          <h3 className="up-display mt-3 text-[1.8rem]">{PLAN.name}</h3>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="up-display text-[3.6rem] sm:text-[4.4rem]" style={{ lineHeight: 1 }}>{usd(PLAN.monthlyPrice)}</span>
            <span style={{ color: "var(--mute)" }}>/ month</span>
          </p>
          <p className="mt-3" style={{ color: "var(--mute)" }}>{`${PLAN.noticeDays} days’ notice to stop. No setup fee.`}</p>
          <div className="my-9 h-px" style={{ background: "var(--line)" }} />
          <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {MONTHLY_TILES.map((t) => (
              <li key={t.label} className="flex gap-3 text-[0.95rem]">
                <span style={{ color: "var(--accent)" }}>✓</span>
                <span><span className="font-medium">{t.figure}</span> <span style={{ color: "var(--mute)" }}>{t.label}</span></span>
              </li>
            ))}
            {BONUSES.map((b) => (
              <li key={b.name} className="flex gap-3 text-[0.95rem]">
                <span style={{ color: "var(--accent)" }}>✓</span>
                <span style={{ color: "var(--mute)" }}>{b.name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-9 text-[0.92rem]" style={{ color: "var(--mute)" }}>{`Second founder: +${usd(PLAN.secondFounderMonthly)} a month.`}</p>
        </article>
      </div>

      <article data-reveal style={{ ["--d" as string]: "120ms" }} className="up-card flex flex-col rounded-[28px] p-8 sm:p-11">
        <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>The way in</p>
        <h3 className="up-display mt-3 text-[1.8rem]">{`The ${PILOT.weeks}-week pilot`}</h3>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="up-display text-[3.6rem] sm:text-[4.4rem]" style={{ lineHeight: 1 }}>{usd(PILOT.price)}</span>
          <span style={{ color: "var(--mute)" }}>once</span>
        </p>
        <p className="mt-3" style={{ color: "var(--mute)" }}>{`${PILOT.recordingHours} recording hours. Your kit ships first.`}</p>
        <div className="my-9 h-px" style={{ background: "var(--line)" }} />
        <p className="leading-relaxed">{PILOT.refund}</p>
        <p className="mt-3 leading-relaxed" style={{ color: "var(--mute)" }}>{PILOT.rollover}</p>
        <div className="flex-1" />
        <Link href={LINKS.pilotStart} className="up-btn up-btn-light mt-10 justify-center px-6 py-4">Start the pilot <Chevron /></Link>
        <Link href={LINKS.call} className="up-link mt-4 text-center text-[0.92rem]">or book a 20-min call</Link>
      </article>
    </div>

    <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:gap-6">
      {GUARANTEES.map((g, i) => (
        <li key={g.name} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }} className="up-card flex items-start gap-4 rounded-[22px] px-7 py-6">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full" style={{ background: "var(--accent-soft)", color: "var(--accent)", boxShadow: "inset 0 0 0 1px var(--accent-line)" }}>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <span>
            <span className="block font-medium">{g.name}</span>
            <span className="mt-1.5 block text-[0.95rem]" style={{ color: "var(--mute)" }}>{g.detail}</span>
          </span>
        </li>
      ))}
    </ul>
  </div>
</section>
  );
}
