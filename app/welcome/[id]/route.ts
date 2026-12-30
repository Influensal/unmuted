/* unmutedstudio.com/welcome/<checkout id>: the founder's pilot page.

   Stripe sends founders here straight after paying, and every pilot email links back to it,
   so it is never lost. It is theirs for the whole two weeks:
   - "You're in": payment received and the receipt. There is no start date: the pilot starts
     at the onboarding call, any day they pick.
   - Step 1: book the onboarding call. The Cal.com calendar is on the page, with their name
     and email filled in. Once booked, "We start <that day>" and every date counts from it.
   - Step 2: four short questions, pre-filled from their plan page when there is one.
   - The two weeks (real dates once the call is booked), and once the pilot runs, "Today" at the top.
   - A quiet way to ask for the refund.

   Same look as the plan pages (served as a whole HTML document, no site header or footer).
   The checkout id in the address is the key: it is long and random, the page is noindex and
   never cached, and it only works for one of our paid pilots (checked with Stripe).

   State (booked, answered, refunded, duplicate payment) comes from the agent's database
   through pilot_onboarding (docs/pilot-onboarding/migration.sql). If that function isn't
   there yet, the page still works: it remembers a booking and the answers in the browser.

   In development, /welcome/preview shows sample data. Add ?state=booked, done, holiday,
   duplicate, refunded, processing, running, over or site to see each case. */
import { CSS } from "../../plan/[slug]/styles";
import { PLAN_DB, PLAN_KEY, SLUG, getPilotSession, pilotRpc, type PaidSession } from "../../api/_pilot/shared";
import { CAL, PILOT, PLAN, usd } from "@/lib/offer";
import { addDays, isoDay, longDate, shortDate, weekdayDate } from "@/lib/pilot-dates";

export const dynamic = "force-dynamic";

const ABHINAV = "abhinav@unmutedstudio.com";

type Onboarding = {
  booked_start?: string | null;
  intake?: Record<string, unknown> | null;
  duplicate_of?: string | null;
  refunded?: boolean | null;
  refund_requested?: boolean | null;
};
type Plan = { first_name: string | null; company: string | null; plan: { known_for?: string } | null; audience: { who: string }[] | null };

/** Unmuted's yearly break, December 21 to January 1 (no calls are bookable then). */
const inHolidayPause = (d: Date) => (d.getUTCMonth() === 11 && d.getUTCDate() >= 21) || (d.getUTCMonth() === 0 && d.getUTCDate() === 1);

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const json = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

async function planFor(slug: string): Promise<Plan | null> {
  try {
    const r = await fetch(`${PLAN_DB}/rest/v1/rpc/plan_page`, {
      method: "POST",
      headers: { apikey: PLAN_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_slug: slug }),
      cache: "no-store",
    });
    return r.ok ? ((await r.json()) as Plan) : null;
  } catch {
    return null;
  }
}

