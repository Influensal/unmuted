# unmuted. — design system & strategy

This is the single source of truth for how this site looks, moves, and reads.
Every value below is copied directly from the live codebase (`app/globals.css`
unless noted) — nothing here is reconstructed from memory, so it's safe to
paste straight into a new project.

---

## 1. Philosophy (read this first)

- **Solids and glows, never outlines.** The one hard rule stated at the top of
  `globals.css`: no borders anywhere in the UI. Depth comes from layered
  gradients, soft shadows, and orange glow, not 1px strokes. The only
  exception is the keyboard focus ring (accessibility, not decoration — see
  §10).
- **Dark by default, theme-flippable.** Every color is a CSS custom property
  on `:root`. `[data-theme="light"]` overrides the same variable names with
  light-theme values. Components never hardcode a light/dark fork — they
  just consume the variable, and it flips underneath them.
- **One easing curve, everywhere.** `cubic-bezier(0.21, 0.6, 0.35, 1)` is the
  house curve — a fast-start, soft-landing ease used for scroll reveals,
  hover states, page transitions, and count-up numbers. Thirteen separate
  usages across the codebase, always the same four numbers. Don't invent a
  second curve.
- **No AnimatePresence, ever.** Every dismissible UI (nav overlay, old
  lightboxes) uses manual CSS-transition state machines with `setTimeout`
  exit delays instead of Framer Motion's `AnimatePresence`. This was a
  deliberate, repeated choice across the project — exit animations under
  React canary were unreliable with it. If you need an exit transition,
  build it with `useState` + a delayed unmount + CSS `transition`, not
  `AnimatePresence`.
- **Respect `prefers-reduced-motion` everywhere motion is added.** Every
  animated component checks `useReducedMotion()` (Framer) or the
  `@media (prefers-reduced-motion: reduce)` block in CSS. Reduced-motion
  users get the end-state instantly, never a frozen mid-animation frame.

---

## 2. Color

All colors live in `app/globals.css` as CSS custom properties, re-exposed to
Tailwind via `@theme`. **Never hardcode a hex value in a component** — always
reference the Tailwind class (`text-paper`, `bg-ink`) or the CSS variable
(`var(--signal)`) so the light/dark flip keeps working.

### Dark theme (`:root`, default)

```css
--ground: #101113;   /* page background */
--deep:   #0b0c0d;    /* footer / darkest surface */
--surface: #17181b;   /* raised card surface base */

--text-hi:    #f4f4f2;  /* headlines, primary text */
--text-mid:   #b9bcc1;  /* body copy */
--text-low:   #7d828a;  /* de-emphasized / secondary */
--text-quiet: #7a7f87;  /* mono-label timestamps, copyright line — quietest tier */

--signal:   #e85d11;  /* brand orange — CTAs, accents, links */
--positive: #43a56c;  /* "good news" green — checkmarks, positive metrics */
```

### Light theme (`[data-theme="light"]`)

```css
--ground: #f4f4f2;
--deep:   #ececea;
--surface: #ffffff;

--text-hi:    #101113;
--text-mid:   #3f4348;
--text-low:   #646870;  /* darkened from dark-theme's hex — that value only hit 3.51:1 here */
--text-quiet: #5a5f66;  /* dark theme's steel value carries over — already 5.85:1 here */

--signal:   #a8460a;  /* darker than dark-theme's orange — clears 4.5:1 as text on light ground */
--positive: #237046;  /* same reasoning */
```

**Why signal/positive differ per theme:** the dark-theme hex values fail
WCAG AA (4.5:1) as plain text against the light ground (measured 3.18:1 and
2.79:1). Same hue, deepened until each cleared 4.5:1 in every context they're
used as text, including inside translucent-orange badge backgrounds. This is
the pattern to copy for any accent color: **check contrast per theme
independently, don't assume one hex works in both.**

### Tailwind color tokens (`@theme` block — use these class names)

```css
--color-ink:        var(--ground);
--color-void:       var(--deep);
--color-card:       var(--surface);
--color-paper:      var(--text-hi);
--color-fog:        var(--text-mid);
--color-mist:       var(--text-low);
--color-steel:      var(--text-quiet);
--color-signal:     var(--signal);
--color-signal-hot: #f06a1d;   /* gradient top-stop for buttons/badges, not theme-flipped */
--color-positive:   var(--positive);
```

Usage: `text-paper`, `text-fog`, `text-mist`, `text-steel`, `text-signal`,
`text-positive`, `bg-ink`, `bg-void`, `bg-card`.

