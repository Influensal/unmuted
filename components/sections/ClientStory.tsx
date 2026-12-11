import fs from "node:fs";
import path from "node:path";
import Reveal from "../Reveal";

/* One real founder on camera, in place of the old made-up case study.

   The section stays out of the page until the real video exists, so the site
   never ships a placeholder or an invented result. To switch it on, drop
   these into /public:

     yousef-helal-testimonial.mp4   (required: the testimonial, self-hosted)
     yousef-helal-poster.jpg        (optional: a frame of his face)
     yousef-helal-captions.vtt      (optional: captions; most people start muted)

   then set QUOTE below to his strongest line from the transcript, under 20
   words, word for word. No result numbers, no disclaimer labels. */
const VIDEO = "/yousef-helal-testimonial.mp4";
const POSTER = "/yousef-helal-poster.jpg";
const CAPTIONS = "/yousef-helal-captions.vtt";
const QUOTE = "";

const NAME = "Yousef Helal";
const COMPANIES = "founder of Gradon (YC F26) and Vendo (YC S26)";

const exists = (file: string) =>
  fs.existsSync(path.join(process.cwd(), "public", file.replace(/^\//, "")));

export default function ClientStory() {
  if (!exists(VIDEO)) return null;
  const poster = exists(POSTER) ? POSTER : undefined;
  const captions = exists(CAPTIONS);

  return (
    <section id="client-story" className="scroll-mt-24 bg-ink py-24 text-center sm:py-36">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">client story</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 max-w-3xl text-balance text-paper">
            A two-time YC founder on working with Unmuted Studio.
          </h2>
        </Reveal>

        {/* the testimonial is a portrait (9:16) phone video, so it sits in a
            fixed-width column beside the quote instead of filling a 16:9 frame */}
        <div className="mx-auto mt-16 grid max-w-4xl items-center gap-12 text-left lg:grid-cols-[340px_1fr] lg:gap-20">
          <Reveal delay={0.1}>
            {/* self-hosted, click to play with sound: no autoplay */}
            <video
              controls
              playsInline
              preload="metadata"
              poster={poster}
              className="mx-auto aspect-[478/850] w-full max-w-[340px] rounded-[28px] bg-black object-cover"
              style={{ boxShadow: "var(--card-shadow)" }}
              aria-label={`${NAME}, ${COMPANIES}, on working with Unmuted Studio`}
            >
              <source src={VIDEO} type="video/mp4" />
              {captions && (
                <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />
              )}
            </video>
            <p className="mx-auto mt-5 max-w-[340px] text-center text-[0.95rem] text-fog lg:text-left">
              <span className="font-semibold text-paper">{NAME}</span>, {COMPANIES}
            </p>
          </Reveal>

          <Reveal delay={0.16} className={QUOTE ? "" : "hidden lg:block"}>
            <figure>
              {QUOTE && (
                <blockquote
                  className="font-display text-paper"
                  style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.2rem)" }}
                >
                  &ldquo;{QUOTE}&rdquo;
                </blockquote>
              )}
              <figcaption className={QUOTE ? "mt-8" : ""}>
                <p className="font-display text-2xl text-paper">{NAME}</p>
                <p className="mt-2 text-lg text-fog">{COMPANIES}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
