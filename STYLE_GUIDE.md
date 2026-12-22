# Unmuted Studio — Style Guide

> **Status (2026-12-12): rolled out site-wide.** The tokens and shared classes below now live in `app/globals.css` (`:root` / `[data-theme="light"]`), fonts load through `next/font` in `app/layout.tsx`, and the reusable pieces are in `components/premium.tsx` (Waveform, Eyebrow, H2, Shot, Section), `components/Chevron.tsx` and `components/RevealFX.tsx`. The old orange look and `DESIGN_SYSTEM.md` are retired. The old class names (`font-display`, `mono-label`, `glow-word`, `btn-signal`, `card-surface`) still exist but now render in this style.


The visual language for unmutedstudio.com, chosen 11 Dec 2026. It replaces the orange-glow look described in `DESIGN_SYSTEM.md`. Where the two disagree, this file wins.

The sample page (`app/preview`) was removed once the style shipped; the live homepage (`app/page.tsx`) and `components/premium.tsx` are now the reference. If this guide and that file ever drift, the file wins; fix the guide.

---

## 1. The idea in one paragraph

Quiet, cinematic, expensive. Near-black (or warm paper) with off-white type, one warm metallic accent, and one signature visual: **a sound wave drawn in fine lines**, the literal image of being heard. Headlines are tight sans with **one italic serif phrase** each. Proof is shown big and calm. Nothing glows, pulses or shouts except a single tiny live dot. Every section has room to breathe.

**Reference points:** atomikgrowth.com (cinematic dark, light-streak art, white pill buttons, big airy logo grid) and heygradon.com (restraint, fine line art, two big numbers under the headline).

### The rules that make it work

1. **One accent, used sparingly.** Gold (dark) or bronze (light). The brand orange `#E8641F` survives only as the dot in the wordmark and the "You" tags.
2. **One signature visual, used twice.** The waveform sits under the hero and behind the closing line. Nowhere else.
3. **Every heading = sans statement + italic serif turn.** "Be known by *Demo Day.*" / "Two steps need you. *We do the rest.*"
4. **Fine lines, not boxes.** Hairlines (`--line`) separate things. Cards are barely-there gradients with a 1px inset line.
5. **Real proof only.** Real screenshots, real video, real logos with names under them. Never mock dashboards or invented numbers.
6. **Wide and airy.** 1200px content width, 96–144px above and below each section. When in doubt, add space, not elements.
7. **Motion is slow and soft.** 1s eases, blur-to-sharp reveals, a 9s breathing wave. Nothing bounces.

---

## 2. Colour

All colour comes from CSS variables on `.up-root`. Light mode swaps the values with `data-mode="light"`. Never hard-code a colour in a component; use a variable.

### Dark (default)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0A0A09` | page background |
| `--bg-2` | `#0F0E0C` | slightly raised background |
| `--fg` | `#EDEAE3` | all primary text, light buttons |
| `--mute` | `#8C8981` | body copy, captions, secondary text |
| `--line` | `rgba(237,234,227,.08)` | every hairline and card edge |
| `--line-strong` | `rgba(237,234,227,.18)` | eyebrow rule, chip divider |
| `--accent` | `#E9A464` | gold: ticks, numbers, "The plan" label |
| `--accent-soft` | `rgba(233,164,100,.10)` | accent tints (pill and badge fills) |
| `--accent-line` | `rgba(233,164,100,.22)` | accent borders |
| `--metal` | `#F4D3A6` | the highlight in the shimmering serif |
| `--w1 / --w2 / --w3` | `#B8743A / #E9A464 / #F4D3A6` | waveform gradient (edge / mid / peak) |
| `--panel` | `#F2EFE8` | the cream logo-wall panel |
| `--plan-a / --plan-b` | `#17130F / #0E0D0B` | plan card fill (top / bottom) |
| `--close` | `#0F0E0C` | closing CTA panel |
| `--glow` | `rgba(233,164,100,.10)` | soft warm glow behind hero and pricing |
| `--dot` | `#E8641F` | wordmark dot only |

### Light

| Token | Value |
|---|---|
| `--bg` | `#F4F1EA` (warm paper) |
| `--fg` | `#151412` |
| `--mute` | `#6F6B63` |
| `--line` | `rgba(21,20,18,.09)` |
| `--line-strong` | `rgba(21,20,18,.2)` |
| `--accent` | `#A8612A` (bronze) |
| `--metal` | `#B5682B` |
| `--w1 / --w2 / --w3` | `#C69466 / #A8682F / #6E4520` (darkest at the peak) |
| `--panel` | `#FFFFFF` |
| `--plan-a / --plan-b` | `#FFFDF8 / #F7F2E8` |
| `--close` | `#ECE7DD` |
| buttons | black pills: `--btn-bg #151412`, `--btn-fg #F4F1EA` |
| cards | white-ish fill plus a soft shadow (`--card-shadow`) |

