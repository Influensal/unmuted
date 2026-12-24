import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* Everyone may crawl the public site, AI answer engines included, so
   ChatGPT, Perplexity, Claude and Google AI Overviews can cite it.
   /for/ holds private plan pages for individual founders. They already send
   noindex (meta tag + X-Robots-Tag header), which search engines must be able
   to crawl to see, so they are NOT blocked for search crawlers. AI training /
   answer crawlers don't need them at all, so those are kept out of /for/. */
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "Amazonbot",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_BOTS, allow: "/", disallow: ["/for/", "/plan/", "/free/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
