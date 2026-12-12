"use client";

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
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
        {VIDEOS.map((v, i) => (
          <div key={v.youtubeId} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
            <button
              type="button"
              onClick={() => show(v)}
              className="up-card up-lift group relative block aspect-[4/3] w-full overflow-hidden rounded-[28px] p-2"
              aria-label={`Play video: ${v.name}, founder testimonial`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- local cropped video frame, fixed size */}
              <img
                src={v.thumb}
                alt={`${v.name}, founder testimonial video`}
                className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-[20px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-2 rounded-[20px]" style={{ background: "radial-gradient(115% 95% at 50% 60%, transparent 45%, rgba(4,5,6,0.45) 100%)" }} />
              <span
                className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur-md transition-transform duration-500 group-hover:scale-110"
                style={{ background: "rgba(244,241,234,0.92)", color: "#0A0A09" }}
              >
                <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M7 4.5 19 12 7 19.5z" />
                </svg>
              </span>
            </button>
            <p className="mt-4 px-1 font-medium">{v.name}</p>
            <p className="px-1 text-[0.85rem]" style={{ color: "var(--mute)" }}>Founder testimonial</p>
          </div>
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
            className="aspect-video overflow-hidden rounded-2xl bg-black"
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
