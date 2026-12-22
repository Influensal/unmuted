/* THE single source of truth for every offer fact on the site.

   Every page, the JSON-LD, the FAQ, /llms.txt and the /for/ plan pages
   (via scripts/update-plan-pages.ts) read from here. No price or offer fact
   may be hard-coded anywhere else: change it here and everything follows.

   Plain, erasable TypeScript only (no enums, no path aliases) so Node can run
   the plan-page script against this file directly. */

/* ——— open TODOs: fill these in and every page picks them up ——— */
export const TODO = {
  /** Override for where "Start the pilot" pays. Null = our own Stripe checkout
      at /api/pilot-checkout?src=site. */
  pilotCheckoutUrl: null as string | null,
};

export const BRAND = {
  name: "Unmuted Studio",
  short: "Unmuted",
  descriptor: "a done-for-you content team for YC founders, in the batch or just after the raise",
  formerName: "Weffex Studios",
  email: "hello@unmutedstudio.com",
};

export const PLAN = {
  name: "Unmuted 90",
  monthlyPrice: 4000,
  termDays: 90,
  termMonths: 3,
  afterTerm: "month to month",
  noticeDays: 30,
  setupFee: 0,
  secondFounderMonthly: 1500,
  existingClientsKeepRate: true,
};

export const PILOT = {
  price: 1000,
  weeks: 2,
  recordingHours: 2,
  /** when a pilot starts: any day. The two weeks count from the onboarding call,
      which the founder books right after paying. No start dates, no weekly cap. */
  start: "Start any day. Your two weeks begin at your onboarding call, which you book right after paying.",
  /** refund rule, in plain words */
  refund: "If you wouldn't post what we make, you get the full $1,000 back.",
  /** the refund in one short line, for under a button */
  refundShort: "Full refund if you wouldn't post what we make.",
  /** what happens on day 14 (nothing is ever charged automatically) */
  rollover: "On day 14 you decide. Stay, and it becomes Unmuted 90 with the $1,000 off month one. Stop, and that's it.",
  /** what goes out under the founder's name in the two weeks (same as the plan pages) */
  gets: [
    { figure: "8 to 10", label: "short videos, edited and captioned" },
    { figure: "6 to 8", label: "LinkedIn posts" },
    { figure: "Daily", label: "X posts, all 14 days" },
    { figure: "Daily", label: "replies on your posts" },
  ],
  /** what happens in the minutes after paying */
  afterPay: [
    "Your pilot page opens straight away, with your receipt.",
    "You book your onboarding call on it, any day that suits you, and answer four short questions.",
    "Abhinav emails you within a minute. Everything after that comes by email.",
  ],
  /** how recording works: no kit, no shipping */
  recording: "You record on your own phone or laptop, on a video call where we direct you live.",
  /** the two weeks, day by day. `day` counts from the onboarding call (0 = the call itself).
      Every page (/pilot, the plan pages, the founder's pilot page) reads this list. */
  days: [
    { day: 0, title: "Your onboarding call", what: "One hour on a video call. We set up your frame and sound on your own phone or laptop, talk through what you want to be known for, and record your first videos with you.", you: true },
    { day: 1, title: "Your profile rebuild", what: "New LinkedIn headline, About and banner, and your X bio, ready to approve.", you: false },
    { day: 2, title: "Your first posts", what: "Written posts to approve in one link, about 10 minutes. They go out the same day.", you: false },
    { day: 4, title: "Your first videos", what: "Edited, captioned videos to approve. Posting and replies run every day from here.", you: false },
    { day: 6, title: "Your scripts arrive", what: "Scripts and talking points for your second recording, written from what you already say.", you: false },
    { day: 7, title: "Your second recording", what: "One hour, scripted and directed the same way, at a time you pick.", you: true },
    { day: 11, title: "One-page recap", what: "What went out, what people responded to, and what we'd do next.", you: false },
    { day: 13, title: "You decide", what: "Stay, and it becomes Unmuted 90 with your $1,000 off month one. Stop, and that's it. If you wouldn't post the work, you get the $1,000 back.", you: true },
  ],
  /** the same two weeks in short steps */
  timeline: [
    { when: "Right after paying", what: "You book your onboarding call, any day that suits you, and answer four short questions." },
    { when: "Day 1", what: "Your onboarding call: one hour on your own phone or laptop. We set up your frame and record your first videos with you." },
    { when: "Days 2 to 14", what: "You approve each batch in about 10 minutes. We post on LinkedIn and X and handle replies every day." },
    { when: "Week 2", what: "Your second recording hour, scripted and directed the same way." },
    { when: "Day 12", what: "A one-page recap: what shipped, the best piece, and next month's plan." },
    { when: "Day 14", what: "You decide. Stay, and it becomes Unmuted 90 with the $1,000 off month one. Stop, and that's it. If you wouldn't post the work, you get the $1,000 back." },
  ],
};

/* who runs Unmuted Studio. TODO_FOUNDER_BIO: add the full name, a short bio,
   where the team works from, and LinkedIn / X profile URLs. Empty fields are
   simply not shown (and stay out of the structured data). */
