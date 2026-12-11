import Link from "next/link";
import Reveal from "../Reveal";
import {
  PLAN, PILOT, MONTHLY_OUTPUT, BONUSES, LINKS, CTA, usd,
} from "@/lib/offer";

/* one plan and one way in. Every number comes from lib/offer.ts. */

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-signal" fill="none" aria-hidden="true">
      <path d="M2.5 8.5 6 12l7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-left">
      {items.map((f) => (
        <li key={f} className="flex items-start gap-2.5 text-[0.95rem]">
          <span className="mt-[0.4em]">
            <Check />
          </span>
          <span className="text-fog">{f}</span>
        </li>
      ))}
    </ul>
  );
}

/* `bare`: just the two cards, for /pricing, where the page's own H1 asks
   "How much does Unmuted Studio cost?" and answers it first */
export default function Pricing({ bare = false }: { bare?: boolean }) {
  return (
    <section
      id="pricing"
      className={`grain relative scroll-mt-24 text-center ${bare ? "bg-ink pb-20 sm:pb-28" : "ember-top py-24 sm:py-36"}`}
    >
      <div className="relative z-[2] mx-auto max-w-[1160px] px-5 sm:px-8">
        {!bare && (
          <>
        <Reveal>
          <p className="mono-label text-signal">pricing</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-4 max-w-3xl text-balance text-paper">
            One plan. No call needed to see the{" "}
            <span className="glow-word">price.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="measure mx-auto mt-6 text-lg text-fog">
            {PLAN.name} is {usd(PLAN.monthlyPrice)} a month. Start with a{" "}
            {PILOT.weeks}-week pilot for {usd(PILOT.price)}. If you wouldn&rsquo;t
            post what we make, you get it back.
          </p>
        </Reveal>
          </>
        )}

        <div className={`mx-auto grid max-w-5xl gap-6 text-left lg:grid-cols-[1.35fr_1fr] lg:items-stretch ${bare ? "" : "mt-14"}`}>
          {/* the plan */}
          <Reveal delay={0.08} className="flex">
            <article
              className="flex w-full flex-col rounded-3xl p-8 sm:p-10"
              style={{
                background:
                  "linear-gradient(180deg, rgba(232,93,17,0.12), rgba(232,93,17,0) 40%), var(--surface-grad-2)",
                boxShadow: "var(--card-shadow-hover), var(--glow-signal)",
              }}
            >
              <h3 className="font-display text-2xl text-paper">
                {PLAN.name.toLowerCase()}
                <span className="text-signal">.</span>
              </h3>
              <p className="mt-5 flex items-baseline gap-2.5">
                <span className="font-mono text-4xl font-medium text-paper">{usd(PLAN.monthlyPrice)}</span>
                <span className="text-sm text-mist">a month</span>
              </p>
              <p className="mt-2 text-[0.95rem] text-fog">
                {`For ${PLAN.termDays} days, then ${PLAN.afterTerm} with ${PLAN.noticeDays} days’ notice. No setup fee.`}
              </p>

              <p className="mono-label mt-8 text-mist">every month</p>
              <div className="mt-4">
                <CheckList items={MONTHLY_OUTPUT} />
              </div>

              <p className="mono-label mt-8 text-mist">plus, included</p>
              <ul className="mt-4 space-y-3">
                {BONUSES.map((b) => (
                  <li key={b.name} className="text-[0.95rem]">
                    <span className="font-semibold text-paper">{b.name}.</span>{" "}
                    <span className="text-fog">{b.detail}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-[0.95rem] text-fog">
                <span className="font-semibold text-paper">Second founder:</span>{" "}
                +{usd(PLAN.secondFounderMonthly)} a month on the same account.
              </p>
            </article>
          </Reveal>

          {/* the way in */}
          <Reveal delay={0.14} className="flex">
            <article className="card-surface flex w-full flex-col rounded-3xl p-8 sm:p-10">
              <p className="mono-label text-signal">the way in</p>
              <h3 className="font-display mt-3 text-2xl text-paper">
                The {PILOT.weeks}-week pilot
              </h3>
              <p className="mt-5 flex items-baseline gap-2.5">
                <span className="font-mono text-4xl font-medium text-paper">{usd(PILOT.price)}</span>
                <span className="text-sm text-mist">once</span>
              </p>
              <div className="mt-7">
                <CheckList
                  items={[
                    `${PILOT.recordingHours} recording hours`,
                    PILOT.shipsFirst.replace(/\.$/, ""),
                    "About two weeks of content, made and posted",
                  ]}
                />
              </div>
              <p className="mt-7 text-[0.95rem] text-fog">{PILOT.refund}</p>
              <p className="mt-3 text-[0.95rem] text-fog">{PILOT.rollover}</p>
              <div className="flex-1" />
              <Link
                href={LINKS.pilotStart}
                className="btn-signal mt-9 w-full rounded-full px-6 py-3.5 text-center font-semibold"
              >
                {CTA.pilot}
              </Link>
              <Link
                href={LINKS.call}
                className="link-orange mx-auto mt-4 text-sm text-fog transition-colors hover:text-paper"
              >
                or book a 20-min call
              </Link>
              <p className="mono-label mt-5 text-center text-steel">
                pilots start {PILOT.startDay.toLowerCase()}s
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
