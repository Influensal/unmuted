"use client";

import { usePathname } from "next/navigation";

/* Nav/Footer/SmoothScroll now live once in the root layout and persist
   across route changes — only this wrapper (and the page content inside
   it) actually swaps. Keying on pathname forces React to remount the
   div on every navigation, which restarts the CSS keyframe below — a
   plain enter-only fade, no AnimatePresence involved since there's
   nothing to coordinate an exit for. */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-transition">
      {children}
    </div>
  );
}
