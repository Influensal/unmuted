import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { BRAND, FOUNDER_TIME, WEEK_STEPS, MONTHLY_OUTPUT, BONUSES } from "@/lib/offer";

const TITLE = "How it works: one recorded hour a week";
const DESC = `How ${BRAND.name} works: scripts arrive by ${FOUNDER_TIME.scriptsBy}, you record one directed hour, approve in ${FOUNDER_TIME.approvalMinutes} minutes, and we post and reply on LinkedIn and X all week.`;

/* one example week, with real dates (1 Jan 2027 is a Friday) */
const EXAMPLE_WEEK = [
  { day: "Thu, Jan 7", what: "Scripts and talking points for next week land in your shared channel." },
  { day: "Fri, Jan 8", what: "You record for one hour at a time you picked. We direct you live." },
  { day: "Mon, Jan 11", what: `One link with the whole week. You approve in about ${FOUNDER_TIME.approvalMinutes} minutes.` },
  { day: "Mon to Sun, Jan 11 to 17", what: "Videos and posts go out on LinkedIn and X. We reply to comments every day." },
  { day: "Thu, Jan 14", what: "Next week's scripts arrive, and the loop starts again." },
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
        title="How much of my time does it take?"
        lede={`About 70 minutes a week: one recorded hour, plus a ${FOUNDER_TIME.approvalMinutes}-minute approval. ${FOUNDER_TIME.async}`}
      />

      {/* the four steps */}
      <section className="bg-ink pb-20 sm:pb-28">
        <ol className="mx-auto grid max-w-5xl gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {WEEK_STEPS.map((s, i) => (
            <li key={s.title} className="card-surface rounded-3xl p-6 text-left sm:p-7">
              <span className="font-mono text-sm text-signal">{`0${i + 1}`}</span>
              <p className="mono-label mt-3 text-mist">{s.when}</p>
              <h2 className="font-display mt-2 text-xl text-paper">{s.title}</h2>
              <p className="mt-2 text-fog">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <h2>Who writes the scripts?</h2>
          <p className="answer">We do.</p>
          <p>
            Scripts come from what you already say on sales calls, investor
            calls and in the shared channel. They land by {FOUNDER_TIME.scriptsBy},
            so you never face a blank page.
          </p>

          <h2>How is the recording directed?</h2>
          <p className="answer">Live, on a call, for the first few weeks.</p>
          <p>
            You record on the kit we ship: a mic, a light and a phone mount.
            We set up your frame on a short call, then direct each take until
            it sounds like you on a good day.
          </p>

          <h2>How does approval work?</h2>
          <p className="answer">
            One link with the whole week. It takes about {FOUNDER_TIME.approvalMinutes} minutes.
          </p>
          <p>
            Approve it, change a word, or tell us something doesn&rsquo;t sound
            like you. Nothing goes out unseen.
          </p>

          <h2>What happens between recordings?</h2>
          <p className="answer">Everything else is async.</p>
          <p>
            Topics, edits and questions all go through one shared channel, or a
            voice note. There are no other standing meetings.
          </p>

          <h2>What does a real week look like?</h2>
          <p>Here is one example week, with real dates:</p>
          <div className="table-wrap">
            <table>
              <tbody>
                {EXAMPLE_WEEK.map((d) => (
                  <tr key={d.day}>
                    <td>{d.day}</td>
                    <td>{d.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>What do I get each month?</h2>
          <ul>
            {MONTHLY_OUTPUT.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>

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
