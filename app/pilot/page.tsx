import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { JsonLd, breadcrumbs, faqPage } from "@/lib/jsonld";
import { BRAND, CTA, LINKS, PILOT, PLAN, usd } from "@/lib/offer";

const TITLE = `The ${PILOT.weeks}-week pilot: try ${BRAND.name} for ${usd(PILOT.price)}`;
const DESC = `Try ${BRAND.name} for ${PILOT.weeks} weeks for ${usd(PILOT.price)}. ${PILOT.recordingHours} recording hours, about two weeks of content made and posted. ${PILOT.refund}`;

const PILOT_FAQ = FAQ_CATEGORIES.find((c) => c.id === "pilot")?.items ?? [];

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/pilot" },
  openGraph: pageOpenGraph("/pilot", TITLE, DESC),
};

export default function PilotPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd
        data={[
          breadcrumbs([{ name: "The pilot", path: "/pilot" }]),
          ...(PILOT_FAQ.length ? [faqPage(PILOT_FAQ, "/pilot")] : []),
        ]}
      />
      <PageHero
        eyebrow="the pilot"
        title={
          <>
            Try {BRAND.name} for <span className="text-signal">two weeks.</span>
          </>
        }
        lede={`${usd(PILOT.price)}, once. ${PILOT.recordingHours} recording hours and about two weeks of content, made and posted. ${PILOT.refund}`}
      >
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <Link href={LINKS.pilotStart} className="btn-signal rounded-full px-8 py-4 font-semibold">
            {CTA.pilot}
          </Link>
          <Link href={LINKS.call} className="link-orange text-fog transition-colors hover:text-paper">
            or book a 20-min call
          </Link>
        </div>
        <p className="mono-label mt-6 text-steel">{`pilots start ${PILOT.startDay.toLowerCase()}s`}</p>
      </PageHero>

      {/* the two weeks */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[760px] px-5 sm:px-8">
          <h2 className="font-display text-section text-center text-paper">
            What happens in the two weeks?
          </h2>
          <ol className="mt-12 space-y-4">
            {PILOT.timeline.map((step, i) => (
              <li key={step.when} className="card-surface flex gap-5 rounded-3xl p-6 sm:p-7">
                <span className="font-mono text-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="mono-label text-mist">{step.when}</p>
                  <p className="mt-2 text-[1.05rem] text-paper">{step.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* the money */}
      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <h2>What if I don&rsquo;t like it?</h2>
          <p className="answer">{PILOT.refund}</p>
          <p>
            The test is simple: would you put your name on it? If the answer is
            no, the pilot was free. You keep anything that already went out.
          </p>

          <h2>What happens on day 14?</h2>
          <p className="answer">{PILOT.rollover}</p>
          <p>
            {`${PLAN.name} is ${usd(PLAN.monthlyPrice)} a month for ${PLAN.termDays} days, then ${PLAN.afterTerm} with ${PLAN.noticeDays} days' notice. So if you stay, your first month costs ${usd(PLAN.monthlyPrice - PILOT.price)}.`}
          </p>
          <p>
            See everything in the plan on the <Link href="/pricing">pricing page</Link>.
          </p>
        </div>
      </section>

      {PILOT_FAQ.length > 0 && (
        <section className="bg-ink pb-20 sm:pb-28">
          <div className="mx-auto max-w-[760px] px-5 sm:px-8">
            <h2 className="font-display text-3xl text-paper">Pilot questions</h2>
            <div className="mt-6">
              <FAQAccordion items={PILOT_FAQ} />
            </div>
          </div>
        </section>
      )}

      <ClosingCTA />
    </main>
  );
}
