import Link from "next/link";
import { SOCIALS } from "@/data/socials";
import { isShown } from "@/lib/launch";

const LINKS = [
  { label: "The pilot", href: "/pilot" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/how-it-works" },
  { label: "For YC founders", href: "/yc" },
  { label: "Work", href: "/work" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Free post ideas", href: "/ideas" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Refunds", href: "/refunds" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-5 pt-16">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 text-[0.9rem]" style={{ color: "var(--mute)" }}>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <span>Unmuted Studio · content for YC founders</span>
          <a href="mailto:hello@unmutedstudio.com" className="up-link">
            hello@unmutedstudio.com
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
          {LINKS.filter((l) => isShown(l.href)).map((l) => (
            <Link key={l.href} href={l.href} className="up-link">
              {l.label}
            </Link>
          ))}
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="up-link">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
      <p
        aria-hidden="true"
        className="up-display up-wordmark mt-12 -mb-[0.12em] text-center font-semibold"
      >
        unmuted.
      </p>
    </footer>
  );
}
