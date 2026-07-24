"use client";

import { motion } from "motion/react";
import Reveal from "../Reveal";
import Container from "../Container";

/* real backers and client companies — each sits in a fixed white chip
   since these are real brand marks (not our theme-flippable text tokens),
   so they need a guaranteed-contrast background regardless of site theme */
const LOGOS = [
  { name: "Y Combinator", src: "/logo-yc.svg" },
  { name: "a16z", src: "/logo-a16z.svg" },
  { name: "Founders, Inc.", src: "/logo-founders-inc.png" },
  { name: "Vendo", src: "/logo-vendo.svg" },
  { name: "TimeAlign", src: "/logo-timealign.png" },
  { name: "Meadow", src: "/logo-meadow.png" },
];

export default function TrustBar() {
  return (
    <section className="bg-ink py-12 text-center sm:py-16">
      <Container>
        <Reveal>
          <p className="mono-label text-steel">
            the founders we work with are building at
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative mt-9 overflow-hidden">
            <div className="flex flex-wrap items-center justify-center gap-5">
              {LOGOS.map((logo) => (
                <span
                  key={logo.name}
                  className="flex h-16 w-28 items-center justify-center rounded-xl bg-white p-3 shadow-sm transition-transform duration-300 hover:scale-105"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- external brand logos, arbitrary source sizes */}
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="max-h-9 max-w-full object-contain"
                  />
                </span>
              ))}
            </div>
            {/* a soft light sweeps across the logos once, on arrival —
                same shine technique as the nav CTA, driven by scroll instead of hover */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(105deg, transparent 42%, rgba(244,244,242,0.16) 50%, transparent 58%)",
              }}
              initial={{ x: "-100%" }}
              whileInView={{ x: "100%" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ delay: 0.5, duration: 1.3, ease: "easeInOut" }}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
