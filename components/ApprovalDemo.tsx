"use client";

import { useState } from "react";

export type Slot = { day: string; label: string };

/* The approval, to try. Tap a piece to ask for a change, approve the rest, undo.
   An example week: nothing here is sent anywhere. */
export default function ApprovalDemo({ slots }: { slots: Slot[] }) {
  const [flagged, setFlagged] = useState<string[]>([]);
  const [approved, setApproved] = useState(false);
  const left = slots.length - flagged.length;

  const flag = (day: string) =>
    setFlagged((f) => (f.includes(day) ? f.filter((d) => d !== day) : [...f, day]));

  return (
    <div className="p-7 sm:p-12" style={{ boxShadow: "inset 1px 0 0 var(--line)" }}>
      <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>An example week. Try it.</p>
      <ul className="mt-4">
        {slots.map((s, i) => {
          const change = flagged.includes(s.day);
          const state = change ? "change" : approved ? "live" : "wait";
          return (
            <li key={s.day} style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
              <button
                type="button"
                disabled={approved}
                aria-pressed={change}
                aria-label={`${s.day}, ${s.label}. Ask for a change`}
                onClick={() => flag(s.day)}
                className="up-slot flex min-h-[3.4rem] w-full items-center gap-4 text-left"
              >
                <span className="w-9 shrink-0 text-[0.85rem]" style={{ color: "var(--accent)" }}>{s.day}</span>
                <span className="flex-1 leading-snug">{s.label}</span>
                <span className="up-state" data-state={state} style={{ ["--n" as string]: i }} aria-hidden="true">
                  <span>Ready</span>
                  <span>Scheduled</span>
                  <span>Change asked</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-7 flex min-h-12 flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          disabled={approved || left === 0}
          onClick={() => setApproved(true)}
          className={`up-btn up-btn-light min-h-12 justify-center px-6 text-[0.95rem] ${left === 0 ? "opacity-60" : ""}`}
        >
          <span className="up-roll" data-on={approved}>
            <span aria-hidden={approved}>{left === slots.length ? "Approve the week" : left ? `Approve the other ${left}` : "Nothing to approve"}</span>
            <span aria-hidden={!approved}>Approved</span>
          </span>
        </button>
        {approved ? (
          <button type="button" onClick={() => setApproved(false)} className="up-link min-h-11 text-[0.9rem] underline underline-offset-4">Undo</button>
        ) : (
          <span className="text-[0.85rem]" style={{ color: "var(--mute)" }}>Tap a post to ask for a change</span>
        )}
      </div>
      <p className="sr-only" role="status">
        {approved ? `${left} posts scheduled${flagged.length ? `, ${flagged.length} waiting on a change` : ""}.` : ""}
      </p>
    </div>
  );
}