function page(title: string, body: string, extraHead = "") {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="strict-origin">
<title>${esc(title)}</title>
<link rel="icon" href="/icon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Inter+Tight:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add('js')</script>
<script>try{var t=localStorage.getItem("unmuted-theme");if(t==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}</script>
${extraHead}
<style>${CSS}${EXTRA}</style>
</head>
<body>
<a class="skip" href="#main-content">Skip to content</a>
<header class="nav"><div class="pill" id="pill"><a class="wordmark" href="https://www.unmutedstudio.com">unmuted<span>.</span></a><span class="navnote">Your pilot</span></div></header>
<main id="main-content" tabindex="-1">
${body}
</main>
<footer>unmuted. · Questions go straight to Abhinav: <a href="mailto:${ABHINAV}">${ABHINAV}</a></footer>
</body>
</html>`;
}

function respond(html: string, status = 200) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "strict-origin",
    },
  });
}

function simple(title: string, h1: string, lede: string, status = 200, extraHead = "") {
  return respond(
    page(title, `<section class="hero grain short"><div class="wrap"><p class="eyebrow">unmuted.</p><h1>${h1}</h1><p class="lede">${lede}</p></div></section>`, extraHead),
    status,
  );
}

/* ——— sample data for /welcome/preview (development only) ——— */
function preview(state: string): { s: PaidSession; o: Onboarding | null; plan: Plan | null; now: Date } {
  let now = new Date();
  if (state === "holiday") now = new Date(Date.UTC(now.getUTCFullYear(), 11, 23, 10));
  const call = new Date(now);
  call.setUTCDate(call.getUTCDate() + 2);
  call.setUTCHours(15, 0, 0, 0);
  if (state === "running") now = new Date(call.getTime() + 4 * 86400000);
  if (state === "over") now = new Date(call.getTime() + 15 * 86400000);
  const o: Onboarding = {
    booked_start: ["booked", "done", "running", "over"].includes(state) ? call.toISOString() : null,
    intake: ["done", "running", "over"].includes(state) ? { known_for: "x" } : null,
    duplicate_of: state === "duplicate" ? "cs_test_first" : null,
    refunded: state === "refunded",
  };
  return {
    s: {
      id: "preview",
      payment_status: state === "processing" ? "unpaid" : "paid",
      created: Math.floor((["running", "over"].includes(state) ? call.getTime() - 86400000 : now.getTime()) / 1000),
      metadata: { kind: "pilot", slug: state === "site" ? "" : "preview" },
      customer_details: { name: "Maya Chen", email: "maya@example.com" },
      payment_intent: { id: "pi_preview", latest_charge: { receipt_url: "https://stripe.com" } },
    },
    o,
    plan:
      state === "site"
        ? null
        : {
            first_name: "Maya",
            company: "Ledgerline",
            plan: { known_for: "Finance teams shouldn't wait a month to know where the money went." },
            audience: [{ who: "Heads of finance at Series A startups" }, { who: "Founders running their own books" }],
          },
    now,
  };
}

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const url = new URL(req.url);
  const dev = process.env.NODE_ENV !== "production" && id === "preview";

  let s: PaidSession | null;
  let o: Onboarding | null;
  let plan: Plan | null = null;
  let now = new Date();
  if (dev) {
    ({ s, o, plan, now } = preview(url.searchParams.get("state") || ""));
  } else {
    s = await getPilotSession(id);
    o = null;
  }

  if (!s) {
    return simple(
      "Your pilot | unmuted.",
      "We couldn't find <em>this pilot.</em>",
      `If you just paid, open the link in your email from Abhinav, or write to <a href="mailto:${ABHINAV}">${ABHINAV}</a> and you'll hear back the same day.`,
      404,
    );
  }

  if (s.payment_status !== "paid") {
    return simple(
      "Payment going through | unmuted.",
      "Your payment is <em>going through.</em>",
      "This usually takes a few seconds. The page refreshes by itself. If it's still here in a few minutes, write to " +
        `<a href="mailto:${ABHINAV}">${ABHINAV}</a>.`,
      200,
      `<meta http-equiv="refresh" content="8">`,
    );
  }

  const slug = s.metadata?.slug || "";
  if (!dev) {
    const [onb, pl] = await Promise.all([
      pilotRpc<Onboarding>("pilot_onboarding", { p_payment_id: s.id }),
      SLUG.test(slug) ? planFor(slug) : Promise.resolve(null),
    ]);
    o = onb;
    plan = pl;
  }

  const name = (s.customer_details?.name || "").trim();
  const first = plan?.first_name || name.split(/\s+/)[0] || "";
  const hi = first ? `, ${esc(first)}` : "";
  const email = s.customer_details?.email || "";
  const pi = typeof s.payment_intent === "object" ? s.payment_intent : null;
  const charge = pi && typeof pi.latest_charge === "object" ? pi.latest_charge : null;
  const receipt = charge?.receipt_url || "";

  if (o?.refunded) {
    return simple(
      "Refunded | unmuted.",
      `Your $1,000 is <em>on its way back.</em>`,
      `The refund is done on our side. Banks take 5 to 10 business days to show it. Anything that already went out is yours to keep. Thank you for trying it${hi}.`,
    );
  }

  // The two weeks start at the onboarding call. Until it's booked there is no date.
  const bookedAt = o?.booked_start || null;
  const start = bookedAt ? isoDay(new Date(bookedAt)) : null;
  const startD = start ? addDays(start, 0) : null;
  const paidAt = s.created ? new Date(s.created * 1000) : now;
  const pause = inHolidayPause(now);
  const offset = startD ? Math.floor((now.getTime() - startD.getTime()) / 86400000) : -1;
  const running = !!startD && offset >= 0 && offset <= 13;
  const over = !!startD && offset > 13;

  // Prefills for the questions: the founder's plan page, when they came from one.
  const knownFor = plan?.plan?.known_for || "";
  const reach = (plan?.audience || []).map((a) => a.who).filter(Boolean).join("\n");

  const calLink = process.env.CAL_RECORDING_LINK || CAL.recording;
  const answered = !!o?.intake;

  // "Today", once the pilot has started.
  let today = "";
  if (running) {
    const exact = PILOT.days.find((d) => d.day === offset);
    const next = PILOT.days.find((d) => d.day > offset);
    today = `<div class="today-card reveal"><p class="eyebrow">Today · day ${offset + 1} of 14</p>${
      exact
        ? `<h2>${esc(exact.title)}</h2><p>${esc(exact.what)}</p>`
        : `<h2>We're writing, editing and posting.</h2><p>Nothing needed from you today unless an approval link lands in your inbox.</p>`
    }${next && !exact && start ? `<p class="next-up">Next: <b>${esc(next.title)}</b>, ${esc(weekdayDate(addDays(start, next.day)))}.</p>` : ""}</div>`;
  } else if (over) {
    today = `<div class="today-card reveal"><p class="eyebrow">Your two weeks are done</p><h2>Stay or stop: your call.</h2><p>Reply to Abhinav's last email either way. Staying makes it ${esc(PLAN.name)} at ${usd(PLAN.monthlyPrice)} a month, with your ${usd(PILOT.price)} off month one. Nothing is charged automatically.</p></div>`;
  }

  const notes: string[] = [];
  if (o?.duplicate_of) {
    notes.push(`<p class="flag"><b>You paid twice.</b> No problem: the second $1,000 is being refunded. You'll get an email when it's done.</p>`);
  }
  if (pause && !running) {
    notes.push(`<p class="flag soft"><b>We're off from December 21 to January 1.</b> Replies may take a day, and the first call times open after the break.</p>`);
  }

  const timeline = [
    { off: null as number | null, date: weekdayDate(paidAt), title: "You paid", what: "Done. Book your onboarding call and answer the questions below, and you're set.", you: true, done: true },
    ...PILOT.days.map((d) => ({
      off: d.day as number | null,
      date: start ? weekdayDate(addDays(start, d.day)) : `Day ${d.day + 1}`,
      title: d.title,
      what: d.what,
      you: d.you,
      done: running ? d.day < offset : over,
    })),
  ];

  const data = {
    id: s.id,
    dev,
    calLink,
    name,
    email,
    bookedAt,
    answered,
    mail: ABHINAV,
  };

  const body = `
<section class="hero grain welcome">
  <div class="wrap">
    <p class="eyebrow"><span class="okdot" aria-hidden="true"></span>${(running || over) && startD ? `Your pilot · started ${esc(shortDate(startD))}` : `Payment received · ${usd(PILOT.price)}`}</p>
    <h1>${
      running
        ? `Day ${offset + 1}${hi ? `${hi}` : ""}. <em>${13 - offset === 0 ? "Decision day." : `${13 - offset} to go.`}</em>`
        : over
          ? `Two weeks done${hi}. <em>Your call.</em>`
          : startD
            ? `You're in${hi}. <em>We start ${esc(longDate(startD))}.</em>`
            : `You're in${hi}. <em>Let's get you started.</em>`
    }</h1>
    ${
      running || over
        ? `<p class="lede">This page follows your pilot day by day. The links in Abhinav's emails all lead back here.</p>`
        : `<p class="lede">${startD ? "Your two weeks start at your onboarding call." : "Pick any day for your onboarding call. Your two weeks start there."} Two things to do, about five minutes in all. Then the rest is on us.</p>
    <ol class="checklist" aria-label="What's left">
      <li id="chk-book" class="${bookedAt ? "done" : ""}"><a href="#book"><i aria-hidden="true"></i><span>Book your onboarding call</span></a></li>
      <li id="chk-intake" class="${answered ? "done" : ""}"><a href="#intake"><i aria-hidden="true"></i><span>Four short questions</span></a></li>
    </ol>`
    }
    ${notes.join("")}
    <p class="terms"><span>${receipt ? `<a href="${esc(receipt)}" target="_blank" rel="noopener">Your receipt</a>` : "Receipt sent by email"}</span><span>Sent to ${esc(email || "your email")}</span><span class="pos">Full refund if you wouldn't post it</span></p>
  </div>
