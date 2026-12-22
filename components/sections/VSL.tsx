import fs from "node:fs";
import path from "node:path";
import { ABOUT, BRAND } from "@/lib/offer";

/* The sales video at the top of the homepage: Abhinav, on camera.

   To add it, drop these into /public (nothing else to change):
     vsl.mp4            the video, 16:9, ideally under 15 MB
     vsl-poster.jpg     optional: the still shown before it plays
     vsl-captions.vtt   optional: captions, most people start muted

   Until vsl.mp4 exists, a labelled placeholder shows in development only.
   The live site shows nothing, so an empty box can never go out. */
const has = (f: string) => fs.existsSync(path.join(process.cwd(), "public", f));

export default function VSL() {
  const ready = has("vsl.mp4");
  if (!ready && process.env.NODE_ENV === "production") return null;

  return (
    <figure id="vsl" className="up-card mx-auto mt-14 max-w-[900px] rounded-[28px] p-2.5 text-left sm:mt-16">
      {ready ? (
        <video
          controls
          playsInline
          preload="none"
          poster={has("vsl-poster.jpg") ? "/vsl-poster.jpg" : undefined}
          className="aspect-video w-full rounded-[22px] bg-black object-cover"
          aria-label={`${ABOUT.founderName}, founder of ${BRAND.name}, explains how it works`}
        >
          <source src="/vsl.mp4" type="video/mp4" />
          {has("vsl-captions.vtt") && <track kind="captions" src="/vsl-captions.vtt" srcLang="en" label="English" default />}
        </video>
      ) : (
        <div className="up-stage grid aspect-video w-full place-items-center rounded-[22px] px-6 text-center">
          <div>
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full sm:h-16 sm:w-16" style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>
              <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true"><path d="M7 4.5 19 12 7 19.5z" /></svg>
            </span>
            <p className="mt-4 text-[0.95rem] font-medium">Your video goes here</p>
            <p className="mt-1 text-[0.82rem]" style={{ color: "var(--mute)" }}>Placeholder, only visible in dev</p>
          </div>
        </div>
      )}
      <figcaption className="flex flex-wrap items-baseline gap-x-3 px-3 pb-2 pt-4">
        <span className="text-[0.98rem] font-medium">{ABOUT.founderName}</span>
        <span className="text-[0.85rem]" style={{ color: "var(--mute)" }}>{`${ABOUT.founderRole}, ${BRAND.name}`}</span>
      </figcaption>
    </figure>
  );
}
