"use client";
/* eslint-disable @next/next/no-img-element -- a 1 KB logo inside the headline */

import { useSyncExternalStore } from "react";
import { KEY_DATE } from "@/lib/offer";

/* The homepage headline, and one line under it that fits the visitor's batch.
   Outreach links carry the batch: /?batch=w27, f26, s26 or x26 (docs/batch-links.md).
   Only W27 may ever read about Demo Day: for every other batch it is over. */
const AFTER = "Buyers look you up before they reply. Don't be a blank page.";
const ANYONE = "People look you up before they reply. Don't be a blank page.";

const LINES: Record<string, string> = {
  w27: `Demo Day is ${KEY_DATE.display.split(",")[0]}. Be a founder investors already know.`,
  f26: "The batch is over. Now your buyers need to find you.",
  s26: AFTER,
  x26: AFTER,
};

function readLine() {
  const batch = new URLSearchParams(window.location.search).get("batch")?.toLowerCase() ?? "";
  if (!Object.hasOwn(LINES, batch)) return ANYONE;
  const demoDayOver = Date.now() > Date.parse(`${KEY_DATE.iso}T23:59:59-08:00`);
  return batch === "w27" && demoDayOver ? AFTER : LINES[batch];
}

/* `side` is the left-aligned version, for a hero with something on its right */
export default function HeroBatch({ side = false }: { side?: boolean }) {
  const line = useSyncExternalStore(() => () => {}, readLine, () => ANYONE);

  return (
    <>
      <h1 className={`up-display up-hook up-rise ${side ? "up-hook-side" : ""}`} style={{ ["--d" as string]: "120ms" }}>
        <span className="inline-block">
          You convinced <img src="/logo-yc.svg" alt="YC" className="up-hook-yc" />
        </span>{" "}
        <span className="inline-block">in 10 minutes.</span>
        <span className="up-serif up-metal block">Now everyone else.</span>
      </h1>

      <p className={`up-rise mx-auto mt-8 max-w-[21rem] text-[1.12rem] leading-normal sm:max-w-[42rem] sm:text-[1.25rem] ${side ? "lg:mx-0" : "sm:mt-10"}`} style={{ ["--d" as string]: "240ms" }}>
        <span className="block text-balance">{line}</span>{" "}
        <span className="mt-2 block text-balance sm:mt-1" style={{ color: "var(--mute)" }}>One hour a week on camera, and we run your LinkedIn and X.</span>
      </p>
    </>
  );
}
