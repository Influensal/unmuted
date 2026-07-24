"use client";

import { useState } from "react";

/* click-to-load YouTube embed — starts as a thumbnail + play button (same
   interaction language as the site's other video tiles) so three real
   testimonials don't force three iframes onto the page up front */
export default function VideoTestimonial({
  youtubeId,
  label,
}: {
  youtubeId: string;
  label: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div
        className="aspect-video w-full overflow-hidden rounded-[28px]"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={label}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden rounded-[28px] text-center"
      style={{ boxShadow: "var(--card-shadow)" }}
      aria-label={`Play video: ${label}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- external YouTube thumbnail, not a local optimizable asset */}
      <img
        src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(115% 95% at 50% 60%, transparent 40%, rgba(4,5,6,0.6) 100%)",
        }}
      />
      <p className="mono-label absolute left-5 top-5 flex items-center gap-2 text-[#B9BCC1]">
        <span className="animate-rec h-2 w-2 rounded-full bg-signal" />
        {label}
      </p>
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
  );
}
