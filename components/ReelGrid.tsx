"use client";

import Reveal from "./Reveal";
import { Lightbox, useLightbox } from "./Lightbox";
import type { Reel } from "@/data/reels";

/* reel tiles that play in a lightbox on the page (Instagram's embed, which is
   the only way to play a reel without leaving the site). The Instagram link
   is a small icon in the lightbox corner, not the click target. */
export default function ReelGrid({ reels }: { reels: Reel[] }) {
  const { item, open, show, hide } = useLightbox<Reel>();

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {reels.map((reel, i) => (
          <Reveal
            key={reel.id}
            delay={i * 0.07}
            className={i % 2 === 1 ? "lg:translate-y-10" : ""}
          >
            <button
              type="button"
              onClick={() => show(reel)}
              className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2"
              style={{
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.05), 0 24px 60px rgba(0,0,0,0.5)",
              }}
              aria-label={`Play: ${reel.label}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- real reel thumbnails, arbitrary source sizes */}
              <img
                src={reel.thumb}
                alt={reel.label}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 95% at 50% 100%, rgba(5,5,6,0.55) 0%, transparent 55%)",
                }}
              />
              <span
                className="absolute left-1/2 top-1/2 z-[2] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(232,93,17,0.7)]"
                style={{ background: "rgba(11,12,13,0.55)" }}
              >
                <span className="absolute inset-0 rounded-full bg-signal opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <svg
                  viewBox="0 0 24 24"
                  className="relative ml-0.5 h-5 w-5 fill-[#F4F4F2] transition-colors group-hover:fill-[#0B0C0D]"
                  aria-hidden="true"
                >
                  <path d="M7 4.5 19 12 7 19.5z" />
                </svg>
              </span>
            </button>
            <p className="mono-label mt-4 text-mist">{reel.purpose}</p>
          </Reveal>
        ))}
      </div>

      {item && (
        <Lightbox
          open={open}
          onClose={hide}
          title={item.label}
          externalHref={item.url}
          externalLabel="Open this reel on Instagram"
        >
          <iframe
            src={`https://www.instagram.com/reel/${item.instagramId}/embed/`}
            title={item.label}
            className="rounded-2xl bg-[#0B0C0D]"
            style={{ width: "min(92vw, 400px)", height: "min(76vh, 720px)" }}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </Lightbox>
      )}
    </>
  );
}
