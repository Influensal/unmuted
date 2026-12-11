import Link from "next/link";
import { LogoLockup } from "./Logo";
import { SOCIALS } from "@/data/socials";
import { BRAND, CTA, LINKS } from "@/lib/offer";

const EXPLORE = [
  { label: "the pilot", href: "/pilot" },
  { label: "pricing", href: "/pricing" },
  { label: "how it works", href: "/how-it-works" },
  { label: "for yc founders", href: "/yc" },
  { label: "the work", href: "/work" },
  { label: "guides", href: "/guides" },
  { label: "about", href: "/about" },
  { label: "faq", href: "/faq" },
];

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
              {BRAND.name} is a done-for-you content team for YC founders. One
              recorded hour a week, in your voice.
            </p>
            {SOCIALS.length > 0 && (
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
            )}
          </div>

          {/* explore */}
          <div>
            <p className="mono-label text-steel">explore</p>
            <nav className="mt-5 grid grid-cols-2 items-start gap-x-8 gap-y-3" aria-label="Footer">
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
                href={LINKS.pilot}
                className="btn-signal rounded-full px-6 py-3 text-sm font-semibold"
              >
                {CTA.pilotShort}
              </Link>
              <Link
                href={LINKS.call}
                className="link-orange text-fog transition-colors hover:text-paper"
              >
                or book a 20-min call
              </Link>
              <a
                href="mailto:hello@unmutedstudio.com"
                className="link-orange text-fog transition-colors hover:text-paper"
              >
                hello@unmutedstudio.com
              </a>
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
