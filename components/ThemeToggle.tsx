"use client";

import { useState } from "react";

/* The sun/moon swap is pure CSS (.up-sun / .up-moon follow data-theme), so
   the only state is the label, read lazily from what the pre-paint script
   already put on <html>. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [light, setLight] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.getAttribute("data-theme") === "light",
  );

  const toggle = () => {
    const next = !light;
    setLight(next);
    const root = document.documentElement;
    if (next) root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem("unmuted-theme", next ? "light" : "dark");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      suppressHydrationWarning
      className={`up-toggle flex h-10 w-10 items-center justify-center rounded-full ${className}`}
    >
      <svg viewBox="0 0 20 20" className="up-sun h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
        <circle cx="10" cy="10" r="3.6" />
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M15.8 4.2l-1.4 1.4M5.6 14.4l-1.4 1.4" />
        </g>
      </svg>
      <svg viewBox="0 0 20 20" className="up-moon h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
        <path d="M17.3 12.6a7.4 7.4 0 0 1-9.9-9.9A7.8 7.8 0 1 0 17.3 12.6Z" />
      </svg>
    </button>
  );
}
