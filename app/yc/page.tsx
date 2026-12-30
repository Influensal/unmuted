import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import DemoDayLine from "@/components/DemoDayLine";
import Rows from "@/components/sections/Rows";
import { em } from "@/components/premium";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { BONUSES, FOUNDER_TIME, KEY_DATE } from "@/lib/offer";

const TITLE = "Content for YC founders, from batch day to Demo Day";
const DESC = `What a YC founder should post in each part of the batch: the first weeks, the run-up to Demo Day, Demo Day week and the raise after. ${KEY_DATE.label} is ${KEY_DATE.display}.`;

const ul = "up-link underline underline-offset-4";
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
    goal: "Be the founder investors already recognize.",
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
        eyebrow="for YC founders"
        title={
          <>
            Content for YC founders, from batch day to{" "}
            <span className="up-serif up-metal">Demo Day.</span>
          </>
        }
        lede="Start in the first weeks of the batch. By Demo Day, investors, buyers and hires should already know who you are."
      >
        <DemoDayLine className="mt-8 text-[0.95rem]" />
      </PageHero>

      <section className="bg-ink pb-20 sm:pb-28">
        <ol className="mx-auto grid max-w-[1240px] gap-5 px-5 md:grid-cols-2 lg:gap-6">
          {PHASES.map((ph, i) => (
            <li key={ph.when} className="up-card rounded-[28px] p-7 text-left sm:p-10">
              <span className="up-serif text-[1.6rem]" style={{ color: "var(--accent)" }}>{i + 1}</span>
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

      <Rows
        label="Good to know"
        title={<>Posting {em("during the batch.")}</>}
        rows={[
          { q: "When should I start posting?", a: <>In the first weeks of the batch. People trust names they&rsquo;ve seen many times, and that takes weeks, not days. Our guide covers <Link href="/guides/when-yc-founders-should-start-posting" className={ul}>when to start</Link>.</> },
          { q: "What is the Demo Day kit?", a: <>{`${DEMO_DAY_KIT?.detail} It's included in every plan.`} Launching soon? Read <Link href="/guides/yc-launch-post-and-video" className={ul}>how to plan a launch post and video</Link>.</> },
          { q: "How much time does it take?", a: <>About 70 minutes a week: one recorded hour and a {FOUNDER_TIME.approvalMinutes}-minute approval. See <Link href="/how-it-works" className={ul}>how a week works</Link>.</> },
          { q: "Can I start in the middle of the batch?", a: <>Yes, any day. Try it for two weeks with <Link href="/pilot" className={ul}>the pilot</Link>.</> },
          { q: "What if my Demo Day has passed?", a: <>Then your buyers and hires matter most. We post the raise, your customers and what you&rsquo;re building, so they know you before the first call. See <Link href="/guides/what-yc-founders-should-post-after-demo-day" className={ul}>what to post after Demo Day</Link>.</> },
        ]}
      />

      <ClosingCTA />
    </main>
  );
}
