/* THE single source of truth for every offer fact on the site.

   Every page, the JSON-LD, the FAQ, /llms.txt and the /for/ plan pages
   (via scripts/update-plan-pages.ts) read from here. No price or offer fact
   may be hard-coded anywhere else: change it here and everything follows.

   Plain, erasable TypeScript only (no enums, no path aliases) so Node can run
   the plan-page script against this file directly. */

/* ——— open TODOs: fill these in and every page picks them up ——— */
export const TODO = {
  /** TODO_PILOT_CHECKOUT_URL: where "Start the pilot" pays. Until set, the
      pilot button goes to /start?path=pilot (book the pilot start date). */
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
  startDay: "Monday",
  /** refund rule, in plain words */
  refund: "If you wouldn't post what we make, you get the full $1,000 back.",
  /** what happens on day 14 */
  rollover: "On day 14 it rolls into Unmuted 90 unless you say stop. The $1,000 comes off month one.",
  shipsFirst: "Your recording kit ships first.",
  /** the two weeks, step by step (from the offer doc) */
  timeline: [
    { when: "Before day 1", what: "You pay the $1,000 and pick a Monday start. Your recording kit ships, and we set up one shared channel." },
    { when: "Week 1", what: "A short call to set up your frame on the kit. Scripts arrive by Thursday. You record your first directed hour." },
    { when: "Weeks 1 and 2", what: "You approve each batch in about 10 minutes. We post on LinkedIn and X and handle replies every day." },
    { when: "Week 2", what: "Your second recording hour, scripted and directed the same way." },
    { when: "Day 10", what: "A one-page recap: what shipped, the best piece, and next month's plan." },
    { when: "Day 14", what: "You decide. Stay, and it rolls into Unmuted 90 with the $1,000 off month one. Stop, and that's it. If you wouldn't post the work, you get the $1,000 back." },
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
  profiles: [] as { label: string; href: string }[],
};

export const FOUNDER_TIME = {
  recordingHoursPerWeek: 1,
  scriptsBy: "Thursday",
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

/** the four named bonuses */
export const BONUSES = [
  {
    name: "Recording kit",
    detail: "A mic, a light and a phone mount, shipped in week one, plus a short call to set up your frame.",
  },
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

export const CAPACITY = { min: 3, max: 4 };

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

/** the 4 steps of a normal week */
export const WEEK_STEPS: { when: string; title: string; who: "you" | "us"; short: string; body: string }[] = [
  {
    when: "by Thursday",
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
    body: "One sitting, on the kit we send you. We direct you live for the first few weeks.",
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
export const CAPACITY_LINE = `Pilots start ${PILOT.startDay}s. We take ${CAPACITY.min} to ${CAPACITY.max} new founders a month.`;

/* ——— where the buttons go ——— */
export const LINKS = {
  /** site-wide main button: the page that explains the pilot */
  pilot: "/pilot",
  /** where you actually start: checkout once set, else book the start date */
  pilotStart: TODO.pilotCheckoutUrl ?? "/start?path=pilot",
  call: "/start?path=call",
};

export const CTA = {
  pilot: `Start the ${PILOT.weeks}-week pilot (${usd(PILOT.price)})`,
  pilotShort: "Start your pilot",
  call: "Book a 20-min call",
};
