"use client";

import { useSyncExternalStore } from "react";
import { HOLIDAY_BREAK, KEY_DATE } from "@/lib/offer";

/* "YC W27 Demo Day is March 24. You could have 11 weeks of posts out before then."

   The weeks are counted in the visitor's browser, because these pages are built once
   and would go stale. First posts go out on day 3, and nobody starts during the holiday
   break. Under 3 weeks out it shows the date only; after Demo Day, the `after` line, or nothing. */
const DAY = 86_400_000;
const utc = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const demo = utc(KEY_DATE.iso);

function weeksOut() {
  const now = Date.now();
  if (now >= demo + DAY) return -1;
  const inBreak = now >= utc(HOLIDAY_BREAK.from) && now < utc(HOLIDAY_BREAK.to) + DAY;
  const start = inBreak ? utc(HOLIDAY_BREAK.to) + DAY : now;
  return Math.max(0, Math.floor((demo - start - 2 * DAY) / (7 * DAY)));
}

export default function DemoDayLine({ className = "", after }: { className?: string; after?: string }) {
  const weeks = useSyncExternalStore(() => () => undefined, weeksOut, () => 0);
  if (weeks < 0) return after ? <p className={className} style={{ color: "var(--mute)" }}>{after}</p> : null;
  return (
    <p className={className} style={{ color: "var(--mute)" }}>
      <span style={{ color: "var(--accent)" }}>{`${KEY_DATE.label} is ${KEY_DATE.display.replace(/,.*$/, "").replace(" ", "\u00a0")}.`}</span>
      {weeks >= 3 && ` You could have ${weeks} weeks of posts out before then.`}
    </p>
  );
}
