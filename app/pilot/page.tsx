import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import PilotButton from "@/components/PilotButton";
import ClientStory from "@/components/sections/ClientStory";
import ClosingCTA from "@/components/sections/ClosingCTA";
import WhyNot from "@/components/sections/WhyNot";
import FitCheck from "@/components/sections/FitCheck";
import { Chevron, Eyebrow, H2, Section, em } from "@/components/premium";
import { FAQ_CATEGORIES } from "@/data/faqData";
import { JsonLd, breadcrumbs, faqPage } from "@/lib/jsonld";
import { BRAND, CTA, LINKS, PILOT, PLAN, usd } from "@/lib/offer";

const TITLE = `The ${PILOT.weeks}-week pilot: try ${BRAND.name} for ${usd(PILOT.price)}`;
const DESC = `Try ${BRAND.name} for ${PILOT.weeks} weeks for ${usd(PILOT.price)}. ${PILOT.recordingHours} recording hours on your own phone or laptop, about two weeks of content made and posted. ${PILOT.refund}`;

/* only questions this page hasn't already answered */
const ASK = ["Do I need any equipment?", "I'm not good on camera. Will it look awkward?", "Will it sound like me?", "How does approval work?", "Who owns the content?", "When can I start?"];
const ALL_QA = FAQ_CATEGORIES.flatMap((c) => c.items);
const PILOT_FAQ = ASK.flatMap((q) => ALL_QA.find((i) => i.q === q) ?? []);

const GETS = [
  ...PILOT.gets,
  { figure: "New profile", label: "LinkedIn headline, About and banner, and your X bio" },
  { figure: "Recap", label: "one page on what went out and what people responded to" },
];

const DEAL = [
  { q: "If you wouldn't post it", a: `You get the full ${usd(PILOT.price)} back. You decide that, not us, and you don't have to give a reason. Just tell us by day 14.` },
  { q: "If you want to stay", a: `It becomes ${PLAN.name}: ${usd(PLAN.monthlyPrice)} a month for ${PLAN.termDays} days, then ${PLAN.afterTerm}. We take the ${usd(PILOT.price)} off, so month one is ${usd(PLAN.monthlyPrice - PILOT.price)}.` },
  { q: "If you want to stop", a: "Then it ends there, and you keep everything we made. Nothing is ever charged automatically." },
];

