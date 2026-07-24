"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "motion/react";
import { LogoMark } from "./Logo";

/*
 * The opening ident — the brand's "unmute" moment.
 * Silence → the on-air dot ignites → one sound-wave ripple →
 * the logo fades in → "unmuted." → lift into the page.
 * Plays once per session, skippable, removed entirely under reduced motion
 * (see globals.css) and for repeat visits (pre-hydration class in layout).
 *
 * Exit is a plain CSS opacity transition + unmount timer rather than
 * AnimatePresence: exit animations are unreliable under React canary.
 */
type Phase = "playing" | "exiting" | "done";

/* decided once per page load so StrictMode's double-effect can't
   see the session flag its own first run just wrote */
let shouldPlay: boolean | null = null;

/* where the orange dot sits within the LogoMark artwork below it */
const DOT_POS = { left: "49.8%", top: "93%" };

export default function Ident() {
  const [phase, setPhase] = useState<Phase>("playing");
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finish = useCallback(() => {
    setPhase((p) => {
      if (p !== "playing") return p;
      exitTimer.current = setTimeout(() => setPhase("done"), 600);
      return "exiting";
    });
  }, []);

  useEffect(() => {
    if (shouldPlay === null) {
      try {
        shouldPlay = !sessionStorage.getItem("unmuted-ident");
        if (shouldPlay) sessionStorage.setItem("unmuted-ident", "1");
      } catch {
        shouldPlay = true; /* storage unavailable — play anyway */
      }
    }
    if (
      !shouldPlay ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      // sessionStorage/matchMedia are only readable client-side; this decides
      // whether the full-screen ident mounts at all, must run post-mount
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("done");
      return;
    }
    const t = setTimeout(finish, 2650);
    const skip = () => finish();
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      clearTimeout(t);
      if (exitTimer.current) clearTimeout(exitTimer.current);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [finish]);

  if (phase === "done") return null;

  return (
    <div
      id="ident"
      className={`fixed inset-0 z-[100] grain flex items-center justify-center bg-void transition-opacity duration-500 ease-out ${
        phase === "exiting" ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <motion.div
        className="relative flex flex-col items-center"
        initial={{ scale: 1, y: 0 }}
        animate={{ scale: 0.82, y: -26 }}
        transition={{ delay: 2.15, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="relative aspect-[427/570] h-48 sm:h-56">
          {/* sound-wave ripple, once */}
          <motion.div
            className="absolute rounded-full border"
            style={{
              ...DOT_POS,
              width: 70,
              height: 70,
              marginLeft: -35,
              marginTop: -35,
              borderColor: "#E85D11",
              borderWidth: 1,
            }}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 3.4], opacity: [0, 0.5, 0] }}
            transition={{ delay: 0.55, duration: 1.05, ease: "easeOut" }}
          />
          <motion.div
            className="absolute rounded-full border"
            style={{
              ...DOT_POS,
              width: 70,
              height: 70,
              marginLeft: -35,
              marginTop: -35,
              borderColor: "#E85D11",
              borderWidth: 0.75,
            }}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 4.6], opacity: [0, 0.28, 0] }}
            transition={{ delay: 0.72, duration: 1.15, ease: "easeOut" }}
          />
          {/* the on-air dot ignites first — a stand-in glow that fades
              out just as the real mark (with its own dot) finishes revealing */}
          <motion.div
            className="absolute rounded-full"
            style={{
              ...DOT_POS,
              width: 26,
              height: 26,
              marginLeft: -13,
              marginTop: -13,
              background: "#E85D11",
              filter: "drop-shadow(0 0 18px rgba(232,93,17,0.85))",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.15, 1, 1], opacity: [0, 1, 1, 0] }}
            transition={{
              delay: 0.25,
              duration: 1.2,
              times: [0, 0.3, 0.7, 1],
              ease: "easeOut",
            }}
          />
          {/* the mark fades in — SVG rather than the raster logo-mark.png,
              so it flips to dark in light theme the same way the Nav/Footer
              lockup does, instead of staying a fixed white PNG that
              vanishes against a light backdrop */}
          <motion.div
            className="absolute inset-0 select-none text-paper"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.65, ease: [0.6, 0, 0.3, 1] }}
          >
            <LogoMark className="h-full w-full" />
          </motion.div>
          {/* warm rim-light sweep across the mark */}
          <motion.div
            className="pointer-events-none absolute inset-[-20%]"
            style={{
              background:
                "linear-gradient(105deg, transparent 38%, rgba(232,93,17,0.22) 50%, transparent 62%)",
              mixBlendMode: "screen",
            }}
            initial={{ x: "-70%", opacity: 0 }}
            animate={{ x: "70%", opacity: [0, 1, 0] }}
            transition={{ delay: 1.45, duration: 0.7, ease: "easeInOut" }}
          />
        </div>
        <motion.p
          className="font-display mt-6 text-4xl tracking-tight text-paper"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.4, ease: "easeOut" }}
        >
          unmuted<span className="text-signal">.</span>
        </motion.p>
      </motion.div>
      <p className="mono-label absolute bottom-8 text-steel">click to skip</p>
    </div>
  );
}
