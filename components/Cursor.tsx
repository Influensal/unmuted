"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/* the on-air dot follows the cursor; blooms over interactive elements */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [moved, setMoved] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    // capability check only resolvable client-side (matchMedia); gates a
    // fixed-position overlay, not a value React needs synced on every render
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true);

    const move = (e: PointerEvent) => {
      setMoved(true);
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      setHot(!!t?.closest?.("a,button,[role=button],input,select,textarea,label"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled || !moved) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden rounded-full lg:block"
      style={{
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
        width: 10,
        height: 10,
        background: "#E85D11",
        boxShadow: hot
          ? "0 0 24px 6px rgba(232,93,17,0.55)"
          : "0 0 12px 2px rgba(232,93,17,0.35)",
        scale: hot ? 2.1 : 1,
        transition: "scale 0.2s ease, box-shadow 0.25s ease",
        mixBlendMode: "normal",
      }}
    />
  );
}
