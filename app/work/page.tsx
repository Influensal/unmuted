import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ReelGrid from "@/components/ReelGrid";
import ClientStory from "@/components/sections/ClientStory";
import Testimonials from "@/components/sections/Testimonials";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { REELS } from "@/data/reels";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { BRAND } from "@/lib/offer";

const TITLE = "The work: real videos and founder messages";
const DESC = `Real short videos ${BRAND.name} made for founders, a YC founder on camera, and the messages founders sent us after their first batch.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/work" },
  openGraph: pageOpenGraph("/work", TITLE, DESC),
};

export default function WorkPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbs([{ name: "The work", path: "/work" }])} />
      <PageHero
        eyebrow="the work"
        title="What does the work look like?"
        lede="Real videos from founders we work with, filmed in one recorded hour, then cut, captioned and posted by us."
      />

      <section className="bg-ink pb-20 text-center sm:pb-28">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <ReelGrid reels={REELS} />
        </div>
      </section>

      <ClientStory />

      <section className="bg-ink pb-16 text-center">
        <Link href="/work/vendo" className="link-orange text-lg text-fog transition-colors hover:text-paper">
          Read the Vendo case study →
        </Link>
      </section>

      <Testimonials videos />
      <ClosingCTA />
    </main>
  );
}
