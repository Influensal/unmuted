import Link from "next/link";
import { LogoLockup } from "./Logo";
import { LinkedInIcon, XIcon, InstagramIcon } from "./BrandIcons";

const EXPLORE = [
  { label: "the work", href: "/#work" },
  { label: "how it works", href: "/#how" },
  { label: "results", href: "/#results" },
  { label: "pricing", href: "/pricing" },
  { label: "faq", href: "/faq" },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { label: "X", href: "https://x.com", Icon: XIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
];

/* a little envelope that opens on hover — the note peeks out from behind
   the flap, rather than a plain mailto text link */
function EnvelopeMail() {
  return (
    <a
      href="mailto:hello@unmutedstudio.com"
      className="group inline-flex items-center gap-4"
    >
      <span className="relative block h-11 w-14 shrink-0">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-4 z-0 mx-auto h-5 w-9 rounded-[2px] transition-transform duration-300 ease-out group-hover:-translate-y-3"
          style={{ background: "#F4F4F2", boxShadow: "0 3px 10px rgba(0,0,0,0.4)" }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-[1] h-8 rounded-md"
          style={{
            background: "linear-gradient(180deg, #2E2F36, #1B1C20)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 10px 22px rgba(0,0,0,0.45)",
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-3 z-[2] h-4 transition-transform duration-300 ease-out group-hover:-translate-y-1"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background: "linear-gradient(180deg, #3A3B43, #24252B)",
          }}
        />
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 z-[3] h-2.5 w-2.5 rounded-full bg-signal transition-transform duration-300 ease-out group-hover:scale-125"
        />
      </span>
      <span className="link-orange text-fog transition-colors group-hover:text-paper">
        hello@unmutedstudio.com
      </span>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="px-3 pb-3 pt-4 sm:px-5 sm:pb-5">
      <div className="grain relative overflow-hidden rounded-[32px] bg-void text-paper">
        <div className="relative z-[2] mx-auto max-w-[1200px] px-5 pb-6 pt-12 sm:px-8 sm:pt-14">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          {/* brand */}
          <div>
            <LogoLockup />
            <p className="measure mt-5 text-fog">
              The done-for-you media department for venture-backed founders.
              One hour a week, in your real voice.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-mist transition-all duration-200 hover:-translate-y-0.5 hover:text-paper"
                  style={{
                    background: "color-mix(in srgb, var(--text-hi) 5%, transparent)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
                  }}
                >
                  <s.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* explore */}
          <div>
            <p className="mono-label text-steel">explore</p>
            <nav className="mt-5 flex flex-col items-start gap-3" aria-label="Footer">
              {EXPLORE.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="link-orange text-fog transition-colors hover:text-paper"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* get started */}
          <div>
            <p className="mono-label text-steel">get started</p>
            <div className="mt-5 flex flex-col items-start gap-4">
              <Link
                href="/start"
                className="btn-signal rounded-full px-6 py-3 text-sm font-semibold"
              >
                Book a 20-min call
              </Link>
              <EnvelopeMail />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.06] pt-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="mono-label text-steel">© 2026 unmuted studio</p>
          <p className="mono-label text-steel">unmutedstudio.com</p>
        </div>
      </div>

      {/* the giant watermark */}
      <p
        aria-hidden="true"
        className="font-display pointer-events-none relative z-[1] -mb-[0.23em] select-none text-center text-[14vw] leading-none tracking-tight"
        style={{ color: "color-mix(in srgb, var(--text-hi) 4.5%, transparent)" }}
      >
        unmuted<span style={{ color: "rgba(232,93,17,0.14)" }}>.</span>
      </p>
      </div>
    </footer>
  );
}
