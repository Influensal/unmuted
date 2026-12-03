"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/* One on-page player for every video on the site (Instagram reels, YouTube
   testimonials). Built as a manual open/close state machine, not
   AnimatePresence — see the design system: exit animations under React
   canary are unreliable, so close = flip `open` off, let the CSS opacity
   transition run, then unmount on a timer. */

const EXIT_MS = 280;

export function useLightbox<T>() {
  const [item, setItem] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((next: T) => {
    if (exitTimer.current) clearTimeout(exitTimer.current);
    triggerRef.current = document.activeElement as HTMLElement | null;
    setItem(next);
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    setOpen(false);
    if (exitTimer.current) clearTimeout(exitTimer.current);
    exitTimer.current = setTimeout(() => {
      setItem(null);
      // hand focus back to whatever opened the player
      triggerRef.current?.focus();
    }, EXIT_MS);
  }, []);

  useEffect(
    () => () => {
      if (exitTimer.current) clearTimeout(exitTimer.current);
    },
    [],
  );

  return { item, open, show, hide };
}

export function Lightbox({
  open,
  onClose,
  title,
  externalHref,
  externalLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  /** small "view on Instagram" style icon link, bottom corner */
  externalHref?: string;
  externalLabel?: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // modal: Escape closes, Tab/Shift+Tab stay inside, page behind doesn't scroll
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([tabindex="-1"]), iframe',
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
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose]);

  // portaled to <body>: the page content sits inside PageTransition's wrapper,
  // whose opacity animation makes its own stacking context, which would trap
  // this z-index underneath the fixed nav and the mobile CTA bar. This only
  // ever mounts after a click, so `document` always exists here.
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8 ${
        open ? "animate-fade-in" : "opacity-0 transition-opacity duration-[280ms] ease-out"
      }`}
    >
      {/* the backdrop is a real button so a click/tap outside closes it,
          but it's out of the tab order (Escape + the close button cover keyboards) */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close video"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/85 backdrop-blur-sm"
      />
      <div className="relative z-[1] flex max-h-full max-w-full flex-col items-center gap-4">
        {children}
        <div className="flex w-full items-center justify-between gap-4">
          {externalHref ? (
            <a
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={externalLabel ?? "Open the original"}
              title={externalLabel ?? "Open the original"}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#B9BCC1] transition-colors hover:text-[#F4F4F2]"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <path
                  d="M7 17 17 7M9 7h8v8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ) : (
            <span />
          )}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="btn-ghost rounded-full px-5 py-2.5 text-sm font-medium text-[#F4F4F2]"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
