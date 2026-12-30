"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { SAMPLE_WORK } from "@/data/sample";
import { glideTo } from "./glide";

const PIECES = SAMPLE_WORK.pieces;

/* The edit, made visible. On the left, the rough answer: the filler gets struck out
   as it scrolls in, and the words the chosen piece was built from are underlined in
   gold. Pick another piece and the gold moves to the words that one used.

   Every panel is in the HTML, so search engines and readers without JavaScript
   lose nothing but the hiding. */
export default function SampleEdit() {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = PIECES[on].key;

  useEffect(() => {
    const el = tabs.current[on];
    if (!el?.parentElement) return;
    glideTo(el);
    // font loading and resizing both change where the tab sits
    const ro = new ResizeObserver(() => glideTo(el));
    ro.observe(el);
    ro.observe(el.parentElement);
    return () => ro.disconnect();
  }, [on]);

  function onKey(e: KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (on + step + PIECES.length) % PIECES.length;
    setOn(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div className="p-7 sm:p-12" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
        <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>What you say</p>
        <p className="mt-5 font-medium">{SAMPLE_WORK.question}</p>
        <p className="up-serif mt-5 text-[1.3rem] sm:text-[1.5rem]" style={{ lineHeight: 1.5, color: "var(--mute)" }}>
          &ldquo;
          {SAMPLE_WORK.answer.map((part) =>
            part.cut ? (
              <span key={part.text} className="up-cut">{part.text}</span>
            ) : part.used ? (
              <span key={part.text} className="up-kept" data-on={part.used.includes(current)}>{part.text}</span>
            ) : (
              part.text
            ),
          )}
          &rdquo;
        </p>
        <p className="mt-7 text-[0.85rem]" style={{ color: "var(--mute)" }}>
          Underlined: what we kept for the {PIECES[on].tab.replace("Video", "video")}.
        </p>
      </div>

      <div className="flex flex-col p-7 sm:p-12" style={{ boxShadow: "inset 1px 0 0 var(--line)" }}>
        <div role="tablist" aria-label="What we made from it" onKeyDown={onKey} className="up-glide up-tabs flex w-full rounded-full p-1 sm:w-fit">
          {PIECES.map((p, i) => (
            <button
              key={p.key}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`sample-tab-${p.key}`}
              aria-controls={`sample-${p.key}`}
              aria-selected={on === i}
              tabIndex={on === i ? 0 : -1}
              onClick={() => setOn(i)}
              className="min-h-11 flex-1 whitespace-nowrap rounded-full px-2 text-[0.82rem] sm:px-5 sm:text-[0.88rem]"
            >
              {p.tab}
            </button>
          ))}
        </div>
        {/* the panels share one grid cell, so switching never moves the page */}
        <div className="mt-8 grid flex-1">
          {PIECES.map((p, i) => (
            <div
              key={p.key}
              role="tabpanel"
              id={`sample-${p.key}`}
              aria-labelledby={`sample-tab-${p.key}`}
              data-on={on === i}
              className="up-panel col-start-1 row-start-1 flex flex-col"
            >
              <div className="space-y-4">
                {p.lines.map((l, n) => (
                  <p key={l.text} className={`up-line ${l.cue ? "grid grid-cols-[3.6rem_1fr] gap-3 leading-relaxed" : "leading-relaxed"}`} style={{ ["--n" as string]: n }}>
                    {l.cue && <span className="pt-0.5 text-[0.82rem]" style={{ color: "var(--accent)" }}>{l.cue}</span>}
                    <span>{l.text}</span>
                  </p>
                ))}
              </div>
              <p className="mt-auto pt-8 text-[0.85rem]" style={{ color: "var(--mute)" }}>{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
