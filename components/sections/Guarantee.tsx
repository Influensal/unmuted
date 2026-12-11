"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Reveal from "../Reveal";
import { GUARANTEES, PILOT } from "@/lib/offer";

/* draws itself in once the card scrolls into view — same pathLength
   technique as the FAQ check icons and the Ident mark */
function ShieldCheck() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const draw = !reduced && inView;

  return (
    <div ref={ref} className="mx-auto mb-5 flex h-14 w-14 items-center justify-center">
      <svg
        viewBox="0 0 48 48"
        className="h-12 w-12 text-paper"
        fill="none"
        aria-hidden="true"
      >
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

export default function Guarantee() {
  return (
    <section className="bg-ink pb-24 pt-6 text-center sm:pb-36">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <Reveal>
          <div
            className="rounded-3xl p-9 sm:p-14"
            style={{
              background:
                "radial-gradient(120% 140% at 50% -30%, rgba(232,93,17,0.22), rgba(232,93,17,0.06) 55%, transparent 100%), var(--surface-grad)",
              boxShadow: "var(--card-shadow), var(--glow-signal)",
            }}
          >
            <ShieldCheck />
            <p className="mono-label text-signal">risk reversal</p>
            <h3 className="font-display text-subhead mt-4 text-paper">
              What we <span className="glow-word">guarantee.</span>
            </h3>
            <div className="mx-auto mt-10 grid max-w-3xl gap-8 text-left sm:grid-cols-2 sm:gap-10">
              {GUARANTEES.map((g) => (
                <div key={g.name}>
                  <p className="font-display text-xl text-paper">{g.name}</p>
                  <p className="mt-2 leading-relaxed text-fog">{g.detail}</p>
                </div>
              ))}
            </div>
            <p className="measure mx-auto mt-10 text-[0.95rem] text-mist">
              {`${PILOT.refund} There’s no promise on followers or revenue, because nobody controls those. We guarantee what we control: the voice, the volume and the first two weeks.`}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
