import Link from "next/link";
import { CTA, LINKS, PLAN, PILOT, FOUNDER_TIME } from "@/lib/offer";

/* The hero is text and buttons only, in the first HTML: no fade-ins, no
   intro overlay, nothing JS-gated. The old mock dashboard (made-up reaction,
   demo and follower counts, plus a YouTube icon for a channel we don't
   offer) is gone on purpose: it read as client results, and they weren't. */
export default function Hero() {
  return (
    <section className="ember-glow grain relative overflow-hidden px-5 pb-20 pt-32 sm:pb-28 sm:pt-48">
      <div className="relative z-[2] mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-5xl text-center">
          <p
            className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[0.92rem] font-medium text-paper"
            style={{ background: "var(--surface-grad-2)" }}
          >
            <span className="animate-pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-signal" />
            For B2B founders who just raised · seed to Series A
          </p>

          {/* dedicated clamp: this headline is a full sentence, so it can't use
              the shared --text-hero size (sized for 4-word lines) without
              running to five or six lines */}
          <h1
            className="font-display mt-10 text-balance text-paper"
            style={{ fontSize: "clamp(1.85rem, 5.9vw, 4.3rem)", lineHeight: 1.05 }}
          >
            You just raised. Now make sure buyers, hires and your next
            investors <span className="glow-word">know your name.</span>
          </h1>

          <p className="measure mx-auto mt-10 text-balance text-lg leading-relaxed text-fog sm:text-xl">
            One recorded hour a week. We write, edit, post and reply on LinkedIn
            and X, in your voice. You approve in {FOUNDER_TIME.approvalMinutes}{" "}
            minutes.
          </p>

          <div className="mt-14 flex flex-col items-center justify-center gap-5">
            <Link
              href={LINKS.pilot}
              className="btn-signal rounded-full px-8 py-4 text-base font-semibold"
            >
              {CTA.pilot}
            </Link>
            <Link
              href={LINKS.call}
              className="link-orange text-[0.95rem] text-fog transition-colors hover:text-paper"
            >
              or book a 20-min call
            </Link>
          </div>

          <ul className="mt-12 flex flex-col items-center justify-center gap-x-4 gap-y-2 font-mono text-[0.8125rem] uppercase tracking-[0.1em] text-fog sm:flex-row">
            <li>Pilot refunded if you wouldn&rsquo;t post it</li>
            <li aria-hidden="true" className="hidden text-signal sm:block">
              ·
            </li>
            <li>No AI avatars</li>
            <li aria-hidden="true" className="hidden text-signal sm:block">
              ·
            </li>
            <li>
              {PLAN.termDays} days, then {PLAN.afterTerm}
            </li>
          </ul>
          <p className="mono-label mt-6 text-steel">
            pilots start {PILOT.startDay.toLowerCase()}s
          </p>
        </div>
      </div>
    </section>
  );
}
