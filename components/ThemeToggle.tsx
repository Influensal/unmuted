"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [light, setLight] = useState(false);

  useEffect(() => {
    // reads state a pre-hydration inline script already applied to <html>;
    // must run post-mount to avoid a server/client hydration mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLight(document.documentElement.getAttribute("data-theme") === "light");
  }, []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("unmuted-theme", next ? "light" : "dark");
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      className={`btn-ghost relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full text-paper ${className}`}
    >
      {/* both icons stay mounted and cross-fade/rotate via CSS — no
          AnimatePresence, per this codebase's rule that exit animations
          are unreliable under this React canary (see Ident.tsx, Nav.tsx) */}
      <svg
        viewBox="0 0 20 20"
        className={`absolute h-[18px] w-[18px] transition-[opacity,transform] duration-300 ease-out ${
          light ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
        }`}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.3 12.6a7.4 7.4 0 0 1-9.9-9.9A7.8 7.8 0 1 0 17.3 12.6Z" />
      </svg>
      <svg
        viewBox="0 0 20 20"
        className={`absolute h-[18px] w-[18px] transition-[opacity,transform] duration-300 ease-out ${
          light ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
        }`}
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="4" />
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M3.9 3.9l1.4 1.4M14.7 14.7l1.4 1.4M16.1 3.9l-1.4 1.4M5.3 14.7l-1.4 1.4" />
        </g>
      </svg>
    </button>
  );
}
