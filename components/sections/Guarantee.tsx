"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Reveal from "../Reveal";
import { GUARANTEES, PILOT, usd } from "@/lib/offer";

/* draws itself in once the card scrolls into view */
function ShieldCheck() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const draw = !reduced && inView;

  return (
    <div ref={ref} className="mx-auto flex h-12 w-12 items-center justify-center">
      <svg viewBox="0 0 48 48" className="h-11 w-11 text-paper" fill="none" aria-hidden="true">
        <motion.path
          d="M24 4 L42 11 V23 C42 34 34.5 41.5 24 45 C13.5 41.5 6 34 6 23 V11 Z"
          stroke="#E85D11"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          animate={draw ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.8, ease: [0.6, 0, 0.3, 1] }}
        />
        <motion.path
          d="M16 24 L21.5 30 L33 17"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          animate={draw ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.5, delay: 0.65, ease: [0.6, 0, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}

const ICON = {
  voice: (
    <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3" />
  ),
  delivery: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4M9 14.5l2 2 4-4" />
    </>
  ),
  refund: <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4M12 8v8M14.5 9.5h-3.25a1.75 1.75 0 0 0 0 3.5h1.5a1.75 1.75 0 0 1 0 3.5H9.5" />,
};

const CARDS = [
  { icon: ICON.voice, title: GUARANTEES[0].name, body: GUARANTEES[0].detail },
  { icon: ICON.delivery, title: GUARANTEES[1].name, body: GUARANTEES[1].detail },
  {
    icon: ICON.refund,
    title: "Pilot refund",
    body: `If you wouldn't post what we make in the pilot, you get the full ${usd(PILOT.price)} back.`,
  },
];

export default function Guarantee() {
  return (
    <section className="bg-ink pb-24 pt-6 sm:pb-36">
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <Reveal>
          <div
            className="rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16"
            style={{
              background:
                "radial-gradient(90% 120% at 50% -20%, rgba(232,93,17,0.18), rgba(232,93,17,0.04) 55%, transparent 100%), var(--surface-grad)",
              boxShadow: "var(--card-shadow), var(--glow-signal)",
            }}
          >
            <div className="text-center">
              <ShieldCheck />
              <p className="mono-label mt-5 text-signal">risk reversal</p>
              <h3 className="font-display text-subhead mt-3 text-paper">
                What we <span className="glow-word">guarantee.</span>
              </h3>
            </div>

            <ul className="mx-auto mt-12 max-w-[520px] space-y-9">
              {CARDS.map((c) => (
                <li
                  key={c.title}
                  className="flex items-start gap-5"
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-signal"
                    style={{
                      background: "linear-gradient(180deg, rgba(232,93,17,0.2), rgba(232,93,17,0.08))",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 0 20px rgba(232,93,17,0.15)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {c.icon}
                    </svg>
                  </span>
                  <div className="pt-0.5">
                    <p className="font-display text-xl text-paper">{c.title}</p>
                    <p className="mt-1.5 leading-relaxed text-fog">{c.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-12 text-center text-[0.95rem] text-mist">
              No promises on followers or revenue. We guarantee what we control.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
