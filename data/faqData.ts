import type { QAItem } from "@/components/FAQAccordion";

export type FAQCategory = { id: string; label: string; items: QAItem[] };

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "offer",
    label: "The offer",
    items: [
      {
        q: "What is a founder-led content agency?",
        a: "A founder-led content agency builds a company's content around the founder's own face, voice and opinions instead of a brand account. Unmuted is one: the founder records one hour a week on camera, and we turn it into a week of short videos and posts on LinkedIn, X and Instagram, published under the founder's name.",
      },
      {
        q: "What exactly is unmuted?",
        a: "A done-for-you content team for B2B founders who just raised. You give us one hour a week, on camera, and we turn it into a full week of content across LinkedIn, X, and Instagram, plus a newsletter, daily engagement, and a monthly report. You get a whole team's output without hiring one.",
      },
      {
        q: "We just raised. Isn't content a distraction from building?",
        a: "It's one hour on Sunday, reading scripts we write from what you're already saying on sales and investor calls. Everything else is on us: planning, editing, posting, replies and reporting.",
      },
      {
        q: "Who is this actually for?",
        a: "B2B founders who raised pre-seed, seed or Series A in the last 12 months, sell to businesses, and can give one hour a week on camera. If that's not you yet, see the fit-check questions below.",
      },
      {
        q: "What do I get, concretely, every month?",
        a: "Depends on the plan: 6 to 25 edited short videos, 8 to 16 LinkedIn posts, 15 to 35 tweets, publishing across every channel, and a monthly results report. Engine and Broadcast add a newsletter and daily engagement; Broadcast adds long-form pieces and podcast placement. Full breakdown is on the pricing page.",
      },
      {
        q: "How is this different from a ghostwriter?",
        a: "A ghostwriter gives you text on one channel. We give you video, LinkedIn, X, Instagram, a newsletter, daily replies and a monthly report, all from one hour of your time.",
      },
      {
        q: "How is this different from a social media agency?",
        a: "Most agencies write generic posts and schedule them. We build everything from your own recorded words, so it sounds like you, not a brand account. And it's genuinely one hour of your time a week, not a stream of approval requests and stock-photo carousels.",
      },
      {
        q: "Do you use AI to write or generate any of this?",
        a: "No AI avatars, no AI-written scripts pretending to be your voice, no fabricated stories. Every piece is built from what you actually said on your Sunday recording or in your calls. We use tools to edit and caption faster, not to replace your voice.",
      },
      {
        q: "Why one hour a week specifically?",
        a: "It's the smallest weekly time cost that still gives us enough raw material, your real takes, your real language, to produce a full week of content across every channel. Less than that and there isn't enough of you in it; more than that and it stops being sustainable for a founder actually running a company.",
      },
    ],
  },
  {
    id: "process",
    label: "How it works",
    items: [
      {
        q: "How does Unmuted work?",
        a: "You record one hour on camera each Sunday from scripts we write, we edit, caption and write the week's posts, you approve them in about 8 minutes, and they publish daily across LinkedIn, X and Instagram while we handle replies.",
      },
      {
        q: "Walk me through a normal week.",
        a: "Thursday and Friday we plan the next batch: scripts and talking points built from what's already landing with your audience. Sunday you record, one hour, phone camera, our scripts in front of you. Monday and Tuesday we cut, caption, and write everything, and you approve it in 8 minutes. The week after, your approved batch publishes daily while you're already recording the next one. Every day we handle replies, comments, and DMs. Monthly, we send the results report.",
      },
      {
        q: "What does the recording session actually look like?",
        a: "You, your phone, and a script we've already written sitting in front of you. No studio, no crew, no memorizing lines cold. You read, riff, and redo a take when something doesn't land, one hour, once a week.",
      },
      {
        q: "Do I need any equipment?",
        a: "No. A phone camera and normal light in your office or home is enough. If you already have a ring light or a decent mic, it helps a little, but it's genuinely not required to start.",
      },
      {
        q: "What if I miss a Sunday?",
        a: "We keep a buffer of content ahead, so one missed week never leaves your feed empty. The system is built around a busy founder, not a content creator who posts daily by hand.",
      },
      {
        q: "How much of my time does approval take?",
        a: "About 8 minutes. You watch the batch once, tap approve, and it's live all week. Nothing else to do, and nothing goes out without your sign-off.",
      },
      {
        q: "What if I don't like something before it's published?",
        a: "You flag it during the 8-minute approval window and we fix it before anything goes live. Nothing publishes without your explicit approval first.",
      },
      {
        q: "Who writes the scripts and talking points?",
        a: "We do, every Thursday and Friday, built from what's already performing with your specific audience, plus whatever you've told us matters that week: launches, hires, raises, opinions you want on record.",
      },
      {
        q: "Can I suggest topics or does it have to be whatever you plan?",
        a: "Always. Send us anything, a raise, a hire, a hot take, a customer story, and we'll build it into the next batch. The Thursday/Friday planning is the default engine, not a ceiling.",
      },
    ],
  },
  {
    id: "camera",
    label: "Being on camera",
    items: [
      {
        q: "Do I really have to be on camera?",
        a: "Yes, and it's the whole point. Founder-led video is what actually builds trust, which is why we don't touch AI avatars. But it's genuinely one hour, on your phone, reading scripts we hand you.",
      },
      {
        q: "I'm not a natural performer. Will I look awkward?",
        a: "Almost every founder feels that way before the first session. The scripts are written to sound like normal speech, not a pitch, and we cut around stumbles, false starts, and retakes in editing. What ships is the clean, confident version.",
      },
      {
        q: "Will it actually sound like me, or like a marketing team?",
        a: "Everything starts from your own words: your Sunday recording, your calls, your takes. We don't write in a house style and staple your name on it. If the drafts don't sound like you, we revise them free until they do. And you approve every piece before it goes out.",
      },
      {
        q: "Can my cofounder or another exec appear instead of me?",
        a: "Yes. Some teams split content across two founders, or bring in a second exec for specific series. Tell us who and we build the plan around them too.",
      },
      {
        q: "What if I badly mess up a take?",
        a: "Redo it on the spot, it's your hour and there's no one watching but you. And nothing unusable makes it to editing; we only cut from the takes you're fine with.",
      },
      {
        q: "Is my face going to be all over the internet forever?",
        a: "Founder-led content is exactly the point, your face and name are the asset that builds trust with investors, customers, and candidates. If you ever want a piece taken down post-publish, we'll pull it.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing & plans",
    items: [
      {
        q: "How much does Unmuted cost?",
        a: "Unmuted costs $2,500, $5,000 or $8,500 a month depending on the plan (Signal, Engine or Broadcast), on a quarterly commitment with no setup fees.",
      },
      {
        q: "What are the actual plans and prices?",
        a: "Signal is $2,500/mo (list $3,000): 6 to 10 edited videos, 8 to 12 LinkedIn posts, 15 to 20 tweets, published everywhere, monthly report. Engine is $5,000/mo (list $6,000), best fit after a seed round: 20 to 25 videos, 12 to 16 LinkedIn posts, 25 to 35 tweets, a newsletter, and daily engagement. Broadcast is $8,500/mo (list $10,000): everything in Engine plus long-form pieces, 2 to 4 podcast bookings a month, and a dedicated senior strategist.",
      },
      {
        q: "Why are the prices public instead of \"contact us for a quote\"?",
        a: "Because founders shouldn't need a 45-minute call just to find out if something is in budget. The numbers are fixed and public; the call is for making sure it's the right fit, not for negotiating a number.",
      },
      {
        q: "What's the \"founding rate\" about?",
        a: "The first twenty founders on the platform lock their price for life, even as list prices rise for everyone after them. It doesn't change what you get, only what you keep paying for it.",
      },
      {
        q: "Which plan should I start with?",
        a: "Signal if you want to start showing up while your raise is still news. Engine if you're selling and hiring at the same time: it's the first tier with the newsletter and daily engagement, where most of the compounding comes from. Broadcast if you're heading into your Series A and want podcast placement and a dedicated senior strategist.",
      },
      {
        q: "Can I upgrade or downgrade my plan later?",
        a: "Yes, at the end of a quarterly commitment. Tell your strategist and the change takes effect on the next cycle.",
      },
      {
        q: "Are there setup fees or hidden costs?",
        a: "No. The monthly price on the pricing page is the whole cost. No onboarding fee, no per-video charges, no surprise add-ons.",
      },
      {
        q: "Do you offer a trial month or pay-as-you-go option?",
        a: "The engagement is quarterly, because founder content compounds over 90 days, not over a single trial month. The 20-minute call exists precisely so you can see what the first month looks like before committing.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Card or ACH/wire for US and international founders. Billing details get confirmed on the intro call once a plan is chosen.",
      },
    ],
  },
  {
    id: "contract",
    label: "Contracts & the guarantee",
    items: [
      {
        q: "Am I locked in?",
        a: "It's a quarterly commitment, not annual. Founder content compounds over about 90 days, so that's the shortest window where you can judge it. Founding-rate clients keep their price for life.",
      },
      {
        q: "What happens at the end of the quarter?",
        a: "It renews automatically unless you tell us otherwise. No re-negotiation, no surprise price hikes for existing founders, especially founding-rate ones.",
      },
      {
        q: "What's the actual guarantee?",
        a: "If your first batch doesn't sound like you, we rewrite it until it does, free. You approve every piece before it goes live.",
      },
      {
        q: "What if I want to cancel mid-quarter?",
        a: "Talk to your strategist. We'd rather understand what's not working and fix it, but if it's genuinely not a fit, we won't force you to keep paying through a quarter you want out of.",
      },
      {
        q: "Do you own the content, or do I?",
        a: "You do. Every video, post, and piece of copy is yours outright, to keep, repost, or reuse however you want, even if you stop working with us.",
      },
      {
        q: "What if I'm unhappy with the content quality generally, not just the voice match?",
        a: "That's exactly what the 8-minute weekly approval is for, nothing ships without your sign-off. If a pattern of misses keeps happening, raise it with your strategist and the next batch gets rebuilt around the fix.",
      },
    ],
  },
  {
    id: "results",
    label: "Results & reporting",
    items: [
      {
        q: "How do I know it's working?",
        a: "Every month you get a plain report of what the content produced: inbound demos, investor DMs, candidate mentions, podcast invites. Not follower counts. The numbers you'd actually bring to a board meeting.",
      },
      {
        q: "How long before I see real results?",
        a: "Most founders see early inbound, a DM, a comment from someone relevant, within the first few weeks. The compounding effect, consistent inbound pipeline, investor attention, candidate interest, builds over the full 90-day cycle, which is why the commitment is quarterly.",
      },
      {
        q: "What metrics are actually in the monthly report?",
        a: "Inbound demo requests, investor DMs, candidate mentions, and podcast invites sourced from the content, alongside the underlying reach and engagement numbers for context. The headline numbers are the business outcomes, not vanity metrics.",
      },
      {
        q: "Can you guarantee a specific number of leads or followers?",
        a: "No, and be skeptical of anyone who does, results depend on your market, offer, and how consistently you show up on camera. What we guarantee is the process: your real voice, produced and published every week, with nothing going out unapproved.",
      },
      {
        q: "Do you handle the replies, comments, and DMs too?",
        a: "Yes, every day, across every channel you're active on. Strategic replies and DMs are part of the daily engagement included from the Engine plan up.",
      },
    ],
  },
  {
    id: "fit",
    label: "Is this a fit?",
    items: [
      {
        q: "I'm pre-launch with nothing to say yet. Should I wait?",
        a: "Probably, for now. The system works best when there's already something real to talk about, customers, traction, a raise, a build-in-public story. Come back once there's a story worth telling every week.",
      },
      {
        q: "I'm not comfortable being the face of my company. Is there another option?",
        a: "Not through unmuted specifically, founder-led video on camera is the core of what we do, not an optional add-on. If being on camera is a hard no, this isn't the right fit yet.",
      },
      {
        q: "Do you work with B2C companies?",
        a: "The system is built and tuned for venture-backed B2B founders, where investor attention, candidate pipeline, and enterprise buyers respond specifically to founder-led content. B2C brand content has a different playbook.",
      },
      {
        q: "Do you work with solo founders, or only teams with existing marketing?",
        a: "Both. Solo founders often get the most out of it, since it replaces a marketing hire they don't have yet. Teams with an existing marketer usually plug us in as the video/content production arm and keep their marketer focused on everything else.",
      },
      {
        q: "What stage or size of company is the sweet spot?",
        a: "B2B companies that raised pre-seed, seed or Series A in the last 12 months. What matters more than headcount is whether you have a raise, real customers or a launch to build content around.",
      },
      {
        q: "I already post content myself. Why would I need this?",
        a: "If it's sustainable and working, keep doing it. The usual wall: posting consistently while running the company is the first thing that slips. This replaces the hours of writing, filming, and editing with one hour of recording, and keeps the output far more consistent than solo posting usually is.",
      },
    ],
  },
  {
    id: "logistics",
    label: "Getting started",
    items: [
      {
        q: "How do I actually get started?",
        a: "Book a 20-minute call. We'll walk through your business, show you what your first month of content would concretely look like, and you decide from there. No pitch deck, no pressure.",
      },
      {
        q: "What happens on the intro call?",
        a: "We ask about your company, your audience, and what you want the content to do for you, pipeline, hiring, investor attention. Then we sketch out what a real first batch would look like for your specific business.",
      },
      {
        q: "What happens in the first 30 days?",
        a: "We start with an onboarding call and plan your first batch that week. You record on Sunday, approve on Monday or Tuesday, and your first posts go live the week after. Your first monthly report lands at day 30.",
      },
      {
        q: "How soon after signing up does content start going out?",
        a: "Planning starts the same week you sign, your first Sunday recording follows, and your first batch typically publishes within two to three weeks of kickoff.",
      },
      {
        q: "Do I need a marketing team on my side to make this work?",
        a: "No. The one hour of recording plus the 8-minute weekly approval is the entire internal time cost. Everything else, scripting, editing, captioning, publishing, engagement, reporting, is on us.",
      },
      {
        q: "Who will I actually be working with day to day?",
        a: "A dedicated strategist owns your account and is your main point of contact for planning, approvals, and the monthly report. Broadcast plans get a senior strategist specifically.",
      },
      {
        q: "What time zones or regions do you work with?",
        a: "Founders across US, European, and Asia-Pacific time zones today. Recording is async on your own time, and your strategist works around your calendar for planning and calls.",
      },
      {
        q: "Still have a question that's not here?",
        a: "Book the 20-minute call, or email hello@unmutedstudio.com, and we'll answer it directly before you commit to anything.",
      },
    ],
  },
];
