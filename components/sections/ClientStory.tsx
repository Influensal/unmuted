import fs from "node:fs";
import path from "node:path";
import Reveal from "../Reveal";
import Section from "../Section";
import QuoteCard, { type Quote } from "../QuoteCard";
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

/* two real messages, set as quotes (word for word from the originals) */
const PROOF: Quote[] = [
  { text: "Final video looks great, thanks Abhinav!", from: "Nour", detail: "Vendo (YC S26)" },
  {
    text: "That looks SO GOOD! Unmuted is probably the easiest agency I've worked with so far!",
    from: "A founder",
    detail: "Unmuted Studio client",
  },
];

const exists = (file: string) =>
  fs.existsSync(path.join(process.cwd(), "public", file.replace(/^\//, "")));

export default function ClientStory() {
  if (!exists(VIDEO)) return null;
  const poster = exists(POSTER) ? POSTER : undefined;
  const captions = exists(CAPTIONS);

  return (
    <Section width="wide" eyebrow="from the batch" title={`A two-time YC founder on working with ${BRAND.name}.`}>
      <JsonLd
        data={videoObject({
          name: `${NAME} on working with ${BRAND.name}`,
          description: `${NAME}, ${COMPANIES}, talks about working with ${BRAND.name}.`,
          contentPath: VIDEO,
          thumbnailPath: poster ?? "/opengraph-image",
          uploadDate: RECORDED,
        })}
      />

      {/* the portrait video on the left; two quotes on the right fill exactly
          its height, so both columns start and end on the same line */}
      <div className="grid items-stretch gap-6 text-left md:grid-cols-[300px_1fr] lg:gap-8">
        <Reveal className="flex">
          <figure className="flex w-full flex-col">
            {/* self-hosted, click to play with sound: no autoplay, and no
                video bytes until a visitor presses play (the poster shows) */}
            <video
              controls
              playsInline
              preload="none"
              poster={poster}
              className="mx-auto aspect-[478/850] w-full max-w-[300px] rounded-3xl bg-black object-cover"
              style={{ boxShadow: "var(--card-shadow)" }}
              aria-label={`${NAME}, ${COMPANIES}, on working with ${BRAND.name}`}
            >
              <source src={VIDEO} type="video/mp4" />
              {captions && <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />}
            </video>
          </figure>
        </Reveal>

        <div className="flex flex-col gap-6 lg:gap-8">
          <Reveal delay={0.06} className="flex-1">
            <div
              className="flex h-full flex-col justify-center rounded-3xl p-7 sm:p-9"
              style={{
                background:
                  "radial-gradient(120% 90% at 0% 0%, rgba(232,93,17,0.16), transparent 60%), var(--surface-grad-2)",
                boxShadow: "var(--card-shadow)",
              }}
            >
              <p className="mono-label text-signal">on camera</p>
              <p className="font-display mt-4 text-2xl text-paper sm:text-[1.9rem]" style={{ lineHeight: 1.2 }}>
                {QUOTE ? `“${QUOTE}”` : NAME}
              </p>
              <p className="mt-3 text-fog">{QUOTE ? `${NAME}, ${COMPANIES}` : COMPANIES.replace(/^founder/, "Founder")}</p>
            </div>
          </Reveal>
          <div className="grid flex-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {PROOF.map((q, i) => (
              <Reveal key={q.from} delay={0.1 + i * 0.05} className="flex">
                <QuoteCard q={q} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
