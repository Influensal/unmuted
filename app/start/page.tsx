import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import { preconnect, prefetchDNS } from "react-dom";
import PageHero from "@/components/PageHero";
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
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbs([{ name: "Start", path: "/start" }])} />
      <PageHero
        eyebrow="start"
        title={<>Two ways to <span className="up-serif up-metal">start.</span></>}
        lede="Try the work for two weeks, or talk to us first. Both take a minute to book."
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
        <StartPaths />

        <div className="mt-12 flex flex-col items-center gap-4">
          <a
            href={`mailto:${BRAND.email}`}
            className="up-link"
          >
            {BRAND.email}
          </a>
        </div>
      </div>
    </main>
  );
}
