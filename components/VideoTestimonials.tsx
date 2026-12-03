"use client";

import Reveal from "./Reveal";
import { Lightbox, useLightbox } from "./Lightbox";

/* the thumbnails are clean crops of the real testimonial videos: no logo,
   no baked-in name or "Testimonial" label. The name lives in HTML under the
   tile instead, so it can't collide with anything in the image. Add a
   `company` here only if it's confirmed. */
type VideoTestimonialItem = {
  youtubeId: string;
  name: string;
  thumb: string;
};

const VIDEOS: VideoTestimonialItem[] = [
  {
    youtubeId: "8SCV92s_hXc",
    name: "Alex Makowski",
    thumb: "/testimonial-alex-makowski.jpg",
  },
  {
    youtubeId: "XaXNkwnb1kY",
    name: "A.C Rockett",
    thumb: "/testimonial-ac-rockett.jpg",
  },
  {
    youtubeId: "FG25NwjcG84",
    name: "Jordan Dominguez",
    thumb: "/testimonial-jordan-dominguez.jpg",
  },
];

export default function VideoTestimonials() {
  const { item, open, show, hide } = useLightbox<VideoTestimonialItem>();

  return (
    <>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
        {VIDEOS.map((v, i) => (
          <Reveal key={v.youtubeId} delay={i * 0.07}>
            <button
              type="button"
              onClick={() => show(v)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[28px]"
              style={{ boxShadow: "var(--card-shadow)" }}
              aria-label={`Play video: ${v.name}, founder testimonial`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- local cropped video frame, fixed size */}
              <img
                src={v.thumb}
                alt={`${v.name}, founder testimonial video`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(115% 95% at 50% 60%, transparent 45%, rgba(4,5,6,0.5) 100%)",
                }}
              />
              <span
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-300 group-hover:shadow-[0_0_48px_rgba(232,93,17,0.65)]"
                style={{ background: "rgba(11,12,13,0.55)" }}
              >
                <span className="absolute inset-0 rounded-full bg-signal opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <svg
                  viewBox="0 0 24 24"
                  className="relative ml-1 h-6 w-6 fill-[#F4F4F2] transition-colors group-hover:fill-[#0B0C0D]"
                  aria-hidden="true"
                >
                  <path d="M7 4.5 19 12 7 19.5z" />
                </svg>
              </span>
            </button>
            <p className="font-display mt-5 text-lg text-paper">{v.name}</p>
            <p className="mono-label mt-1 text-steel">founder testimonial</p>
          </Reveal>
        ))}
      </div>

      {item && (
        <Lightbox
          open={open}
          onClose={hide}
          title={`${item.name}, founder testimonial`}
          externalHref={`https://www.youtube.com/watch?v=${item.youtubeId}`}
          externalLabel="Open this video on YouTube"
        >
          <div
            className="aspect-video overflow-hidden rounded-2xl bg-[#0B0C0D]"
            style={{ width: "min(92vw, 960px)" }}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
              title={`${item.name}, founder testimonial`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </Lightbox>
      )}
    </>
  );
}
