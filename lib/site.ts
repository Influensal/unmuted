/* One place for the site's canonical address and the facts the structured
   data (JSON-LD) and llms.txt repeat. The live site serves from www
   (the bare domain 308-redirects there), so www is the canonical host. */
import { BRAND, PLAN, PRICE_LINE, PILOT_LINE } from "./offer";

export const SITE_URL = "https://www.unmutedstudio.com";
export const SITE_NAME = BRAND.name;
export const CONTACT_EMAIL = BRAND.email;

/* plain sentences answer engines can quote as-is, built from the offer
   config so they can never disagree with the pricing page */
export const ONE_LINER = `${BRAND.name} is ${BRAND.descriptor}. The founder records one hour a week, and ${BRAND.name} writes, edits, posts and replies on LinkedIn and X in the founder's voice. ${PLAN.name} is ${PRICE_LINE}, and starts with a ${PILOT_LINE}.`;

/* Next replaces (doesn't merge) a parent's openGraph when a page sets its
   own (the share image from app/opengraph-image.tsx included), so pages
   build theirs from this to keep site name, type and image. */
export function pageOpenGraph(path: string, title: string, description: string) {
  return {
    title,
    description,
    url: path,
    siteName: BRAND.name,
    type: "website" as const,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: OG_ALT }],
  };
}

/* same text as `alt` in app/opengraph-image.tsx */
const OG_ALT = "Unmuted Studio. You convinced YC in 10 minutes. Now everyone else. A content team for YC founders.";
