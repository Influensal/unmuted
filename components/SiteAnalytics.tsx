"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";

/* Vercel Web Analytics (cookieless, so no consent banner) plus the three
   events the rebuild plan asks for. One listener on the document covers
   every pilot and call button on every page, so no button needs wiring:

     pilot_click     any link to /pilot or /start?path=pilot
     checkout_click  any link that opens the pilot's Stripe checkout
     call_click    any link to /start?path=call
     video_play    the Yousef Helal testimonial starts playing

   Counted where they happen, not here:
     call_booked        a 15-minute call is booked (components/StartForm.tsx)
     ideas_shown        /ideas gave someone their three ideas (components/IdeasTool.tsx)
     ideas_email        they asked for them by email
     pilot_paid         a live pilot payment (app/api/stripe/webhook)
     onboarding_booked  a paid founder booked their onboarding call (app/api/cal/webhook) */
export default function SiteAnalytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const where = window.location.pathname;
      if (href.includes("/api/pilot-checkout")) {
        track("checkout_click", { from: where, label: a.textContent?.trim().slice(0, 60) ?? "" });
      } else if (href === "/pilot" || href.includes("path=pilot")) {
        track("pilot_click", { from: where, label: a.textContent?.trim().slice(0, 60) ?? "" });
      } else if (href.includes("path=call")) {
        track("call_click", { from: where });
      }
    };
    // media "play" doesn't bubble, so listen in the capture phase
    const onPlay = (e: Event) => {
      const v = e.target as HTMLElement | null;
      if (v?.tagName === "VIDEO" && v.closest("#client-story")) {
        track("video_play", { video: "yousef-helal", from: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("play", onPlay, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("play", onPlay, true);
    };
  }, []);

  return <Analytics />;
}
