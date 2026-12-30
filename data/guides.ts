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
  /** outside pages the facts were read on */
  sources?: { label: string; href: string }[];
  closing: string;
  published: string;
  modified: string;
};

const D = "2026-12-11";
const D2 = "2026-12-31";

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
    closing: `${BRAND.name} is ${PRICE_LINE}. You get ${MONTHLY_OUTPUT[0]}, ${MONTHLY_OUTPUT[1]}, daily X posts and daily replies. Try it first with the ${PILOT_LINE}.`,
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
    closing: `${BRAND.name} starts you in the batch with one recorded hour a week. You can start any day.`,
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
    slug: "yc-launch-post-and-video",
    title: "How do I plan a YC launch post and video?",
    description:
      "How to plan a YC launch: where to post, what to say first, how to make a simple launch video, and what to do on the day.",
    answer:
      "Say what you do in one plain sentence, then show it working. Use that same message everywhere, but write a different post for LinkedIn, X, YC's launch page and Hacker News.",
    sections: [
      {
        h: "Where should I launch?",
        list: [
          "YC's launch page. It's public, and companies post there years after their batch, so you haven't missed it.",
          "LinkedIn, from your own profile. Your buyers, old colleagues and future hires are there.",
          "X, from your own account. Other founders and many investors are there.",
          "Hacker News, if builders would find it interesting. YC startups can apply for a Launch HN. You only get one, and the team can take up to two weeks to say yes, so apply early.",
        ],
      },
      {
        h: "What goes in the post?",
        list: [
          "Line one: what you do and who it's for. No \"we're excited to announce\".",
          "The problem, and where you were when you ran into it.",
          "What it does now, not what it will do one day.",
          "One piece of proof: a customer, a number or a demo.",
          "One ask: try it, book a call, or send it to one person.",
        ],
      },
      {
        h: "What goes in the launch video?",
        p: ["Keep it simple. You talking, then the product working, beats an expensive film that never says what you do."],
        list: [
          "Open with the problem or the product. Skip the logo.",
          "Say what you do in the first few seconds.",
          "Show the real product doing one thing from start to finish.",
          "End with the same ask as the post.",
          "Add captions, because many people watch with the sound off.",
        ],
      },
      {
        h: "How is Hacker News different?",
        p: [
          "Its own guide asks you to write like you're talking to another engineer. No sales talk, no \"fastest\" or \"best\", clear pricing, and a way to try the product without a sign-up wall.",
          "Don't ask friends to leave nice comments. It's against the rules, and the guide calls it the worst mistake you can make there.",
        ],
      },
      {
        h: "What do I do on launch day?",
        list: [
          "Have every post and video finished the day before.",
          "Block the day for replies. Answer every real question.",
          "Send the link personally to customers and people who asked about it.",
          "Write down the questions you keep getting. Those are your next posts.",
        ],
      },
      {
        h: "What if hardly anyone notices?",
        p: ["Launch again. A new feature, a first big customer or a lesson learned is a good reason to post. One quiet day doesn't mean the product is bad."],
      },
    ],
    example: {
      h: "An example",
      p: "Weak: \"We're thrilled to launch the future of finance operations.\" Clear: \"We chase late invoices for small construction firms. I used to do it by hand at my dad's company. Here's one getting paid.\" We made this one up to show the difference.",
    },
    sources: [
      { label: "Hacker News: Launch HN instructions for YC startups", href: "https://news.ycombinator.com/yli.html" },
      { label: "YC's public launch page", href: "https://www.ycombinator.com/launches" },
    ],
    closing: `${BRAND.name} can script your launch posts and videos into your weekly recording hour. That's you on camera, not an animated product film. Try it first with the ${PILOT_LINE}.`,
    published: D2,
    modified: D2,
  },
  {
    slug: "what-yc-founders-should-post-after-demo-day",
    title: "What should YC founders post after Demo Day?",
    description:
      "What to post once YC Demo Day is over: customer stories, what you're learning, and who you're hiring, so buyers and hires can find you.",
    answer:
      "Stop posting for investors and start posting for buyers and hires. Share customer problems, what you shipped, what you got wrong and who you're looking for.",
    sections: [
      {
        h: "What changes after Demo Day?",
        p: [
          "During the batch, everyone is watching. Afterwards, nobody is waiting for your update. The people who matter now are the ones checking you out before they reply: a buyer, a candidate, or an investor for the next round.",
        ],
      },
      {
        h: "What should I post for buyers?",
        list: [
          "A problem you hear on nearly every sales call.",
          "How one customer did the job before, and how they do it now, with permission.",
          "An honest answer to the objection you hear most.",
          "Who your product is not for.",
        ],
      },
      {
        h: "What should I post for hires?",
        list: [
          "The hardest problem the team is working on.",
          "How you make decisions, with a real one.",
          "The role, what the first month looks like, and why it matters.",
        ],
      },
      {
        h: "What if I went quiet for months?",
        p: ["Just start. You don't need a comeback post or an apology. Post something useful today, and do it again in two days."],
      },
      {
        h: "Isn't this a distraction from building?",
        p: [
          "It can be. Sam Altman wrote that many startups slow down after YC because they swap building and selling for \"fake work\", and he names chasing personal press as one of the worst kinds.",
          "So keep it close to selling. If a post wouldn't help a buyer, a candidate or a customer, skip it. And put a limit on the time it takes you each week.",
        ],
      },
    ],
    example: {
      h: "An example week",
      p: "Monday: a question three buyers asked last week, answered. Wednesday: a short video of you explaining a mistake and what you changed. Friday: what shipped, and the customer who asked for it. All of it can come from one conversation.",
    },
    sources: [{ label: "Sam Altman: The Post-YC Slump", href: "https://blog.samaltman.com/the-post-yc-slump" }],
    closing: `${BRAND.name} turns one recorded hour a week into that whole week of posts on LinkedIn and X, so you can get back to building and selling. Try it first with the ${PILOT_LINE}.`,
    published: D2,
    modified: D2,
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
    closing: `${BRAND.name} posts on both LinkedIn and X: ${MONTHLY_OUTPUT[1]}, X posts every day, and replies on both.`,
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
    slug: "is-founder-led-content-working",
    title: "How do I know if founder-led content is working?",
    description:
      "How to measure founder-led content without fancy tools: who replies, what people say on calls, and one question to ask every new lead.",
    answer:
      "Look at who responds, not how many. It's working when the right people reply, mention your posts on calls, or tell you that's how they found you.",
    sections: [
      {
        h: "What should I track?",
        list: [
          "Replies and messages from people you'd want as customers, hires or investors.",
          "Calls where someone says \"I saw your post\".",
          "Leads who found you through your content.",
          "Deals where the buyer had already seen your posts.",
        ],
      },
      {
        h: "What's the easiest way to track it?",
        p: [
          "Ask every new lead one question: \"How did you hear about us?\" Leave it as an empty box, not a list of options, and ask it again on the call.",
          "Then keep one simple sheet: the date, the person, what they mentioned and what happened next. People often read for weeks before they say anything, so link clicks alone will miss a lot of it.",
        ],
      },
      {
        h: "Which numbers can fool me?",
        list: [
          "Views. A joke can beat your best customer story and bring in nobody.",
          "Followers. A thousand strangers are worth less than ten buyers.",
          "Likes from friends and batchmates. Kind, but they aren't buying.",
        ],
      },
      {
        h: "How long should I give it?",
        p: [
          "There's no fixed date, and anyone who promises one is guessing. Look for early signs first, like replies from the right people. Leads usually come later, and deals later still.",
          "Check once a month, not after every post.",
        ],
      },
      {
        h: "What if it isn't working?",
        list: [
          "Lots of views, wrong people: talk about your buyer's problem, not startup life.",
          "Right people, no replies: take a clearer position, or ask a real question.",
          "Replies, no calls: say what you do and how to reach you more often.",
          "Nothing at all: check that you've really posted every week before you change the plan.",
        ],
      },
    ],
    example: {
      h: "An example",
      p: "Post A gets 20,000 views and no messages. Post B gets 900 views, and two heads of finance write to you. Make more of post B. The numbers are made up, but the choice is one you'll face.",
    },
    closing: `With ${BRAND.name}, you get a one-page report each month: what worked, and what changes next month. We don't promise followers or revenue. Try it first with the ${PILOT_LINE}.`,
    published: D2,
    modified: D2,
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