const WEEKS = [
  { name: "Week 1", days: PILOT.days.filter((d) => d.day < 7) },
  { name: "Week 2", days: PILOT.days.filter((d) => d.day >= 7) },
];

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
        eyebrow={`The ${PILOT.weeks}-week pilot`}
        title={<>We run your LinkedIn and X <span className="up-serif up-metal">for two weeks.</span></>}
        lede={`You record for one hour a week, on your own phone or laptop. We write the scripts, direct you live, edit, post and reply. ${usd(PILOT.price)}, once.`}
      >
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PilotButton className="w-full sm:w-auto" />
          <Link href={LINKS.call} className="up-btn up-btn-ghost w-full justify-center px-6 py-3.5 sm:w-auto">
            {CTA.call}
          </Link>
        </div>
        <p className="mt-6 text-[0.9rem]" style={{ color: "var(--mute)" }}>{PILOT.refundShort}</p>
      </PageHero>

      {/* what you get */}
      <Section rule>
        <div data-reveal className="max-w-[720px]">
          <Eyebrow n="01">What you get</Eyebrow>
          <H2 className="mt-5">What {usd(PILOT.price)} {em("gets you.")}</H2>
        </div>
        <ul data-reveal className="up-card mt-14 grid grid-cols-2 overflow-hidden rounded-[28px] lg:grid-cols-3">
          {GETS.map((g) => (
            <li key={g.label} className="p-5 sm:p-9" style={{ boxShadow: "inset -1px -1px 0 var(--line)" }}>
              <p className="up-display text-[1.45rem] sm:text-[2.6rem]" style={{ lineHeight: 1 }}>{g.figure}</p>
              <p className="mt-3 text-[0.92rem] leading-relaxed sm:mt-4 sm:text-base" style={{ color: "var(--mute)" }}>{g.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* day by day */}
      <Section rule id="days">
        <div data-reveal className="max-w-[760px]">
          <Eyebrow n="02">Day by day</Eyebrow>
          <H2 className="mt-5">What happens {em("in the two weeks.")}</H2>
          <p className="mt-6 max-w-[40rem] text-[1.05rem] leading-relaxed" style={{ color: "var(--mute)" }}>
            Day 1 is your onboarding call, on any day you pick. The gold tags show what we need from you.
            Everything else is our job.
          </p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {WEEKS.map((w, i) => (
            <div key={w.name} data-reveal className="up-card rounded-[28px] p-7 sm:p-10">
              <h3 className="up-display text-[1.6rem]">{w.name}</h3>
              <ol className="mt-6">
                {w.days.map((d) => (
                  <li key={d.day} className="grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[4rem_1fr]" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
                    <p className="up-serif text-[1.25rem]" style={{ color: d.yours ? "var(--accent)" : "var(--mute)", lineHeight: 1.3 }}>{`Day ${d.day + 1}`}</p>
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="text-[1.1rem] font-medium">{d.title}</h4>
                        {d.yours && (
                          <span className="shrink-0 rounded-full px-3 py-1 text-[0.78rem]" style={{ background: "var(--accent-soft)", color: "var(--accent)", boxShadow: "inset 0 0 0 1px var(--accent-line)" }}>
                            {d.yours === "Your call" ? d.yours : `You: ${d.yours}`}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 leading-relaxed" style={{ color: "var(--mute)" }}>{d.what}</p>
                    </div>
                  </li>
                ))}
                {i === 1 && (
                  <li className="grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[4rem_1fr]" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
                    <p className="up-serif text-[1.25rem]" style={{ color: "var(--mute)", lineHeight: 1.3 }}>Daily</p>
                    <div>
                      <h4 className="text-[1.1rem] font-medium">We post and reply</h4>
                      <p className="mt-2 leading-relaxed" style={{ color: "var(--mute)" }}>From day 3 to day 14, we post for you and reply to your comments.</p>
                    </div>
                  </li>
                )}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      {/* the money */}
      <Section rule id="start">
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-20">
          <div data-reveal>
            <Eyebrow n="03">The deal</Eyebrow>
            <H2 className="mt-5">Pay once. {em("Decide on day 14.")}</H2>
            <dl className="mt-10" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
              {DEAL.map((d) => (
                <div key={d.q} className="py-7" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
                  <dt className="text-[1.15rem] font-medium">{d.q}</dt>
                  <dd className="mt-2 leading-relaxed" style={{ color: "var(--mute)" }}>{d.a}</dd>
                </div>
              ))}
            </dl>
            <Link href="/pricing" className="up-link mt-7 inline-flex items-center gap-1.5 text-[0.95rem]">See the monthly plan <Chevron /></Link>
          </div>

          <aside data-reveal className="up-plan self-start" aria-label="The pilot price">
            <article className="p-8 sm:p-10">
              <p style={{ color: "var(--mute)" }}>{`The ${PILOT.weeks}-week pilot`}</p>
              <p className="mt-4 flex items-baseline gap-2.5">
                <span className="up-display text-[4rem]" style={{ lineHeight: 1 }}>{usd(PILOT.price)}</span>
                <span style={{ color: "var(--mute)" }}>once</span>
              </p>
              <PilotButton className="mt-8 w-full" price={false} />
              <SecureLine />
              <div className="my-8 h-px" style={{ background: "var(--line)" }} />
              <p className="font-medium">Right after you pay</p>
              <ol className="mt-4 space-y-3">
                {PILOT.afterPay.map((step, i) => (
                  <li key={step} className="flex gap-3 text-[0.95rem] leading-relaxed">
                    <span className="up-serif w-3 shrink-0 text-[1.1rem]" style={{ color: "var(--accent)" }}>{i + 1}</span>
                    <span style={{ color: "var(--mute)" }}>{step}</span>
                  </li>
                ))}
              </ol>
            </article>
          </aside>
        </div>
      </Section>

      <div style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
        <ClientStory brief n="04" />
      </div>

      <FitCheck n="05" />

      <WhyNot n="06" />

      <Section rule>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <Eyebrow n="07">Questions</Eyebrow>
            <H2 className="mt-5">Before {em("you start.")}</H2>
            <Link href="/faq" className="up-link mt-6 inline-flex items-center gap-1.5 text-[0.95rem]">Every question <Chevron /></Link>
          </div>
          <FAQAccordion items={PILOT_FAQ} />
        </div>
      </Section>

      <ClosingCTA />
    </main>
  );
}
