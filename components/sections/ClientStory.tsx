import fs from "node:fs";
import path from "node:path";
import { BRAND } from "@/lib/offer";
import { JsonLd, videoObject } from "@/lib/jsonld";
import { SHOTS } from "@/data/proof";
import Link from "next/link";
import { Chevron, Eyebrow, H2, Shot, em } from "../premium";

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
const QUOTE = "We hired Abhinav around midway through the batch, and he was absolutely amazing.";
/* the day the video was recorded (from the original file) */
const RECORDED = "2026-12-03";

const NAME = "Yousef Helal";
const COMPANIES = "founder of Vendo (YC S26) and Gradon (YC F26)";

const exists = (file: string) =>
  fs.existsSync(path.join(process.cwd(), "public", file.replace(/^\//, "")));

/* the spoken words, read from the captions file so the two can't drift apart */
function readTranscript() {
  if (!exists(CAPTIONS)) return "";
  return fs
    .readFileSync(path.join(process.cwd(), "public", CAPTIONS), "utf8")
    .split(/\r?\n/)
    .filter((l) => l && l !== "WEBVTT" && !l.includes("-->"))
    .join(" ");
}

/* `more` adds two extra founder texts underneath, for the homepage; `brief` is the
   short version for /pilot: the video, with the heading and one text beside it;
   `study` links to the case study */
export default function ClientStory({ more = false, brief = false, study = false, n = "01" }: { more?: boolean; brief?: boolean; study?: boolean; n?: string }) {
  if (!exists(VIDEO)) return null;
  const poster = exists(POSTER) ? POSTER : undefined;
  const captions = exists(CAPTIONS);
  const transcript = readTranscript();

  const heading = (
    <>
      <Eyebrow n={n}>Founder story</Eyebrow>
      <H2 className="mt-5">A YC founder, {em("in his own words.")}</H2>
    </>
  );

  return (
    <section id="client-story" className="scroll-mt-24 px-5 py-24 sm:py-36">
      <JsonLd
        data={videoObject({
          name: `${NAME} on working with ${BRAND.name}`,
          description: `${NAME}, ${COMPANIES}, talks about working with ${BRAND.name}.`,
          contentPath: VIDEO,
          thumbnailPath: poster ?? "/opengraph-image",
          uploadDate: RECORDED,
          transcript: transcript || undefined,
        })}
      />
      <div className="mx-auto max-w-[1200px]">
        {!brief && (
          <div data-reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-[720px]">{heading}</div>
            {study && (
              <Link href="/work/vendo" className="up-btn up-btn-ghost self-start px-5 py-3 text-[0.92rem] sm:self-auto">
                Vendo case study <Chevron />
              </Link>
            )}
          </div>
        )}
        {brief && <div data-reveal className="lg:hidden">{heading}</div>}

        <div className={`grid gap-5 ${brief ? "mt-12 items-center lg:mt-0 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-20" : "mt-14 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-6"}`}>
          <figure data-reveal className="up-card overflow-hidden rounded-[28px] p-2.5">
            <video
              controls
              playsInline
              preload="none"
              poster={poster}
              className="aspect-[478/850] w-full rounded-[22px] bg-black object-cover"
              aria-label={`${NAME}, ${COMPANIES}, on working with ${BRAND.name}`}
            >
              <source src={VIDEO} type="video/mp4" />
              {captions && <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />}
            </video>
            <figcaption className="px-3 pb-2 pt-4">
              <span className="block text-[0.98rem] font-medium">{NAME}</span>
              <span className="block text-[0.85rem]" style={{ color: "var(--mute)" }}>
                Vendo (YC S26) · Gradon (YC F26)
              </span>
              {transcript && (
                <details className="mt-3 text-[0.88rem]" style={{ color: "var(--mute)" }}>
                  <summary className="up-link w-fit cursor-pointer underline underline-offset-4">Read the transcript</summary>
                  <p className="mt-3 leading-relaxed">{transcript}</p>
                </details>
              )}
            </figcaption>
          </figure>

          <div className="grid gap-5 lg:gap-6">
            {brief && <div data-reveal className="mb-6 hidden lg:block">{heading}</div>}
            {QUOTE && (
              <blockquote data-reveal className="up-display text-balance" style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.2rem)", lineHeight: 1.12 }}>
                &ldquo;{QUOTE}&rdquo;
              </blockquote>
            )}
            {(brief ? SHOTS.slice(1, 2) : SHOTS.slice(0, 2)).map((s, i) => (
              <div key={s.src} data-reveal style={{ ["--d" as string]: `${(i + 1) * 120}ms` }} className="flex">
                <div className="flex w-full flex-col">
                  <Shot s={s} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {more && (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:mt-6 lg:gap-6">
            {SHOTS.slice(2, 4).map((s, i) => (
              <div key={s.src} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }} className="grid">
                <Shot s={s} lazy />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
