"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

/* Nav/Footer/SmoothScroll live once in the root layout and persist across
   route changes; only this wrapper (and the page inside it) swaps. Keying on
   pathname remounts the div on every navigation, which restarts the CSS fade.

   The fade only runs after the first navigation: on the first load the page
   is visible from the first paint (a page that starts at opacity 0 looks
   slow on phones and delays Google's "largest paint"). */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [first] = useState(pathname);
  const [moved, setMoved] = useState(false);
  if (pathname !== first && !moved) setMoved(true);
  return (
    <div key={pathname} className={moved || pathname !== first ? "page-transition" : undefined}>
      {children}
    </div>
  );
}
