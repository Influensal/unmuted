import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import { preconnect, prefetchDNS, preload } from "react-dom";
import Reveal from "@/components/Reveal";
import StartForm from "@/components/StartForm";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

const TITLE = "Book a 20-minute call";
const DESC =
  "A 20-minute call. We'll show you exactly what your first month would look like. No pitch, no pressure, no obligation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/start" },
  openGraph: pageOpenGraph("/start", TITLE, DESC),
};

const ON_THE_CALL = [
  "We look at what you're posting today, if anything.",
  "We map your first month: topics, formats, channels.",
  "You decide. No follow-up sequence if it's a no.",
];

export default function StartPage() {
  // the booking calendar is the slow part of this page — start the connection
  // and the embed script download during the first paint instead of after
  // hydration
  prefetchDNS("https://app.cal.com");
  preconnect("https://app.cal.com");
  preload("https://app.cal.com/embed/embed.js", { as: "script" });

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="ember-glow grain vignette relative overflow-hidden text-center"
    >
      <JsonLd data={breadcrumbs([{ name: "Book a call", path: "/start" }])} />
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

        <Reveal delay={0.08}>
          <div className="mx-auto mt-10 max-w-md text-left">
            <p className="mono-label text-signal">on the call</p>
            <ol className="mt-4 space-y-3">
              {ON_THE_CALL.map((step, i) => (
                <li key={step} className="flex items-baseline gap-3.5 text-fog">
                  <span className="font-mono text-sm text-signal">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>

      <div className="relative z-[2] mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Reveal delay={0.12} className="mx-auto mt-12">
          <StartForm />
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex flex-col items-center gap-4">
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
