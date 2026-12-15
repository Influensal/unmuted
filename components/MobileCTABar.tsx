"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PilotButton from "./PilotButton";
import { usePathname } from "next/navigation";
import { CTA, LINKS } from "@/lib/offer";

/* mobile-only: once you've scrolled past the hero's own CTA, "book a call"
   otherwise requires opening the hamburger menu (the pill's CTA is
   desktop-only). Hidden on /start itself — that whole page already is
   the booking flow. */
export default function MobileCTABar() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // hidden near the very top (hero already has its own CTA in view) and
    // near the very bottom (the footer has its own, larger CTA) — visible
    // only for the long stretch in between where nothing else is offering it
    const onScroll = () => {
      const nearBottom =
        window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 700;
      setVisible(window.scrollY > 560 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (pathname === "/start") return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-4 transition-all duration-300 ease-out lg:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      {pathname === "/pilot" ? (
        // on the pilot page itself, the bar opens checkout
        <PilotButton className="w-full py-3.5 text-[0.95rem]" />
      ) : (
      <Link
        href={LINKS.pilot}
        className="up-btn up-btn-light w-full justify-center py-3.5 text-[0.95rem]"
        style={{ boxShadow: "0 16px 40px -8px rgba(0,0,0,0.45)" }}
      >
        {CTA.pilot}
      </Link>
      )}
    </div>
  );
}
