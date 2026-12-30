import type { QAItem } from "@/components/FAQAccordion";
import {
  BRAND, PLAN, PILOT, FOUNDER_TIME, MONTHLY_OUTPUT, NOT_INCLUDED, usd,
} from "@/lib/offer";

/* Every answer leads with yes, no or the number, then the reason.
   Every fact comes from lib/offer.ts, so an offer change updates this page,
   the homepage preview and the FAQPage structured data together. */

export type FAQCategory = { id: string; label: string; items: QAItem[] };

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}` : items[0];
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const word = (n: number) => NUMBER_WORDS[n] ?? String(n);

const price = usd(PLAN.monthlyPrice);
const pilotPrice = usd(PILOT.price);
const weeklyMinutes = FOUNDER_TIME.recordingHoursPerWeek * 60 + FOUNDER_TIME.approvalMinutes;

/* the five questions the homepage previews, defined once and reused below */
const COST: QAItem = {
  q: "How much does it cost?",
  a: `${price} a month for ${PLAN.termDays} days, then ${PLAN.afterTerm} with ${PLAN.noticeDays} days' notice. No setup fee. You can start with a ${PILOT.weeks}-week pilot for ${pilotPrice}.`,
  link: { href: "/guides/founder-content-agency-cost", label: "See what others charge" },
};
const TRIAL: QAItem = {
  q: "Can I try it first?",
  a: `Yes, with a ${PILOT.weeks}-week pilot for ${pilotPrice}. You get ${word(PILOT.recordingHours)} recording hours and about two weeks of content, made and posted. ${PILOT.refund}`,
};
const TIME: QAItem = {
  q: "How much of my time does it take?",
  a: `About ${weeklyMinutes} minutes a week: one recorded hour, plus a ${FOUNDER_TIME.approvalMinutes}-minute approval. ${FOUNDER_TIME.async}`,
  link: { href: "/guides/how-much-time-founder-content-takes", label: "Where the time goes" },
};
const VOICE: QAItem = {
  q: "Will it sound like me?",
  a: "Yes. Everything starts from your own words. If a piece doesn't sound like you, we rewrite it until it does. That's our voice guarantee.",
};
const PROMISE: QAItem = {
  q: "Do you promise followers or revenue?",
  a: "No. Nobody controls those, so we don't promise them. We guarantee what we control: your voice, the volume, and the first two weeks.",
};

