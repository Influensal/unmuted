/* One place for the site's canonical address and the facts the structured
   data (JSON-LD) and llms.txt repeat. The live site serves from www
   (the bare domain 308-redirects there), so www is the canonical host. */
export const SITE_URL = "https://www.unmutedstudio.com";
export const SITE_NAME = "Unmuted";
export const CONTACT_EMAIL = "hello@unmutedstudio.com";

/* one plain sentence answer engines can quote as-is */
export const ONE_LINER =
  "Unmuted is a done-for-you, founder-led content team for B2B founders who just raised: the founder records one hour a week on camera and Unmuted turns it into a week of short videos and posts on LinkedIn, X and Instagram, in the founder's own voice.";

/* Next replaces (doesn't merge) a parent's openGraph when a page sets its
   own (the share image from app/opengraph-image.tsx included), so pages
   build theirs from this to keep site name, type and image. */
export function pageOpenGraph(path: string, title: string, description: string) {
  return {
    title,
    description,
    url: path,
    siteName: "Unmuted Studio",
    type: "website" as const,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: OG_ALT }],
  };
}

/* same text as `alt` in app/opengraph-image.tsx */
const OG_ALT = "Unmuted. You raised. Now get known. Content for B2B founders who just raised.";
