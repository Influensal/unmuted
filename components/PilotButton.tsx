"use client";

import { useEffect, useState } from "react";
import { LINKS, PILOT, usd } from "@/lib/offer";
import Chevron from "./Chevron";

/* "Start my pilot · $1,000": opens Stripe checkout. A plain <a>, never
   next/link (prefetching it would open checkouts). Says what's happening while
   Stripe loads, blocks a double click, and resets if the founder comes back. */
export default function PilotButton({ className = "", price = true }: { className?: string; price?: boolean }) {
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
          Start my pilot
          {price && <span style={{ opacity: 0.6 }}>{usd(PILOT.price)}</span>}
          <Chevron />
        </>
      )}
    </a>
  );
}