export const FAQ_PREVIEW: QAItem[] = [COST, TRIAL, TIME, VOICE, PROMISE];

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "offer",
    label: "The offer",
    items: [
      {
        q: `What is ${BRAND.name}?`,
        a: `${BRAND.name} is ${BRAND.descriptor}. You record one hour a week. We write, edit, post and reply on LinkedIn and X, in your voice.`,
      },
      {
        q: "Who is it for?",
        a: "YC founders, in the batch or just after the raise. You sell to businesses, and you can give one hour a week on camera.",
      },
      {
        q: "What do I get each month?",
        a: `${MONTHLY_OUTPUT.join(". ")}.`,
      },
      {
        q: "Which channels do you post on?",
        a: "Two: LinkedIn and X. We post your videos and posts there and handle the replies.",
      },
      {
        q: "How is this different from a ghostwriter?",
        a: "A ghostwriter writes text. We also make your short videos, post everything, and reply for you, all from one hour of your time.",
        link: { href: "/compare/ghostwriter", label: "See them side by side" },
      },
      {
        q: "Do you use AI to write it?",
        a: "No AI avatars and no made-up stories. Everything starts from what you said in your recording. We use tools to edit faster, not to replace your voice.",
      },
      {
        q: "What's not included?",
        a: `${word(NOT_INCLUDED.length).replace(/^./, (c) => c.toUpperCase())} things, on purpose: ${list(NOT_INCLUDED.map(lower))}. Each one costs a lot to deliver or can't be promised honestly.`,
      },
    ],
  },
  {
    id: "pilot",
    label: "The pilot",
    items: [
      TRIAL,
      {
        q: "What happens right after I pay?",
        a: PILOT.afterPay.join(" "),
      },
      {
        q: "Do I need any equipment?",
        a: `No. ${PILOT.recording} A quiet room and a window in front of you is enough. We set up your frame and sound together in the first 10 minutes.`,
      },
      {
        q: "What if I don't like what you make?",
        a: `You get the full ${pilotPrice} back. If you wouldn't post it, tell us by day 14. You don't have to give a reason.`,
      },
      {
        q: "What happens after the pilot?",
        a: `${PILOT.rollover} Nothing is charged automatically.`,
      },
      {
        q: "When can I start?",
        a: `Any day. ${PILOT.start.replace(/^Start any day\. /, "")}`,
      },
    ],
  },
  {
    id: "time",
    label: "Your time",
    items: [
      TIME,
      {
        q: "Do I really have to be on camera?",
        a: "Yes. Founder video is what builds trust, so we don't use AI avatars. It's one hour on your own phone or laptop, reading scripts we write, while we direct you live.",
      },
      {
        q: "When do my scripts arrive?",
        a: `The day before you record, every week. You record in one sitting, and we direct you live.`,
      },
      {
        q: "How does approval work?",
        a: `${FOUNDER_TIME.approvalMinutes} minutes, in a single link. You see the whole week before anything goes out. Nothing is posted without your OK.`,
      },
      {
        q: "I'm not good on camera. Will it look awkward?",
        a: "No. Almost every founder feels that way at first. Scripts are written to sound like you talking, and we cut out the stumbles and retakes.",
      },
      {
        q: "How do we talk day to day?",
        a: "Async. Topics, edits and questions all go through one shared channel, or a voice note.",
      },
    ],
  },
  {
    id: "work",
    label: "The work",
    items: [
      VOICE,
      {
        q: "Who writes the scripts?",
        a: "We do. We write them from what you already say on sales and investor calls, plus anything you want to cover that week.",
      },
      {
        q: "Can I suggest topics?",
        a: "Yes. Send us a raise, a hire, a launch or a hot take, and we build it into the next week.",
      },
      {
        q: "Do you help with Demo Day?",
        a: "Yes. The Demo Day kit is included: the posts and videos for Demo Day or a launch, scripted into your recording hour.",
        link: { href: "/guides/yc-launch-post-and-video", label: "How to plan a launch" },
      },
      {
        q: "Do you write my investor update?",
        a: "Yes, a draft every month. We write it from what you share each week. You edit it and send it.",
      },
      {
        q: "Who owns the content?",
        a: "You do. Everything we make is yours to keep and reuse, even if you stop.",
      },
    ],
  },
  {
    id: "results",
    label: "Results",
    items: [
      {
        q: "How do I know it's working?",
        a: "Each month you get a one-page report: what worked, and what changes next month.",
        link: { href: "/guides/is-founder-led-content-working", label: "What to track" },
      },
      PROMISE,
      {
        q: "How soon will I see results?",
        a: `There's no fixed date. Content builds over months, which is why the plan runs ${PLAN.termDays} days. Each monthly report shows what's working.`,
      },
      {
        q: "What if a post doesn't go out?",
        a: "You get a free week. That's our delivery guarantee: if a scheduled post or video doesn't go out, we add a week, free.",
      },
    ],
  },
  {
    id: "money",
    label: "Money and terms",
    items: [
      COST,
      {
        q: "Am I locked in?",
        a: `For ${PLAN.termDays} days. After that it's ${PLAN.afterTerm}, and you can stop with ${PLAN.noticeDays} days' notice.`,
      },
      {
        q: "Is there a setup fee?",
        a: "No. There's no setup fee.",
      },
      {
        q: "How much for a second founder?",
        a: `${usd(PLAN.secondFounderMonthly)} a month extra, on the same account.`,
      },
      {
        q: "I'm already a client. Does my price change?",
        a: "No. Current clients keep their current rate.",
      },
      {
        q: "Why is the price public?",
        a: "So you don't need a call to see if it fits your budget. One plan, one price, on the page.",
      },
    ],
  },
];
