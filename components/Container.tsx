import type { ReactNode } from "react";

/* the one content container every section shares.
   keeps every section's left edge aligned to the same x-position. */
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[1160px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
