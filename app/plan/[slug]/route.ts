/* unmutedstudio.com/plan/<slug>: one founder's plan page (agent spec 6.2).

   Served as a whole HTML document, like the old /for pages, so it keeps that look and
   none of the main site's header or footer. Built fresh on every visit from the agent's
   database (Supabase project auevnygowujovpxvlfwq), through one read-only function that
   returns only what this page shows. Start dates are worked out on each visit, so they
   never go stale.

   Two versions (spec 6.2):
   - W27: written for Demo Day, investors first.
   - Everyone else: no Demo Day, investor, round or fundraising wording anywhere. A word
     check runs over every line before the page is sent. A founder's quote that fails is
     left out; anything else that fails stops the page and alerts Abhinav. */
import { CSS } from "./styles";
import { PLAN_DB, PLAN_KEY, SLUG } from "../../api/_pilot/shared";

export const dynamic = "force-dynamic";

type Topic = { topic: string; their_line?: string | null };
type Audience = { who: string; needs?: string; where?: string };
type Idea = { hook: string; covers?: string };
type Post = { text: string; quote?: string | null };
type Page = {
  slug: string;
  first_name: string | null;
  company: string | null;
  yc_batch: string | null;
  group: string | null;
  plan: { header?: string; known_for?: string } | null;
  topics: Topic[] | null;
  audience: Audience[] | null;
  video_ideas: Idea[] | null;
  posts: Post[] | null;
  start: string;
  booking_link: string | null;
};

/* Words a page for a founder past Demo Day must never contain (spec 6.2). */
const AFTER_DEMO_DAY = /\b(demo ?day|investors?|investing|invest|vcs?|venture capital|round|rounds|fundrais\w*|raise|raising|raised|seed|series [a-e]|pre-seed|cap table|valuation)\b/i;

