/* unmutedstudio.com/free/<slug>: one free file. Name and email, saved, then the file opens on
   the same page. No email is sent.

   A whole HTML document of its own, like /plan/<slug>, from the page Abhinav approved.
   It shows only files approved in the agent's dashboard, read fresh on every visit. The
   file itself isn't in the page until the form is sent. */
import { openPage } from "../../api/free/store";
import { CSS } from "./styles";
import { JS } from "./client";

export const dynamic = "force-dynamic";

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const HEADERS = { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "private, no-store" };
const TOP = `<div class="w"><header><a class="logo" href="/">unmuted<b>.</b></a><button class="tg" type="button" aria-label="Switch light and dark"><svg width="17" height="17" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.8a6.2 6.2 0 0 1 0 12.4z" fill="currentColor"/></svg></button></header>`;

const shell = (title: string, body: string, slug = "") => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${esc(title)} | Unmuted</title>
<meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">
<script>try{if(localStorage.getItem('unmuted-theme')==='light')document.documentElement.dataset.theme='light'}catch{}</script>
<link rel="icon" href="/icon.svg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=Inter:wght@400;500&family=Instrument+Serif:ital@1&display=swap">
<style>${CSS}</style></head><body data-slug="${esc(slug)}">${body}</body></html>`;

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = await openPage(slug);
  if (!o || o === "down") {
    const [h, p] = o === "down" ? ["Give it a minute.", "The file didn't load. Please try again."] : ["Nothing here.", "That file isn't here any more."];
    return new Response(shell(h, `<div class="hero only">${TOP}</div><div class="w mid"><h1>${h}</h1><p class="m sub">${p}</p></div></div>`), { status: o === "down" ? 503 : 404, headers: HEADERS });
  }
  const body = `
<div id="gate"><div class="hero">${TOP}</div>
<div class="w mid">
<h1>${esc(o.h1)}<br><em class="metal">${esc(o.em)}</em></h1>
<p class="m sub">${esc(o.sub)}</p>
<form id="f" novalidate>
<div class="bar"><label><span>Your name</span><input id="name" name="name" autocomplete="given-name" maxlength="80" aria-describedby="err"></label><label><span>Your email</span><input id="email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" aria-describedby="err"></label>
<button class="btn" id="go">${esc(o.button)} <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button></div>
<div class="hp" aria-hidden="true"><label>Website<input id="website" name="website" tabindex="-1" autocomplete="off"></label></div>
<p class="e" id="err" role="alert" hidden></p>
<p class="m fine">Free. We may email you about new systems later. <a href="/free/privacy">Privacy</a></p>
</form></div>
<div class="wave" data-wave="64" aria-hidden="true"></div></div></div>
<main id="file" hidden>${TOP}
<div class="intro"><h1 id="hi" tabindex="-1" style="outline:0">It&rsquo;s yours, <em id="who"></em></h1><div id="ask"></div></div>
<div id="steps"></div><div id="more"></div></div></main>
<footer id="foot" hidden><div class="w fr m"><span>Made by Abhinav at <a href="/">Unmuted Studio</a>, the content team for YC founders.</span><a href="/free/privacy">Privacy</a></div><div class="wm" aria-hidden="true">unmuted.</div></footer>
<noscript><p style="padding:20px;text-align:center">This page needs JavaScript to open the file.</p></noscript>
<script>${JS}</script>`;
  return new Response(shell(`${o.h1} ${o.em}`, body, slug), { headers: HEADERS });
}
