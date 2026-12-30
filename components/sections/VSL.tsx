import fs from "node:fs";
import path from "node:path";
import { ABOUT, BRAND } from "@/lib/offer";

/* The sales video at the top of the homepage: Abhinav, on camera.

   To add it, drop these into /public (nothing else to change):
     vsl.mp4            the video, 16:9, ideally under 15 MB
     vsl-poster.jpg     optional: the still shown before it plays
     vsl-captions.vtt   optional: captions, most people start muted

   Until vsl.mp4 exists, nothing shows. */
const has = (f: string) => fs.existsSync(path.join(process.cwd(), "public", f));

export default function VSL() {
  if (!has("vsl.mp4")) return null;

  return (
    <figure id="vsl" className="up-card mx-auto mt-14 max-w-[900px] rounded-[28px] p-2.5 text-left sm:mt-16">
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
      <figcaption className="flex flex-wrap items-baseline gap-x-3 px-3 pb-2 pt-4">
        <span className="text-[0.98rem] font-medium">{ABOUT.founderName}</span>
        <span className="text-[0.85rem]" style={{ color: "var(--mute)" }}>{`${ABOUT.founderRole}, ${BRAND.name}`}</span>
      </figcaption>
    </figure>
  );
}
