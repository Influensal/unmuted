/*
 * The split-U mark: two flat-topped bars curving inward to a notch, the
 * signal-orange dot sitting just below. Traces the proportions of the
 * source artwork (public/logo-mark.png, 427x570) rather than the looser
 * approximation this used to be — straighter shoulders, flat top and
 * bottom cuts, and a tighter notch instead of a wide round-capped curve.
 */

export const MARK_VIEWBOX = "0 0 76 100";
export const MARK_LEFT = "M9 3 L9 55 C9 68 12 76 24 80";
export const MARK_RIGHT = "M67 3 L67 55 C67 68 64 76 52 80";
export const MARK_STROKE = 16;
export const MARK_DOT = { cx: 38, cy: 93, r: 7 };

export function LogoMark({
  className = "h-6 w-auto",
  dot = "var(--color-signal)",
}: {
  className?: string;
  dot?: string;
}) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={MARK_LEFT}
        stroke="currentColor"
        strokeWidth={MARK_STROKE}
        strokeLinecap="butt"
      />
      <path
        d={MARK_RIGHT}
        stroke="currentColor"
        strokeWidth={MARK_STROKE}
        strokeLinecap="butt"
      />
      <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill={dot} />
    </svg>
  );
}

export function LogoLockup({
  className = "",
  textClass = "text-[1.25rem]",
}: {
  className?: string;
  textClass?: string;
}) {
  return (
    <span
      className={`font-display leading-none ${textClass} ${className}`}
      style={{ fontWeight: 600, letterSpacing: "-0.05em" }}
    >
      unmuted<span style={{ color: "var(--dot)" }}>.</span>
    </span>
  );
}
