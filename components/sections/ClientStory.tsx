import fs from "node:fs";
import path from "node:path";
import Reveal from "../Reveal";
import { BRAND } from "@/lib/offer";
import { JsonLd, videoObject } from "@/lib/jsonld";

/* The proof strip, on the second screen: one real founder on camera, with
   two real founder texts beside him. Nothing here is made up.

   Files in /public:
     yousef-helal-testimonial.mp4   (required: the testimonial, self-hosted)
     yousef-helal-poster.jpg        (optional: a frame of his face)
     yousef-helal-captions.vtt      (optional: captions; most people start muted)

   QUOTE: his strongest line from the video, word for word, under 20 words.
   Leave empty until confirmed. No result numbers, no disclaimer labels. */
const VIDEO = "/yousef-helal-testimonial.mp4";
const POSTER = "/yousef-helal-poster.jpg";
const CAPTIONS = "/yousef-helal-captions.vtt";
const QUOTE = "";
/* the day the video was recorded (from the original file) */
const RECORDED = "2026-12-03";

const NAME = "Yousef Helal";
const COMPANIES = "founder of Vendo (YC S26) and Gradon (YC F26)";

/* two real messages, shown as-is (they no longer appear in the wall lower
   down, so nothing is shown twice) */
const PROOF_TEXTS = [
  {
    src: "/Testimonial 2.png",
    alt: "Message screenshot from Nour (Vendo S26): Final video looks great, thanks Abhinav!",
    from: "Nour, Vendo (YC S26)",
  },
  {
    src: "/Testimonial 9.png",
    alt: "Text message screenshot: Thank you Abhinav that looks SO GOOD! Unmuted is probably the easiest agency I've worked with so far!",
    from: "A founder, after their first batch",
  },
];

const exists = (file: string) =>
  fs.existsSync(path.join(process.cwd(), "public", file.replace(/^\//, "")));

export default function ClientStory() {
  if (!exists(VIDEO)) return null;
  const poster = exists(POSTER) ? POSTER : undefined;
  const captions = exists(CAPTIONS);

  return (
    <section id="client-story" className="scroll-mt-24 bg-ink py-20 text-center sm:py-28">
      <JsonLd
        data={videoObject({
          name: `${NAME} on working with ${BRAND.name}`,
          description: `${NAME}, ${COMPANIES}, talks about working with ${BRAND.name}.`,
          contentPath: VIDEO,
          thumbnailPath: poster ?? "/opengraph-image",
          uploadDate: RECORDED,
        })}
      />
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">from the batch</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 max-w-3xl text-balance text-paper">
            A two-time YC founder on working with {BRAND.name}.
          </h2>
        </Reveal>

        {/* the testimonial is a portrait (9:16) phone video, so it sits in a
            fixed-width column, with the two founder texts beside it */}
        <div className="mx-auto mt-14 grid max-w-4xl items-center gap-12 text-left lg:grid-cols-[320px_1fr] lg:gap-16">
          <Reveal delay={0.1}>
            <figure>
              {/* self-hosted, click to play with sound: no autoplay, and no
                  video bytes until a visitor presses play (the poster shows) */}
              <video
                controls
                playsInline
                preload="none"
                poster={poster}
                className="mx-auto aspect-[478/850] w-full max-w-[320px] rounded-[28px] bg-black object-cover"
                style={{ boxShadow: "var(--card-shadow)" }}
                aria-label={`${NAME}, ${COMPANIES}, on working with ${BRAND.name}`}
              >
                <source src={VIDEO} type="video/mp4" />
                {captions && (
                  <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />
                )}
              </video>
              <figcaption className="mx-auto mt-5 max-w-[320px] text-center text-[0.95rem] text-fog">
                <span className="font-semibold text-paper">{NAME}</span>, {COMPANIES}
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col gap-8">
            {QUOTE && (
              <Reveal delay={0.14}>
                <blockquote
                  className="font-display text-paper"
                  style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.2rem)" }}
                >
                  &ldquo;{QUOTE}&rdquo;
                </blockquote>
              </Reveal>
            )}
            <Reveal delay={0.16}>
              <div
                className="rounded-[28px] p-5 sm:p-7"
                style={{ background: "var(--surface-grad)", boxShadow: "var(--card-shadow)" }}
              >
                <p className="mono-label text-mist">what founders text us</p>
                <ul className="mt-5 space-y-6">
                  {PROOF_TEXTS.map((shot) => (
                    <li key={shot.src}>
                      <div className="overflow-hidden rounded-2xl" style={{ boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- real screenshot assets, arbitrary source sizes */}
                        <img src={shot.src} alt={shot.alt} className="block w-full" loading="lazy" />
                      </div>
                      <p className="mt-2.5 flex items-center gap-2 text-[0.9rem] text-fog">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
                        {shot.from}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
