"use client";

import { useState } from "react";
import { LinkedInIcon, XIcon } from "./BrandIcons";

/* The hero headline: the line every founder has heard on a call, with a switch
   that ends it. Turning it on lights the two platforms and lifts the wave behind
   the hero (see .up-hero in globals.css, which reads aria-checked). */
export default function HeroHook() {
  const [live, setLive] = useState(false);

  return (
    <h1 className="up-display up-hook up-rise mt-9" data-live={live} style={{ ["--d" as string]: "120ms" }}>
      <span className="block">
        You&rsquo;re{" "}
        <span className="up-swap">
          <span aria-hidden={live}>on mute</span>
          <span aria-hidden={!live} className="up-serif up-metal">unmuted.</span>
        </span>
      </span>{" "}
      <span className="up-hook-row">
        <button
          type="button"
          role="switch"
          aria-checked={live}
          aria-label="Unmute"
          onClick={() => setLive(!live)}
          className="up-mic"
        >
          <span className="up-mic-label" aria-hidden="true">
            <span>Unmute</span>
            <span>Live</span>
          </span>
          <span className="up-mic-knob" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
              <path className="up-mic-slash" d="M4 3.5 20 20.5" pathLength={1} />
            </svg>
          </span>
        </button>
        <span>on</span>
        <span className="up-app up-app-in" role="img" aria-label="LinkedIn"><LinkedInIcon className="h-[58%] w-[58%]" /></span>
        <span className="sr-only">and</span>
        <span className="up-app up-app-x" role="img" aria-label="X"><XIcon className="h-[54%] w-[54%]" /></span>
      </span>
    </h1>
  );
}
