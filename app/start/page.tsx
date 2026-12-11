import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import { preconnect, prefetchDNS } from "react-dom";
import Reveal from "@/components/Reveal";
import StartPaths from "@/components/StartPaths";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { PILOT, BRAND, usd } from "@/lib/offer";

const TITLE = "Start the pilot or book a call";
const DESC = `Two ways to start with ${BRAND.name}: a ${PILOT.weeks}-week pilot for ${usd(PILOT.price)}, refunded if you wouldn't post the work, or a 20-minute call first.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/start" },
  openGraph: pageOpenGraph("/start", TITLE, DESC),
};

export default function StartPage() {
  // warm the connection to the booking host; the calendar script itself only
  // loads once a founder picks a path, so the page opens fast
  prefetchDNS("https://app.cal.com");
  preconnect("https://app.cal.com");

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="ember-glow grain vignette relative overflow-hidden text-center"
    >
      <JsonLd data={breadcrumbs([{ name: "Start", path: "/start" }])} />
      <div className="relative z-[2] mx-auto max-w-3xl px-5 pt-28 sm:px-8 sm:pt-40">
        <Reveal>
          <h1
            className="font-display text-paper"
            style={{ fontSize: "clamp(1.9rem, 6vw, 4.4rem)", lineHeight: 1.05 }}
          >
            Two ways to <span className="text-signal">start.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="measure mx-auto mt-6 text-lg text-fog">
            Try the work for two weeks, or talk to us first. Both take a
            minute to book.
          </p>
        </Reveal>
      </div>

      <div className="relative z-[2] mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pb-28">
        <StartPaths />

        <Reveal delay={0.2} className="mt-12 flex flex-col items-center gap-4">
          <a
            href={`mailto:${BRAND.email}`}
            className="link-orange text-fog transition-colors hover:text-paper"
          >
            {BRAND.email}
          </a>
        </Reveal>
      </div>
    </main>
  );
}
