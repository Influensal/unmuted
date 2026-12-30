"use client";
/* eslint-disable @next/next/no-img-element -- a 1 KB logo inside the headline */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { KEY_DATE } from "@/lib/offer";
import { glideTo } from "./glide";

/* The homepage headline, and the batch picker that makes it theirs.
   Outreach links can arrive with the batch already picked: /?batch=s26
   Only W27 may ever read about Demo Day: for every other batch it is over. */
const AFTER = "Buyers look you up before they reply. Don't be a blank page.";

const BATCHES = [
  {
    key: "w27",
    label: "W27",
    line: `Demo Day is ${KEY_DATE.display.split(",")[0]}. Be a founder investors already know.`,
  },
  { key: "f26", label: "F26", line: "The batch is over. Now your buyers need to find you." },
  { key: "s26", label: "S26", line: AFTER },
  { key: "x26", label: "X26", line: AFTER },
];

/* before anyone picks: true for every batch */
const ANYONE = "People look you up before they reply. Don't be a blank page.";

const noSub = () => () => {};
const readBatch = () => new URLSearchParams(window.location.search).get("batch")?.toLowerCase() ?? "";
const readOver = () => Date.now() > Date.parse(`${KEY_DATE.iso}T23:59:59-08:00`);

export default function HeroBatch() {
  const [picked, setPicked] = useState("");
  const fromLink = useSyncExternalStore(noSub, readBatch, () => "");
  const demoDayOver = useSyncExternalStore(noSub, readOver, () => false);
  const labels = useRef<Record<string, HTMLLabelElement | null>>({});

  const batch = BATCHES.find((b) => b.key === (picked || fromLink));
  const key = batch?.key;
  const line = !batch ? ANYONE : batch.key === "w27" && demoDayOver ? AFTER : batch.line;

  useEffect(() => {
    const el = key ? labels.current[key] : null;
    if (!el) return;
    glideTo(el);
    const ro = new ResizeObserver(() => glideTo(el));
    ro.observe(el);
    if (el.parentElement) ro.observe(el.parentElement);
    return () => ro.disconnect();
  }, [key]);

  return (
    <>
      <h1 className="up-display up-hook up-rise" style={{ ["--d" as string]: "120ms" }}>
        <span className="inline-block">
          You convinced <img src="/logo-yc.svg" alt="YC" className="up-hook-yc" />
        </span>{" "}
        <span className="inline-block">in 10 minutes.</span>
        <span className="up-serif up-metal block">Now everyone else.</span>
      </h1>

      <fieldset className="up-rise mt-8 sm:mt-10" style={{ ["--d" as string]: "220ms" }}>
        <legend className="mx-auto mb-3 text-[0.88rem]" style={{ color: "var(--mute)" }}>Which batch are you?</legend>
        <div className="up-glide up-batch mx-auto flex w-full max-w-[21rem] rounded-full p-1">
          {BATCHES.map((b) => (
            <label key={b.key} ref={(el) => { labels.current[b.key] = el; }} data-on={key === b.key}>
              <input type="radio" name="batch" value={b.key} checked={key === b.key} onChange={() => setPicked(b.key)} className="sr-only" />
              {b.label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* keyed, so a new batch brings its own line in; the box keeps its height */}
      <div className="up-rise mx-auto mt-7 min-h-[7.3rem] max-w-[21rem] sm:mt-8 sm:min-h-[3.9rem] sm:max-w-[42rem]" style={{ ["--d" as string]: "300ms" }} aria-live="polite">
        <p key={line} className="up-batch-line text-[1.12rem] leading-normal sm:text-[1.2rem]">
          <span className="block text-balance">{line}</span>{" "}
          <span className="mt-2 block text-balance sm:mt-1" style={{ color: "var(--mute)" }}>One hour a week on camera, and we run your LinkedIn and X.</span>
        </p>
      </div>
    </>
  );
}