### Surface gradients & shadows (dark values shown; light-theme equivalents live right below each in `globals.css`)

```css
--surface-grad:   linear-gradient(180deg, #1c1d21 0%, #141518 100%);
--surface-grad-2: linear-gradient(180deg, #202127 0%, #17181b 100%);

--card-shadow:
  inset 0 1px 0 rgba(255, 255, 255, 0.055),
  0 24px 60px rgba(0, 0, 0, 0.5);
--card-shadow-hover:
  inset 0 1px 0 rgba(255, 255, 255, 0.09),
  0 32px 80px rgba(0, 0, 0, 0.6),
  0 0 48px rgba(232, 93, 17, 0.1);
--shadow-pill:
  inset 0 1px 0 rgba(255, 255, 255, 0.07),
  0 12px 40px rgba(0, 0, 0, 0.45);
--glow-signal: 0 0 48px rgba(232, 93, 17, 0.18);

--pill-bg:          rgba(20, 21, 24, 0.72);  /* floating nav, at rest */
--pill-bg-scrolled: rgba(20, 21, 24, 0.92);  /* floating nav, past scrollY 24px — more opaque */
```

The recipe for "a card": a linear gradient (never a flat fill) + an inset
top highlight (`inset 0 1px 0 rgba(255,255,255,0.05–0.09)`, simulating a lit
top edge) + a large soft drop shadow. Never a border. This is `.card-surface`
in CSS (see §5).

---

## 3. Typography

**Exactly two typefaces, both self-hosted via `next/font` (zero external
requests, zero fallback-font flicker):**

```ts
// app/layout.tsx
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"], // 800 only for the "unmuted." wordmark
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jbm",
  subsets: ["latin"],
  weight: ["400", "500"],
});
```

- **Inter** — every headline and every line of body copy. `--font-display`
  and `--font-body` both point to it; there is deliberately no separate
  "display font."
- **JetBrains Mono** — labels, eyebrows, and metrics only (`.mono-label`).
  Never body copy.

### The type scale (three tiers, `@theme` block)

```css
--text-hero:    clamp(1.6rem, 6.8vw, 5.2rem);
--text-section: clamp(2.25rem, 5.2vw, 4rem);
--text-subhead: clamp(1.9rem, 4.2vw, 3rem);
```

One clamp per tier, used everywhere that size is needed — never a bespoke
`clamp()` invented per-section. The `1.6rem` floor on `--text-hero` is
load-bearing: it was `2.7rem` originally, which forced 43px text into a
320–375px column and wrapped short 4-word headlines into an ugly staccato
stack. Tested down to a real 320px viewport before landing on 1.6rem.

**Rule of thumb when a heading needs its own size** (e.g. a page-specific H1
that only ever holds two short lines): don't fight the shared token, write a
dedicated `clamp()` sized for that exact content, and pair it with
`whitespace-nowrap` on any segment that must never break — see
`app/start/page.tsx`'s H1 for the reference implementation of this pattern.

### Utility classes

```css
.font-display {
  font-family: var(--font-display);
  letter-spacing: -0.03em;
  line-height: 1.02;
  font-weight: 600;               /* headlines are 600, NOT bold (800 is wordmark-only) */
}

.mono-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-weight: 500;
}

.measure { max-width: 62ch; }     /* body paragraph line-length cap */

.glow-word {                       /* one accent word per headline, max */
  color: #e85d11;
  text-shadow: 0 0 60px rgba(232, 93, 17, 0.4);
}
```

Body font-size/line-height are set once on `<body>`: `font-size: 17px;
line-height: 1.65;` — not Tailwind's default text-base/leading.

### The eyebrow convention

Every section opens with a `mono-label` eyebrow: a plain lowercase label
(`the window`, `the work`, `client story`, `pricing`, `before you ask`,
`fit check`).

**No `§0X` numbering.** The homepage used to number its sections
(`§02 / the problem`, `§06 / pricing`), which broke two ways: the numbering
started at §02 with no §01, and one section (`ClientStory`) only renders once
its real video exists, which would leave a visible gap in the sequence. Plain
labels can't go out of order, so the numbers were dropped everywhere.

### Text that must be visible in the first paint

Hero text and buttons render immediately. Only decoration animates (the card
stack, the glow pulse, the dot). A fade-in on the headline, sub and CTA meant a
phone showed a blank page for 1–3 seconds and the primary button appeared
mid-fade as a dim brown. Rule: **above-the-fold copy and buttons never start at
`opacity: 0`.** The same goes for numbers: a counter's real final value is in
the server HTML (`CountUp` starts at the real value and animates on top of it),
so crawlers, link previews and no-JS readers never see `0`.

