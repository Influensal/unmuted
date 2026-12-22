import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ClientStory from "@/components/sections/ClientStory";
import VendoStory from "@/components/sections/VendoStory";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { BRAND } from "@/lib/offer";
import { SAMPLE } from "@/data/vendo";

/* the full story shows once data/vendo.ts holds confirmed facts; until then, dev only */
const FULL = !SAMPLE || process.env.NODE_ENV !== "production";

const TITLE = "Vendo (YC S26) case study";
const DESC = `How ${BRAND.name} works with Vendo (YC S26): Yousef Helal and Nour, in their own words.`;

/* TODO_CLIENT_PERMISSIONS: only facts Vendo has confirmed go here. Numbers and
   results go in data/vendo.ts, once Yousef and Nour agree to share them. */
const FACTS = [
  { k: "Company", v: "Vendo" },
  { k: "Founders", v: "Yousef Helal and Nour" },
  { k: "Stage", v: "Y Combinator, Summer 2026 batch (S26)" },
  // CHECK: confirm the scope before launch
  { k: "What we make", v: "Short videos and posts, in the founders' own voices" },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/work/vendo" },
  openGraph: pageOpenGraph("/work/vendo", TITLE, DESC),
};

export default function VendoPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd
        data={breadcrumbs([
          { name: "The work", path: "/work" },
          { name: "Vendo", path: "/work/vendo" },
        ])}
      />
      <PageHero
        eyebrow="case study"
        title={
          <>
            Vendo, <span className="up-serif up-metal">YC S26.</span>
          </>
        }
        lede="Two founders in the same YC batch, one shared voice for the company. Here is what they say about working with us."
      />

      {FULL ? <VendoStory /> : (
      <>
      <section className="bg-ink pb-4">
        <div className="prose-u px-5 sm:px-0">
          <div className="table-wrap">
            <table>
              <tbody>
                {FACTS.map((f) => (
                  <tr key={f.k}>
                    <td>{f.k}</td>
                    <td>{f.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>


      <ClientStory />
      </>
      )}

      <section className="bg-ink pb-20 sm:pb-28">
        <div className="prose-u px-5 sm:px-0">
          <p>
            Yousef has founded two YC companies: Gradon (F26) and Vendo (S26).
            See <Link href="/work">more of the work</Link>, or{" "}
            <Link href="/pilot">try it yourself for two weeks</Link>.
          </p>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
