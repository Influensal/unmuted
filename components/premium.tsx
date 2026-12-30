/* eslint-disable @next/next/no-img-element -- real screenshot assets, arbitrary source sizes */
import Link from "next/link";
import type { ReactNode } from "react";

/* Shared pieces of the premium style (see STYLE_GUIDE.md). Server-safe. */

export const em = (s: string) => <em className="up-serif">{s}</em>;

export { default as Chevron } from "./Chevron";

/* the signature: a sound wave drawn in fine lines. Homepage hero + close only,
   never behind text. The lines are drawn once into public/waves/ (by
   scripts/make-waveforms.mjs), one file per theme, so pages carry a small
   cached image instead of ~100 KB of inline paths. Only the file for the
   current theme loads (the other one is display:none and lazy). */
export function Waveform({ name }: { name: "hero" | "close" }) {
  return (
    <>
      <img src={`/waves/${name}-dark.svg`} alt="" aria-hidden="true" loading="lazy" decoding="async" className="up-wave up-wave-dark absolute inset-0 h-full w-full object-cover" />
      <img src={`/waves/${name}-light.svg`} alt="" aria-hidden="true" loading="lazy" decoding="async" className="up-wave up-wave-light absolute inset-0 h-full w-full object-cover" />
    </>
  );
}

/* "01  ——  Founder story" */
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
    <figure className="up-card up-lift flex flex-1 flex-col overflow-hidden rounded-[28px] p-2.5">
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