### Micro-copy size

Supporting micro-copy under a CTA is at least 13px and `text-fog`, not
`mono-label` at 11.5px in `text-steel`. `.mono-label` is for labels, not
sentences people need to read. (`.mono-label` is unlayered CSS, so a Tailwind
`text-[…]` size utility will NOT override its font-size; set the size on a
plain element instead.)

---

## 4. Spacing, layout & responsive rhythm

### Container

```tsx
// components/Container.tsx — the one content wrapper every section shares
<div className="mx-auto max-w-[1160px] px-5 sm:px-8">{children}</div>
```

Every section's content lines up to the same left/right edge because they
all go through this one component (or replicate its exact classes inline).

### Breakpoints

Standard Tailwind: `sm` = 640px, `lg` = 1024px. Mobile is the un-prefixed
base; there is no `md:` usage anywhere in this codebase — the jump is
mobile → `sm` (tablet-ish text/spacing bumps) → `lg` (multi-column layouts,
desktop-only nav links).

### Section vertical rhythm — the mobile-first padding rule

**This is the pattern to copy exactly.** Every section's mobile padding must
be meaningfully smaller than its `sm:`/desktop padding — never the same
value at every breakpoint. A section that reads as generously spaced on a
1440px monitor becomes 25%+ of a phone screen's height in pure padding if
you reuse the desktop number at mobile width. The fix applied sitewide:

| Desktop context | Old (mobile = desktop) | Fixed (mobile tightened) |
|---|---|---|
| Standard section | `py-28 sm:py-36` | `py-20 sm:py-36` |
| Bottom-padding-only section | `pb-28 sm:pb-36` | `pb-20 sm:pb-36` |
| Large hero-weight section | `py-32 sm:py-44` | `py-24 sm:py-44` |
| Hero itself | `pb-28 pt-40 sm:pb-36 sm:pt-48` | `pb-20 pt-32 sm:pb-36 sm:pt-48` |
| Final CTA (biggest) | `py-36 sm:py-48` | `py-24 sm:py-48` |

Rule of thumb used throughout: **shave ~30–40% off the mobile padding
number, leave every `sm:`/`lg:` value untouched.** Desktop is unaffected;
mobile stops feeling like "desktop spacing at a smaller viewport."

### Section anchor convention

Any section a nav link jumps to gets both an `id` and `scroll-mt-24`:

```tsx
<section id="how" className="... scroll-mt-24 ...">
```

`scroll-mt-24` (96px) offsets the anchor landing position so content doesn't
land flush under the fixed floating nav pill.

---

## 5. Surfaces, cards & buttons (copy-paste classes)

```css
.card-surface   { background: var(--surface-grad);   box-shadow: var(--card-shadow); }
.card-surface-2 { background: var(--surface-grad-2); box-shadow: var(--card-shadow); }

.card-hover {
  transition: transform 0.35s cubic-bezier(0.21, 0.6, 0.35, 1), box-shadow 0.35s ease;
}
.card-hover:hover { transform: translateY(-4px); box-shadow: var(--card-shadow-hover); }
```

### Buttons — two variants only, no third

```css
/* primary: solid CTA with ember glow */
.btn-signal {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #f06a1d, #d95208);
  color: #0b0c0d;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.25), 0 8px 28px rgba(232,93,17,0.35);
  transition: transform 0.2s ease, box-shadow 0.25s ease;
}
.btn-signal:hover  { transform: scale(1.03); box-shadow: inset 0 1px 0 rgba(255,255,255,0.3), 0 10px 40px rgba(232,93,17,0.55); }
.btn-signal:active { transform: scale(0.97); }  /* tactile press, reads after :hover in cascade */

/* diagonal light sweep on hover, ::after pseudo-element */
.btn-signal::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
  pointer-events: none;
}
.btn-signal:hover::after { transform: translateX(100%); }

/* secondary: quiet, theme-aware */
.btn-ghost {
  background: rgba(255,255,255,0.06);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.06);
  transition: background-color 0.25s ease, transform 0.2s ease;
}
.btn-ghost:hover   { background: rgba(255,255,255,0.11); transform: scale(1.02); }
.btn-ghost:active  { transform: scale(0.96); }
[data-theme="light"] .btn-ghost       { background: rgba(16,17,19,0.07); box-shadow: inset 0 1px 0 rgba(255,255,255,0.5); }
[data-theme="light"] .btn-ghost:hover { background: rgba(16,17,19,0.12); }
```

