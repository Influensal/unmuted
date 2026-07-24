import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://unmutedstudio.com"),
  title: {
    default: "unmuted. one hour a week. everywhere that matters.",
    template: "%s - unmuted.",
  },
  description:
    "The done-for-you media department for venture-backed founders. Record one hour a week, and we turn it into your entire presence across LinkedIn, X, and Instagram. In your real voice, with receipts.",
  openGraph: {
    title: "unmuted. one hour a week. everywhere that matters.",
    description:
      "The done-for-you media department for venture-backed founders. One hour of your week becomes a full week of founder-led content.",
    url: "https://unmutedstudio.com",
    siteName: "Unmuted Studio",
    type: "website",
    images: [{ url: "/logo.png", width: 1254, height: 1254, alt: "unmuted." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "unmuted. one hour a week. everywhere that matters.",
    description:
      "The done-for-you media department for venture-backed founders. One hour of your week becomes a full week of founder-led content.",
    images: ["/logo.png"],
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
      </body>
    </html>
  );
}
