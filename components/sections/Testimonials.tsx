import Reveal from "../Reveal";
import VideoTestimonial from "../VideoTestimonial";

const VIDEO_TESTIMONIALS = [
  { youtubeId: "8SCV92s_hXc", label: "founder testimonial" },
  { youtubeId: "XaXNkwnb1kY", label: "founder testimonial" },
  { youtubeId: "FG25NwjcG84", label: "founder testimonial" },
];

/* real reaction screenshots, shown as-is with no added captions —
   alt text transcribes each message for screen readers without
   putting a visible caption under the image */
const SCREENSHOT_TESTIMONIALS = [
  {
    src: "/Testimonial 1.png",
    alt: "Text message screenshot: Holy shit that looks so good. That's uncanny bro.",
  },
  {
    src: "/Testimonial 2.png",
    alt: "Message screenshot from Nour (Vendo S26): Final video looks great, thanks Abhinav!",
  },
  {
    src: "/Testimonial 3.png",
    alt: "Text message screenshot: Abh, you're cooking with these, great going man!",
  },
  {
    src: "/Testimonial 4.png",
    alt: "Text message screenshot: literally just closed a deal from a newsletter lead, legend.",
  },
  {
    src: "/Testimonial 5.png",
    alt: "Text message screenshot: That looks fire dude, proud to put up this sort of stuff on my page.",
  },
  {
    src: "/Testimonial 6.png",
    alt: "Discord message screenshot from maizie: fireeee, this came out so good!",
  },
  {
    src: "/Testimonial 7.png",
    alt: "Message screenshot from Jasen Hunt: yeah looks fire dude.",
  },
  {
    src: "/Testimonial 8.png",
    alt: "Message screenshot from Nate Curtiss: bangers, can u add to notion. Super premium, great lighting, very very clean.",
  },
  {
    src: "/Testimonial 9.png",
    alt: "Text message screenshot: Thank you Abhinav that looks SO GOOD! Unmuted is probably the easiest agency I've worked with so far!",
  },
  {
    src: "/Testimonial 10.png",
    alt: "Text message screenshot: Mike loved the videos Abhinav! P.S. it's very hard to impress him.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ink pb-20 text-center sm:pb-36">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">§05 / in their words</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 max-w-3xl text-paper">
            Hear it from the founders themselves.
          </h2>
        </Reveal>

        {/* real founder video testimonials */}
        <Reveal delay={0.12}>
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VIDEO_TESTIMONIALS.map((v) => (
              <VideoTestimonial key={v.youtubeId} youtubeId={v.youtubeId} label={v.label} />
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mono-label mt-6 text-steel">
            these founders mention Weffex Studios, unmuted&rsquo;s name before the rebrand
          </p>
        </Reveal>

        {/* real reaction screenshots — shown as-is, no fabricated captions */}
        <Reveal delay={0.2}>
          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {SCREENSHOT_TESTIMONIALS.map((shot) => (
              <div
                key={shot.src}
                className="mb-5 break-inside-avoid overflow-hidden rounded-2xl"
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
