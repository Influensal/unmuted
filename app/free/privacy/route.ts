/* unmutedstudio.com/free/privacy: what happens to a name and email given for a free file.
   Covers the free files only. Keep it true: if emails start going out, or another company
   handles the data, change this page first. */
import { CSS } from "../[slug]/styles";

const HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Privacy for the free files | Unmuted</title>
<meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">
<script>try{if(localStorage.getItem('unmuted-theme')==='light')document.documentElement.dataset.theme='light'}catch{}</script>
<link rel="icon" href="/icon.svg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=Inter:wght@400;500&family=Instrument+Serif:ital@1&display=swap">
<style>${CSS}
.pv{max-width:44rem;padding-block:clamp(30px,6vw,70px) 110px}.pv h1{font-size:clamp(2.6rem,6vw,4.4rem)}.pv h2{font-size:1.5rem;line-height:1.15;margin:2.2rem 0 .5rem}</style></head><body>
<div class="w"><header><a class="logo" href="/">unmuted<b>.</b></a></header>
<main class="pv"><h1>Your name and email, <em>and what we do with them.</em></h1>
<h2>What do we save?</h2><p class="m">Your name, your email, which free file you opened and when. What you type into the blanks on a file stays in your browser. We never see it.</p>
<h2>What is it for?</h2><p class="m">To open the file for you, and to see which files people want. We may email you later about new free systems. Every one of those emails will say how to stop them. We don&rsquo;t sell your details.</p>
<h2>Who else handles it?</h2><p class="m">Supabase stores it and Vercel runs this website. The page&rsquo;s fonts load from Google.</p>
<h2>How long do we keep it?</h2><p class="m">Until you ask us to delete it.</p>
<h2>How do you see it or delete it?</h2><p class="m">Write to <a href="mailto:hello@unmutedstudio.com">hello@unmutedstudio.com</a>. We&rsquo;ll send you what we have, fix it or delete it.</p>
<h2>Who is responsible?</h2><p class="m">Abhinav at Unmuted Studio, at the same email.</p>
<p class="m" style="margin-top:2.6rem">Last updated December 24, 2026.</p></main></div></body></html>`;

export function GET() {
  return new Response(HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" } });
}
