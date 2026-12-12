"use client";

import { Lightbox, useLightbox } from "./Lightbox";
import type { Reel } from "@/data/reels";

/* reel tiles that play in a lightbox on the page (Instagram's embed, which is
   the only way to play a reel without leaving the site). The Instagram link
   is a small icon in the lightbox corner, not the click target. */
export default function ReelGrid({ reels }: { reels: Reel[] }) {
  const { item, open, show, hide } = useLightbox<Reel>();

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-5">
        {reels.map((reel, i) => (
          <div key={reel.id} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
            <button
              type="button"
              onClick={() => show(reel)}
              className="up-card up-lift group relative block aspect-[9/16] w-full overflow-hidden rounded-[24px] p-2"
              aria-label={`Play: ${reel.label}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- real reel thumbnails, arbitrary source sizes */}
              <img
                src={reel.thumb}
                alt={reel.label}
                className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-[18px] object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-2 rounded-[18px]" style={{ background: "radial-gradient(120% 95% at 50% 100%, rgba(5,5,6,0.5) 0%, transparent 55%)" }} />
              <span
                className="absolute left-1/2 top-1/2 z-[2] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur-md transition-transform duration-500 group-hover:scale-110"
                style={{ background: "rgba(244,241,234,0.92)", color: "#0A0A09" }}
              >
                <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M7 4.5 19 12 7 19.5z" />
                </svg>
              </span>
            </button>
            <p className="mt-4 px-1 text-[0.95rem]">{reel.purpose}</p>
          </div>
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
            className="rounded-2xl bg-black"
            style={{ width: "min(92vw, 400px)", height: "min(76vh, 720px)" }}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </Lightbox>
      )}
    </>
  );
}
