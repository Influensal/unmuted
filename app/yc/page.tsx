import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { BONUSES, BRAND, FOUNDER_TIME, KEY_DATE, PILOT } from "@/lib/offer";

const TITLE = "Content for YC founders, from batch day to Demo Day";
const DESC = `What a YC founder should post in each part of the batch: the first weeks, the run-up to Demo Day, Demo Day week and the raise after. ${KEY_DATE.label} is ${KEY_DATE.display}.`;

const DEMO_DAY_KIT = BONUSES.find((b) => b.name === "Demo Day kit");

/* the batch, phase by phase. Example posts from clients will be added here
   only once each client agrees (TODO_CLIENT_PERMISSIONS). */
const PHASES = [
  {
    when: "The first weeks of the batch",
    goal: "Tell people what you're building and why you.",
    posts: [
      "The problem you saw first-hand, in one short video.",
      "Why you're the founder to solve it.",
      "What you're shipping this month, and who it's for.",
      "Your profile, rewritten so a stranger gets it in five seconds.",
    ],
  },
  {
    when: "The run-up to Demo Day",
    goal: "Show progress, every week.",
    posts: [
      "Weekly build updates: what shipped, what you learned.",
      "Customer moments, with their permission.",
      "The hard calls you made, and why.",
      "Short takes on your market that only you would say.",
    ],
  },
  {
    when: "Demo Day week",
    goal: "Be the founder investors already recognise.",
    posts: [
      "The one-line pitch, said on camera.",
      "The proof: traction, customers, the team.",
      "A clear ask: who should reach out, and how.",
    ],
  },
  {
    when: "The raise after",
    goal: "Turn the attention into buyers, hires and the next round.",
    posts: [
      "The announcement, then a month of posts built from it.",
      "Hiring posts that make the right people want to join.",
      "Customer stories that bring in the next deals.",
    ],
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/yc" },
  openGraph: pageOpenGraph("/yc", TITLE, DESC),
};

export default function YCPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbs([{ name: "For YC founders", path: "/yc" }])} />
      <PageHero
        eyebrow="for yc founders"
        title={
          <>
            Content for YC founders, from batch day to{" "}
            <span className="up-serif up-metal">Demo Day.</span>
          </>
        }
        lede="Start in the first weeks of the batch. By Demo Day, investors, buyers and hires should already know who you are."
      >
        <p className="mono-label mt-8 text-mist">{`${KEY_DATE.label} is ${KEY_DATE.display}`}</p>
      </PageHero>

      <section className="bg-ink pb-20 sm:pb-28">
        <ol className="mx-auto max-w-[760px] space-y-5 px-5 sm:px-8">
          {PHASES.map((ph, i) => (
            <li key={ph.when} className="card-surface rounded-3xl p-7 text-left sm:p-8">
              <span className="font-mono text-sm text-signal">{`0${i + 1}`}</span>
              <h2 className="font-display mt-3 text-2xl text-paper">{ph.when}</h2>
              <p className="mt-2 text-paper">{ph.goal}</p>
              <ul className="mt-5 space-y-2.5">
                {ph.posts.map((p) => (
                  <li key={p} className="flex gap-3 text-fog">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <h2>When should a YC founder start posting?</h2>
          <p className="answer">In the first weeks of the batch.</p>
          <p>
            Every week you wait is one less week of audience before investors
            look you up. People trust names they&rsquo;ve seen many times, and
            that takes weeks, not days.
          </p>

          <h2>What is the Demo Day kit?</h2>
          <p className="answer">{DEMO_DAY_KIT?.detail}</p>
          <p>
            It&rsquo;s included in every {BRAND.name}{" "}plan. You don&rsquo;t book
            a separate shoot: it fits into your normal recording hour.
          </p>

          <h2>How much time does this take in the batch?</h2>
          <p className="answer">
            About 70 minutes a week: one recorded hour and a{" "}
            {FOUNDER_TIME.approvalMinutes}-minute approval.
          </p>
          <p>
            We write the scripts, direct the recording, edit, post on LinkedIn
            and X, and reply every day. Read <Link href="/how-it-works">how a week works</Link>.
          </p>

          <h2>Can I start in the middle of the batch?</h2>
          <p className="answer">
            Yes. Start any day: your two weeks begin at your onboarding call.
          </p>
          <p>
            Try it for two weeks with <Link href="/pilot">the pilot</Link>. More
            answers in our guides on{" "}
            <Link href="/guides/when-yc-founders-should-start-posting">when to start posting</Link> and{" "}
            <Link href="/guides/what-yc-founders-should-post-before-demo-day">what to post before Demo Day</Link>.
          </p>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
