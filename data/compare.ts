/* Unmuted Studio against the other ways a founder can get content done.
   Used by the /pricing comparison and the three /compare/<slug> pages.

   Honesty rules for this file:
   - Unmuted's own numbers come from lib/offer.ts.
   - Outside prices are only what a provider publishes on its own page, with
     the date it was read. No salary or market figure is invented.
   - Every line marked CHECK is a claim for the owner to confirm before
     launch. */
import { PLAN, FOUNDER_TIME, MONTHLY_OUTPUT, PRICE_LINE, PILOT_LINE, usd } from "@/lib/offer";

export const COMPARE_READ_ON = "December 11, 2026";

export type Option = {
  key: "unmuted" | "ghostwriter" | "in-house-hire" | "diy";
  name: string;
  cost: string;
  founderTime: string;
  output: string;
  bestFor: string;
};

export const OPTIONS: Record<Option["key"], Option> = {
  unmuted: {
    key: "unmuted",
    name: "Unmuted Studio",
    cost: `${PRICE_LINE}. Start with a ${PILOT_LINE}.`,
    founderTime: `About 70 minutes a week: one recorded hour and a ${FOUNDER_TIME.approvalMinutes}-minute approval.`,
    output: `${MONTHLY_OUTPUT[0]}, ${MONTHLY_OUTPUT[1]}, daily X posts and daily replies.`,
    bestFor: "YC founders who will go on camera once a week and want LinkedIn and X handled.",
  },
  ghostwriter: {
    key: "ghostwriter",
    name: "A LinkedIn ghostwriter",
    // CHECK: these two published packages were read on COMPARE_READ_ON.
    cost: `Published ghostwriting packages run about $1,500 to $2,500 a month (ThoughtLeaders and Apiary Media, read ${COMPARE_READ_ON}). Solo freelancers vary.`,
    founderTime: "Usually one intake call a month, plus reading and fixing drafts.",
    output: "Written LinkedIn posts, often 8 to 16 a month. Video is rarely part of it.",
    bestFor: "Founders who won't go on camera and only need LinkedIn.",
  },
  "in-house-hire": {
    key: "in-house-hire",
    name: "An in-house content hire",
    // CHECK: no salary number on purpose. Add a sourced figure if you have one.
    cost: "A full-time salary, plus benefits, tools, and the time it takes to hire and manage them.",
    founderTime: "Hiring them, then managing them every week.",
    output: "Depends on the person. One hire rarely writes, films and edits equally well.",
    bestFor: "Companies past Series A where content is a full-time job.",
  },
  diy: {
    key: "diy",
    name: "Doing it yourself",
    cost: "No cash. You pay in your own time.",
    // CHECK: plain estimate, not a measured number.
    founderTime: "Writing, filming, editing and replying: several hours every week.",
    output: "Whatever you can keep up while you run the company.",
    bestFor: "Founders who enjoy writing and have hours free each week.",
  },
};

/* the three /compare pages: Unmuted Studio against one option each */
export type ComparePage = {
  slug: "ghostwriter" | "in-house-hire" | "diy";
  title: string;
  question: string;
  answer: string;
  description: string;
  points: { h: string; p: string }[];
  recommendation: string;
};

export const COMPARE_PAGES: ComparePage[] = [
  {
    slug: "ghostwriter",
    title: "Unmuted Studio vs a LinkedIn ghostwriter",
    question: "Should I hire a ghostwriter or Unmuted Studio?",
    answer:
      "Hire a ghostwriter if you only want written LinkedIn posts and won't go on camera. Pick Unmuted Studio if you want short videos, LinkedIn and X, and daily replies, for one recorded hour a week.",
    description:
      "Unmuted Studio vs a LinkedIn ghostwriter: cost, founder time, output and who each is for, with a straight recommendation.",
    points: [
      {
        h: "What's different?",
        p: "A ghostwriter writes. Unmuted Studio scripts, directs, films with you, edits, posts and replies. Video is the main gap: most ghostwriting packages are text only.",
      },
      {
        h: "Which costs more?",
        p: `A ghostwriter usually costs less per month. ${PLAN.name} is ${usd(PLAN.monthlyPrice)} a month because it includes video and daily posting on two channels.`,
      },
      {
        h: "Which takes more of my time?",
        p: "A ghostwriter often needs one call a month. Unmuted Studio needs one recorded hour every week, because video needs you on camera.",
      },
    ],
    recommendation:
      "If you'll go on camera, video gets you seen by more of the people you want. Pick Unmuted Studio. If you won't, a good ghostwriter is the better buy.",
  },
  {
    slug: "in-house-hire",
    title: "Unmuted Studio vs an in-house content hire",
    question: "Should I hire a content person or use Unmuted Studio?",
    answer:
      "At seed, use Unmuted Studio: you get a writer, director, editor and poster for one monthly price, with no hiring. Hire in-house once content is a full-time job and you can manage it.",
    description:
      "Unmuted Studio vs hiring a content person in-house: cost, founder time, output and when each makes sense.",
    points: [
      {
        h: "What's different?",
        p: "One hire is one set of skills. Unmuted Studio is a team: scripts, directing, editing, posting and replies.",
      },
      {
        h: "How fast can each start?",
        p: "A hire takes weeks to find and more weeks to ramp up. The Unmuted Studio pilot starts the day you book your onboarding call.",
      },
      {
        h: "Can I stop?",
        p: `Yes. ${PLAN.name} runs ${PLAN.termDays} days, then ${PLAN.afterTerm} with ${PLAN.noticeDays} days' notice. A hire is harder to undo.`,
      },
    ],
    recommendation:
      "Before Series A, use Unmuted Studio. After it, if content becomes a full-time job, hire someone and keep what you've built.",
  },
  {
    slug: "diy",
    title: "Unmuted Studio vs doing it yourself",
    question: "Should I just post myself?",
    answer:
      "Post yourself if you enjoy it and have hours free each week. If you don't, Unmuted Studio turns one recorded hour into a week of video and posts.",
    description:
      "Unmuted Studio vs doing your own founder content: cost, time, output and who should do what.",
    points: [
      {
        h: "What does DIY really cost?",
        p: "No cash, but hours. Writing, filming, editing and replying all come out of the week you'd spend selling, hiring and building.",
      },
      {
        h: "What stays the same?",
        p: "It's still your voice. Unmuted Studio scripts from what you already say, and you approve everything before it goes out.",
      },
      {
        h: "What do most founders get wrong?",
        p: "They start strong, then stop when work gets busy. Being consistent matters more than any single post.",
      },
    ],
    recommendation:
      "If you'll really post every day, do it yourself. If the batch is already full, give us one hour a week.",
  },
];
