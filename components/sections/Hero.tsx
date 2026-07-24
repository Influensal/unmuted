"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import {
  LinkedInIcon,
  XIcon,
  InstagramIcon,
  YouTubeIcon,
} from "../BrandIcons";

/* ————— hero centerpiece: a fanned stack of real, legible cards ————— */

type PlatformCard = {
  id: string;
  icon: typeof LinkedInIcon;
  tileBg: string;
  iconColor: string;
  label: string;
  stat: string;
  className: string;
  rotate: string;
  depth: number;
};

const PLATFORM_CARDS: PlatformCard[] = [
  {
    id: "linkedin",
    icon: LinkedInIcon,
    tileBg: "#0A66C2",
    iconColor: "#fff",
    label: "founder post",
    stat: "1,204 reactions",
    className: "left-[2%] top-[6%] sm:left-[6%]",
    rotate: "-7deg",
    depth: 14,
  },
  {
    id: "x",
    icon: XIcon,
    tileBg: "#0B0C0D",
    iconColor: "#F4F4F2",
    label: "“distribution decides who wins”",
    stat: "842 reposts",
    className: "right-[1%] top-[2%] sm:right-[5%]",
    rotate: "6deg",
    depth: 20,
  },
  {
    id: "instagram",
    icon: InstagramIcon,
    tileBg:
      "radial-gradient(circle at 30% 110%, #FFDD55, #FF543E 45%, #C837AB 70%, #7638FA 100%)",
    iconColor: "#fff",
    label: "reel",
    stat: "12.4k plays",
    className: "left-[0%] bottom-[4%] sm:left-[4%]",
    rotate: "-5deg",
    depth: 24,
  },
  {
    id: "youtube",
    icon: YouTubeIcon,
    tileBg: "#FF0033",
    iconColor: "#fff",
    label: "short",
    stat: "6.2k views",
    className: "right-[0%] bottom-[8%] sm:right-[4%]",
    rotate: "5deg",
    depth: 18,
  },
];

/* the centerpiece card echoes the orbiting platform cards instead of
   pretending to be a video player — same icon+caption+stat language,
   just denser, so it reads as "everywhere at once" rather than "a video" */
const FEED_ITEMS = [
  {
    icon: LinkedInIcon,
    tileBg: "#0A66C2",
    iconColor: "#fff",
    caption: "Now they know your name.",
    stat: "1.2k reactions",
  },
  {
    icon: InstagramIcon,
    tileBg:
      "radial-gradient(circle at 30% 110%, #FFDD55, #FF543E 45%, #C837AB 70%, #7638FA 100%)",
    iconColor: "#fff",
    caption: "One hour. A whole week.",
    stat: "12.4k plays",
  },
  {
    icon: XIcon,
    tileBg: "#0B0C0D",
    iconColor: "#F4F4F2",
    caption: "You’re not invisible anymore.",
    stat: "842 reposts",
  },
  {
    icon: YouTubeIcon,
    tileBg: "#FF0033",
    iconColor: "#fff",
    caption: "Investors are watching now.",
    stat: "6.2k views",
  },
];

const METRIC_CHIPS = [
  { metric: "+14", label: "inbound demos", positive: true, className: "left-[-2%] top-[32%] sm:-left-8", tilt: "-2.5deg", delay: "0s", depth: 30 },
  { metric: "+5,208", label: "new followers", positive: true, className: "right-[-2%] bottom-[26%] sm:-right-8", tilt: "-1.5deg", delay: "-1.4s", depth: 26 },
];

