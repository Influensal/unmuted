/* Every public, indexable page in one list. The sitemap, /llms.txt and the
   footer read from here, so a new page only has to be added once.
   `updated` is the real date the page's content last changed (ISO). The
   /for/<slug> plan pages are private and noindex, so they are not here. */
import { GUIDES } from "@/data/guides";
import { isShown } from "@/lib/launch";
import { COMPARE_PAGES } from "@/data/compare";
import { UPDATED as AGENCIES_UPDATED } from "@/data/agencies";

export type SitePage = {
  path: string;
  name: string;
  /** one plain line: what the page answers (used by /llms.txt) */
  about: string;
  updated: string;
  priority: number;
  group: "core" | "learn" | "compare";
};

const D = "2026-12-11";

const ALL_CORE: SitePage[] = [
  { path: "/", name: "Home", about: "who Unmuted Studio is for, how a week works, the plan and the pilot", updated: D, priority: 1, group: "core" },
  { path: "/pilot", name: "The pilot", about: "the $1,000 two-week pilot: what happens each day, the refund and the credit", updated: D, priority: 0.9, group: "core" },
  { path: "/pricing", name: "Pricing", about: "how much Unmuted Studio costs, what's included, what's left out, and how it compares", updated: D, priority: 0.9, group: "core" },
  { path: "/how-it-works", name: "How it works", about: "the weekly recording hour, the async loop, the 10-minute approval and the monthly report", updated: D, priority: 0.8, group: "core" },
  { path: "/yc", name: "For YC founders", about: "what to post from batch day to Demo Day and the raise after", updated: D, priority: 0.8, group: "core" },
  { path: "/work", name: "The work", about: "real videos and founder messages, with who each was for", updated: D, priority: 0.7, group: "core" },
  { path: "/work/vendo", name: "Vendo case study", about: "working with Vendo (YC S26), in the founders' own words", updated: D, priority: 0.6, group: "core" },
  { path: "/about", name: "About", about: "who runs Unmuted Studio and why it exists", updated: D, priority: 0.6, group: "core" },
  { path: "/faq", name: "FAQ", about: "every question founders ask, each answered in its first line", updated: D, priority: 0.7, group: "core" },
  { path: "/ideas", name: "Free post ideas", about: "three post ideas for a founder, from what they are building", updated: "2026-12-22", priority: 0.6, group: "core" },
  { path: "/start", name: "Start", about: "start the pilot or book a 15-minute call", updated: D, priority: 0.6, group: "core" },
];

export const CORE_PAGES = ALL_CORE.filter((p) => isShown(p.path));

export const LEARN_PAGES: SitePage[] = [
  { path: "/guides", name: "Guides", about: "every guide, one founder question each", updated: "2026-12-31", priority: 0.6, group: "learn" },
  ...GUIDES.map((g): SitePage => ({
    path: `/guides/${g.slug}`,
    name: g.title,
    about: g.answer,
    updated: g.modified,
    priority: 0.6,
    group: "learn",
  })),
];

export const COMPARISON_PAGES: SitePage[] = [
  {
    path: "/best-content-agencies-for-yc-founders",
    name: "The best content agencies for YC founders",
    about: "an honest, dated comparison of founder content agencies, with published prices",
    updated: AGENCIES_UPDATED,
    priority: 0.7,
    group: "compare",
  },
  ...COMPARE_PAGES.map((c): SitePage => ({
    path: `/compare/${c.slug}`,
    name: c.title,
    about: c.answer,
    updated: D,
    priority: 0.5,
    group: "compare",
  })),
];

export const ALL_PAGES: SitePage[] = [...CORE_PAGES, ...LEARN_PAGES, ...COMPARISON_PAGES];
