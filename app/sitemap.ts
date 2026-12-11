import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { ALL_PAGES } from "@/lib/pages";

/* public pages only, from lib/pages.ts, each with the real date its content
   last changed. The /for/<slug> plan pages are private and noindex, so they
   are deliberately left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.map((p) => ({
    url: `${SITE_URL}${p.path === "/" ? "/" : p.path}`,
    lastModified: new Date(`${p.updated}T00:00:00Z`),
    priority: p.priority,
  }));
}