</section>

${today ? `<section class="sec tight"><div class="wrap">${today}</div></section>` : ""}

${
  running || over
    ? ""
    : `<section class="sec" id="book">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Step 1</p>
      <h2 class="reveal">Book your onboarding call, <em>any day that suits you.</em></h2>
      <p class="lede reveal">One hour on a video call, on your own phone or laptop. Nothing to buy or ship. We set up your frame and sound together, talk through what you want to be known for, and record your first videos while we direct you live. Your two weeks start that day.</p>
    </div>
    <div class="booked reveal" id="booked" ${bookedAt ? "" : "hidden"}>
      <i aria-hidden="true">✓</i>
      <div><p><b>Your onboarding call is booked</b><span id="booked-when"></span>.</p><p class="note">The calendar invite is in your inbox. To move it, use the link in that email.</p></div>
    </div>
    <div class="calbox reveal" id="calbox" ${bookedAt ? "hidden" : ""}>
      <div id="cal-inline" class="cal-inline"><p class="cal-wait">Opening the calendar…</p></div>
      <p class="note cal-alt">Calendar not loading? <a href="https://cal.com/${esc(calLink)}?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&metadata[pilot]=${encodeURIComponent(s.id)}" target="_blank" rel="noopener" id="cal-link">Open it in a new tab</a>.</p>
    </div>
  </div>
</section>`
}

