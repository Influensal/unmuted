import { SITE_URL, ONE_LINER } from "@/lib/site";
import { CORE_PAGES, LEARN_PAGES, COMPARISON_PAGES, type SitePage } from "@/lib/pages";
import {
  BRAND, PLAN, PILOT, FOUNDER_TIME, MONTHLY_OUTPUT, BONUSES, GUARANTEES,
  NOT_INCLUDED, CAPACITY, KEY_DATE, usd,
} from "@/lib/offer";

/* /llms.txt, generated at build time from lib/offer.ts and the page list,
   so it can never drift from what the pricing page says. (It's harmless and
   cheap to keep accurate; nobody should expect much from it.) */
export const dynamic = "force-static";


const line = (p: SitePage) => `- [${p.name}](${SITE_URL}${p.path}): ${p.about}`;

export function GET() {
  const lines = [
    `# ${BRAND.name}`,
    "",
    `> ${ONE_LINER}`,
    "",
    "## Key facts",
    "",
    `- Who it is for: YC founders, in the batch or just after the raise.`,
    `- Plan: ${PLAN.name}. ${usd(PLAN.monthlyPrice)} a month for the first ${PLAN.termDays} days, then ${PLAN.afterTerm} with ${PLAN.noticeDays} days' notice. No setup fee. Second founder: ${usd(PLAN.secondFounderMonthly)} a month on the same account.`,
    `- Pilot: ${usd(PILOT.price)} for ${PILOT.weeks} weeks, with ${PILOT.recordingHours} recording hours. ${PILOT.shipsFirst} ${PILOT.refund} ${PILOT.rollover} Pilots start on ${PILOT.startDay}s.`,
    `- Founder time: one recorded hour a week (scripts arrive by ${FOUNDER_TIME.scriptsBy}), plus a ${FOUNDER_TIME.approvalMinutes}-minute approval. ${FOUNDER_TIME.async}`,
    `- Every month: ${MONTHLY_OUTPUT.join("; ")}.`,
    `- Channels: LinkedIn and X.`,
    `- Included bonuses: ${BONUSES.map((b) => `${b.name} (${b.detail.replace(/\.$/, "")})`).join("; ")}.`,
    `- Guarantees: ${GUARANTEES.map((g) => `${g.name}: ${g.detail}`).join(" ")}`,
    `- Not included: ${NOT_INCLUDED.join(", ").toLowerCase()}.`,
    `- Capacity: ${CAPACITY.min} to ${CAPACITY.max} new founders a month.`,
    `- Key date: ${KEY_DATE.label} is ${KEY_DATE.display}.`,
    `- No AI avatars and no made-up stories. The founder owns everything that is made.`,
    `- Formerly called ${BRAND.formerName}.`,
    `- Contact: ${BRAND.email}. Start at ${SITE_URL}/start`,
    "",
    "## Pages",
    "",
    ...CORE_PAGES.map(line),
    "",
    "## Guides",
    "",
    ...LEARN_PAGES.map(line),
    "",
    "## Comparisons",
    "",
    ...COMPARISON_PAGES.map(line),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
