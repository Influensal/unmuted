import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Cursor from "@/components/Cursor";
import SkipLink from "@/components/SkipLink";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import MobileCTABar from "@/components/MobileCTABar";
import "./globals.css";

/* the ONLY two typefaces on this site — both self-hosted by Next.js,
   zero external requests, zero fallback-font flicker.
   Inter: every headline and every line of body copy.
   JetBrains Mono: labels, eyebrows, and metrics only. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  /* 800 is loaded only for the "unmuted." wordmark itself — a brand
     logotype stays bold by design even though every headline was
     dialed back to 600 */
  weight: ["400", "500", "600", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jbm",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_TITLE = "Unmuted · Content for B2B founders who just raised";
const SITE_DESCRIPTION =
  "You raised. Now buyers, hires and your next investors should know your name. Record one hour a week; we turn it into a week of video and posts on LinkedIn, X and Instagram, in your own voice.";

/* the og:image / twitter:image come from app/opengraph-image.tsx and
   app/twitter-image.tsx (Next adds the tags itself) — a 1200×630 card, not
   the bare logo */
export const metadata: Metadata = {
  metadataBase: new URL("https://unmutedstudio.com"),
  title: {
    default: SITE_TITLE,
    template: "%s - unmuted.",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "https://unmutedstudio.com",
    siteName: "Unmuted Studio",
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* runs before paint: apply saved theme + skip ident for repeat visitors */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(localStorage.getItem("unmuted-theme")==="light")d.setAttribute("data-theme","light");if(sessionStorage.getItem("unmuted-ident"))d.classList.add("ident-done")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SkipLink />
        <SmoothScroll />
        <Nav />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <MobileCTABar />
        <Cursor />
        <Analytics />
      </body>
    </html>
  );
}