<section class="sec alt" id="intake">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">${running || over ? "Your answers" : "Step 2"}</p>
      <h2 class="reveal">Four questions, <em>about three minutes.</em></h2>
      <p class="lede reveal">Your first scripts start from these.${knownFor ? " We filled in what we already know from your plan: change anything." : ""}</p>
    </div>
    <div class="thanks reveal" id="intake-done" ${answered ? "" : "hidden"}>
      <i aria-hidden="true">✓</i><div><p><b>Got it, thank you.</b> Your first scripts start from your answers.</p><button type="button" class="tlink" id="intake-edit">Change an answer</button></div>
    </div>
    <form class="intake reveal" id="intake-form" ${answered ? "hidden" : ""} novalidate>
      <label class="field"><span class="q-n">1</span><span class="q-t">What do you want to be known for?</span><span class="q-h">One or two lines. The idea people should connect with your name.</span>
        <textarea name="known_for" rows="3" required>${esc(knownFor)}</textarea></label>
      <label class="field"><span class="q-n">2</span><span class="q-t">Who do you most want to reach?</span><span class="q-h">Buyers, hires, investors, a niche. Be specific.</span>
        <textarea name="reach" rows="3">${esc(reach)}</textarea></label>
      <div class="field" role="group" aria-labelledby="q3"><span class="q-n">3</span><span class="q-t" id="q3">Your links</span><span class="q-h">Where you are now, and anything you've said in public: talks, podcasts, posts you liked.</span>
        <div class="links">
          <input name="linkedin" type="url" inputmode="url" placeholder="LinkedIn profile" autocomplete="url">
          <input name="x" type="text" placeholder="X handle or link">
          <input name="website" type="url" inputmode="url" placeholder="Company website">
          <textarea name="other" rows="2" placeholder="Anything else: talks, podcasts, interviews, posts"></textarea>
        </div></div>
      <label class="field"><span class="q-n">4</span><span class="q-t">Anything we should never post?</span><span class="q-h">Topics, customers, numbers. Leave it empty if nothing.</span>
        <textarea name="off_limits" rows="2"></textarea></label>
      <label class="field small"><span class="q-t">Does anyone else approve posts with you?</span><span class="q-h">Their email, or leave empty if it's just you.</span>
        <input name="approver" type="email" autocomplete="off" placeholder="name@company.com"></label>
      <div class="form-foot">
        <button class="btn btn-primary" type="submit" id="intake-send"><span>Send my answers</span></button>
        <p class="note" id="intake-msg" role="status" aria-live="polite"></p>
      </div>
    </form>
  </div>