The full variable set for both modes is in section 11. Mode changes animate: `transition: background-color .6s ease, color .6s ease`.

### Status green

`#3FBF7F` is used only for the live dot in the hero chip ("Start any day"). Never anywhere else.

---

## 3. Typography

Three faces, each with one job.

| Face | Job | Settings |
|---|---|---|
| **Inter Tight** 500 | every headline, prices, stats, the wordmark | `letter-spacing: -0.04em` (wordmark `-0.05em`) |
| **Instrument Serif** italic 400 | the one "turn" phrase in each heading; step numbers; big monthly figures; eyebrow numbers | `letter-spacing: -0.01em` |
| **Inter** 400/500 | body copy, buttons, nav, captions | default tracking |

```css
.up-display { font-family:"Inter Tight", var(--font-inter), sans-serif; font-weight:500; letter-spacing:-0.04em; }
.up-serif   { font-family:"Instrument Serif", Georgia, serif; font-style:italic; font-weight:400; letter-spacing:-0.01em; }
```

### Scale

| Element | Size | Line height |
|---|---|---|
| Hero H1 | `clamp(3.1rem, 8.4vw, 6.9rem)` | 0.97 |
| Hero serif line | `1.08em` of the H1 | — |
| Closing H2 | `clamp(2.6rem, 6.4vw, 5.4rem)` | 1 |
| Section H2 | `clamp(2.2rem, 4.6vw, 3.6rem)` | 1.02 |
| Price | `3.6rem` → `4.4rem` at sm | 1 |
| Hero stats | `1.9rem` → `2.9rem` at sm | 1 |
| Monthly figures (serif) | `2.4rem` → `3rem` at sm | 1 |
| Card title (H3) | `1.5rem`–`1.8rem` | 1.1 |
| Hero sub-line | `1.08rem` → `1.2rem` at sm, `--mute` | relaxed |
| Body | `0.95rem`–`1rem`, `--mute` | relaxed |
| Caption / eyebrow | `0.8rem`–`0.9rem`, `--mute` | — |

### Heading pattern

Sans statement, then the serif turn. Use a `<br />` when the break matters, otherwise let `text-balance` handle it.

```tsx
const em = (s: string) => <em className="up-serif">{s}</em>;

<H2>A two-time YC founder, {em("in his own words.")}</H2>
<H2>Two steps need you.<br />{em("We do the rest.")}</H2>
```

The hero's serif phrase (and the close's "Use it.") also gets `.up-metal`, the slow shimmer. Only those two.

### Eyebrow

Serif number in accent, a 32px rule, then the label. Sections are numbered 01–07 in page order.

```tsx
<p className="flex items-center gap-3 text-[0.8rem] font-medium" style={{ color: "var(--mute)" }}>
  <span className="up-serif text-[1.05rem]" style={{ color: "var(--accent)" }}>03</span>
  <span className="h-px w-8" style={{ background: "var(--line-strong)" }} />
  How your week works
</p>
```

No uppercase mono labels. No glowing words.

---

## 4. The signature: the waveform

64 fine lines (48 in the close) tracing a sound wave whose amplitude peaks just right of centre. Drawn in SVG, stroked with the `--w1/--w2/--w3` gradient, masked to a soft radial so it melts into the background, and breathing slowly.

