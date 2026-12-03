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
            A two-time YC founder on working with Unmuted.
          </h2>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 text-left lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <Reveal delay={0.1}>
            {/* self-hosted, click to play with sound: no autoplay */}
            <video
              controls
              playsInline
              preload="metadata"
              poster={poster}
              className="aspect-video w-full rounded-[28px] bg-black object-cover"
              style={{ boxShadow: "var(--card-shadow)" }}
              aria-label={`${NAME}, ${COMPANIES}, on working with Unmuted`}
            >
              <source src={VIDEO} type="video/mp4" />
              {captions && (
                <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />
              )}
            </video>
            <p className="mt-4 text-[0.95rem] text-fog">
              <span className="font-semibold text-paper">{NAME}</span>, {COMPANIES}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <figure>
              {QUOTE && (
                <blockquote
                  className="font-display text-paper"
                  style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.2rem)" }}
                >
                  &ldquo;{QUOTE}&rdquo;
                </blockquote>
              )}
              <figcaption className={QUOTE ? "mt-6" : ""}>
                <p className="font-semibold text-paper">{NAME}</p>
                <p className="mt-1 text-fog">{COMPANIES}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
