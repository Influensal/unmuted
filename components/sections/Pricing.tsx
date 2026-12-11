import Link from "next/link";
import Reveal from "../Reveal";
import Section, { PANEL_STYLE } from "../Section";
import { PLAN, PILOT, MONTHLY_OUTPUT, BONUSES, LINKS, CTA, usd } from "@/lib/offer";

/* one plan and one way in, stacked in the shared 760px column. Every number
   comes from lib/offer.ts. */

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-left">
      {items.map((f) => (
        <li key={f} className="flex items-start gap-3">
          <svg viewBox="0 0 16 16" className="mt-[0.45em] h-3.5 w-3.5 shrink-0 text-signal" fill="none" aria-hidden="true">
            <path d="M2.5 8.5 6 12l7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-fog">{f}</span>
        </li>
      ))}
    </ul>
  );
}

function Cards() {
  return (
    <div className="grid items-stretch gap-6 text-left lg:grid-cols-[1.3fr_1fr] lg:gap-8">
      {/* the plan */}
      <Reveal className="flex">
        <article
          className="flex w-full flex-col rounded-[2rem] p-8 sm:p-10"
          style={{
            background:
              "radial-gradient(110% 70% at 50% -10%, rgba(232,93,17,0.18), rgba(232,93,17,0.03) 60%, transparent), var(--surface-grad-2)",
            boxShadow: "var(--card-shadow), var(--glow-signal)",
          }}
        >
          <p className="mono-label text-signal">the plan</p>
          <div className="mt-4">
            <h3 className="font-display text-2xl text-paper sm:text-3xl">{PLAN.name}</h3>
            <p className="mt-4 flex items-baseline gap-2.5">
              <span className="font-mono text-5xl font-medium text-paper">{usd(PLAN.monthlyPrice)}</span>
              <span className="text-mist">a month</span>
            </p>
          </div>
          <p className="mt-3 text-[0.95rem] text-fog">
            {`For ${PLAN.termDays} days, then ${PLAN.afterTerm} with ${PLAN.noticeDays} days’ notice. No setup fee.`}
          </p>

          <p className="mono-label mt-9 text-mist">every month</p>
          <div className="mt-4">
            <CheckList items={MONTHLY_OUTPUT} />
          </div>

          <p className="mono-label mt-9 text-mist">also included</p>
          <ul className="mt-4 space-y-3">
            {BONUSES.map((b) => (
              <li key={b.name}>
                <span className="font-semibold text-paper">{b.name}.</span>{" "}
                <span className="text-fog">{b.detail}</span>
              </li>
            ))}
          </ul>

          <p className="mt-9 text-fog">
            <span className="font-semibold text-paper">Second founder:</span>{" "}
            {`+${usd(PLAN.secondFounderMonthly)} a month on the same account.`}
          </p>
        </article>
      </Reveal>

      {/* the way in */}
      <Reveal delay={0.06} className="flex">
        <article className="flex w-full flex-col rounded-[2rem] p-8 sm:p-10" style={PANEL_STYLE}>
          <p className="mono-label text-signal">the way in</p>
          <div className="mt-4">
            <h3 className="font-display text-2xl text-paper sm:text-3xl">{`The ${PILOT.weeks}-week pilot`}</h3>
            <p className="mt-4 flex items-baseline gap-2.5">
              <span className="font-mono text-5xl font-medium text-paper">{usd(PILOT.price)}</span>
              <span className="text-mist">once</span>
            </p>
          </div>
          <div className="mt-8">
            <CheckList
              items={[
                `${PILOT.recordingHours} recording hours`,
                PILOT.shipsFirst.replace(/\.$/, ""),
                "About two weeks of content, made and posted",
                PILOT.refund.replace(/\.$/, ""),
                PILOT.rollover.replace(/\.$/, ""),
              ]}
            />
          </div>
          <div className="flex-1" />
          <div className="mt-10 flex flex-col items-center gap-4">
            <Link href={LINKS.pilotStart} className="btn-signal w-full rounded-full px-8 py-4 text-center font-semibold">
              {CTA.pilot}
            </Link>
            <Link href={LINKS.call} className="link-orange text-fog transition-colors hover:text-paper">
              or book a 20-min call
            </Link>
          </div>
        </article>
      </Reveal>
    </div>
  );
}

/* `bare`: just the cards, for /pricing, where the page's own H1 asks
   "How much does Unmuted Studio cost?" and answers it first */
export default function Pricing({ bare = false }: { bare?: boolean }) {
  if (bare) {
    return (
      <section id="pricing" className="scroll-mt-24 bg-ink pb-24 sm:pb-32">
        <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
          <Cards />
        </div>
      </section>
    );
  }
  return (
    <Section
      id="pricing"
      width="wide"
      eyebrow="pricing"
      title={
        <>
          One plan. No call needed to see the <span className="glow-word">price.</span>
        </>
      }
      lede={`${PLAN.name} is ${usd(PLAN.monthlyPrice)} a month. Start with a ${PILOT.weeks}-week pilot for ${usd(PILOT.price)}.`}
    >
      <Cards />
    </Section>
  );
}