function MetricChip({
  chip,
  smx,
  smy,
  reduced,
  index,
}: {
  chip: (typeof METRIC_CHIPS)[number];
  smx: MotionValue<number>;
  smy: MotionValue<number>;
  reduced: boolean | null;
  index: number;
}) {
  const px = useTransform(smx, (v: number) => v * -chip.depth);
  const py = useTransform(smy, (v: number) => v * -chip.depth * 0.7);
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute z-[5] hidden sm:block ${chip.className}`}
      style={reduced ? undefined : { x: px, y: py }}
      initial={{ opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.5 + index * 0.14, duration: 0.6, ease: [0.21, 0.6, 0.35, 1] }}
    >
      <div
        className="animate-drift rounded-2xl px-4 py-3 text-left"
        style={
          {
            "--tilt": chip.tilt,
            animationDelay: chip.delay,
            background: "var(--surface-grad-2)",
            boxShadow: "var(--card-shadow)",
          } as React.CSSProperties
        }
      >
        <p className={`font-mono text-lg font-medium ${chip.positive ? "text-positive" : "text-paper"}`}>
          {chip.metric}
        </p>
        <p className="mono-label mt-0.5 text-[0.62rem] text-mist">{chip.label}</p>
      </div>
    </motion.div>
  );
}

function PlatformCardView({
  card,
  smx,
  smy,
  reduced,
  index,
}: {
  card: PlatformCard;
  smx: MotionValue<number>;
  smy: MotionValue<number>;
  reduced: boolean | null;
  index: number;
}) {
  const Icon = card.icon;
  const px = useTransform(smx, (v: number) => v * -card.depth);
  const py = useTransform(smy, (v: number) => v * -card.depth * 0.6);
  return (
    <motion.div
      className={`absolute z-[2] w-[168px] sm:w-[188px] ${card.className}`}
      style={reduced ? undefined : { x: px, y: py }}
      initial={{ opacity: 0, y: 26, rotate: 0, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, rotate: card.rotate, scale: 1 }}
      transition={{ delay: 0.5 + index * 0.1, duration: 0.7, ease: [0.21, 0.6, 0.35, 1] }}
    >
      <div
        className="rounded-2xl p-4"
        style={{ background: "var(--surface-grad)", boxShadow: "var(--card-shadow)" }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px]"
            style={{
              background: card.tileBg,
              color: card.iconColor,
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
            }}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[0.72rem] font-medium leading-tight text-paper">
              {card.label}
            </p>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          <div
            className="h-1.5 w-full rounded-full"
            style={{ background: "color-mix(in srgb, var(--text-hi) 8%, transparent)" }}
          />
          <div
            className="h-1.5 w-3/5 rounded-full"
            style={{ background: "color-mix(in srgb, var(--text-hi) 8%, transparent)" }}
          />
        </div>
        <p className="mono-label mt-3 text-[0.6rem] text-positive">{card.stat}</p>
      </div>
    </motion.div>
  );
}

function CentralReel({
  smx,
  smy,
  reduced,
}: {
  smx: MotionValue<number>;
  smy: MotionValue<number>;
  reduced: boolean | null;
}) {
  const px = useTransform(smx, (v: number) => v * -8);
  const py = useTransform(smy, (v: number) => v * -6);
  return (
    <motion.div
      className="relative z-[3] mx-auto w-[220px] sm:w-[248px]"
      style={reduced ? undefined : { x: px, y: py }}
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.8, ease: [0.21, 0.6, 0.35, 1] }}
    >
      <div
        className="relative flex aspect-[9/16] flex-col justify-center gap-2 overflow-hidden rounded-[26px] p-4"
        style={{
          background:
            "linear-gradient(165deg, #1C1D21 0%, #17181B 46%, #141518 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.1), 0 30px 70px rgba(0,0,0,0.55), 0 0 60px rgba(232,93,17,0.18)",
        }}
      >
        {/* warm key-light wash, top */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(75% 50% at 50% -10%, rgba(232,93,17,0.3), transparent 70%)",
          }}
        />

        <p className="mono-label relative z-[1] mb-1 text-[0.58rem] text-steel">
          everywhere that matters
        </p>

        {FEED_ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="relative z-[1] flex items-center gap-2.5 rounded-xl p-2.5 text-left"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px]"
                style={{
                  background: item.tileBg,
                  color: item.iconColor,
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
                }}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[0.66rem] leading-tight text-paper">
                  {item.caption}
                </p>
                <p className="mono-label mt-0.5 text-[0.5rem] text-positive">
                  {item.stat}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

function HeroVisual({
  smx,
  smy,
  reduced,
}: {
  smx: MotionValue<number>;
  smy: MotionValue<number>;
  reduced: boolean | null;
}) {
  return (
    <div className="relative mx-auto mt-10 h-[420px] w-full max-w-[640px] sm:mt-20 sm:h-[480px]">
      {PLATFORM_CARDS.map((c, i) => (
        <PlatformCardView key={c.id} card={c} smx={smx} smy={smy} reduced={reduced} index={i} />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <CentralReel smx={smx} smy={smy} reduced={reduced} />
      </div>
      {METRIC_CHIPS.map((c, i) => (
        <MetricChip key={c.label} chip={c} smx={smx} smy={smy} reduced={reduced} index={i} />
      ))}
    </div>
  );
}

/* ————— hero ————— */

const H1_LINES: (string | { hot: string })[][] = [
  ["You", "built", "the", "company."],
  ["Now", "become", "the", "name"],
  [{ hot: "people" }, { hot: "trust." }],
];

export default function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 55, damping: 20 });
  const smy = useSpring(my, { stiffness: 55, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    if (reduced) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / Math.min(r.height, window.innerHeight) - 0.5) * 2);
  };

  let word = 0;

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="ember-glow grain relative overflow-hidden px-5 pb-20 pt-32 sm:pb-36 sm:pt-48"
    >
      <div className="relative z-[2] mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.55, ease: [0.21, 0.6, 0.35, 1] }}
            className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[0.92rem] font-medium text-paper"
            style={{ background: "var(--surface-grad-2)" }}
          >
            <span className="animate-pulse-dot h-2.5 w-2.5 rounded-full bg-signal" />
            Built for YC &amp; a16z-backed founders
          </motion.p>

          <h1 className="font-display text-hero mt-9 text-paper">
            {H1_LINES.map((line, li) => (
              <span key={li} className="flex flex-wrap justify-center gap-x-[0.28em]">
                {line.map((w) => {
                  const text = typeof w === "string" ? w : w.hot;
                  const i = word++;
                  return (
                    <motion.span
                      key={i}
                      className={`inline-block ${typeof w !== "string" ? "glow-word" : ""}`}
                      initial={reduced ? false : { opacity: 0, y: "0.55em" }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.28 + i * 0.05,
                        duration: 0.55,
                        ease: [0.21, 0.6, 0.35, 1],
                      }}
                    >
                      {text}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6, ease: [0.21, 0.6, 0.35, 1] }}
            className="measure mx-auto mt-8 text-balance text-lg leading-relaxed text-fog"
          >
            Unmuted is the done-for-you media department for founders. You
            record one hour a week, and we turn it into your entire presence
            across LinkedIn, X, and Instagram. In your real voice, with
            receipts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6, ease: [0.21, 0.6, 0.35, 1] }}
          >
            <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/start"
                className="btn-signal rounded-full px-8 py-4 text-base font-semibold"
              >
                Book a 20-min call
              </Link>
              <a
                href="#how"
                className="btn-ghost rounded-full px-8 py-4 text-base font-medium text-paper"
              >
                See how it works ↓
              </a>
            </div>
            <p className="mono-label mt-8 text-steel">
              no pitch on the call · no AI avatars · no long contracts
            </p>
          </motion.div>
        </div>

        <HeroVisual smx={smx} smy={smy} reduced={reduced} />
      </div>
    </section>
  );
}
