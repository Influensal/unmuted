import Reveal from "../Reveal";
import Section from "../Section";
import VideoTestimonials from "../VideoTestimonials";
import QuoteCard, { type Quote } from "../QuoteCard";

/* four real messages, set as quotes, word for word from the originals. Two
   more sit beside the Yousef video near the top (ClientStory.tsx), so they
   aren't repeated here. */
const QUOTES: Quote[] = [
  { text: "Bangers. Super premium, great lighting, very very clean.", from: "Nate Curtiss", detail: "Unmuted Studio client" },
  { text: "That looks fire dude, proud to put up this sort of stuff on my page.", from: "A founder", detail: "Unmuted Studio client" },
  { text: "Literally just closed a deal from a newsletter lead. Legend.", from: "A founder", detail: "Unmuted Studio client" },
  { text: "Abh, you're COOKING with these, great going man!", from: "A founder", detail: "Unmuted Studio client" },
];

export default function Testimonials() {
  return (
    <Section tone="glow" width="wide" eyebrow="in their words" title="What founders text us after the first batch.">
      <VideoTestimonials />
      <Reveal delay={0.1}>
        <p className="mt-8 text-sm text-mist">
          These founders mention Weffex Studios. That was Unmuted Studio&rsquo;s name before the rebrand.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8">
        {QUOTES.map((q, i) => (
          <Reveal key={q.text} delay={0.06 * i} className="flex">
            <QuoteCard q={q} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