Every button gets a `:hover` scale + glow/background shift, and a distinct
`:active` scale-down for tactile press feedback. The `::after` sweep is
`display: none`d under `prefers-reduced-motion: reduce`.

---

## 6. Texture & atmosphere

```css
/* film grain — layer on ANY section via className="grain", must be isolate-stacked */
.grain { isolation: isolate; }
.grain::after {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  opacity: var(--grain-opacity);          /* 0.035 dark / 0.03 light */
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,...feTurbulence...");
  background-size: 240px 240px;
}

/* radial vignette darkening the edges */
.vignette::before {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: radial-gradient(120% 115% at 50% 40%, transparent 55%, color-mix(in srgb, var(--deep) 62%, transparent) 100%);
}

/* warm ember bleed — the signature "light leaking across a dark studio" look */
.ember-glow {
  background:
    radial-gradient(110% 70% at 50% 160%, rgba(232,93,17,0.14) 0%, rgba(196,74,10,0.06) 38%, rgba(120,46,8,0.025) 60%, transparent 78%),
    radial-gradient(70% 45% at 50% -38%, rgba(244,244,242,0.03) 0%, transparent 70%),
    var(--ground);
}
.ember-top {   /* lighter version, glow bleeds from the TOP of the section instead */
  background: radial-gradient(110% 65% at 50% -52%, rgba(232,93,17,0.1) 0%, rgba(196,74,10,0.04) 40%, transparent 72%), var(--ground);
}
```

**Important constraint on `.ember-glow`/`.ember-top`:** the base color is
always `var(--ground)` — same as every plain section. These are accent
overlays on top of the standard background, never a different page color.
Don't reach for a bespoke section background; compose `ember-glow`/`grain`/
`vignette` instead.

Any caller of `.grain` must set its own `position` (`relative`/`absolute`/
`fixed`) via a Tailwind utility — `.grain` itself deliberately does not
declare `position`, or its cascade order would silently overwrite the
utility class.

---

## 7. Motion

### The house easing curve

```
cubic-bezier(0.21, 0.6, 0.35, 1)
```

Used in: scroll reveals, nav entrance, count-up numbers, card hover lift,
page-in fade, button sweep. If you're adding a new animated element and
reaching for an easing value, this is it — don't invent another.

### Scroll reveal — the one pattern for "fade in as you scroll"

```tsx
// components/Reveal.tsx
<motion.div
  initial={reduced ? false : { opacity: 0, y: 18 }}
  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
  transition={{ duration: 0.55, delay, ease: [0.21, 0.6, 0.35, 1] }}
>
```

Default `y: 18` (rise distance), `duration: 0.55s`, fires once per element
(`once: true`), triggers slightly before the element is fully in the
viewport (`-8%` margin). Every section wraps its heading/content in this
one shared `<Reveal>` component rather than hand-rolling `motion.div` props
per-section. Stagger multiple items with `delay={i * 0.05}`-style props, not
a bigger fixed delay.

### Page transitions — enter-only, no AnimatePresence

```css
@keyframes page-in { from { opacity: 0; } to { opacity: 1; } }
.page-transition { animation: page-in 0.55s cubic-bezier(0.21, 0.6, 0.35, 1) both; }
```

```tsx
// components/PageTransition.tsx
export default function PageTransition({ children }) {
  const pathname = usePathname();
  return <div key={pathname} className="page-transition">{children}</div>;
}
```

Keying the wrapper `div` on `pathname` forces React to remount it on every
navigation, which restarts the CSS animation — a fade with no exit phase, so
no `AnimatePresence` is needed.

**Hard-learned rule: this keyframe is opacity-only, never `transform`.** An
earlier version animated `transform: translateY(14px) → translateY(0)` for
a subtle rise. Any CSS animation targeting `transform` on an ancestor —
even one whose keyframes end at the identity value — keeps that ancestor's
containing block "primed" for the animation's full fill duration. That
silently breaks `position: sticky` in every descendant, anywhere on the
site, for as long as the animation's fill-mode holds. Cost a real, hard-to-
diagnose bug once. If a route-transition rise is wanted again, animate it on
a nested child that has no sticky descendants of its own — never on the
top-level page wrapper.

### Reduced motion — the checklist

Every animated component does one of:
- Framer components: `const reduced = useReducedMotion();` then
  `initial={reduced ? false : {...}}` / skip `whileInView` entirely.
