"use client";

import { useEffect, useState } from "react";
import { LINKS, PILOT, usd } from "@/lib/offer";
import Chevron from "./Chevron";

const M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const W = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* the next free Monday, from /api/pilot-checkout?peek=1 (cached 60 s at the edge),
   shared by every button and line on the page */
let pending: Promise<string | null> | null = null;
function nextStart(): Promise<string | null> {
  pending ??= fetch("/api/pilot-checkout?peek=1")
    .then((r) => (r.ok ? r.json() : null))
    .then((j: { start?: string } | null) => (j?.start && /^\d{4}-\d{2}-\d{2}$/.test(j.start) ? j.start : null))
    .catch(() => null);
  return pending;
}
function useStart() {
  const [start, setStart] = useState<Date | null>(null);
  useEffect(() => {
    let live = true;
    nextStart().then((s) => live && s && setStart(new Date(s + "T00:00:00Z")));
    return () => {
      live = false;
    };
  }, []);
  return start;
}
const short = (d: Date) => `${M[d.getUTCMonth()]} ${d.getUTCDate()}`;
const long = (d: Date) => `${W[d.getUTCDay()]}, ${short(d)}`;

/* "Start on January 4 · $1,000": opens Stripe checkout. A plain <a>, never
   next/link (prefetching it would open checkouts). Says what's happening while
   Stripe loads, blocks a double click, and resets if the founder comes back. */
export default function PilotButton({ className = "", price = true }: { className?: string; price?: boolean }) {
  const start = useStart();
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);
  return (
    <a
      href={LINKS.pilotStart}
      aria-busy={busy || undefined}
      onClick={(e) => {
        if (busy) e.preventDefault();
        else setBusy(true);
      }}
      className={`up-btn up-btn-light justify-center px-6 py-3.5 ${busy ? "pointer-events-none opacity-70" : ""} ${className}`}
    >
      {busy ? (
        "Opening secure checkout…"
      ) : (
        <>
          {start ? `Start on ${short(start)}` : "Start my pilot"}
          {price && <span style={{ opacity: 0.6 }}>{usd(PILOT.price)}</span>}
          <Chevron />
        </>
      )}
    </a>
  );
}

/* "Next start: Monday, January 4. We start 2 founders a week." */
export function NextStartLine({ className = "" }: { className?: string }) {
  const start = useStart();
  return (
    <p className={className} style={{ color: "var(--mute)" }}>
      {start ? `Next start: ${long(start)}. ` : `Pilots start ${PILOT.startDay}s. `}
      {`We start ${PILOT.perWeek} founders a week.`}
    </p>
  );
}
