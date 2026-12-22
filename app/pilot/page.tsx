import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import Timeline from "@/components/Timeline";
import PilotButton from "@/components/PilotButton";
import ClientStory from "@/components/sections/ClientStory";
import ClosingCTA from "@/components/sections/ClosingCTA";
import DemoDayLine from "@/components/DemoDayLine";
import WhyNot from "@/components/sections/WhyNot";
import FitCheck from "@/components/sections/FitCheck";
import { Eyebrow, H2, Section, em } from "@/components/premium";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { JsonLd, breadcrumbs, faqPage } from "@/lib/jsonld";
import { BRAND, CTA, LINKS, PILOT, PLAN, usd } from "@/lib/offer";

const TITLE = `The ${PILOT.weeks}-week pilot: try ${BRAND.name} for ${usd(PILOT.price)}`;
const DESC = `Try ${BRAND.name} for ${PILOT.weeks} weeks for ${usd(PILOT.price)}. ${PILOT.recordingHours} recording hours on your own phone or laptop, about two weeks of content made and posted. ${PILOT.refund}`;

const PILOT_FAQ = FAQ_CATEGORIES.find((c) => c.id === "pilot")?.items ?? [];

const dayLabel = (d: number) => `Day ${d + 1}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/pilot" },
  openGraph: pageOpenGraph("/pilot", TITLE, DESC),
};

function SecureLine() {
  return (
    <p className="mt-4 flex items-center justify-center gap-2 text-[0.85rem]" style={{ color: "var(--mute)" }}>
      <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3 opacity-80" fill="currentColor">
        <path d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm1.5 0h5V5a2.5 2.5 0 0 0-5 0v2Z" />
      </svg>
      Secure checkout with Stripe
    </p>
  );
}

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
            Try {BRAND.name} for <span className="up-serif up-metal">two weeks.</span>
          </>
        }
        lede={`${usd(PILOT.price)}, once. One hour a week on your own phone or laptop, and about two weeks of content, made and posted. ${PILOT.refund}`}
      >
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <PilotButton className="w-full sm:w-auto" />
          <Link href={LINKS.call} className="up-link text-[0.95rem]">
            or {CTA.call.toLowerCase()}
          </Link>
        </div>
        <p className="mt-6 text-[0.9rem]" style={{ color: "var(--mute)" }}>{PILOT.start}</p>
        <DemoDayLine className="mt-2 text-[0.9rem]" />
      </PageHero>

      <ClientStory brief />

      {/* what goes out */}
      <Section rule>
        <div data-reveal className="max-w-[720px]">
          <Eyebrow n="02">In two weeks</Eyebrow>
          <H2 className="mt-5">What goes out {em("under your name.")}</H2>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PILOT.gets.map((g, i) => (
            <div key={g.label} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }} className="up-card rounded-[24px] p-6 sm:p-8">
              <p className="up-display text-[2rem] sm:text-[2.6rem]" style={{ lineHeight: 1 }}>{g.figure}</p>
              <p className="mt-3 text-[0.95rem]" style={{ color: "var(--mute)" }}>{g.label}</p>
            </div>
          ))}
        </div>
        <p data-reveal className="mt-8 max-w-[44rem]" style={{ color: "var(--mute)" }}>
          Plus a profile rebuild in week one: your LinkedIn headline, About and banner, and your X bio. Nothing to ship or set up. {PILOT.recording}
        </p>
      </Section>

      {/* the money */}
      <Section rule id="start">
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-16">
          <div data-reveal>
            <Eyebrow n="03">The deal</Eyebrow>
            <H2 className="mt-5">{usd(PILOT.price)}, {em("with a way out.")}</H2>
            <div className="mt-10 space-y-8 text-[1.05rem] leading-relaxed">
              <div>
                <p className="up-display text-xl">What if I don&rsquo;t like it?</p>
                <p className="mt-2" style={{ color: "var(--mute)" }}>
                  {PILOT.refund} The test is simple: would you put your name on it? If not, the pilot was free.
                </p>
              </div>
              <div>
                <p className="up-display text-xl">What happens on day 14?</p>
                <p className="mt-2" style={{ color: "var(--mute)" }}>
                  {`${PILOT.rollover} ${PLAN.name} is ${usd(PLAN.monthlyPrice)} a month for ${PLAN.termDays} days, then ${PLAN.afterTerm} with ${PLAN.noticeDays} days' notice, so month one costs ${usd(PLAN.monthlyPrice - PILOT.price)}. Nothing is charged automatically.`}
                </p>
              </div>
              <p style={{ color: "var(--mute)" }}>
                Everything in the plan is on the <Link href="/pricing" className="up-link">pricing page</Link>.
              </p>
            </div>
          </div>

          <aside data-reveal className="up-card order-first self-start lg:order-none rounded-[28px] p-8 sm:p-10" aria-label="The pilot price">
            <p className="text-[0.85rem]" style={{ color: "var(--accent)" }}>You pay</p>
            <p className="up-display mt-3 text-[4rem]" style={{ lineHeight: 1 }}>{usd(PILOT.price)}</p>
            <p className="mt-2" style={{ color: "var(--mute)" }}>for the two weeks. Your time: one hour a week.</p>
            <div className="mt-6 flex gap-3 rounded-[18px] p-4" style={{ background: "var(--accent-soft)", boxShadow: "inset 0 0 0 1px var(--accent-line)" }}>
              <span aria-hidden="true" style={{ color: "var(--positive, var(--accent))" }}>✓</span>
              <p className="text-[0.95rem]"><b className="font-medium">Full refund</b> if you wouldn&rsquo;t post what we make.</p>
            </div>
            <PilotButton className="mt-8 w-full" />
            <SecureLine />
            <div className="my-8 h-px" style={{ background: "var(--line)" }} />
            <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>Right after you pay</p>
            <ol className="mt-4 space-y-3">
              {PILOT.afterPay.map((step, i) => (
                <li key={step} className="flex gap-3 text-[0.95rem] leading-relaxed">
                  <span className="up-serif text-[1.1rem]" style={{ color: "var(--accent)" }}>{i + 1}</span>
                  <span style={{ color: "var(--fg-2, var(--fg))" }}>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-[0.85rem]" style={{ color: "var(--mute)" }}>{PILOT.start}</p>
          </aside>
        </div>
      </Section>

      {/* the two weeks */}
      <Section rule>
        <div data-reveal className="mx-auto max-w-[760px] text-center">
          <div className="flex justify-center"><Eyebrow n="04">Day 1 to 14</Eyebrow></div>
          <H2 className="mt-5">One hour a week from you. {em("The rest is on us.")}</H2>
        </div>
        {/* folded, so the price stays close; the text is in the page either way */}
        <details className="up-faq mx-auto mt-10 max-w-[760px]">
          <summary className="up-btn up-btn-ghost mx-auto flex w-fit cursor-pointer list-none items-center gap-3 px-6 py-3.5">
            See every day <span className="up-plus inline-block transition duration-300" aria-hidden="true">+</span>
          </summary>
          <div className="mt-10">
            <Timeline
              items={PILOT.days.map((d) => ({ label: dayLabel(d.day), title: d.title, body: d.what, accent: d.you }))}
            />
          </div>
        </details>
      </Section>

      <WhyNot n="05" />

      {PILOT_FAQ.length > 0 && (
        <Section rule>
          <div className="mx-auto max-w-[760px]">
            <H2>Pilot {em("questions")}</H2>
            <div className="mt-8">
              <FAQAccordion items={PILOT_FAQ} />
            </div>
          </div>
        </Section>
      )}

      <FitCheck />

      <ClosingCTA />
    </main>
  );
}
