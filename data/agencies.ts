/* The honest comparison list on /best-content-agencies-for-yc-founders.

   Every outside entry is from the provider's own site, read on READ_ON.
   Prices change: re-check every entry each quarter, and bump UPDATED.
   CHECK: the owner should verify each entry before launch. */
import { BRAND, PLAN, PILOT, usd } from "@/lib/offer";

export const READ_ON = "December 11, 2026";
export const PUBLISHED = "2026-12-11";
export const UPDATED = "2026-12-11";

export type Agency = {
  name: string;
  url: string;
  suits: string;
  what: string;
  price: string;
  limit: string;
};

export const AGENCIES: Agency[] = [
  {
    name: BRAND.name,
    url: "https://www.unmutedstudio.com/",
    suits: "YC founders, in the batch or just after the raise, who will go on camera every week.",
    what: "One directed recording hour a week becomes short videos, LinkedIn posts, daily X posts and daily replies.",
    price: `${usd(PLAN.monthlyPrice)} a month for ${PLAN.termDays} days, then ${PLAN.afterTerm}. A ${PILOT.weeks}-week pilot for ${usd(PILOT.price)}.`,
    limit: "Needs one recorded hour from you every week. LinkedIn and X only, with no long-form video.",
  },
  {
    name: "Rishari (Founder Voice System)",
    url: "https://www.rishari.com/founder-voice-system",
    suits: "Founder-led businesses where clients buy because of the founder.",
    what: "One remote interview a month becomes posts, short videos or a weekly email issue, with a dashboard to approve.",
    price: "From $5,250 a month (one channel) or $8,250 a month (both). Three-month term, then month to month.",
    limit: "One interview a month means less fresh video than a weekly session. Not built around a YC batch.",
  },
  {
    name: "The Simplifier",
    url: "https://thesimplifier.io/",
    suits: "Established B2B founders and executives who want LinkedIn.",
    what: "A one-hour interview each month becomes LinkedIn posts and short clips, each checked against your transcript.",
    price: "From €999 a month. Three-month minimum.",
    limit: "LinkedIn only, and you publish the posts yourself.",
  },
  {
    name: "Apiary Media",
    url: "https://www.apiarymedia.com/pricing",
    suits: "Founders and executives who want an editorial, journalist-led approach.",
    what: "$2,500 tier: 8 to 15 ghostwritten LinkedIn posts. $6,000 tier: a monthly video interview, long-form video, short clips and LinkedIn posts.",
    price: "$2,500 a month (month to month) or $6,000 a month with video. Higher tiers listed.",
    limit: "Video starts at the $6,000 tier.",
  },
  {
    name: "ThoughtLeaders",
    url: "https://thoughtleaders.ae/linkedin-ghostwriting/",
    suits: "B2B founders and executives whose buyers are on LinkedIn.",
    what: "A weekly 20-minute recorded interview becomes LinkedIn posts. They publish and reply to comments.",
    price: "$1,500 to $6,500 a month. Three-month minimum, then month to month.",
    limit: "LinkedIn only, and mostly written posts.",
  },
  {
    name: "Inkiro",
    url: "https://www.inkiro.com/pricing",
    suits: "Founders who want steady LinkedIn posting.",
    what: "Two or three executive posts a week from interviews, plus profile work.",
    price: "$2,199 a month (three-month commitment) or $3,299 a month (six-month commitment).",
    limit: "Written posts at a lower volume. The bigger plan needs six months.",
  },
  {
    name: "B2B Growth Boost",
    url: "https://b2bgrowthboost.com/pricing",
    suits: "Founders who want LinkedIn first, then X and more.",
    what: "Voice interviews become LinkedIn posts. Higher tiers add X, video reels and outreach.",
    price: "$1,500 to $8,000 a month, plus a one-time setup fee of $500 to $3,500.",
    limit: "Setup fees on every plan, and video only on the higher tiers.",
  },
  {
    name: "Genesys Growth",
    url: "https://genesysgrowth.com/blog/founder-led-content-agencies-consultants",
    suits: "Series A to C B2B SaaS teams that need product marketing as well as founder content.",
    what: "An embedded operator for positioning, launches and a founder LinkedIn program.",
    price: "$8,000 to $12,000 a month. Three-month minimum.",
    limit: "A marketing lead, not a video content team. Priced above most seed budgets.",
  },
];
