import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_IDEAS } from "@/lib/launch";
import PageHero from "@/components/PageHero";
import IdeasTool from "@/components/IdeasTool";
import { pageOpenGraph } from "@/lib/site";

const TITLE = "Three free post ideas for founders";
const DESC = "Say what you're building and who you want to reach. Get three LinkedIn or X posts you could write this week, with the first line done.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/ideas" },
  openGraph: pageOpenGraph("/ideas", TITLE, DESC),
};

export default function IdeasPage() {
  if (!SHOW_IDEAS) notFound();
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero
        eyebrow="free"
        title={<>What should you <em className="up-serif">post this week?</em></>}
        lede="Three ideas from what you're building, with the first line done. No email needed."
      />
      <section className="px-5 pb-28 sm:pb-40"><IdeasTool canEmail={process.env.NODE_ENV !== "production" || process.env.IDEAS_EMAIL === "1"} /></section>
    </main>
  );
}
