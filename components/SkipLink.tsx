"use client";

/* Lenis owns scroll and doesn't reliably pick up a plain hash-anchor click,
   and <main> isn't natively focusable — so both the scroll and the focus
   move have to be done by hand here rather than relying on the browser's
   default fragment-navigation behavior. */
export default function SkipLink() {
  return (
    <a
      href="#main-content"
      onClick={(e) => {
        e.preventDefault();
        const el = document.getElementById("main-content");
        if (!el) return;
        el.focus();
        el.scrollIntoView();
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[color:var(--btn-bg)] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[color:var(--btn-fg)]"
    >
      Skip to main content
    </a>
  );
}
