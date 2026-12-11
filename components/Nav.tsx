"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { LogoLockup } from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { CTA, LINKS as OFFER_LINKS } from "@/lib/offer";

/* the one destination that matters for a decision; everything else is a
   scroll away on the homepage. Keeps the pill calm. */
const LINKS = [{ label: "Pricing", href: "/pricing" }];

/* the mobile overlay is the same list plus the CTA — big stacked
   headlines, so no more than this */
const OVERLAY_LINKS = [
  ...LINKS,
  { label: CTA.pilotShort, href: OFFER_LINKS.pilot },
  { label: CTA.call, href: OFFER_LINKS.call },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // the pill goes from "floating over the hero" to "present while you
    // scroll" — more opaque background, stronger shadow, past a small
    // threshold so it doesn't flicker right at the top of the page
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    // the overlay visually covers the whole viewport, so it needs the same
    // Escape-to-close + focus trap as a true modal (see Work.tsx's lightbox)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a:not([tabindex="-1"]), button',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>('a:not([tabindex="-1"])')?.focus();
    const toggleButton = toggleButtonRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      toggleButton?.focus();
    };
  }, [open]);

  return (
    <>
      {/* floating pill */}
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
        <motion.nav
          aria-label="Main"
          initial={reduced ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.21, 0.6, 0.35, 1] }}
          className="flex w-full max-w-[860px] items-center justify-between gap-4 rounded-full py-2 pl-6 pr-2 backdrop-blur-xl transition-[background-color,box-shadow] duration-300"
          style={{
            background: scrolled ? "var(--pill-bg-scrolled)" : "var(--pill-bg)",
            boxShadow: scrolled
              ? "inset 0 1px 0 rgba(255,255,255,0.09), 0 16px 50px rgba(0,0,0,0.55)"
              : "inset 0 1px 0 rgba(255,255,255,0.07), 0 12px 40px rgba(0,0,0,0.45)",
          }}
        >
          <Link
            href="/"
            aria-label="unmuted, home"
            className="text-paper"
            onClick={() => setOpen(false)}
          >
            <LogoLockup textClass="text-[1.15rem]" />
          </Link>

          {/* flex-1 stretches this across exactly the gap between the logo and
              the theme toggle, so the link sits centered in THAT space (not in
              the pill, whose logo and button side widths differ) */}
          <div className="hidden flex-1 items-center justify-center gap-7 lg:flex">
            {LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`link-orange text-[0.92rem] font-medium transition-colors hover:text-paper ${
                    active ? "text-paper" : "text-fog"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:flex" />
            <Link
              href={OFFER_LINKS.pilot}
              className="btn-signal hidden rounded-full px-5 py-2.5 text-[0.92rem] font-semibold lg:block"
            >
              {CTA.pilotShort}
            </Link>
            {/* menu toggle */}
            <button
              ref={toggleButtonRef}
              className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-paper transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-paper transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </motion.nav>
      </header>

      {/* fullscreen overlay menu — huge type; pure CSS transitions
          (state-driven framer updates are unreliable under React canary) */}
      <div
        ref={menuRef}
        role="dialog"
        aria-modal={open}
        aria-label="Menu"
        className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
        style={{
          visibility: open ? "visible" : "hidden",
          transition: open ? "none" : "visibility 0s 0.45s",
        }}
      >
        <div
          className={`grain absolute inset-0 flex flex-col justify-end bg-void px-6 pb-14 pt-28 transition-[opacity,transform] duration-[400ms] ease-out sm:px-12 ${
            open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          } ${reduced ? "!translate-y-0" : ""}`}
        >
          <nav aria-label="Overlay">
            <ul className="space-y-2">
              {OVERLAY_LINKS.map(
                (l, i) => {
                  const active = pathname === l.href;
                  return (
                    <li
                      key={l.href}
                      className={`transition-[opacity,transform] duration-[450ms] ease-out ${
                        open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                      } ${reduced ? "!translate-y-0" : ""}`}
                      style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                    >
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        tabIndex={open ? 0 : -1}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-2"
                      >
                        <span className={`mono-label ${active ? "text-signal" : "text-steel"}`}>
                          0{i + 1}
                        </span>
                        <span
                          className={`font-display text-[9vw] leading-[1.06] tracking-tight transition-colors group-hover:text-signal sm:text-6xl md:text-7xl ${
                            active ? "text-signal" : "text-paper"
                          }`}
                        >
                          {l.label.toLowerCase()}
                        </span>
                      </Link>
                    </li>
                  );
                },
              )}
            </ul>
          </nav>
          <div className="mt-12 flex items-center justify-between">
            <p className="mono-label text-steel">unmuted studio, est. 2026</p>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </>
  );
}