- Global CSS: `@media (prefers-reduced-motion: reduce) { .animate-* { animation: none !important; } }`
  block in `globals.css` covers every infinite/looping animation
  (`animate-drift`, `animate-rec`, `animate-pulse-dot`, `animate-pulse-glow`,
  the button sweep, the page transition, the opening ident overlay).

### Manual dismissible-UI pattern (instead of AnimatePresence)

For anything that needs an exit transition (nav overlay, modals):
`open` boolean state → CSS `transition` on `opacity`/`transform` → on close,
delay the actual unmount/`visibility:hidden` via a matching CSS
`transition-delay` so the fade-out finishes before the element leaves the
accessibility tree. See `components/Nav.tsx`'s overlay for the reference
implementation (`visibility: open ? "visible" : "hidden"` with
`transition: open ? "none" : "visibility 0s 0.45s"`).

---

## 8. Iconography, imagery & brand marks

- **Real brand/client logos always sit in a fixed white chip**
  (`h-16 w-28 p-3 shadow-sm bg-white rounded-xl`), regardless of site theme —
  third-party marks aren't theme-flippable text tokens, so they need a
  guaranteed-contrast background no matter what.
- **Custom icons are hand-drawn inline SVG** (`components/BrandIcons.tsx`),
  not an icon font or a library — keeps bundle size down and lets every icon
  inherit `currentColor`.
- **Screenshots (testimonials) get accessible `alt` text transcribing the
  message** — no visible captions layered on top, the screenshot IS the
  content.
- **Checkmarks and draw-in icons use `pathLength` (Framer Motion), not a
  static SVG** — animate `initial={{ pathLength: 0 }}` → `animate={{
  pathLength: 1 }}` once the element scrolls into view, matching the same
  `useInView({ once: true })` gate as `<Reveal>`.

---

## 9. Component patterns worth reusing verbatim

### Video lightbox — portaled to `<body>`, manual open/close

`components/Lightbox.tsx` + the `useLightbox` hook play every video on the page
(Instagram reels, YouTube testimonials) in a modal: Escape closes, Tab stays
inside, the page behind doesn't scroll, focus returns to the tile that opened
it. It follows the no-`AnimatePresence` rule: close flips `open` off, a CSS
opacity transition runs, a timer unmounts.

**It renders through `createPortal(…, document.body)`.** Page content sits
inside `PageTransition`'s wrapper, whose opacity animation creates its own
stacking context. Without the portal, the lightbox's `z-[90]` is trapped
inside that context and the fixed nav (`z-50`) and the mobile CTA bar (`z-40`)
paint on top of the dark backdrop. Any future full-screen overlay rendered
from page content needs the same portal.

### Accordion collapse (FAQ) — pure CSS grid-rows trick, not height/max-height

```tsx
<div
  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
  style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
>
  <div className="overflow-hidden"><p>{answer}</p></div>
</div>
```

This animates open/closed smoothly for arbitrary, unknown content height —
no measuring `scrollHeight`, no jump. Reliable everywhere; this is the
pattern comment left in the source verbatim.

### Nav — floating pill, not a full-width bar

Fixed `<header>` wrapping a `max-w-[860px]` pill (`rounded-full`), centered,
inset from the viewport edges (`top-4 sm:top-6`, `px-4` gutters). Background
shifts from `--pill-bg` to the more-opaque `--pill-bg-scrolled` once
`scrollY > 24`, with a `transition-[background-color,box-shadow]
duration-300` so the shift itself isn't a hard cut. Entrance:
`initial={{ opacity: 0, y: -16 }} → animate={{ opacity: 1, y: 0 }}`,
`duration: 0.6`, house easing — plays once on first mount only (Nav lives in
the root layout, so it persists across client-side route changes rather
than remounting per-page).

### Mobile persistent CTA — fade in/out by scroll band, not always-on

A `fixed bottom-0` bar, hidden near the very top (the hero already shows its
own CTA) and hidden again near the very bottom (the footer has its own,
bigger CTA) — visible only for the long stretch in between where nothing
else is offering the action. See `components/MobileCTABar.tsx`.

### Pricing cards — one visually "featured" card, mouse-tilt only on that one

Three plan cards, the middle/recommended one gets `lg:-my-4 lg:py-12`
(physically taller, breaks the row), a "most founders start here" pill
badge, and a subtle mouse-follow 3D tilt (`rotateX`/`rotateY` off cursor
position via `useMotionValue` + `useSpring`, ±7deg max). The other two cards
get zero tilt — the effect is reserved for the one card you want attention
on, not applied uniformly.

