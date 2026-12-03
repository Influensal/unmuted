"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useReducedMotion, animate } from "motion/react";

/* a number that counts up once it scrolls into view.
   The REAL final value is what's in the server HTML (and what no-JS readers,
   crawlers and link previews see) — the count-up is decoration that runs on
   top of it once the element is in view, never the only place the number
   exists. */
export default function CountUp({
  value,
  duration = 1.4,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const mv = useMotionValue(0);

  const format = (v: number) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US");

  const [display, setDisplay] = useState(() => format(value));

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(mv, value, {
      duration,
      ease: [0.21, 0.6, 0.35, 1],
      onUpdate: (v) => setDisplay(format(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, value, duration, decimals, mv]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
