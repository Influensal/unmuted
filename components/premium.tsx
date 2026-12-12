/* eslint-disable @next/next/no-img-element -- real screenshot assets, arbitrary source sizes */
import Link from "next/link";
import type { ReactNode } from "react";

/* Shared pieces of the premium style (see STYLE_GUIDE.md). Server-safe. */

export const em = (s: string) => <em className="up-serif">{s}</em>;

export { default as Chevron } from "./Chevron";

/* the signature: a sound wave drawn in fine lines. Homepage hero + close only,
   never behind text. */
export function Waveform({ id, lines = 64, height = 560 }: { id: string; lines?: number; height?: number }) {
  const W = 1600;
  const cy = height / 2;
  const paths: { d: string; o: number }[] = [];
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    const offset = (t - 0.5) * 70;
    const phase = t * Math.PI * 2.4;
    const freq = 0.0085 + 0.0018 * Math.sin(t * 5);
    let d = "";
    for (let x = 0; x <= W; x += 10) {
      const env = Math.exp(-Math.pow((x - W * 0.52) / 430, 2));
      const amp = (40 + 150 * env) * (0.55 + 0.45 * Math.sin(t * Math.PI));
      const y = cy + offset * (1 - env * 0.6) + amp * Math.sin(x * freq + phase) * env;
      d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
    }
    paths.push({ d, o: 0.12 + 0.5 * Math.sin(t * Math.PI) });
  }
  return (
    <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="xMidYMid slice" className="up-wave absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1">
          <stop offset="0" style={{ stopColor: "var(--w1)", stopOpacity: 0 }} />
          <stop offset="0.35" style={{ stopColor: "var(--w2)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--w3)" }} />
          <stop offset="0.75" style={{ stopColor: "var(--w2)" }} />
          <stop offset="1" style={{ stopColor: "var(--w1)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill="none" stroke={`url(#${id}-g)`} strokeWidth="0.7" strokeOpacity={p.o} />
      ))}
    </svg>
  );
}

/* "01  ——  From the batch" */
export function Eyebrow({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[0.8rem] font-medium" style={{ color: "var(--mute)" }}>
      {n && (
        <>
          <span className="up-serif text-[1.05rem]" style={{ color: "var(--accent)" }}>{n}</span>
          <span className="h-px w-8" style={{ background: "var(--line-strong)" }} />
        </>
      )}
      {children}
    </p>
  );
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`up-display text-balance ${className}`} style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)", lineHeight: 1.02 }}>
      {children}
    </h2>
  );
}

/* a founder text screenshot in a framed card */
export type ShotData = { src: string; w: number; from: string; alt: string };

export function Shot({ s, lazy = false, minH = "" }: { s: ShotData; lazy?: boolean; minH?: string }) {
  return (
    <figure className="up-card up-lift flex flex-col overflow-hidden rounded-[28px] p-2.5">
      <div className={`up-stage grid flex-1 place-items-center rounded-[22px] px-6 py-10 ${minH}`}>
        <img src={s.src} alt={s.alt} loading={lazy ? "lazy" : undefined} className="up-shot h-auto w-full rounded-xl" style={{ maxWidth: s.w }} />
      </div>
      <figcaption className="px-3 pb-2 pt-4 text-[0.88rem]" style={{ color: "var(--mute)" }}>{s.from}</figcaption>
    </figure>
  );
}

/* every long-form and inner page uses the same section frame */
export function Section({
  children,
  className = "",
  id,
  rule = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  rule?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-5 py-20 sm:py-32 ${className}`}
      style={rule ? { boxShadow: "inset 0 1px 0 var(--line)" } : undefined}
    >
      <div className="mx-auto max-w-[1200px]">{children}</div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="up-link inline-flex items-center gap-1.5 text-[0.95rem]">
      {children}
    </Link>
  );
}
