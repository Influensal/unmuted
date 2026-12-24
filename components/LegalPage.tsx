import type { ReactNode } from "react";
import { LEGAL_DRAFT } from "@/lib/launch";
import PageHero from "./PageHero";

/* Terms, privacy and refunds share this frame. While LEGAL_DRAFT (lib/launch.ts) is true,
   terms and privacy show a notice in development and are hidden from live visitors. */
export const DRAFT = LEGAL_DRAFT;

export const LEGAL = {
  /** the registered name behind Unmuted Studio, as on the Stripe account */
  entity: null as string | null,
  address: null as string | null,
  /** where the company is registered: sets which law applies */
  law: null as string | null,
  updated: "December 22, 2026",
};

export const fill = (v: string | null, what: string) =>
  v ?? <mark style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>{`[${what}]`}</mark>;

export default function LegalPage({ title, lede, draft = DRAFT, children }: { title: string; lede: string; draft?: boolean; children: ReactNode }) {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero eyebrow="the small print" title={title} lede={lede} />
      <section className="px-5 pb-28 sm:pb-40">
        <div className="prose-u">
          {draft && (
            <p className="rounded-[16px] px-5 py-4 text-[0.95rem]" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
              Draft, not approved yet. The parts in brackets still need filling in.
            </p>
          )}
          {children}
          <p>{`Last updated ${LEGAL.updated}.`}</p>
        </div>
      </section>
    </main>
  );
}
