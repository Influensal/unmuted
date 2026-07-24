import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import StartForm from "@/components/StartForm";
import { LinkedInIcon, XIcon, InstagramIcon } from "@/components/BrandIcons";

export const metadata: Metadata = {
  title: "book a call",
  description:
    "A 20-minute call. We'll show you exactly what your first month would look like. No pitch, no pressure, no obligation.",
};

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { label: "X", href: "https://x.com", Icon: XIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
];

export default function StartPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="ember-glow grain vignette relative overflow-hidden text-center"
    >
      <div className="relative z-[2] mx-auto max-w-3xl px-5 pt-28 sm:px-8 sm:pt-40">
        <Reveal>
          {/* dedicated clamp instead of the shared --text-hero token: this
              H1 only ever needs to fit two short lines, and the second line
              is forced onto one line with nowrap, so the floor is tuned
              lower than the homepage hero to guarantee it never overflows
              on narrow phones while still reading just as big everywhere
              wider */}
          <h1
            className="font-display text-paper"
            style={{ fontSize: "clamp(1.35rem, 6.8vw, 5.2rem)" }}
          >
            Twenty minutes.
            <br />
            <span className="whitespace-nowrap">
              Then you&rsquo;re <span className="text-signal">unmuted.</span>
            </span>
          </h1>
        </Reveal>
      </div>

      <div className="relative z-[2] mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Reveal delay={0.12} className="mx-auto mt-14">
          <StartForm />
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full text-mist transition-all duration-200 hover:-translate-y-0.5 hover:text-paper"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
                }}
              >
                <s.Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <a
            href="mailto:hello@unmutedstudio.com"
            className="link-orange text-fog transition-colors hover:text-paper"
          >
            hello@unmutedstudio.com
          </a>
        </Reveal>
      </div>
    </main>
  );
}
