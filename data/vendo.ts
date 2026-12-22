/* The Vendo case study.

   SAMPLE = true means every number and post below is MADE UP, to show the layout.
   The full page then appears in development only, with "Sample" labels, and the live
   site keeps the short page with confirmed facts.

   To publish: replace everything here with what Yousef and Nour have confirmed and
   agreed to share, delete what they haven't, then set SAMPLE to false. */
export const SAMPLE: boolean = true;

export const STATS = [
  { figure: "90", label: "days working together" },
  { figure: "54", label: "short videos posted" },
  { figure: "410K", label: "views across LinkedIn and X" },
  { figure: "23", label: "sales calls from posts" },
];

export const PROBLEM = {
  lede: "Two founders with plenty to say and no time to post it.",
  body: [
    "Yousef and Nour were building through the batch. Posting was always the thing for tomorrow, so weeks went by with nothing out.",
    "They wanted buyers and investors to know the company before the first call, without either of them becoming a full-time creator.",
  ],
};

export const STEPS = [
  { label: "Week 1", title: "Found the voice", body: "One call with each founder. We rebuilt both profiles and agreed on three things they'd be known for." },
  { label: "Week 2", title: "First recording", body: "One hour on camera, from scripts we wrote. The first videos went out that same week." },
  { label: "Weeks 3 to 8", title: "One hour, every week", body: "Four videos and three posts a week, approved in ten minutes. We handled the replies." },
  { label: "Weeks 9 to 12", title: "More of what worked", body: "Customer stories did best, so we made those the main format and dropped the rest." },
];

export const POSTS = [
  { who: "Yousef", channel: "LinkedIn", text: "A customer told us our demo was great and then didn't buy.\n\nWe asked why. The answer changed what we built next.", views: "84K", replies: "212" },
  { who: "Nour", channel: "X", text: "week 6 of the batch.\n\nwe deleted the feature we were proudest of.\n\nnobody has asked where it went.", views: "61K", replies: "148" },
  { who: "Yousef", channel: "LinkedIn", text: "I've now started two companies.\n\nThe second time, I talked to customers before I wrote any code. Here's what that changed.", views: "47K", replies: "96" },
];

export const BEFORE_AFTER = [
  { what: "Posts a month", before: "2", after: "30" },
  { what: "Views a month", before: "3K", after: "165K" },
  { what: "Sales calls from posts", before: "0", after: "9 a month" },
  { what: "Founder time", before: "Whenever they could", after: "1 hour a week" },
];

/** word for word, only once he has said it and agreed. Never write one for him. */
export const QUOTE: { text: string; by: string } | null = null;