</section>

<section class="sec" id="weeks">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Your two weeks</p>
      <h2 class="reveal">One hour a week from you. <em>The rest is on us.</em></h2>
      <p class="lede reveal">Counted from your onboarding call. Every step comes to your inbox from Abhinav, and approvals take about 10 minutes, in one link.</p>
    </div>
    <ol class="tl reveal">
      ${timeline.map((t) => `<li class="tl-row${t.you ? " you" : ""}${t.done ? " done" : ""}"><div class="tl-when"><b${t.off === null ? "" : ` data-off="${t.off}"`}>${esc(t.date)}</b>${t.off !== null ? `<span>Day ${t.off + 1}</span>` : ""}</div><div class="tl-rail"><i></i></div><div class="tl-what"><h3>${esc(t.title)}</h3><p>${esc(t.what)}</p></div></li>`).join("")}
    </ol>
  </div>
</section>

<section class="sec alt" id="good">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow reveal">Good to know</p><h2 class="reveal">${running || over ? "For every <em>recording.</em>" : "Before <em>your call.</em>"}</h2></div>
    <div class="good reveal">
      <div><h3>Recording setup</h3><p>A quiet room. A window or lamp in front of you, not behind. Phone or laptop at eye level, on a stack of books if needed. Earbuds with a mic help. That's all.</p></div>
      <div><h3>Your time</h3><p>One recording hour each week and about 10 minutes to approve. Everything else is async, by email.</p></div>
      <div><h3>Your money</h3><p>If you wouldn't post what we make, you get the full ${usd(PILOT.price)} back. On day 14 you decide whether to stay. Nothing is ever charged automatically.</p></div>
      <div><h3>Questions</h3><p>Reply to any email from Abhinav, or write to <a href="mailto:${ABHINAV}">${ABHINAV}</a>. You'll hear back the same day.</p></div>
    </div>
    <p class="bookmark reveal">This page is yours for the two weeks. The link is in your welcome email too.</p>
  </div>
</section>

<section class="sec tight" id="refund">
  <div class="wrap">
    <details class="refund">
      <summary>Want your refund instead?</summary>
      <form id="refund-form">
        <p>No hard feelings, and no questions you have to answer. Tell us why if you like: it helps.</p>
        <textarea name="reason" rows="3" placeholder="Optional"></textarea>
        <button class="btn btn-ghost btn-sm" type="submit">Ask for my refund</button>
        <p class="note" id="refund-msg" role="status" aria-live="polite"></p>
      </form>
    </details>
  </div>
</section>

