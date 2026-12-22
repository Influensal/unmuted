"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { SAMPLE_WORK } from "@/data/sample";

const PIECES = SAMPLE_WORK.pieces;

/* the three finished pieces, one at a time. Every panel is in the HTML, so
   search engines and readers without JavaScript lose nothing but the hiding. */
export default function SampleTabs() {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (on + step + PIECES.length) % PIECES.length;
    setOn(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="flex h-full flex-col">
      <div role="tablist" aria-label="What we made from it" onKeyDown={onKey} className="flex flex-wrap gap-2">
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
            className="rounded-full px-4 py-2.5 text-[0.88rem] transition-colors duration-300"
            style={on === i ? { background: "var(--btn-bg)", color: "var(--btn-fg)" } : { background: "var(--ghost)", color: "var(--mute)" }}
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
            className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-500 ${on === i ? "opacity-100" : "invisible opacity-0"}`}
          >
            <div className="space-y-4">
              {p.lines.map((l) => (
                <p key={l.text} className={l.cue ? "grid grid-cols-[3.6rem_1fr] gap-3 leading-relaxed" : "leading-relaxed"}>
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
  );
}
