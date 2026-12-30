"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoLockup } from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Chevron from "./Chevron";
import { glideTo } from "./glide";
import { CTA, LINKS as OFFER_LINKS } from "@/lib/offer";

const LINKS = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
];

/* the mobile overlay: the same pages plus the two ways to start */
const OVERLAY_LINKS = [
  ...LINKS,
  { label: CTA.pilotShort, href: OFFER_LINKS.pilot },
  { label: CTA.call, href: OFFER_LINKS.call },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    // the overlay covers the viewport, so it gets the same Escape-to-close
    // and focus trap as a true modal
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
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Main"
          className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto] items-center rounded-full py-2 pl-5 pr-2 lg:grid-cols-[1fr_auto_1fr]"
          style={{
            background: scrolled ? "var(--pill-bg-scrolled)" : "var(--nav)",
            backdropFilter: "blur(18px) saturate(1.4)",
            WebkitBackdropFilter: "blur(18px) saturate(1.4)",
            boxShadow: "inset 0 0 0 1px var(--line)",
            transition: "background .6s",
          }}
        >
          <Link
            href="/"
            aria-label="Unmuted Studio, home"
            className="justify-self-start"
            onClick={() => setOpen(false)}
          >
            <LogoLockup />
          </Link>

          {/* the middle column is exactly centered between the two sides */}
          <div
            className="up-glide up-nav-links hidden items-center text-[0.92rem] lg:flex"
            onPointerLeave={(e) => { delete e.currentTarget.dataset.glide; }}
            onBlur={(e) => { delete e.currentTarget.dataset.glide; }}
          >
            {LINKS.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className="up-link rounded-full px-4 py-2"
                  onPointerEnter={(e) => glideTo(e.currentTarget)}
                  onFocus={(e) => glideTo(e.currentTarget)}
                  style={active ? { color: "var(--fg)" } : undefined}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 justify-self-end">
            <ThemeToggle />
            <Link
              href={OFFER_LINKS.pilot}
              className="up-btn up-btn-light hidden px-4 py-2.5 text-[0.9rem] sm:inline-flex"
            >
              {CTA.pilotShort} <Chevron />
            </Link>
            <button
              ref={toggleButtonRef}
              type="button"
              className="up-toggle flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-[18px]">
                <span
                  className={`absolute left-0 top-0 h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* fullscreen overlay: pure CSS transitions */}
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
          className={`absolute inset-0 flex flex-col justify-end px-6 pb-12 pt-28 transition-[opacity,transform] duration-[400ms] ease-out sm:px-12 ${
            open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
          style={{ background: "var(--bg)" }}
        >
          <ul className="space-y-1">
            {OVERLAY_LINKS.map((l, i) => {
              const active = pathname === l.href;
              return (
                <li
                  key={l.href + l.label}
                  className={`transition-[opacity,transform] duration-[450ms] ease-out ${
                    open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    className="up-display block py-2 text-[2.4rem] leading-[1.08] sm:text-5xl"
                    style={{ color: active ? "var(--accent)" : "var(--fg)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 text-[0.85rem]" style={{ color: "var(--mute)" }}>
            Unmuted Studio · content for YC founders
          </p>
        </div>
      </div>
    </>
  );
}