<script>window.PILOT=${json(data)};</script>
<script>
(function () {
  var P = window.PILOT, store = window.localStorage, key = 'pilot:' + P.id;
  function remember(k, v) { try { store.setItem(key + ':' + k, v); } catch (e) {} }
  function recall(k) { try { return store.getItem(key + ':' + k); } catch (e) { return null; } }
  function post(path, body) {
    if (P.dev) return Promise.resolve({ ok: true });
    body.id = P.id;
    return fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: r.ok }; }); });
  }
  function fmt(iso) {
    try {
      var d = new Date(iso);
      return ': ' + d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) + ' at ' +
        d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) + ' your time';
    } catch (e) { return ''; }
  }

  var pill = document.getElementById('pill');
  function onScroll() { pill.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* step 1: booking */
  var booked = document.getElementById('booked'), calbox = document.getElementById('calbox');
  function showBooked(iso) {
    if (!booked) return;
    booked.hidden = false; if (calbox) calbox.hidden = true;
    document.getElementById('booked-when').textContent = iso ? fmt(iso) : '';
    var c = document.getElementById('chk-book'); if (c) c.classList.add('done');
    datesFrom(iso);
  }
  /* once the call is booked, every day of the two weeks gets its real date */
  function datesFrom(iso) {
    var d0 = new Date(iso); if (!iso || isNaN(d0)) return;
    d0.setHours(0, 0, 0, 0);
    document.querySelectorAll('[data-off]').forEach(function (e) {
      var x = new Date(d0); x.setDate(x.getDate() + (+e.getAttribute('data-off')));
      e.textContent = x.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' });
    });
  }
  var bookedAt = P.bookedAt || recall('booked');
  if (bookedAt) showBooked(bookedAt);
  else if (calbox) loadCal();

  function loadCal() {
    (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
    var dark = document.documentElement.getAttribute('data-theme') !== 'light';
    Cal("init", "pilot", { origin: "https://app.cal.com" });
    Cal.ns.pilot("inline", {
      elementOrSelector: "#cal-inline",
      calLink: P.calLink,
      config: { layout: "month_view", theme: dark ? "dark" : "light", name: P.name, email: P.email, "metadata[pilot]": P.id }
    });
    Cal.ns.pilot("ui", { theme: dark ? "dark" : "light", styles: { branding: { brandColor: "#c98a4b" } }, hideEventTypeDetails: false, layout: "month_view" });
    function done(e) {
      var d = (e && e.detail && e.detail.data) || {};
      var iso = d.startTime || d.date || (d.booking && d.booking.startTime) || '';
      remember('booked', iso || '1');
      showBooked(iso);
      post('/api/pilot/booked', { start: iso });
      booked.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    Cal.ns.pilot("on", { action: "bookingSuccessfulV2", callback: done });
    Cal.ns.pilot("on", { action: "bookingSuccessful", callback: done });
    Cal.ns.pilot("on", { action: "linkReady", callback: function () { var w = document.querySelector('.cal-wait'); if (w) w.remove(); } });
  }

  /* step 2: the questions */
  var form = document.getElementById('intake-form'), thanks = document.getElementById('intake-done');
  var saved = recall('intake');
  if (saved && form) {
    try { var v = JSON.parse(saved); Object.keys(v).forEach(function (k) { if (form.elements[k] && v[k]) form.elements[k].value = v[k]; }); } catch (e) {}
    if (!P.answered) { form.hidden = true; thanks.hidden = false; document.getElementById('chk-intake') && document.getElementById('chk-intake').classList.add('done'); }
  }
  document.getElementById('intake-edit').addEventListener('click', function () { thanks.hidden = true; form.hidden = false; form.elements.known_for.focus(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, msg = document.getElementById('intake-msg'), btn = document.getElementById('intake-send');
    if (!f.known_for.value.trim()) { msg.textContent = 'Just the first one, at least: what do you want to be known for?'; f.known_for.focus(); return; }
    var vals = { known_for: f.known_for.value, reach: f.reach.value, linkedin: f.linkedin.value, x: f.x.value, website: f.website.value, other: f.other.value, off_limits: f.off_limits.value, approver: f.approver.value };
    btn.setAttribute('aria-busy', 'true'); msg.textContent = 'Sending…';
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (err) {}
    post('/api/pilot/intake', { known_for: vals.known_for, reach: vals.reach, links: { linkedin: vals.linkedin, x: vals.x, website: vals.website, other: vals.other }, off_limits: vals.off_limits, approver: vals.approver, time_zone: tz })
      .then(function (r) {
        btn.removeAttribute('aria-busy');
        if (!r || !r.ok) throw new Error('save');
        remember('intake', JSON.stringify(vals));
        msg.textContent = ''; form.hidden = true; thanks.hidden = false;
        var c = document.getElementById('chk-intake'); if (c) c.classList.add('done');
        thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(function () {
        btn.removeAttribute('aria-busy');
        remember('intake', JSON.stringify(vals));
        msg.innerHTML = 'That didn\\'t go through. Try again, or email your answers to <a href="mailto:' + P.mail + '">' + P.mail + '</a>.';
      });
  });

  /* refund */
  document.getElementById('refund-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = document.getElementById('refund-msg'), reason = e.target.elements.reason.value;
    msg.textContent = 'Sending…';
    post('/api/pilot/refund', { reason: reason }).then(function (r) {
      if (r && r.ok) { msg.textContent = 'Got it. Abhinav will confirm by email within a day, and the $1,000 goes back to your card.'; e.target.querySelector('button').hidden = true; }
      else throw new Error('save');
    }).catch(function () {
      msg.innerHTML = 'Please email <a href="mailto:' + P.mail + '?subject=Refund">' + P.mail + '</a> with the word refund. It goes straight to Abhinav.';
    });
  });

  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () { els.forEach(function (e) { if (e.getBoundingClientRect().bottom < window.innerHeight) e.classList.add('in'); }); }, 600);
  } else { els.forEach(function (e) { e.classList.add('in'); }); }
})();
</script>`;

  return respond(page(first ? `${first}, you're in | unmuted.` : "You're in | unmuted.", body));
}

