import Reveal from "../Reveal";
import VideoTestimonials from "../VideoTestimonials";

/* the six most readable real messages, shown as-is with no added captions
   (the names already visible inside the screenshots stay; nothing is added).
   Alt text transcribes each message for screen readers. The other four
   screenshots stay in /public but are too small to read at this size.
   Ordered in pairs of similar shape so each row of the grid sits level. */
const SCREENSHOT_TESTIMONIALS = [
  {
    src: "/Testimonial 8.png",
    alt: "Message screenshot from Nate Curtiss: bangers, can u add to notion. Super premium, great lighting, very very clean.",
  },
  {
    src: "/Testimonial 2.png",
    alt: "Message screenshot from Nour (Vendo S26): Final video looks great, thanks Abhinav!",
  },
  {
    src: "/Testimonial 9.png",
    alt: "Text message screenshot: Thank you Abhinav that looks SO GOOD! Unmuted is probably the easiest agency I've worked with so far!",
  },
  {
    src: "/Testimonial 5.png",
    alt: "Text message screenshot: That looks fire dude, proud to put up this sort of stuff on my page.",
  },
  {
    // the original is a 1000px-wide screenshot with a small bubble; this is the
    // same message cropped tight so its text is as large as the others
    src: "/testimonial-chat-newsletter-lead.png",
    alt: "Text message screenshot: literally just closed a deal from a newsletter lead, legend.",
  },
  {
    src: "/Testimonial 3.png",
    alt: "Text message screenshot: Abh, you're cooking with these, great going man!",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ink pb-24 text-center sm:pb-36">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">in their words</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-6 max-w-3xl text-balance text-paper">
            What founders text us after the first batch.
          </h2>
        </Reveal>

        {/* real founder video testimonials */}
        <div className="mt-20">
          <VideoTestimonials />
        </div>
        <Reveal delay={0.1}>
          <p className="mt-8 text-sm text-mist">
            These founders mention Weffex Studios. That was Unmuted
            Studio&rsquo;s name before the rebrand.
          </p>
        </Reveal>

        {/* real reaction screenshots: two columns so each one is big enough to
            read, level rows so it reads as a grid, not a collage */}
        <Reveal delay={0.14}>
          <div className="mx-auto mt-24 grid max-w-[1000px] grid-cols-1 items-center gap-x-10 gap-y-10 sm:grid-cols-2 sm:gap-y-12">
            {SCREENSHOT_TESTIMONIALS.map((shot) => (
              <div
                key={shot.src}
                className="overflow-hidden rounded-2xl"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- real screenshot assets, arbitrary source sizes */}
                <img src={shot.src} alt={shot.alt} className="block w-full" loading="lazy" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
