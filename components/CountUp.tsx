"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useReducedMotion, animate } from "motion/react";

/* animates a number from 0 to `value` once it scrolls into view — same
   trigger moment as Reveal, so counters and fades land together */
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
  const [display, setDisplay] = useState("0");

  const format = (v: number) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US");

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      // matchMedia is only readable client-side, so this can't be resolved
      // before mount; jump straight to the final value, no animation
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplay(format(value));
      return;
    }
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