---

## 10. Accessibility conventions

```css
:focus-visible {
  outline-width: 2px !important;
  outline-style: solid !important;
  outline-color: #e85d11 !important;   /* the one place a "border" is allowed */
  outline-offset: 3px;
  border-radius: 3px;
}
```

- Skip link (`components/SkipLink.tsx`) is the first thing in `<body>`.
- Every `<main>` has `id="main-content" tabIndex={-1}` as the skip-link
  target.
- Active nav state uses real `aria-current="page"`, computed from
  `usePathname()`, not just a visual class.
- Dialogs/overlays get `role="dialog"`, `aria-modal`, a focus trap
  (Tab/Shift+Tab cycling), Escape-to-close, and focus restoration to the
  trigger button on close.
- Decorative SVGs/spans get `aria-hidden="true"`; icon-only buttons get
  explicit `aria-label`.

---

## 11. Copy voice & tone

- **One source of truth for the offer.** Every price, term, output number and
  guarantee lives in `lib/offer.ts`. Pages, JSON-LD, the FAQ, `/llms.txt` and
  the `/for/` plan pages (via `node scripts/update-plan-pages.ts`) all read
  from it. Never type a price or offer fact into a component.
- **One reader.** YC founders, in the batch or just after the raise.
- **Reading level: 6th to 7th grade.** Short words, sentences under ~20 words,
  one idea per paragraph, the answer before the reason.
- **"Unmuted Studio" in running text.** The lowercase "unmuted" wordmark is
  the logo only.
- **Words to use:** raise, round, seed, Series A, Demo Day, first hires,
  pipeline, buyers, next round, your investors, the batch.
- **Words to cut:** presence, impossible to ignore, the name people trust,
  scroll-stopping, everywhere that matters. They describe every content agency
  and make Unmuted sound like one.
- **Say it the same way everywhere.** The weekly approval is **10 minutes**.
  The commitment is **90 days, then month to month with 30 days' notice**.
  The main button is the **2-week pilot ($1,000)**; the call is the quiet
  second option. Read these from `lib/offer.ts` rather than retyping them.
- **No fake scarcity or fake proof.** No countdown timers, no "first 20", no
  "locked for life", no struck-through "listed at" prices, no mock dashboards
  with made-up numbers. The only deadline is a real date (Demo Day).
- **Don't claim a pattern you don't have.** No "most founders start here."
- **No em dashes.** Rephrase with a period, comma, or colon instead.
- **Direct and confident, never salesy-vague.** "We revise them free until
  they do," not "we're committed to your satisfaction." Concrete mechanism
  over vague reassurance.
- **Specific numbers over adjectives.** "$4,000 a month," "16 to 20 short
  videos a month," "10 minutes," not "affordable" or "quick."
- **Contractions throughout** ("it's," "you're," "don't") — this is spoken
  founder-to-founder register, not a legal document.
- **One sentence can carry the whole risk-reversal.** The guarantee copy is
  three short sentences: what you do, what happens if it's wrong, who
  bears the risk. No hedging, no fine-print tone.
- **Never invent a stat, price, or policy that isn't defined elsewhere in
  the copy.** Cross-check new copy (FAQ answers, new pages) against the
  Pricing/Guarantee sections' actual numbers rather than approximating.

---

## 12. File & naming conventions

- One section = one file in `components/sections/`, default-exported,
  named after the section (`Hero.tsx`, `Guarantee.tsx`).
- Shared, reusable primitives live one level up in `components/`
  (`Reveal.tsx`, `Container.tsx`, `FAQAccordion.tsx`) — never duplicated
  per-section.
- Data arrays that back a section (`STEPS`, `PLANS`, `QA`) are declared as a
  `const` at the top of the same file, in caps-snake or caps-camel,
  co-located with the component that renders them — unless the same data
  is genuinely needed by more than one route, in which case it's promoted
  to `data/*.ts` and imported (see `data/faqData.ts`, shared by the
  homepage FAQ teaser, the `/faq` page, and the `/pricing` page's FAQ
  block).
- Page-specific dedicated styling (a custom H1 clamp, a one-off layout)
  lives inline in `app/*/page.tsx`, not hoisted into `globals.css`, unless
  a second consumer appears.

---

*This document should be kept in sync with `app/globals.css` as the source
of truth — if a token value here ever disagrees with that file, the CSS
file is correct and this doc is stale.*