async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T | null> {
  try {
    const r = await fetch(`${PLAN_DB}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: PLAN_KEY, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      cache: "no-store",
    });
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const W = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function addDays(iso: string, n: number) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d;
}
const short = (d: Date) => `${M[d.getUTCMonth()]} ${d.getUTCDate()}`;
const long = (d: Date) => `${W[d.getUTCDay()]}, ${short(d)}`;
const wk = (d: Date) => `${W[d.getUTCDay()].slice(0, 3)}, ${short(d)}`;

const WHERE: Record<string, string> = { linkedin: "LinkedIn", x: "X", both: "LinkedIn and X" };

/* Small additions on top of the /for look: mid-page pilot strips, the pilot box's
   "after you pay" steps, the checkout loading state, and phone spacing. */
const EXTRA = `
  .hero{padding-top:184px}
  .nudge{display:flex;align-items:center;justify-content:space-between;gap:18px 32px;flex-wrap:wrap;margin-top:48px;padding:22px 24px 22px 28px;border-radius:20px;background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent-line)}
  .nudge p{color:var(--fg);font-size:17px;line-height:1.5;max-width:56ch}
  .nudge p span{color:var(--fg-2)}
  .nudge .btn{flex:none;padding:15px 24px}
  .secure{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:12px;font-size:13.5px;color:var(--mute)}
  .secure svg{width:13px;height:13px;opacity:.8}
  .steps{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:12px;counter-reset:s}
  .steps li{display:grid;grid-template-columns:22px 1fr;gap:12px;align-items:start;font-size:15px;line-height:1.5;color:var(--fg-2)}
  .steps li::before{counter-increment:s;content:counter(s);display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:color-mix(in srgb,var(--fg) 10%,transparent);color:var(--fg);font:500 12px/1 Inter,sans-serif}
  .steps b{color:var(--fg);font-weight:500}
  .btn[aria-busy="true"]{opacity:.72;pointer-events:none}
  .mbar .btn{gap:10px}
  .mbar .btn small{font:500 14px/1 Inter,sans-serif;opacity:.6}
  @media(max-width:639px){
    .hero{padding-top:128px}
    .own{font-size:25px;line-height:1.2;padding-left:18px}
    .nudge{padding:20px;margin-top:36px}
    .nudge .btn{width:100%}
  }
`;

const LOCK = `<svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm1.5 0h5V5a2.5 2.5 0 0 0-5 0v2Z"/></svg>`;

function notFound() {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><meta name="viewport" content="width=device-width, initial-scale=1"><title>unmuted.</title><style>${CSS}</style></head><body><main class="hero" style="min-height:100vh"><div class="wrap"><p class="eyebrow">unmuted.</p><h1>This page isn't available.</h1><p class="lede">If you were sent here, reply to the email and we'll send you a fresh link.</p></div></main></body></html>`,
    { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } },
  );
}

export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  if (!SLUG.test(slug)) return notFound();
  const p = await rpc<Page>("plan_page", { p_slug: slug });
  if (!p || !p.plan) return notFound();

  const w27 = p.group === "w27";
  const first = p.first_name || "there";
  const company = p.company || first;
  const header = p.plan.header || `${first}, what you'd be known for`;
  const knownFor = p.plan.known_for || "";
  let topics = (p.topics || []).slice(0, 3);
  const audience = (p.audience || []).slice(0, 3);
  const ideas = (p.video_ideas || []).slice(0, 2);
  const posts = (p.posts || []).slice(0, 3);

  // The after-Demo-Day word check. Quotes that fail are dropped; anything else stops the page.
  if (!w27) {
    topics = topics.map((t) => (t.their_line && AFTER_DEMO_DAY.test(t.their_line) ? { ...t, their_line: null } : t));
    const lines = [
      header, knownFor,
      ...topics.map((t) => t.topic), ...topics.map((t) => t.their_line || ""),
      ...audience.flatMap((a) => [a.who, a.needs || ""]),
      ...ideas.flatMap((i) => [i.hook, i.covers || ""]),
      ...posts.map((x) => x.text),
    ];
    const bad = lines.find((l) => AFTER_DEMO_DAY.test(l));
    if (bad) {
      const word = bad.match(AFTER_DEMO_DAY)?.[0] || "";
      await rpc("plan_page_blocked", { p_slug: slug, p_word: word });
      return notFound();
    }
  }

  const start = p.start;
  const startD = addDays(start, 0);
  const checkout = `/api/pilot-checkout?slug=${encodeURIComponent(slug)}&p=plan`;
  const booking = p.booking_link || "https://cal.com/unmuted/unmuted";
  const startBtn = `Start my pilot on ${esc(short(startD))}`;

  // h1: put the "by Demo Day" / "over the next 90 days" part in the serif turn
  const hm = header.match(/^(.*?known for )(.+)$/i);
  const h1 = hm ? `${esc(hm[1])}<em>${esc(hm[2])}</em>` : esc(header);

  const timeline = [
    { off: 0, when: "Week 1", title: "Your kit ships", what: "The recording kit goes out and we rebuild your profile. You get the scripts for Thursday." },
    { off: 3, when: "Week 1", title: "You record for one hour", what: "Thursday, at a time you pick. You read from our scripts and we direct you live.", you: true },
    { off: 7, when: "Week 2", title: "Your first posts go live", what: "Videos, posts and replies start going out under your name, after you approve them in one link." },
    { off: 11, when: "Week 2", title: "One-page recap", what: "What went out, what people responded to, and what we'd do next." },
    { off: 14, when: "After two weeks", title: "Stay or stop", what: "Say stop and it ends there. Stay and it becomes Unmuted 90, with your $1,000 taken off the first month." },
  ];

  // Posts: the first paragraph is the title, the rest is the body; Copy copies the whole post.
  const pieces: { tab: string; panel: string }[] = [];
  const total = posts.length + ideas.length;
  posts.forEach((x, i) => {
    const n = i + 1;
    const paras = x.text.trim().split(/\n\s*\n/);
    const title = paras.length > 1 && paras[0].length <= 140 ? paras.shift()! : "";
    pieces.push({
      tab: `<button class="tab" role="tab" id="tab-${n}" aria-controls="panel-${n}" aria-selected="${n === 1}"><span class="tn">${n}</span>Post</button>`,
      panel: `<article class="panel" role="tabpanel" id="panel-${n}" aria-labelledby="tab-${n}"${n === 1 ? "" : " hidden"}>
        <span class="eyebrow">Post ${n}${x.quote ? " · built on your own words" : ""}</span>
        ${title ? `<h3>${esc(title)}</h3>` : ""}
        <div class="clamp" data-clamp><div class="body">${esc(paras.join("\n\n"))}</div></div>
        <button class="more" type="button" data-more>Read the full post</button>
        <div hidden id="copy-${n}">${esc(x.text.trim())}</div>
        <div class="panel-foot">
          <button type="button" class="btn btn-ghost btn-sm copy-btn" data-copy="copy-${n}">Copy post</button>
          ${total > 1 ? `<button type="button" class="btn btn-ghost btn-sm next" data-next>Next piece →</button>` : ""}
        </div>
      </article>`,
    });
  });
  ideas.forEach((v, i) => {
    const n = posts.length + i + 1;
    pieces.push({
      tab: `<button class="tab" role="tab" id="tab-${n}" aria-controls="panel-${n}" aria-selected="${n === 1}"><span class="tn">${n}</span>Video idea</button>`,
      panel: `<article class="panel" role="tabpanel" id="panel-${n}" aria-labelledby="tab-${n}"${n === 1 ? "" : " hidden"}>
        <span class="eyebrow">Short video ${i + 1}</span>
        <div id="copy-${n}" class="script-rows" style="margin-top:18px">
          <div class="srow hook"><span class="eyebrow">Hook</span><p>${esc(v.hook)}</p></div>
          ${v.covers ? `<div class="srow"><span class="eyebrow">Covers</span><p>${esc(v.covers)}</p></div>` : ""}
        </div>
        <p class="note" style="margin-top:22px">You talk it through once on camera. We script it, edit it, caption it and post it.</p>
        <div class="panel-foot">
          <button type="button" class="btn btn-ghost btn-sm copy-btn" data-copy="copy-${n}">Copy idea</button>
          ${total > 1 ? `<button type="button" class="btn btn-ghost btn-sm next" data-next>Next piece →</button>` : ""}
        </div>
      </article>`,
    });
  });

  const qa: [string, string][] = [
    ["How much of my time does it take?", "One recording hour a week, at a time you pick, plus a 10-minute approval of the week's content in one link. Scripts arrive before you record. Everything else is on us."],
    ["What if I'm not comfortable on camera?", "Most founders aren't at first. You read from our scripts on your phone with the kit we send, and Abhinav directs you live for the first few weeks. We cut the misses."],
    ["Will it sound like me?", "It's built from your own words: your posts, talks and interviews. Nothing goes out without your approval, and every piece is rewritten until it sounds like you."],
    ["What happens after two weeks?", "You get a one-page recap at the end of week two. Then it rolls into Unmuted 90 at $4,000 a month for 90 days, with your $1,000 taken off month one, unless you tell us to stop. If you wouldn't post what we made, you get the $1,000 back."],
  ];

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(first)}, your plan with Unmuted</title>
<meta name="description" content="What ${esc(company)} could be known for, the posts and video ideas we'd start with, and your first two weeks.">
<meta property="og:title" content="${esc(first)}, your plan with Unmuted">
<meta property="og:site_name" content="unmuted.">
<link rel="icon" href="/icon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Inter+Tight:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add('js')</script>
<script>try{var t=localStorage.getItem("unmuted-theme");if(t==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}</script>
<style>${CSS}${EXTRA}</style>
</head>
<body>
<a class="skip" href="#main-content">Skip to content</a>

<header class="nav">
  <div class="pill" id="pill">
    <a class="wordmark" href="https://www.unmutedstudio.com">unmuted<span>.</span></a>
    <nav aria-label="On this page">
      <a href="#strategy">Plan</a>
      <a href="#content">Content</a>
      <a href="#weeks">Two weeks</a>
      <a href="#pilot">Pilot</a>
    </nav>
    <a class="btn btn-primary" href="${checkout}" data-track="start_pilot_nav">Start my pilot</a>
  </div>
</header>

<main id="main-content" tabindex="-1">

<section class="hero grain">
  <div class="wrap">
    <p class="eyebrow">For ${esc(first)}${p.company ? ` · ${esc(p.company)}` : ""}</p>
    <h1>${h1}</h1>
    ${knownFor ? `<p class="lede">The one line people would remember: <b>${esc(knownFor)}</b></p>` : ""}
    <div class="actions">
      <a class="btn btn-primary" href="${checkout}" data-track="start_pilot_hero" data-cta><span>${startBtn}</span></a>
      <a class="tlink" href="#strategy">See your plan</a>
    </div>
    <p class="paid" id="paid" hidden><b>You're in.</b> Your pilot starts ${esc(long(startD))}. <a href="${esc(booking)}" data-track="book_recording">Pick your first recording time</a></p>
    <p class="terms"><span>1 hour a week from you</span><span>$1,000 for 2 weeks</span><span class="pos">Full refund if you wouldn't post it</span></p>
  </div>
</section>

<section class="sec" id="strategy">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Your plan</p>
      <h2 class="reveal">The plan for <em>${esc(company)}</em></h2>
    </div>
    ${knownFor ? `<div class="idea reveal"><p class="eyebrow">The one idea you own</p><p class="own">${esc(knownFor)}</p></div>` : ""}
    ${topics.length ? `<p class="eyebrow reveal topics-label">What you'd be known for</p>
    <ol class="topics reveal">
      ${topics.map((t, i) => `<li><span class="n">0${i + 1}</span><div><h3>${esc(t.topic)}</h3>${t.their_line ? `<blockquote class="from"><p>&ldquo;${esc(t.their_line)}&rdquo;</p><span>In your words</span></blockquote>` : ""}</div></li>`).join("")}
    </ol>` : ""}
    ${audience.length ? `<div class="reach reveal">
      <p class="eyebrow">Who it reaches</p>
      <ul>
        ${audience.map((a) => `<li><h3>${esc(a.who)}</h3>${a.needs ? `<p>${esc(a.needs)}</p>` : ""}${a.where && WHERE[a.where] ? `<span class="where">Mostly on ${WHERE[a.where]}</span>` : ""}</li>`).join("")}
      </ul>
    </div>` : ""}
    <p class="cadence reveal">Every week: <b>4 to 5 short videos</b>, <b>3 to 4 LinkedIn posts</b>, and X posts and replies <b>every day</b>.</p>
  </div>
</section>

${pieces.length ? `<section class="sec alt" id="content">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Your content</p>
      <h2 class="reveal">Week one, <em>already started.</em></h2>
      <p class="lede reveal">${posts.length} post${posts.length === 1 ? "" : "s"} and ${ideas.length} video idea${ideas.length === 1 ? "" : "s"}, built from what you've said and written. Every piece is yours either way: post it as is, change anything, or don't.</p>
    </div>
    <div class="tabs reveal" role="tablist" aria-label="Your posts and video ideas">${pieces.map((x) => x.tab).join("")}</div>
    ${pieces.map((x) => x.panel).join("")}
    <div class="nudge reveal"><p>That's how week one starts. <span>We make the rest with you from ${esc(short(startD))}.</span></p><a class="btn btn-primary" href="${checkout}" data-track="start_pilot_content" data-cta><span>${startBtn}</span></a></div>
  </div>
</section>` : ""}

<section class="sec" id="weeks">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Your two weeks</p>
      <h2 class="reveal">One hour a week from you. <em>Everything else</em> is on us.</h2>
      <p class="lede reveal">Starting ${esc(long(startD))}. You record for an hour on Thursday and approve the week in 10 minutes. We write, edit and post everything else.</p>
    </div>
    <ol class="tl reveal">
      ${timeline.map((s) => `<li class="tl-row${s.you ? " you" : ""}"><div class="tl-when"><b>${esc(wk(addDays(start, s.off)))}</b><span>${s.when}</span></div><div class="tl-rail"><i></i></div><div class="tl-what"><h3>${esc(s.title)}</h3><p>${esc(s.what)}</p></div></li>`).join("")}
    </ol>
  </div>
</section>

<section class="sec alt" id="proof">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Client story</p>
      <h2 class="reveal">What founders <em>say</em></h2>
    </div>
    <div class="proof">
      <div class="reveal">
        <video controls playsinline preload="metadata" poster="/yousef-helal-poster.jpg"><source src="/yousef-helal-testimonial.mp4" type="video/mp4"></video>
        <p class="who"><b>Yousef Helal</b>Founder of Gradon (YC F26) and Vendo (YC S26)</p>
      </div>
      <div class="shots reveal">
        <img src="/for/_proof/testimonial-8.png" alt="Message screenshot from Nate Curtiss: bangers, can u add to notion. Super premium, great lighting, very very clean." loading="lazy">
        <img src="/for/_proof/testimonial-9.png" alt="Text message screenshot: Thank you Abhinav that looks SO GOOD! Unmuted is probably the easiest agency I've worked with so far!" loading="lazy">
        <img src="/for/_proof/testimonial-5.png" alt="Text message screenshot: That looks fire dude, proud to put up this sort of stuff on my page." loading="lazy">
      </div>
    </div>
    <div class="nudge reveal"><p>Two weeks, $1,000. <span>Full refund if you wouldn't post what we make.</span></p><a class="btn btn-primary" href="${checkout}" data-track="start_pilot_proof" data-cta><span>${startBtn}</span></a></div>
  </div>
</section>

<section class="sec" id="pilot">
  <div class="wrap pilot">
    <div>
      <p class="eyebrow reveal">The pilot</p>
      <h2 class="reveal">Two weeks for <em>$1,000.</em></h2>
      <p class="lede reveal">Here is exactly what goes out under your name in those two weeks.</p>
      <ul class="gets reveal">
        <li><b>8 to 10</b><span>short videos, edited and captioned</span></li>
        <li><b>6 to 8</b><span>LinkedIn posts</span></li>
        <li><b>Daily</b><span>X posts, for all 14 days</span></li>
        <li><b>Daily</b><span>replies on your posts</span></li>
      </ul>
      <p class="also reveal"><b>Also included:</b> ${w27 ? "a recording kit, a profile rebuild, a Demo Day kit and an investor update draft." : "a recording kit and a profile rebuild."}</p>
    </div>
    <aside class="deal reveal" aria-label="The pilot price">
      <p class="eyebrow">You pay</p>
      <p class="price">$1,000</p>
      <p class="sub">for the two weeks. Your time: 1 hour a week.</p>
      <div class="safe"><i aria-hidden="true">✓</i><p><b>Full refund</b>If you wouldn't post what we make, you get the whole $1,000 back.</p></div>
      <a class="btn btn-primary" href="${checkout}" data-track="start_pilot_deal" data-cta><span>${startBtn}</span></a>
      <p class="secure">${LOCK}Secure checkout with Stripe</p>
      <div class="after">
        <p class="eyebrow">After you pay</p>
        <ol class="steps">
          <li><span><b>Pick your recording hour.</b> The booking page opens straight after checkout.</span></li>
          <li><span><b>Your kit ships ${esc(long(startD))}.</b> The scripts for Thursday come with it.</span></li>
          <li><span><b>Your first posts go live</b> the Monday after.</span></li>
        </ol>
      </div>
      <div class="after">
        <p class="eyebrow">After two weeks</p>
        <p><b>Say stop</b> and it ends there. Stay and it becomes <b>Unmuted 90</b>: $4,000 a month for 90 days, with your $1,000 taken off the first month. After that it is month to month, with 30 days' notice.</p>
      </div>
      <p class="note">We take on 2 new founders a week.</p>
    </aside>
  </div>
</section>

<section class="sec alt" id="faq">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Before you ask</p>
      <h2 class="reveal">Questions</h2>
    </div>
    <div class="faq reveal">
      ${qa.map(([q, a], i) => `<div class="q"><button type="button" aria-expanded="false" aria-controls="qa-${i + 1}">${esc(q)}<span class="plus" aria-hidden="true">+</span></button><div class="a" id="qa-${i + 1}"><div><p>${esc(a)}</p></div></div></div>`).join("")}
    </div>
  </div>
</section>

<section class="final grain" id="start">
  <div class="wrap">
    <p class="eyebrow reveal">Next step</p>
    <h2 class="reveal">Start on <em>${esc(long(startD))}</em></h2>
    <p class="sub reveal">Pilots start on Mondays. Your kit ships that day and you record that Thursday.</p>
    <a class="btn btn-primary reveal" href="${checkout}" data-track="start_pilot_final" data-cta><span>${startBtn}</span></a>
    <p class="micro reveal">Questions first? Reply to my email or <a href="${esc(booking)}" data-track="book_15">pick 15 minutes</a>.</p>
  </div>
</section>

</main>

<footer>Made for ${esc(first)} by unmuted. · unmutedstudio.com</footer>

<div class="mbar" id="mbar"><a class="btn btn-primary" href="${checkout}" data-track="start_pilot_bar"><span>${startBtn}</span><small>$1,000</small></a></div>

<script>
(function () {
  if (/[?&]pilot=paid/.test(location.search)) document.getElementById('paid').hidden = false;

  var pill = document.getElementById('pill'), mbar = document.getElementById('mbar');
  var hero = document.querySelector('.hero'), fin = document.getElementById('start');
  // The phone bar steps aside whenever another pilot button is already on screen.
  var ctas = [].slice.call(document.querySelectorAll('[data-cta]'));
  function ctaInView() {
    var h = window.innerHeight;
    return ctas.some(function (b) { var r = b.getBoundingClientRect(); return r.bottom > 0 && r.top < h - 72; });
  }
  function onScroll() {
    pill.classList.toggle('scrolled', window.scrollY > 24);
    var pastHero = window.scrollY > hero.offsetTop + hero.offsetHeight - 80;
    var beforeFinal = fin.getBoundingClientRect().top > window.innerHeight - 40;
    mbar.classList.toggle('show', pastHero && beforeFinal && !ctaInView());
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Pilot buttons: say what's happening while Stripe opens, and block a second click.
  document.querySelectorAll('a[href*="pilot-checkout"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (a.getAttribute('aria-busy') === 'true') return;
      a.setAttribute('aria-busy', 'true');
      a.dataset.label = a.innerHTML;
      a.innerHTML = '<span>Opening secure checkout…</span>';
    });
  });
  // Coming back from Stripe with the browser's back button: put the buttons back.
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('a[aria-busy="true"]').forEach(function (a) {
      a.removeAttribute('aria-busy'); if (a.dataset.label) a.innerHTML = a.dataset.label;
    });
  });

  var links = [].slice.call(document.querySelectorAll('.pill nav a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function onSpy() {
    var cur = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
  }
  window.addEventListener('scroll', onSpy, { passive: true }); onSpy();

  var tabs = [].slice.call(document.querySelectorAll('[role="tab"]'));
  function pick(t) {
    tabs.forEach(function (x) {
      var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    sizeClamps();
  }
  tabs.forEach(function (t, i) {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { var n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); }
    });
  });
  document.querySelectorAll('[data-next]').forEach(function (b) {
    b.addEventListener('click', function () {
      var cur = tabs.findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; });
      pick(tabs[(cur + 1) % tabs.length]);
      var top = document.querySelector('.tabs').getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  function sizeClamps() {
    document.querySelectorAll('[data-clamp]').forEach(function (c) {
      var btn = c.nextElementSibling;
      if (!btn || !c.offsetParent) return;
      if (c.scrollHeight <= c.clientHeight + 4 && !c.classList.contains('open')) { c.classList.add('open'); btn.hidden = true; }
    });
  }
  document.querySelectorAll('[data-more]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = b.previousElementSibling, open = c.classList.toggle('open');
      b.textContent = open ? 'Show less' : 'Read the full post';
    });
  });
  sizeClamps();

  document.querySelectorAll('.copy-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var el = document.getElementById(b.dataset.copy); if (!el) return;
      var text = el.hidden ? el.textContent : el.innerText;
      navigator.clipboard.writeText(text.trim()).then(function () {
        var t = b.textContent; b.textContent = 'Copied'; setTimeout(function () { b.textContent = t; }, 1500);
      });
    });
  });

  document.querySelectorAll('.q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.parentElement, open = !q.classList.contains('open');
      q.classList.toggle('open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () { els.forEach(function (e) { if (e.getBoundingClientRect().bottom < window.innerHeight) e.classList.add('in'); }); }, 1200);
  } else { els.forEach(function (e) { e.classList.add('in'); }); }
})();

