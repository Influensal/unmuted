/* Updates the offer block and buttons on every /for/<slug> plan page
   (public/for/<slug>/index.html) from lib/offer.ts. Nothing else on a page
   changes: URLs, layout, posts, assets, noindex and the view tracker stay
   exactly as the prospecting agent wrote them.

     node scripts/update-plan-pages.ts          # update pages
     node scripts/update-plan-pages.ts --check  # report only, write nothing

   Safe to re-run. The first run swaps the agent template's original offer
   text for marked blocks (<!--offer:name--> ... <!--/offer:name-->); later
   runs re-render those blocks, so a change in lib/offer.ts reaches every
   page. New pages from the agent are picked up the same way.

   The pilot buttons link to /start, which public/t.js already records as a
   "book_click" (its detail field is the button text, e.g. "Start your
   pilot"), so tracking needs no change. */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import {
  PLAN, PILOT, FOUNDER_TIME, LINKS, CTA, CAPACITY_LINE, usd,
} from "../lib/offer.ts";

const DIR = join(import.meta.dirname, "..", "public", "for");
const CHECK = process.argv.includes("--check");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// plan pages go straight to the start (their tracker counts /start clicks)
const pilot = esc(LINKS.pilotStart);
const price = usd(PLAN.monthlyPrice);
const pilotPrice = usd(PILOT.price);

const COPY = {
  pilotPitch: `${pilotPrice} for a ${PILOT.weeks}-week pilot. If you wouldn't post what we make, you get it all back. If you stay, it comes off month one.`,
  time: `One recorded hour a week, plus a ${FOUNDER_TIME.approvalMinutes}-minute approval. Scripts arrive by ${FOUNDER_TIME.scriptsBy}. ${FOUNDER_TIME.async}`,
  cost: `${price} a month for ${PLAN.termDays} days, then month to month with ${PLAN.noticeDays} days' notice. No setup fee. You can start with a ${PILOT.weeks}-week pilot for ${pilotPrice}. If you wouldn't post what we make, you get it back. If you stay, it comes off month one.`,
  locked: `For ${PLAN.termDays} days, then it's month to month with ${PLAN.noticeDays} days' notice. You own everything we make, even if you stop.`,
  about: `You record one hour a week, on a kit we send you. We write, edit, post and reply on LinkedIn and X, in your voice. You approve each week in ${FOUNDER_TIME.approvalMinutes} minutes. Everything else is async.`,
};

const faq = (q: string, a: string) =>
  `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`;

/* each slot: how to find the agent template's original text, and what to put there */
type Slot = { name: string; original: RegExp; render: () => string };
const SLOTS: Slot[] = [
  {
    name: "nav",
    original: /<a class="btn btn-signal btn-sm" href="#book">Book a call<\/a>/,
    render: () => `<a class="btn btn-signal btn-sm" href="${pilot}">${CTA.pilotShort}</a>`,
  },
  {
    name: "pr-book",
    original: /<div class="pr-book card">[\s\S]*?Book a 20-min call →<\/a>\s*<\/div>/,
    render: () => `<div class="pr-book card">
        <div class="pr-book-copy">
          <b>Want your next two weeks made like this?</b>
          <span>${esc(COPY.pilotPitch)} Or <a href="#book">book a 20-min call</a> first.</span>
        </div>
        <a class="btn btn-signal btn-lg" href="${pilot}">${CTA.pilotShort} →</a>
      </div>`,
  },
  {
    name: "toc",
    original: /<li><a href="#book"><span class="mono-label">03<\/span>Pick a time to talk<\/a><\/li>/,
    render: () => `<li><a href="#book"><span class="mono-label">03</span>Start your pilot, or book a call</a></li>`,
  },
  {
    name: "book-copy",
    original: /<p class="status-note">20 minutes\.[\s\S]*?<p class="founding">[\s\S]*?<\/p>/,
    render: () => `<p class="status-note">Start with a ${PILOT.weeks}-week pilot for ${pilotPrice}. If you wouldn't post what we make, you get it all back. Or pick a time below for a 20-minute call first.</p>
          <p><a class="btn btn-signal btn-lg" href="${pilot}">${CTA.pilotShort} →</a></p>
          <p class="founding"><span class="dot"></span>${esc(CAPACITY_LINE)}</p>`,
  },
  {
    name: "about",
    original: /<p class="pr-note">You talk for one hour a week\.[\s\S]*?<\/p>/,
    render: () => `<p class="pr-note">${esc(COPY.about)}</p>`,
  },
  {
    name: "faq-time",
    original: /<details><summary>How much of my time does this take\?<\/summary><p>[\s\S]*?<\/p><\/details>/,
    render: () => faq("How much of my time does this take?", COPY.time),
  },
  {
    name: "faq-cost",
    original: /<details><summary>What does it cost\?<\/summary><p>[\s\S]*?<\/p><\/details>/,
    render: () => faq("What does it cost?", COPY.cost),
  },
  {
    name: "faq-locked",
    original: /<details><summary>Am I locked in\?<\/summary><p>[\s\S]*?<\/p><\/details>/,
    render: () => faq("Am I locked in?", COPY.locked),
  },
  {
    name: "sticky",
    original: /<a class="sticky-cta btn btn-signal" href="#book" id="sticky-cta">Book a 20-min call →<\/a>/,
    render: () => `<a class="sticky-cta btn btn-signal" href="${pilot}" id="sticky-cta">${CTA.pilotShort} →</a>`,
  },
];

/* plain one-off text swaps (no config facts inside, so no markers needed) */
const SWAPS: [RegExp, string][] = [
  [/>Pick a time, <span class="glow-word">/, '>Your next step, <span class="glow-word">'],
];

const marked = (name: string, html: string) => `<!--offer:${name}-->${html}<!--/offer:${name}-->`;

let updated = 0;
const skipped: string[] = [];
const partial: { slug: string; missing: string[] }[] = [];

for (const slug of readdirSync(DIR).sort()) {
  const file = join(DIR, slug, "index.html");
  if (!existsSync(file)) continue;
  const before = readFileSync(file, "utf8");
  let html = before;
  const missing: string[] = [];
  let touched = 0;

  for (const slot of SLOTS) {
    const block = new RegExp(`<!--offer:${slot.name}-->[\\s\\S]*?<!--/offer:${slot.name}-->`);
    if (block.test(html)) {
      html = html.replace(block, () => marked(slot.name, slot.render()));
      touched++;
    } else if (slot.original.test(html)) {
      html = html.replace(slot.original, () => marked(slot.name, slot.render()));
      touched++;
    } else {
      missing.push(slot.name);
    }
  }
  if (touched === 0) {
    // a page from a different template, with no offer block to update
    skipped.push(slug);
    continue;
  }
  for (const [from, to] of SWAPS) html = html.replace(from, to);
  if (missing.length) partial.push({ slug, missing });
  if (html !== before) {
    updated++;
    if (!CHECK) writeFileSync(file, html);
  }
}

console.log(`${CHECK ? "[check] would update" : "updated"} ${updated} page(s)`);
if (skipped.length) console.log(`no offer block (left untouched): ${skipped.join(", ")}`);
if (partial.length) {
  console.log("pages missing some slots (review these by hand):");
  for (const p of partial) console.log(`  ${p.slug}: ${p.missing.join(", ")}`);
}
