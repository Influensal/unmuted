/* The answer pages (/guides/<slug>). One question each, answered in the
   first two sentences, then detail, an example, and a short closing line
   about Unmuted Studio.

   Honesty rules: no invented statistics. Unmuted's numbers come from
   lib/offer.ts. Outside prices are what each provider publishes, with the
   date read. Lines marked CHECK are claims for the owner to confirm. */
import {
  BRAND, PLAN, PILOT, FOUNDER_TIME, MONTHLY_OUTPUT, KEY_DATE, PRICE_LINE, PILOT_LINE, usd,
} from "@/lib/offer";
import { COMPARE_READ_ON } from "@/data/compare";

export type Guide = {
  slug: string;
  /** the H1: the question, as a founder would type it */
  title: string;
  description: string;
  /** the first two sentences: the direct answer */
  answer: string;
  sections: { h: string; p?: string[]; list?: string[] }[];
  example: { h: string; p: string };
  closing: string;
  published: string;
  modified: string;
};

const D = "2026-12-11";

export const GUIDES: Guide[] = [
  {
    slug: "founder-content-agency-cost",
    title: "How much does a founder content agency cost in 2026?",
    description:
      "What founder content agencies charge in 2026, what changes the price, and what you should get for it. Published prices, read on each agency's own page.",
    // CHECK: the range comes from the published prices listed below
    answer: `Published prices for founder content agencies run from about $1,000 to $8,250 a month, and most start with a three-month term. ${BRAND.name} is ${PRICE_LINE}.`,
    sections: [
      {
        h: "What do agencies actually charge?",
        p: [`These are published prices, read on each provider's own page on ${COMPARE_READ_ON}. Prices change, so check before you rely on them.`],
        list: [
          "The Simplifier: from €999 a month, built on one interview a month.",
          "ThoughtLeaders: $1,500 to $6,500 a month for LinkedIn ghostwriting tiers.",
          "Apiary Media: $2,500 a month for posts only, $6,000 a month with video.",
          "Rishari: from $5,250 a month, or $8,250 a month for its full plan.",
          `${BRAND.name}: ${usd(PLAN.monthlyPrice)} a month, with a ${PILOT_LINE}.`,
        ],
      },
      {
        h: "What changes the price?",
        list: [
          "Video. Filming and editing cost more than writing.",
          "Channels. LinkedIn only is cheaper than LinkedIn and X.",
          "Replies. Someone handling comments every day costs more.",
          "Founder time. A weekly recording gives more material than a monthly call.",
        ],
      },
      {
        h: "What should you get for the money?",
        p: [
          "A clear monthly output, posts that sound like you, and a way out if they don't. Ask every agency how many pieces you get, how much of your time it takes, and what happens if you stop.",
        ],
      },
    ],
    example: {
      h: "An example",
      p: `A seed-stage founder wants LinkedIn and X, with video. A posts-only package won't cover it. A package with video and daily replies, like ${PLAN.name}, will. The question is whether the founder can give an hour a week on camera.`,
    },
    closing: `${BRAND.name} is ${PRICE_LINE}. You get ${MONTHLY_OUTPUT[0].toLowerCase()}, ${MONTHLY_OUTPUT[1].toLowerCase()}, daily X posts and daily replies. Try it first with the ${PILOT_LINE}.`,
    published: D,
    modified: D,
  },
  {
    slug: "when-yc-founders-should-start-posting",
    title: "When should a YC founder start posting?",
    description:
      "When a YC founder should start posting, and why waiting until Demo Day is too late.",
    answer:
      "Start in the first weeks of the batch. People trust names they've seen many times, and that takes weeks, not days.",
    sections: [
      {
        h: "Why not wait until Demo Day?",
        p: [
          `By Demo Day, investors look you up. If your last post is months old, there's nothing to find. ${KEY_DATE.label} is ${KEY_DATE.display}, so the clock is already running.`,
        ],
      },
      {
        h: "What if I have nothing to show yet?",
        p: [
          "Post the problem, not the product. Why you started, what you saw, and who you're building for. That's enough for the first weeks.",
        ],
      },
      {
        h: "How often should I post?",
        p: [
          "Often enough that people notice a pattern. Most founders do well with a few posts a week on LinkedIn and something small on X most days. Being consistent beats being perfect.",
        ],
      },
    ],
    example: {
      h: "An example",
      p: "A founder joins a batch in January. Week one, they post why they started. Week two, the first customer call. By March, investors have seen ten weeks of progress before the pitch.",
    },
    closing: `${BRAND.name} starts you in the batch with one recorded hour a week. Pilots start on ${PILOT.startDay}s.`,
    published: D,
    modified: D,
  },
  {
    slug: "what-yc-founders-should-post-before-demo-day",
    title: "What should YC founders post before Demo Day?",
    description:
      "What to post in the weeks before YC Demo Day: the problem, weekly progress, customer moments and a clear ask.",
    answer:
      "Post the problem, your weekly progress, and real customer moments. In Demo Day week, post your one-line pitch and a clear ask.",
    sections: [
      {
        h: "What works in the early weeks?",
        list: [
          "The problem you saw first-hand.",
          "Why you're the founder to solve it.",
          "What you shipped this week.",
        ],
      },
      {
        h: "What works in the run-up?",
        list: [
          "Weekly build updates.",
          "Customer quotes and moments, with permission.",
          "The hard calls you made, and why.",
        ],
      },
      {
        h: "What works in Demo Day week?",
        list: [
          "Your one-line pitch, said on camera.",
          "The proof: traction, customers, team.",
          "A clear ask: who should reach out, and how.",
        ],
      },
      {
        h: "What should I avoid?",
        p: ["Vague hype, fake numbers, and posts that read like ads. Investors and buyers can tell."],
      },
    ],
    example: {
      h: "An example",
      p: "Instead of \"We're excited to share our progress\", post \"We shipped invoicing this week. Three customers used it on day one. Here's what broke.\" Specific beats polished.",
    },
    closing: `${BRAND.name} includes a Demo Day kit: the posts and videos for Demo Day, scripted into your recording hour.`,
    published: D,
    modified: D,
  },
  {
    slug: "linkedin-or-x-for-yc-founders",
    title: "LinkedIn or X: where should a YC founder post?",
    description:
      "Should a YC founder post on LinkedIn or X? Who is on each, what works, and why most founders should do both.",
    answer:
      "Do both if you can. LinkedIn reaches buyers and hires; X reaches other founders, builders and many investors.",
    sections: [
      {
        h: "Who is on LinkedIn?",
        p: ["Buyers at companies, recruiters and candidates. If you sell to businesses, your customers are probably there."],
      },
      {
        h: "Who is on X?",
        p: ["Founders, engineers and many early-stage investors. It moves fast and rewards short, sharp takes."],
      },
      {
        h: "What if I can only do one?",
        p: ["Pick the one where your buyers are. For most B2B founders, that's LinkedIn. For developer tools, it's often X."],
      },
      {
        h: "Can the same content work on both?",
        p: ["Yes, with changes. A short video works on both. The words around it should change: longer on LinkedIn, shorter on X."],
      },
    ],
    example: {
      h: "An example",
      p: "One recorded take about a customer problem becomes a LinkedIn post with the full story, and a short X post with the one line that matters.",
    },
    closing: `${BRAND.name} posts on both LinkedIn and X: ${MONTHLY_OUTPUT[1].toLowerCase()}, X posts every day, and replies on both.`,
    published: D,
    modified: D,
  },
  {
    slug: "how-much-time-founder-content-takes",
    title: "How much time does founder-led content really take?",
    description:
      "How much time founder content really takes if you do it yourself, and how much if a team does it for you.",
    // CHECK: "several hours a week" is a plain estimate, not a measured figure
    answer: `Done yourself, writing, filming, editing and replying take several hours every week. With ${BRAND.name}, your part is about 70 minutes a week.`,
    sections: [
      {
        h: "Where does the time go?",
        list: [
          "Deciding what to say.",
          "Writing or scripting it.",
          "Filming, and filming again.",
          "Editing and captions.",
          "Posting, then replying to comments.",
        ],
      },
      {
        h: "Which parts need the founder?",
        p: ["Only two: your ideas and your face on camera. Everything else can be done by someone else, as long as you approve it."],
      },
      {
        h: "How do you keep it to one hour?",
        p: [
          `Scripts arrive by ${FOUNDER_TIME.scriptsBy}. You record once, with direction. You approve the week in about ${FOUNDER_TIME.approvalMinutes} minutes. ${FOUNDER_TIME.async}`,
        ],
      },
    ],
    example: {
      h: "An example",
      p: `A founder records on Friday for one hour. On Monday they approve the week in ${FOUNDER_TIME.approvalMinutes} minutes. Then videos and posts go out all week, and someone else replies to comments.`,
    },
    closing: `With ${BRAND.name}, your time is one recorded hour and a ${FOUNDER_TIME.approvalMinutes}-minute approval each week.`,
    published: D,
    modified: D,
  },
  {
    slug: "ghostwriter-vs-agency-vs-in-house",
    title: "Ghostwriter, agency or in-house hire: which should a seed founder choose?",
    description:
      "Ghostwriter, agency or in-house content hire: cost, founder time and output, and which suits a seed-stage founder.",
    answer:
      "At seed, a ghostwriter suits founders who only want written posts, and an agency suits founders who want video too. An in-house hire makes sense later, once content is a full-time job.",
    sections: [
      {
        h: "When is a ghostwriter right?",
        p: [`When you won't go on camera and LinkedIn is enough. Published ghostwriting packages run about $1,500 to $2,500 a month (read ${COMPARE_READ_ON}).`],
      },
      {
        h: "When is an agency right?",
        p: ["When you want video, more than one channel, and replies handled, without hiring anyone."],
      },
      {
        h: "When is an in-house hire right?",
        p: ["When content is a full-time job and you can manage the person. One hire rarely writes, films and edits equally well."],
      },
    ],
    example: {
      h: "An example",
      p: "A two-person seed team can't manage a new hire. They try an agency for two weeks, keep it through the raise, and hire in-house after Series A.",
    },
    closing: `See the full side-by-side on our pricing page, or read ${BRAND.name} vs a ghostwriter and vs an in-house hire.`,
    published: D,
    modified: D,
  },
  {
    slug: "fundraise-announcement-content",
    title: "How do I turn my fundraise announcement into a month of content?",
    description:
      "How to turn one fundraise announcement into a month of posts and videos that bring in buyers, hires and investors.",
    answer:
      "Post the announcement once, then spend the next four weeks on what it means: why you raised, what you'll build, who you're hiring, and who you serve.",
    sections: [
      {
        h: "Week 1: the announcement",
        p: ["The news, the investors, and one line on what it lets you do. Keep it short."],
      },
      {
        h: "Week 2: why",
        p: ["Why you raised now, and the problem you're putting the money into."],
      },
      {
        h: "Week 3: who you're hiring",
        p: ["The roles, what the work is like, and why someone great should join."],
      },
      {
        h: "Week 4: your customers",
        p: ["A customer story, with permission. This is the post that brings in the next deals."],
      },
    ],
    example: {
      h: "An example",
      p: "One recorded hour after the raise covers all four weeks: the announcement on camera, the why, a hiring pitch, and a customer story.",
    },
    closing: `${BRAND.name} turns one recorded hour a week into that whole month, on LinkedIn and X.`,
    published: D,
    modified: D,
  },
  {
    slug: "posting-without-sounding-like-an-ad",
    title: "How do I post about my startup without sounding like an ad?",
    description:
      "How founders can post about their startup without sounding like an ad: teach, show real moments, and say what you think.",
    answer:
      "Talk about the problem and what you learned, not the product. Use real moments, real numbers and your own words.",
    sections: [
      {
        h: "What makes a post read like an ad?",
        list: ["Big claims with no proof.", "\"We're excited to announce\".", "Talking about features instead of people."],
      },
      {
        h: "What reads as real?",
        list: [
          "A mistake you made, and what you changed.",
          "A customer moment, with permission.",
          "A clear opinion about your market.",
        ],
      },
      {
        h: "How often can I mention the product?",
        p: ["Often, if it's part of a story. The product should show up because it solved something, not because it's the topic."],
      },
    ],
    example: {
      h: "An example",
      p: "Ad: \"Our AI tool saves teams hours.\" Real: \"A customer told us she used to spend Friday on invoices. Last week she left at 3pm.\"",
    },
    closing: `${BRAND.name} writes from what you already say on calls, and every piece is rewritten until it sounds like you.`,
    published: D,
    modified: D,
  },
];
