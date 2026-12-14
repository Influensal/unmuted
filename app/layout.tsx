import type { Metadata } from "next";
import localFont from "next/font/local";
import SkipLink from "@/components/SkipLink";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import MobileCTABar from "@/components/MobileCTABar";
import SiteAnalytics from "@/components/SiteAnalytics";
import RevealFX from "@/components/RevealFX";
import { JsonLd, organization, website } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/site";
import { BRAND, PRICE_LINE, PILOT_LINE } from "@/lib/offer";
import "./globals.css";

/* three typefaces, each with one job, all self-hosted from app/fonts:
   Inter Tight: headlines and big numbers (500, tight tracking).
   Instrument Serif (italic): the one elegant phrase inside a headline.
   Inter: body copy and small labels. */
/* the .woff2 files are the exact latin files Google Fonts served, copied
   into app/fonts so no build or visitor ever fetches Google. Inter and Inter
   Tight are variable fonts; the 400 600 range keeps 700 and up clamped to 600,
   as before. Fallback metrics match the old Google setup (Arial / Times). */
const inter = localFont({
  src: [{ path: "./fonts/Inter-latin-variable.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: "Arial",
});

const interTight = localFont({
  src: [{ path: "./fonts/InterTight-latin-variable.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-tight",
  display: "swap",
  adjustFontFallback: "Arial",
});

const instrument = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-latin-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-latin-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const SITE_TITLE = `${BRAND.name}: content team for YC founders, before and after Demo Day`;
const SITE_DESCRIPTION = `One recorded hour a week. ${BRAND.name} writes, edits, posts and replies on LinkedIn and X, in your voice. ${PRICE_LINE}, starting with a ${PILOT_LINE}.`;

/* the og:image / twitter:image come from app/opengraph-image.tsx and
   app/twitter-image.tsx (Next adds the tags itself) — a 1200×630 card, not
   the bare logo */
export const metadata: Metadata = {
  /* www is the live host (the bare domain redirects there), so every
     canonical, og:url and sitemap entry points at www */
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${BRAND.name}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: BRAND.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: BRAND.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${instrument.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={[organization, website]} />
        {/* runs before paint: apply the saved theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(localStorage.getItem("unmuted-theme")==="light")d.setAttribute("data-theme","light")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SkipLink />
        <div className="up-grain" aria-hidden="true" />
        <SmoothScroll />
        <Nav />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <MobileCTABar />
        <SiteAnalytics />
        <RevealFX />
              </body>
    </html>
  );
}