/* Additions to the plan-page look for this page. */
const EXTRA = `
  .navnote{font-size:14px;color:var(--mute);padding-right:8px}
  .hero.welcome{padding-top:168px;padding-bottom:72px}
  .hero.short{min-height:100vh;padding-top:184px}
  .okdot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--positive);margin-right:10px;vertical-align:middle;box-shadow:0 0 0 4px color-mix(in srgb,var(--positive) 18%,transparent)}
  .checklist{list-style:none;margin:34px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:12px}
  .checklist a{display:flex;align-items:center;gap:12px;padding:14px 20px 14px 16px;border-radius:999px;background:var(--card-a);box-shadow:inset 0 0 0 1px var(--line);color:var(--fg);text-decoration:none;font-size:16px;transition:box-shadow .2s var(--ease)}
  .checklist a:hover{box-shadow:inset 0 0 0 1px var(--line-strong)}
  .checklist i{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--line-strong);display:grid;place-items:center;flex:none}
  .checklist .done a{color:var(--fg-2)}
  .checklist .done span{text-decoration:line-through;text-decoration-color:var(--mute)}
  .checklist .done i{background:var(--positive);box-shadow:none}
  .checklist .done i::after{content:"✓";color:#0b0b0b;font:600 12px/1 Inter,sans-serif}
  .flag{margin-top:26px;padding:16px 20px;border-radius:16px;background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent-line);color:var(--fg-2);font-size:15.5px;line-height:1.55;max-width:62ch}
  .flag b{color:var(--fg);font-weight:500}
  .flag.soft{background:var(--card-a);box-shadow:inset 0 0 0 1px var(--line)}
  .terms a{color:inherit}
  .sec.tight{padding-top:56px;padding-bottom:56px}
  .today-card{padding:30px 32px;border-radius:24px;background:linear-gradient(180deg,var(--card-a),var(--card-b));box-shadow:inset 0 0 0 1px var(--accent-line)}
  .today-card h2{font-size:clamp(26px,3.4vw,36px);margin-top:10px}
  .today-card p{color:var(--fg-2);margin-top:10px;max-width:60ch;line-height:1.55}
  .today-card .next-up{font-size:15px;color:var(--mute)}
  .calbox{margin-top:36px}
  .cal-inline{min-height:640px;border-radius:24px;overflow:hidden;background:var(--card-a);box-shadow:inset 0 0 0 1px var(--line);position:relative}
  .cal-wait{position:absolute;inset:0;display:grid;place-items:center;color:var(--mute);font-size:15px}
  .cal-alt{margin-top:14px;text-align:center}
  .booked,.thanks{display:flex;gap:18px;align-items:flex-start;margin-top:36px;padding:26px 28px;border-radius:22px;background:var(--card-a);box-shadow:inset 0 0 0 1px var(--line)}
  .booked[hidden],.thanks[hidden],.calbox[hidden],.intake[hidden]{display:none}
  .booked>i,.thanks>i{flex:none;width:34px;height:34px;border-radius:50%;background:var(--positive);color:#0b0b0b;display:grid;place-items:center;font:600 16px/1 Inter,sans-serif;font-style:normal}
  .booked p,.thanks p{font-size:17px;line-height:1.5;color:var(--fg-2)}
  .booked b,.thanks b{color:var(--fg);font-weight:500}
  .thanks .tlink{margin-top:8px;background:none;border:0;padding:0;cursor:pointer;font:inherit;font-size:15px}
  .intake{margin-top:40px;display:grid;gap:28px;max-width:720px}
  .field{position:relative;display:flex;flex-direction:column;gap:6px;padding-left:30px;min-width:0}
  .q-n{position:absolute;left:0;top:-1px;font:italic 400 22px/1.1 'Instrument Serif',serif;color:var(--accent)}
  .q-t{font-size:18px;font-weight:500;color:var(--fg)}
  .q-h{font-size:14.5px;color:var(--mute);margin-bottom:6px}
  .intake textarea,.intake input{width:100%;font:400 16px/1.5 Inter,sans-serif;color:var(--fg);background:var(--card-a);border:0;border-radius:14px;padding:13px 16px;box-shadow:inset 0 0 0 1px var(--line);transition:box-shadow .2s var(--ease);resize:vertical}
  .intake textarea:focus,.intake input:focus{outline:none;box-shadow:inset 0 0 0 1.5px var(--accent-line)}
  .intake ::placeholder{color:var(--mute)}
  .links{display:grid;gap:10px;grid-template-columns:1fr 1fr}
  .links textarea{grid-column:1/-1}
  .form-foot{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding-left:30px}
  .form-foot .note a,.note a{color:var(--fg)}
  .tl-row.done .tl-what h3{color:var(--fg-2)}
  .tl-row.done .tl-rail i{background:var(--positive)}
  .good{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:36px}
  .good>div{padding:26px 28px;border-radius:22px;background:var(--card-a);box-shadow:inset 0 0 0 1px var(--line)}
  .good h3{font-size:18px;font-weight:500}
  .good p{margin-top:8px;color:var(--fg-2);line-height:1.55;font-size:15.5px}
  .good a{color:var(--fg)}
  .bookmark{margin-top:28px;color:var(--mute);font-size:15px;text-align:center}
  .refund{max-width:640px;margin:0 auto;text-align:center}
  .refund summary{cursor:pointer;color:var(--mute);font-size:15px;list-style:none}
  .refund summary::-webkit-details-marker{display:none}
  .refund summary:hover{color:var(--fg-2)}
  .refund form{margin-top:18px;display:grid;gap:12px;text-align:left}
  .refund p{color:var(--fg-2);font-size:15px;line-height:1.55}
  .refund textarea{width:100%;font:400 15px/1.5 Inter,sans-serif;color:var(--fg);background:var(--card-a);border:0;border-radius:14px;padding:12px 14px;box-shadow:inset 0 0 0 1px var(--line)}
  .refund .btn{justify-self:start}
  footer a{color:inherit}
  @media(max-width:639px){
    .hero.welcome{padding-top:124px;padding-bottom:48px}
    .checklist{flex-direction:column}
    .checklist a{width:100%}
    .cal-inline{min-height:560px;border-radius:18px}
    .links,.good{grid-template-columns:1fr}
    .field{padding-left:24px}
    .form-foot{padding-left:0}
    .form-foot .btn{width:100%;justify-content:center}
    .today-card{padding:24px}
  }
`;
