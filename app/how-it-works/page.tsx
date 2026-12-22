import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Timeline from "@/components/Timeline";
import HowItWorks from "@/components/sections/HowItWorks";
import MonthlyOutput from "@/components/sections/MonthlyOutput";
import SampleWork from "@/components/sections/SampleWork";
import WeekLine from "@/components/WeekLine";
import { Eyebrow, H2, em } from "@/components/premium";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { BRAND, FOUNDER_TIME, BONUSES } from "@/lib/offer";

const TITLE = "How it works: one recorded hour a week";
const DESC = `How ${BRAND.name} works: scripts arrive by ${FOUNDER_TIME.scriptsBy}, you record one directed hour, approve in ${FOUNDER_TIME.approvalMinutes} minutes, and we post and reply on LinkedIn and X all week.`;

/* one example week, with real dates (1 Jan 2027 is a Friday) */
const EXAMPLE_WEEK = [
  { label: "Thu, Jan 7", title: "Scripts land", body: "Scripts and talking points for next week arrive in your shared channel." },
  { label: "Fri, Jan 8", title: "You record", body: "One hour, at a time you picked. We direct you live.", accent: true },
  { label: "Mon, Jan 11", title: "You approve", body: `One link with the whole week. About ${FOUNDER_TIME.approvalMinutes} minutes.`, accent: true },
  { label: "Jan 11 to 17", title: "It all goes out", body: "Videos and posts go out on LinkedIn and X. We reply to comments every day." },
  { label: "Thu, Jan 14", title: "The loop restarts", body: "Next week's scripts arrive. Nothing else for you to do." },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/how-it-works" },
  openGraph: pageOpenGraph("/how-it-works", TITLE, DESC),
};

export default function HowItWorksPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbs([{ name: "How it works", path: "/how-it-works" }])} />
      <PageHero
        eyebrow="how it works"
        title={<>How much of my time {em("does it take?")}</>}
        lede={`About 70 minutes a week: one recorded hour, plus a ${FOUNDER_TIME.approvalMinutes}-minute approval. ${FOUNDER_TIME.async}`}
      >
        <WeekLine />
      </PageHero>

      <HowItWorks full n="01" />

      <SampleWork n="02" />

      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[860px] px-5 sm:px-8">
          <div className="flex justify-center"><Eyebrow n="03">An example week</Eyebrow></div>
          <H2 className="mt-5 text-center">What does a week {em("look like?")}</H2>
          <p className="measure mx-auto mt-5 text-center text-lg text-fog">
            The two highlighted steps are the only ones that need you.
          </p>
          <div className="mt-14">
            <Timeline items={EXAMPLE_WEEK} />
          </div>
        </div>
      </section>

      <MonthlyOutput />

      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <h2>Who writes the scripts?</h2>
          <p className="answer">We do.</p>
          <p>
            Scripts come from what you already say on sales calls, investor
            calls and in your interviews. They land {FOUNDER_TIME.scriptsBy},
            so you never face a blank page.
          </p>

          <h2>How is the recording directed?</h2>
          <p className="answer">Live, on a call, for the first few weeks.</p>
          <p>
            You record on your own phone or laptop. No kit, no studio. We
            spend the first 10 minutes setting up your frame and sound with
            you, then direct each take until it sounds like you on a good day.
          </p>

          <h2>What happens between recordings?</h2>
          <p className="answer">Everything else is async.</p>
          <p>
            Topics, edits and questions all go through one shared channel, or a
            voice note. There are no other standing meetings.
          </p>

          <h2>What does the monthly report show?</h2>
          <p className="answer">One page: what worked, and what changes next month.</p>
          <p>
            No vanity dashboard. Just which posts and videos landed, the
            replies and messages they started, and the plan for the next month.
          </p>

          <h2>What&rsquo;s included at the start?</h2>
          <ul>
            {BONUSES.map((b) => (
              <li key={b.name}>
                <strong>{b.name}.</strong> {b.detail}
              </li>
            ))}
          </ul>

          <p>
            Ready to try it? <Link href="/pilot">Start with the two-week pilot</Link>, or
            see <Link href="/pricing">the full price</Link>.
          </p>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