```tsx
function Waveform({ id, lines = 64, height = 560 }: { id: string; lines?: number; height?: number }) {
  const W = 1600;
  const cy = height / 2;
  const paths: { d: string; o: number }[] = [];
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    const offset = (t - 0.5) * 70;
    const phase = t * Math.PI * 2.4;
    const freq = 0.0085 + 0.0018 * Math.sin(t * 5);
    let d = "";
    for (let x = 0; x <= W; x += 10) {
      const env = Math.exp(-Math.pow((x - W * 0.52) / 430, 2));
      const amp = (40 + 150 * env) * (0.55 + 0.45 * Math.sin(t * Math.PI));
      const y = cy + offset * (1 - env * 0.6) + amp * Math.sin(x * freq + phase) * env;
      d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
    }
    paths.push({ d, o: 0.12 + 0.5 * Math.sin(t * Math.PI) });
  }
  return (
    <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="xMidYMid slice" className="up-wave absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1">
          <stop offset="0" style={{ stopColor: "var(--w1)", stopOpacity: 0 }} />
          <stop offset="0.35" style={{ stopColor: "var(--w2)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--w3)" }} />
          <stop offset="0.75" style={{ stopColor: "var(--w2)" }} />
          <stop offset="1" style={{ stopColor: "var(--w1)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill="none" stroke={`url(#${id}-g)`} strokeWidth="0.7" strokeOpacity={p.o} />
      ))}
    </svg>
  );
}
```

```css
.up-wave { opacity:var(--wave-op); animation:up-breathe 9s ease-in-out infinite; transform-origin:50% 50%; }
@keyframes up-breathe { 0%,100% { transform:scaleY(1) translateX(0); } 50% { transform:scaleY(1.08) translateX(-1.2%); } }
```

### Placement rules

- **Hero:** a horizon *under* everything. Container `absolute inset-x-0 -bottom-[210px] h-[520px] sm:-bottom-[250px] sm:h-[600px]`, mask `radial-gradient(60% 60% at 50% 50%, #000 30%, transparent 75%)`. Add a 160px fade to `--bg` at the bottom of the hero so the wave never ends in a hard line. **It must never sit behind text or buttons.**
- **Close:** behind the headline, masked `radial-gradient(55% 70% at 50% 55%, #000 25%, transparent 80%)`, with a dark (or paper) scrim behind the text: `radial-gradient(34% 30% at 50% 50%, var(--scrim-a), var(--scrim-b) 55%, transparent 100%)`.
- Each instance needs a unique `id` (the gradient id).
- Nowhere else. Two appearances make it a signature; five would make it wallpaper.

---

## 5. Layout and spacing

| Thing | Value |
|---|---|
| Content width | `max-w-[1200px]`, centred, `px-5` gutters |
| Full-bleed panels (logo wall, close) | `max-w-[1240px]` inside `px-3 sm:px-5` |
| Heading block width | `max-w-[720px]`–`[760px]` |
| Section padding | `py-24 sm:py-36` (96 / 144px); `py-20 sm:py-32` on inner pages. Sections that follow a heavy one use `pb-` only |
| Heading → content | `mt-14`–`mt-16` |
| Card gap | `gap-5 lg:gap-6` |
| Hero | `pt-36 sm:pt-44`, `pb-56 sm:pb-72` (room for the wave) |
| Radii | panels and cards `28px`; inner media `22px` / `18px`; small cards `22px`; pills `999px` |
| Section dividers | `box-shadow: inset 0 1px 0 var(--line)` on the section, never a border |
| Hero rails | dashed 1px verticals at the content edges (`.up-rail`), `lg` and up only |

**Width rule:** in a row of cards, all cards share the widest card's width. Wider beats thinner; the negative space is the premium.

**Direction rule:** side by side where comparing helps (plan vs pilot, video vs messages, the four week steps, the screenshot grid). Stacked where reading order matters (monthly list, FAQ). Never a whole page of one or the other.

---

## 6. Components

### Buttons

Pills only. One primary per view.

```css
.up-btn { position:relative; overflow:hidden; display:inline-flex; align-items:center; gap:.5rem; border-radius:999px; font-weight:500;
  transition:transform .35s cubic-bezier(.2,.7,.3,1), background .3s, box-shadow .3s; }
.up-btn:hover { transform:translateY(-1px); }
.up-btn:hover .up-chev { transform:translateX(2px); }

/* primary: off-white in dark, black in light */
.up-btn-light { background:var(--btn-bg); color:var(--btn-fg);
  box-shadow:0 1px 0 rgba(255,255,255,.25) inset, 0 10px 30px -8px rgba(0,0,0,.35); }
/* hover: a soft light sweep across the button */
.up-btn-light::after { content:""; position:absolute; inset:0;
  background:linear-gradient(105deg, transparent 35%, rgba(255,255,255,.45) 50%, transparent 65%);
  transform:translateX(-120%); transition:transform .8s cubic-bezier(.2,.7,.3,1); }
.up-btn-light:hover::after { transform:translateX(120%); }

/* secondary: frosted */
.up-btn-ghost { background:var(--ghost); color:var(--fg); box-shadow:inset 0 0 0 1px var(--ghost-line); backdrop-filter:blur(10px); }
```

Sizes: nav `px-4 py-2.5 text-[0.9rem]`; hero/close `px-6 py-3.5`; full-width card button `px-6 py-4 justify-center`. Primary buttons end with the chevron (16px viewBox, 1.6 stroke, round caps).

### Nav

Floating frosted pill, fixed `top-4`. Wordmark left, four anchor links centre (`--mute` → `--fg` on hover), then the light/dark toggle (40px ghost circle, rotates 18° on hover) and the primary button.

```tsx
style={{ background: "var(--nav)", backdropFilter: "blur(18px) saturate(1.4)", boxShadow: "inset 0 0 0 1px var(--line)" }}
```

### Wordmark

`unmuted` in Inter Tight 600, `letter-spacing:-0.05em`, followed by an orange `.` in `--dot`. Lowercase always. In running text the company is "Unmuted Studio".

### Hero chip

Frosted pill above the H1: YC mark (20px circle), "For YC founders" in `--fg`, a 12px divider, the live green dot, then "Start any day" and a chevron. Only ever state true, current facts here.

### Cards

```css
.up-card { background:linear-gradient(180deg, var(--card-a), var(--card-b));
  box-shadow:inset 0 0 0 1px var(--line), var(--card-shadow); }
.up-lift:hover { transform:translateY(-3px); }
```

**Media frame:** card with `p-2.5`, media inside at radius 22px, caption below in `--mute` at `0.88rem`. Used for the video, the screenshots and the reels.

### Screenshot cards

Real screenshots, always. Each sits centred on a soft stage, at no more than its natural width (`maxWidth: <image width>`), with a deep shadow so it floats.

```css
.up-stage { background:var(--stage); }   /* radial: light from the top */
.up-shot  { box-shadow:var(--shot-shadow); }
```

Caption names the sender and channel: "Nour, Vendo (YC S26)", "Nate Curtiss, on Slack", or "Founder, by text" when unnamed.

### Logo wall

A contrasting panel (cream in dark, white in light), radius 28px, a 3×2 grid (2 columns on phones) of hairline cells. Each cell: logo at 32–36px high in greyscale at 75% opacity, the company **name** under it, and an optional "Case study" tag pill. Hover restores colour and scales 1.05. Header: "Trusted by founders from YC S26 and F26".

### Hero stats

Two to three big numbers in a row, separated by `inset 1px 0 0 var(--line)`, Inter Tight, labels in `--mute` below. Only facts from `lib/offer.ts`.

### Week steps

One rounded card split into four cells by hairlines. Each cell: serif number (`01`) top-left, a "You" (orange tint) or "Us" (ghost) tag top-right, then 56px of air, then the when-line, title and one short line. **Top-aligned**, never pushed to the bottom.

### Monthly list

Two columns: sticky heading left, list right. Each row: big serif figure (turns `--accent` on hover), then label and detail, rows split by a bottom hairline. Capitalise the first letter of labels (`first-letter:uppercase`).

### Plan card

The one place with a moving border: a 1px conic gradient that slowly travels round the card.

```css
.up-plan { position:relative; border-radius:28px; padding:1px;
  background:conic-gradient(from var(--a), var(--accent-line), var(--accent) 12%, var(--accent-line) 25%, var(--line) 50%, var(--accent-line) 75%, var(--accent-line));
  animation:up-spin 10s linear infinite; }
@property --a { syntax:"<angle>"; initial-value:0deg; inherits:false; }
@keyframes up-spin { to { --a:360deg; } }
.up-plan > article { border-radius:27px; height:100%;
  background:radial-gradient(120% 80% at 50% 0%, var(--accent-soft), transparent 60%), linear-gradient(180deg, var(--plan-a), var(--plan-b)); }
```

Inside: "The plan" label in accent with a term pill on the right, plan name, big price, terms line, a hairline, then a two-column tick list (accent ✓). The pilot card sits beside it as a plain card, same height, with its button pinned to the bottom (`flex-1` spacer).

### Guarantees

Two cards side by side, each with a 32px round accent badge holding a check, then the name (medium) and one line (`--mute`).

### FAQ

Two columns: heading and "Every question" link left, accordion right. Native `<details>`. Rows split by hairlines, question in `1.1rem` medium, a 32px round "+" that rotates 45° when open. First item open by default. Answer first, in `--mute`.

### Closing panel

Rounded panel (`--close`) with the waveform, the scrim, and "Demo Day is coming. *Be known first.*" (with shimmer), the start line, the Demo Day line, then primary + ghost buttons.

### Footer

A slim row ("Unmuted Studio · content for YC founders" left, links right), then a giant faded `unmuted.` wordmark bleeding off the bottom of the page:

```css
.up-wordmark { font-size:clamp(5rem, 21.5vw, 20rem); line-height:.78; letter-spacing:-0.065em;
  background:linear-gradient(180deg, var(--wm), transparent 92%);
  -webkit-background-clip:text; background-clip:text; color:transparent; user-select:none; }
```

---

## 7. Texture and light

- **Film grain** over the whole page: fixed, `pointer-events:none`, SVG fractal noise, `mix-blend-mode:overlay`, opacity `.055` dark / `.04` light.
- **Top light:** `radial-gradient(70% 50% at 50% 0%, var(--top-light), transparent 70%)` at the top of the hero.
- **Warm glow:** a blurred `radial-gradient(closest-side, var(--glow), transparent)` behind the hero copy and behind the pricing cards. Two places only.
- **Shimmer:** `.up-metal` sweeps `--metal` across the serif text every 9s. Hero phrase and closing phrase only.

```css
.up-metal { background:linear-gradient(100deg, var(--fg) 25%, var(--metal) 50%, var(--fg) 75%); background-size:220% 100%;
  -webkit-background-clip:text; background-clip:text; color:transparent; animation:up-shine 9s ease-in-out infinite; padding-right:.06em; }
@keyframes up-shine { 0%,100% { background-position:100% 0; } 50% { background-position:0 0; } }
```

---

## 8. Motion

One easing curve everywhere: `cubic-bezier(.2,.7,.3,1)`.

| Motion | Spec |
|---|---|
| Hero load | each element rises 18px over 0.6s, staggered by 0.4 × `--d` (`.up-rise`). It never starts hidden or blurred, so the headline is readable from the first frame |
| Scroll reveal | anything with `data-reveal` rises 22px out of a 6px blur over 1s when 8% into view; lists stagger 70–120ms per item |
| Hover lift | cards −3px, buttons −1px, chevron +2px |
| Reel hover | image scales to 1.05 over 1.2s |
| Mode switch | colours cross-fade over .6s |
| Ambient | wave breathes (9s), shimmer sweeps (9s), plan border travels (10s), live dot pings (2.4s) |

Reveal is added by JavaScript (`.fx-ready` on the root), so content is never hidden if scripts fail. Everything ambient stops under `prefers-reduced-motion: reduce`, and reveals are skipped entirely.

```css
.up-root.fx-ready [data-reveal] { opacity:0; transform:translateY(22px); filter:blur(6px);
  transition:opacity 1s cubic-bezier(.2,.7,.3,1), transform 1s cubic-bezier(.2,.7,.3,1), filter 1s cubic-bezier(.2,.7,.3,1);
  transition-delay:var(--d, 0ms); }
.up-root.fx-ready [data-reveal].is-in { opacity:1; transform:none; filter:none; }
```

---

## 9. Light / dark

- Dark is the default. The choice is saved in `localStorage` and restored by a tiny inline script **before first paint**, so there is no flash.
- The toggle lives in the nav. Its icon follows the root's `data-mode` through CSS (no React state).
- Light mode is not "dark inverted". It has its own warmer, darker wave (darkest at the peak), black buttons, white cards with soft shadows, and a white logo panel.
- Screenshots of dark chat apps stay as they are in both modes; they sit on the stage and read as objects.

---

## 10. Copy and content

- Same voice rules as before: short words, sentences under ~20 words, answer first, numbers instead of adjectives, no em dashes.
- Every heading carries one serif turn. Keep the turn short (2–5 words).
- All offer facts come from `lib/offer.ts`. Never type a price, term or count into a component.
- Proof is real or it doesn't ship: real screenshots, the real video, logos of real clients and backers. No mock dashboards, no invented metrics, no "as seen in" for places that didn't feature us.
- "Unmuted Studio" in text, lowercase `unmuted.` only as the logo.

### Don't

- Orange glows, orange washes, glowing words, pulsing badges (apart from the one live dot).
- Mono-font labels or numbers.
- Borders as decoration. Use the inset hairline.
- The waveform behind text.
- Narrow cards next to wide ones in the same row.
- More than one primary button in a view.
- Any second accent colour.

---

## 11. Full token block (copy this)

```css
.up-root {
  --bg:#0A0A09; --bg-2:#0F0E0C; --fg:#EDEAE3; --mute:#8C8981;
  --line:rgba(237,234,227,.08); --line-strong:rgba(237,234,227,.18);
  --card-a:rgba(237,234,227,.045); --card-b:rgba(237,234,227,.015); --card-shadow:0 0 0 0 transparent;
  --btn-bg:#EDEAE3; --btn-fg:#0A0A09; --ghost:rgba(237,234,227,.06); --ghost-line:rgba(237,234,227,.1);
  --nav:rgba(14,14,13,.62);
  --panel:#F2EFE8; --panel-fg:#0A0A09; --panel-mute:#6E6B64; --panel-line:rgba(10,10,9,.07); --panel-tag:rgba(10,10,9,.06);
  --accent:#E9A464; --accent-soft:rgba(233,164,100,.10); --accent-line:rgba(233,164,100,.22);
  --metal:#F4D3A6; --w1:#B8743A; --w2:#E9A464; --w3:#F4D3A6; --wave-op:1;
  --stage:radial-gradient(100% 120% at 50% 0%, rgba(237,234,227,.05), rgba(0,0,0,.25));
  --shot-shadow:0 24px 60px rgba(0,0,0,.5);
  --you-bg:rgba(232,100,31,.12); --you-fg:#F0A472;
  --scrim-a:rgba(15,14,12,.92); --scrim-b:rgba(15,14,12,.6);
  --plan-a:#17130F; --plan-b:#0E0D0B; --close:#0F0E0C;
  --glow:rgba(233,164,100,.10); --top-light:rgba(237,234,227,.05);
  --wm:rgba(237,234,227,.13); --grain:.055; --dot:#E8641F;
}
.up-root[data-mode="light"] {
  --bg:#F4F1EA; --bg-2:#EDE9E0; --fg:#151412; --mute:#6F6B63;
  --line:rgba(21,20,18,.09); --line-strong:rgba(21,20,18,.2);
  --card-a:rgba(255,255,255,.85); --card-b:rgba(255,255,255,.55);
  --card-shadow:0 1px 2px rgba(40,30,20,.04), 0 18px 50px -20px rgba(40,30,20,.12);
  --btn-bg:#151412; --btn-fg:#F4F1EA; --ghost:rgba(21,20,18,.05); --ghost-line:rgba(21,20,18,.1);
  --nav:rgba(248,246,241,.72);
  --panel:#FFFFFF; --panel-fg:#151412; --panel-mute:#77736B; --panel-line:rgba(21,20,18,.07); --panel-tag:rgba(21,20,18,.05);
  --accent:#A8612A; --accent-soft:rgba(168,97,42,.07); --accent-line:rgba(168,97,42,.28);
  --metal:#B5682B; --w1:#C69466; --w2:#A8682F; --w3:#6E4520; --wave-op:.85;
  --stage:radial-gradient(100% 120% at 50% 0%, #FFFFFF, #EFEBE3);
  --shot-shadow:0 20px 50px -12px rgba(40,30,20,.28);
  --you-bg:rgba(232,100,31,.1); --you-fg:#B5501A;
  --scrim-a:rgba(236,232,224,.94); --scrim-b:rgba(236,232,224,.65);
  --plan-a:#FFFDF8; --plan-b:#F7F2E8; --close:#ECE7DD;
  --glow:rgba(201,140,80,.16); --top-light:rgba(255,255,255,.7);
  --wm:rgba(21,20,18,.09); --grain:.04; --dot:#E8641F;
}
```

---

## 12. Rolling it into the real site

The sample cuts corners that the real build must not:

1. **Fonts:** load Inter Tight and Instrument Serif with `next/font/google` in `app/layout.tsx`, not a Google Fonts `<link>`. The Turbopack dev server fails on new `next/font` families, so check the dev server, and keep production builds on webpack (`next build --webpack`).
2. **Tokens:** move the variable block into `app/globals.css` on `:root` / `[data-theme="light"]`, replacing the old orange tokens, and hook the existing theme toggle to it.
3. **Images:** swap plain `<img>` tags for `next/image` where sizes are known.
4. **Components:** lift the inline pieces (`Waveform`, `Eyebrow`, `H2`, `Shot`, buttons, plan card) into `components/`, so every page shares them.
5. **Inner pages** (`/pricing`, `/pilot`, `/how-it-works`, `/yc`, guides, comparisons) adopt the same tokens, type and spacing. The waveform stays on the homepage hero and close only.
6. **Keep** the `/for/` plan pages' URLs, layout and noindex untouched, and keep `lib/offer.ts` as the only home for offer facts.