export const ABOUT = {
  founderName: "Abhinav",
  founderRole: "Founder",
  bio: null as string | null,
  basedIn: null as string | null,
  /** the founder's story on /about, in first person. Abhinav confirmed
      these three on 2026-12-22. For a new one he hasn't confirmed, set `a: null` and write it
      in `draft`: that shows in development only. */
  story: [
    { q: "Why I started this", a: "I kept meeting founders who were brilliant on a call and invisible online. They'd explain their company to me in two minutes and I'd get it. Then I'd look them up and find nothing. I started Unmuted to close that gap." },
    { q: "What I did before", a: "I made and edited short videos for founders, first on my own and then as Weffex Studios. Hundreds of takes taught me that the best line usually comes right after someone thinks we've stopped recording." },
    { q: "What I look for on camera", a: "The moment you stop presenting and start explaining. Your hands move, you talk faster, and you say it the way you'd say it to a friend. That's the take we keep." },
  ] as { q: string; a: string | null; draft?: string }[],
  profiles: [] as { label: string; href: string }[],
};

export const FOUNDER_TIME = {
  recordingHoursPerWeek: 1,
  scriptsBy: "the day before you record",
  approvalMinutes: 10,
  async: "Everything else is async, in one shared channel and by voice note.",
};

/** what the founder gets every month (plain list, shown as-is) */
export const MONTHLY_OUTPUT = [
  "16 to 20 short videos, scripted, edited and captioned",
  "12 to 16 LinkedIn posts",
  "X posts every day",
  "Replies and comments handled every day",
  "A one-page report: what worked and what changes next month",
];

/** the same five, as display tiles (keep in step with MONTHLY_OUTPUT) */
export const MONTHLY_TILES = [
  { figure: "16–20", label: "short videos", detail: "scripted, edited and captioned" },
  { figure: "12–16", label: "LinkedIn posts", detail: "written in your voice" },
  { figure: "daily", label: "X posts", detail: "every day of the week" },
  { figure: "daily", label: "replies", detail: "comments handled for you" },
  { figure: "1 page", label: "monthly report", detail: "what worked, what changes next" },
];

/** the named bonuses */
export const BONUSES = [
  {
    name: "Profile rebuild",
    detail: "Your LinkedIn headline, About and banner, and your X bio, done in week one.",
  },
  {
    name: "Demo Day kit",
    detail: "The posts and videos for Demo Day or a launch, scripted into your recording hour.",
  },
  {
    name: "Monthly investor update draft",
    detail: "Written from what you share each week, ready for you to edit and send.",
  },
];

export const GUARANTEES = [
  {
    name: "Voice guarantee",
    detail: "Every piece is rewritten until it sounds like you.",
  },
  {
    name: "Delivery guarantee",
    detail: "If a scheduled post or video doesn't go out, you get a free week added.",
  },
];

/** left out on purpose (each costs a lot to deliver or can't be promised honestly) */
export const NOT_INCLUDED = [
  "Long-form video",
  "Podcast booking",
  "A senior strategist",
  "A separate newsletter",
  "Ads",
  "Studio shoots",
  "Any follower or revenue promise",
];

export const KEY_DATE = {
  label: "YC W27 Demo Day",
  iso: "2027-03-24",
  display: "March 24, 2027",
};

/** no onboarding calls on these days (blocked in Cal.com too) */
export const HOLIDAY_BREAK = { from: "2026-12-21", to: "2027-01-01" };

/** the 4 steps of a normal week */
export const WEEK_STEPS: { when: string; title: string; who: "you" | "us"; short: string; body: string }[] = [
  {
    when: "the day before",
    title: "Your scripts arrive",
    who: "us",
    short: "Written from what you already say on calls.",
    body: "Scripts and talking points, written from what you already say on sales and investor calls.",
  },
  {
    when: "one hour",
    title: "You record",
    who: "you",
    short: "One hour on camera. We direct you live.",
    body: "One sitting, on your own phone or laptop. We direct you live on a video call.",
  },
  {
    when: `${FOUNDER_TIME.approvalMinutes} minutes`,
    title: "You approve",
    who: "you",
    short: "The whole week in one link.",
    body: "The whole week in a single link. Nothing goes out unseen.",
  },
  {
    when: "all week",
    title: "We post and reply",
    who: "us",
    short: "LinkedIn and X, every day.",
    body: "Videos and posts go out on LinkedIn and X, and we handle replies every day.",
  },
];

/* ——— formatting helpers ——— */
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export const PRICE_LINE = `${usd(PLAN.monthlyPrice)} a month for ${PLAN.termDays} days, then ${PLAN.afterTerm}`;
export const TERMS_LINE = `${PRICE_LINE} with ${PLAN.noticeDays} days' notice.`;
export const PILOT_LINE = `${PILOT.weeks}-week pilot for ${usd(PILOT.price)}`;
export const START_LINE = "Start any day. You pick the time of your onboarding call.";

/* ——— Cal.com (all on the unmuted account) ——— */
export const CAL = {
  /** the short "talk first" call */
  call: "unmuted/unmuted",
  callMinutes: 15,
  /** the pilot's onboarding call (one hour, the first recording). Swap for a
      "pilot-onboarding" event once it exists on Cal.com (or set CAL_RECORDING_LINK on Vercel). */
  recording: "unmuted/60-min-meeting",
};

/* ——— where the buttons go ——— */
export const LINKS = {
  /** site-wide main button: the page that explains the pilot */
  pilot: "/pilot",
  /** where you actually start: Stripe checkout for the pilot (falls back to /start
      on the server if Stripe isn't set up) */
  pilotStart: TODO.pilotCheckoutUrl ?? "/api/pilot-checkout?src=site",
  call: "/start?path=call",
};

export const CTA = {
  pilot: `Start the ${PILOT.weeks}-week pilot (${usd(PILOT.price)})`,
  pilotShort: "Start your pilot",
  call: `Book a ${CAL.callMinutes}-min call`,
};
