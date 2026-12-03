"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import Reveal from "../Reveal";

export const PLANS = [
  {
    name: "Signal",
    slug: "signal",
    price: "$2,500",
    list: "$3,000",
    blurb: "Start showing up while your raise is still news.",
    features: [
      "6–10 edited short videos/mo",
      "8–12 LinkedIn posts, 15–20 tweets",
      "publishing across LinkedIn, X, Instagram",
      "monthly results report",
    ],
    cta: "Book a call for Signal",
    badge: null,
    featured: false,
  },
  {
    name: "Engine",
    slug: "engine",
    price: "$5,000",
    list: "$6,000",
    blurb: "For founders selling and hiring at the same time.",
    features: [
      "20–25 edited short videos/mo",
      "12–16 LinkedIn posts, 25–35 tweets",
      "newsletter that grows your list",
      "daily engagement across all channels",
      "monthly results report",
    ],
    cta: "Book a call for Engine",
    badge: "Best fit after a seed round",
    featured: true,
  },
  {
    name: "Broadcast",
    slug: "broadcast",
    price: "$8,500",
    list: "$10,000",
    blurb: "For founders heading into their Series A.",
    features: [
      "everything in Engine, plus",
      "2–4 long-form pieces/mo",
      "podcast placement, 2 bookings/mo",
      "dedicated senior strategist",
    ],
    cta: "Book a call for Broadcast",
    badge: null,
    featured: false,
  },
];

function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 shrink-0 text-signal"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 8.5 6 12l7.5-8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Pricing({ standalone = false }: { standalone?: boolean }) {
  // on its own page this is the document's main heading; embedded in the
  // homepage it's just another section heading below Hero's h1
  const Heading = standalone ? "h1" : "h2";
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sry = useSpring(ry, { stiffness: 220, damping: 22 });

  const onFeaturedMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -7);
  };
  const onFeaturedLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <section
      id="pricing"
      className={`ember-top grain relative scroll-mt-24 text-center ${standalone ? "pb-24 pt-32 sm:pb-28 sm:pt-44" : "py-24 sm:py-36"}`}
    >
      <div className="relative z-[2] mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">pricing</p>
        </Reveal>
        <Reveal delay={0.06}>
          <Heading className="font-display text-section mx-auto mt-4 max-w-3xl text-paper">
            Three plans. No call required to see a{" "}
            <span className="glow-word">number.</span>
          </Heading>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="measure mx-auto mt-6 text-lg text-fog">
            Public and fixed. Founding rates are locked for life for the first
            20 founders.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={0.08 + i * 0.07} className="flex">
              <motion.article
                ref={plan.featured ? cardRef : undefined}
                onMouseMove={plan.featured ? onFeaturedMove : undefined}
                onMouseLeave={plan.featured ? onFeaturedLeave : undefined}
                className={`card-hover relative flex w-full flex-col items-center rounded-3xl p-8 ${plan.featured ? "lg:-my-4 lg:py-12" : ""}`}
                style={{
                  transformPerspective: 1000,
                  rotateX: plan.featured ? srx : 0,
                  rotateY: plan.featured ? sry : 0,
                  ...(plan.featured
                    ? {
                        background:
                          "linear-gradient(180deg, rgba(232,93,17,0.14), rgba(232,93,17,0) 45%), var(--surface-grad-2)",
                        boxShadow: "var(--card-shadow-hover), var(--glow-signal)",
                      }
                    : {
                        background: "var(--surface-grad)",
                        boxShadow: "var(--card-shadow)",
                      }),
                }}
              >
                {plan.badge && (
                  <p
                    className="mono-label absolute -top-3.5 rounded-full px-3.5 py-1.5 text-[#0B0C0D]"
                    style={{
                      background: "linear-gradient(180deg, #F06A1D, #D95208)",
                      boxShadow: "0 6px 24px rgba(232,93,17,0.5)",
                    }}
                  >
                    {plan.badge}
                  </p>
                )}
                <h3 className="font-display text-2xl text-paper">
                  {plan.name.toLowerCase()}
                  <span className="text-signal">.</span>
                </h3>
                <p className="mt-2 max-w-[16rem] text-balance text-sm text-mist">{plan.blurb}</p>
                <p className="mt-6 flex items-baseline justify-center gap-2.5">
                  <span className="font-mono text-4xl font-medium text-paper">
                    {plan.price}
                  </span>
                  <span className="text-sm text-mist">/mo</span>
                  <span className="font-mono text-sm text-steel line-through">
                    {plan.list}
                  </span>
                </p>
                {/* left-aligned: a centered list with a checkmark on each line
                    zig-zags the eye */}
                <ul className="mt-7 w-full flex-1 space-y-3 text-left">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-[0.95rem]"
                    >
                      <span className="mt-[0.4em]">
                        <Check />
                      </span>
                      <span className="text-fog">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/start?plan=${plan.slug}`}
                  className={`mt-9 w-full rounded-full px-6 py-3.5 text-center font-semibold ${plan.featured ? "btn-signal" : "btn-ghost text-paper"}`}
                >
                  {plan.cta}
                </Link>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
