import Link from "next/link";
import Reveal from "../Reveal";
import FAQAccordion, { type QAItem } from "../FAQAccordion";
import { JsonLd, faqPage } from "@/lib/jsonld";

const QA: QAItem[] = [
  {
    q: "We just raised. Isn't content a distraction from building?",
    a: "It's one hour on Sunday, reading scripts we write from what you're already saying on sales and investor calls. Everything else is on us: planning, editing, posting, replies and reporting.",
  },
  {
    q: "Will it actually sound like me?",
    a: "Everything starts from your own words: your Sunday recording, your calls, your takes. We don't write in a house style and staple your name on it. If the drafts don't sound like you, we revise them free until they do. And you approve every piece before it goes out.",
  },
  {
    q: "How much does it cost?",
    a: "Unmuted costs $2,500, $5,000 or $8,500 a month depending on the plan (Signal, Engine or Broadcast), on a quarterly commitment with no setup fees.",
  },
  {
    q: "Do I really have to be on camera?",
    a: "Yes, and it's the whole point. Founder-led video is what actually builds trust, which is why we don't touch AI avatars. But it's genuinely one hour, on your phone, reading scripts we hand you.",
  },
  {
    q: "How is this different from a ghostwriter?",
    a: "A ghostwriter gives you text on one channel. We give you video, LinkedIn, X, Instagram, a newsletter, daily replies and a monthly report, all from one hour of your time.",
  },
  {
    q: "What happens in the first 30 days?",
    a: "We start with an onboarding call and plan your first batch that week. You record on Sunday, approve on Monday or Tuesday, and your first posts go live the week after. Your first monthly report lands at day 30.",
  },
  {
    q: "How do I know it's working?",
    a: "Every month you get a plain report of what the content produced: inbound demos, investor DMs, candidate mentions, podcast invites. Not follower counts. The numbers you'd actually bring to a board meeting.",
  },
  {
    q: "What if I miss a Sunday?",
    a: "We keep a buffer of content ahead, so one missed week never leaves your feed empty. The system is built around a busy founder, not a content creator.",
  },
  {
    q: "Am I locked in?",
    a: "It's a quarterly commitment, not annual. Founder content compounds over about 90 days, so that's the shortest window where you can judge it. Founding-rate clients keep their price for life.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-ink pb-24 text-center sm:pb-36">
      <JsonLd data={faqPage(QA, "/")} />
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">before you ask</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 max-w-2xl text-paper">
            The questions every founder asks.
          </h2>
        </Reveal>
        <div className="mx-auto mt-14 max-w-[760px]">
          <FAQAccordion items={QA} defaultOpen={0} />
        </div>
        <Reveal delay={0.1}>
          <Link
            href="/faq"
            className="link-orange mt-10 inline-block text-fog transition-colors hover:text-paper"
          >
            See every question we get asked →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
