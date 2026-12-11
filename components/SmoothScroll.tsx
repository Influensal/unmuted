"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/* mounted once in the root layout so this Lenis instance persists across
   client-side route changes — it used to be re-instantiated on every
   page, and destroying/recreating it mid-navigation was one source of
   the visible scroll jank on route change (the other was globals.css's
   html{scroll-behavior:smooth}, since fixed). */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.115,
      anchors: true,
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    /* Lenis watches <html> for size changes, but <html> is fixed at the
       viewport height here and only <body> grows. Without this, after a
       client-side navigation (or late images, accordions, reveals) Lenis
       keeps the old page's scroll limit and stops short of the footer. */
    const ro = new ResizeObserver(() => lenis.resize());
    ro.observe(document.body);

    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      lenis.destroy();
    };
  }, []);

  // belt-and-suspenders: snap to top instantly on every route change,
  // regardless of where Next's own scroll restoration lands.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    lenis?.resize();
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
