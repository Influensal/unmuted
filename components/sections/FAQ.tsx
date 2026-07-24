import Link from "next/link";
import Reveal from "../Reveal";
import FAQAccordion from "../FAQAccordion";

const QA = [
  {
    q: "Will it actually sound like me, or like a marketing team?",
    a: "Everything starts from your own words: your Sunday recording, your calls, your takes. We don't write in a house style and staple your name on it. If the drafts don't sound like you, we revise them free until they do. And you approve every piece before it goes out.",
  },
  {
    q: "How is this different from hiring a ghostwriter?",
    a: "A ghostwriter gives you text on one channel. Unmuted is a full department: video, LinkedIn, X, Instagram, a newsletter, daily engagement, and a monthly report, all from one hour of your time. It's the difference between hiring one freelancer and hiring a whole team you'd otherwise pay $8,500+/mo for.",
  },
  {
    q: "Do I really have to be on camera?",
    a: "Yes, and it's the whole point. Founder-led video is what actually builds trust, which is why we don't touch AI avatars. But it's genuinely one hour, on your phone, reading scripts we hand you.",
  },
  {
    q: "What if I miss a Sunday?",
    a: "We keep a buffer of content ahead, so one missed week never leaves your feed empty. The system is built around a busy founder, not a content creator.",
  },
  {
    q: "How do I know it's working?",
    a: "Every month you get a plain report of what the content produced: inbound demos, investor DMs, candidate mentions, podcast invites. Not follower counts. The numbers you'd actually bring to a board meeting.",
  },
  {
    q: "Am I locked into a long contract?",
    a: "It's a quarterly commitment, because founder content compounds over 90 days, not because we're trying to trap you. Founding-rate founders keep their price for life.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-ink pb-20 text-center sm:pb-36">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">§07 / before you ask</p>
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