/* Tracking (spec 10.3): open, time on page, scroll depth, copy clicks, button clicks.
   Opening the page with ?me=1 marks this browser as Abhinav's, and its visits never count. */
(function () {
  try {
    var slug = ${JSON.stringify(slug)}, ls = window.localStorage;
    var q = new URLSearchParams(location.search);
    if (q.get('me') === '1') {
      ls.setItem('unmuted_owner', '1'); q.delete('me');
      var s = q.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
    }
    var owner = ls.getItem('unmuted_owner') === '1';
    var session = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    function send(kind, extra, beacon) {
      var d = { slug: slug, session: session, kind: kind, owner: owner };
      for (var k in extra || {}) d[k] = extra[k];
      var body = JSON.stringify(d);
      if (beacon && navigator.sendBeacon) navigator.sendBeacon('/api/pv', body);
      else fetch('/api/pv', { method: 'POST', body: body, keepalive: true }).catch(function () {});
    }
    var active = 0, since = document.visibilityState === 'visible' ? Date.now() : 0, maxScroll = 0, left = false;
    function scrolled() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.round(window.scrollY / h * 100) : 100;
      if (pct > maxScroll) maxScroll = Math.min(pct, 100);
    }
    function leave() {
      if (since) { active += Date.now() - since; since = 0; }
      if (left) return; left = true;
      send('leave', { seconds: Math.round(active / 1000), scroll: maxScroll }, true);
    }
    send('open', { detail: document.referrer ? new URL(document.referrer).hostname : null });
    window.addEventListener('scroll', scrolled, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') leave(); else { left = false; active = 0; since = Date.now(); }
    });
    window.addEventListener('pagehide', leave);
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('a,button') : null;
      if (!el) return;
      if (el.classList.contains('copy-btn')) send('copy', { detail: el.getAttribute('data-copy') });
      else if (el.hasAttribute('data-track')) send('button', { detail: el.getAttribute('data-track') }, true);
    }, true);
  } catch (err) {}
})();
</script>
</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "private, no-store",
    },
  });
}
