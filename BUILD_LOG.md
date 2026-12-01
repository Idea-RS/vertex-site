# BUILD_LOG — the tryvertex.tech website

Newest round first. Each round: what landed, its commits, how it was checked, the preview, and what it left in `DEFERRED.md`.

## W05 — autonomy for the work, augmentation for the person (1 Dec 2026)

**Branch `w05`**, from `main` (`6f15be2`, W04 live). On 1 Dec Raahil changed how Vertex describes itself: it doesn't
replace people, it does the legwork so they can do more. Not live: merging `w05` into `main` is the production deploy
(Raahil's).

### What changed

- **Copy** (`docs/copy.md` first, then code, in `0bace21`). Home's `<title>`/`og:title` "Vertex: the AI back office for
  manufacturers"; description/`og:description` "Autonomy for the work, augmentation for the person. Vertex does the
  legwork…"; the hero's new subline; home 04 and Manufacturing 01 "Take the legwork off one desk. Then every desk.";
  job labels Expediting · Estimating · Planning · Engineering checks; the closings alternate (home and Manufacturing
  "Your team, minus the legwork.", Product and Security unchanged; Manufacturing's closing is written out in
  `docs/copy.md`); `og:image:alt` in all five heads. The copy check learned the "Line under the headline" key.
  `git grep -i -E "workforce|hire it for|Expediter|Estimator|Engineering checker"` over `docs/ src/ index.html` and
  the four page folders finds only the React keys `expediter` and `estimator` in `src/content/jobs.ts` (never
  rendered).
- **The hero's principle line** ("Autonomy for the work. / Augmentation for the person."): a `<p>` under the `<h1>`,
  28–46 px (`clamp(28px, 3.1vw, 46px)`, 45 px at 1440 against the headline's 79 and the subline's 19), weight 300, ink;
  two lines at every width from 390 up (balanced below that: "Augmentation / for the person." at 360). It is
  transparent from the first paint until the font has loaded and its lines are read, then each line fades up 14 px,
  120 ms apart, as the headline's last word lands (measured: last word full at 2.98 s in Chromium, 3.07 s in WebKit,
  line 1 starts on the same frame, both lines full 0.6 s later). Plain and still under reduced motion. No padding
  changed: it fits the first screen at every size (table below).
- **Company:** the founder cards' tops at **45%** of the painting from md (was 75%), the first card at two-thirds of
  it on phones (was its foot). Tried 35, 40, 45 and 50% at 1440x900 and 1920x1080: 45% keeps the upper smoke plume and
  the poplars above the cards and the skyline beside them at 1920; 50% shows a little more smoke but leaves about 40% of
  a 1280x720 screen as bare art above the cards. The overlap is `0.55H + 76 px` (the eyebrow's 28 px label and its
  48 px gap). Company is 2,540 px tall at 1440x900 (was 2,780).
- **Share card:** `scripts/brand/render.cjs` keeps the 76 px headline and adds the line under it at 38 px, weight 300,
  and writes `public/og-w05.png`; the five heads point at it, `og.png` is deleted (nothing else used it; `links.cjs`
  checks the new file). The icons rendered byte-identical. Small preview (520 px): `docs/w05/og-w05-520.jpg`.
- **Reduced motion:** the column rules (`.vrules`) had drawn down for 1.6 s even under reduced motion since W02 (found
  by this round's still-hero check); now they are simply there.
- **Checks** (`f958a66`, `72f2d1d`): the layout check's first (home's first screen) and company rules.

### Review before push

An independent review of the diff (four reviewers, every finding re-checked by a skeptic) confirmed three things, all
fixed in `72f2d1d`. (1) **Important:** the line's spans were full-width blocks with a 6 px blur, and Chrome sizes a
blurred element by its box plus the blur's spread, so from about 1280 px wide the first line outweighed the subline and
became a late desktop LCP element (about +0.9 s). Now each line is only as wide as its text (and fades up without
blur, like `Rise`); a
`largest-contentful-paint` observer at 1280, 1350, 1440, 1920 and 412 px never reports it. (2) The overlap used 64 px
for the eyebrow block, which is 76: the cards sat at 46.6–47.9%, not 45%. (3) The phone Company rule had no lower bound.
Two claims were refuted (the 6 s fallback, the column rules over the sky).

Still open, now DEFERRED 18: on desktop, Chrome measures the headline's word "lights-out." at its font's full height,
293 × 92 = 27,048 px² at 1280. That outweighs the new, shorter subline (26,509; W04's was 28,567), so desktop LCP moves
from the subline's paint to the moment that word starts coming in, from 1280 px up (W04: from 1440 up). The blur plays
no part: it measures the same at a 14, 10 or 8 px blur. Phones and Lighthouse mobile are unaffected (the subline is
the LCP element on every page in both builds). The fixes change approved copy or the approved headline entrance, so it
is Raahil's call.

### Screenshots (before W04 / after W05)

Home's first screen at 1440x900 and 390x844, at rest: `docs/w05/home-1440x900.jpg`, `docs/w05/home-390x844.jpg`.
Company where the cards first come fully into view, at 1440x900, 1920x1080, and 390x844 (the first card):
`docs/w05/company-1440x900.jpg`, `docs/w05/company-1920x1080.jpg`, `docs/w05/company-390x844.jpg`.

### Checks (build of `72f2d1d`, served by `scripts/checks/serve.cjs`)

- **Copy check:** all five pages pass (home 111, Product 96, Manufacturing 109, Security 42, Company 25 strings).
- **First screen** (layout check, Chromium and WebKit, motion on and off): principle line / buttons, px from the top:

| Screen | Principle line | Buttons end |
|---|---|---|
| 1440x900 | 370–466 | 581 |
| 1280x720 | 353–439 | 548 |
| 1024x768 | 326–395 | (530) |
| 390x844 | 251–311 | (510) |

- **Company** (both browsers, motion on and off, at rest where the cards first come fully into view): cards' tops at
  45% of the painting at 1440x900, 1280x720, 1920x1080 and 1024x768; over its solid part 88, 82, 88 and 69% of each
  card; bare art above them 266, 235, 266 and 173 px (30, 33, 25 and 23% of the screen). 390x844: the first card starts
  at 67% (the solid part ends at 85%).
- **Page rules** (nav, paintings, empty, art) on all five pages at 1440x786, 1366x768, 1280x720, 1024x768, 1440x900,
  1920x1080, 1440x640 and 390x844, Chromium and WebKit, motion on and off: all pass (home and Company run again after
  the review fixes: pass). Text over art 4.7:1 or better.
- **Text rule** (320–1440 px): nothing cut off; one-word last lines only the known 320 px ones (DEFERRED 16: home's and
  Manufacturing's heroes, "checked.", "does.", and in WebKit "required."), none new.
- **Changed headings at 320, 390, 768 and 1440** (both browsers, motion on and off): the jobs heading, both closings,
  the principle line and the subline never end on one word. "Your team, minus the legwork." needed `narrowLines`
  below 640 ("Your team, / minus / the legwork."; balanced it left "legwork." alone).
- **A late font** (Geist held back 2.5 s): the headline and the line wrap as with the font on time, nothing overflows
  (Chromium and WebKit at 1440, 768, 390 and 360).
- **Reduced motion:** the hero's pixels at 0.3, 0.7, 1.5 and 4 s are identical in Chromium and WebKit at 1440x900 and
  390x844 (after the column-rule fix), every hero element at full opacity.
- **In-page links** (`anchors.cjs`): all 588 landings within 2 px; the table matches W04's (pinned "How it works" at
  76, the rest at 88 ± 0.5).
- **axe:** 0 violations at rest; the one known Radix hit with a menu open (DEFERRED 15). Keyboard paths pass
  (Chromium). **Links:** all pass. **Scroll reveal:** 8/8. **Analytics** (fake-key build): all pass.

**Lighthouse** (13.6.0, `serve.cjs` with brotli, W04's build `6f15be2` on :4184 and W05's on :4180, run alternately so
both saw the same machine). Docker Desktop was running the product's tests throughout, as the round asked, and the
host was saturated: load average 18 at the start and over 100 by the end, and Lighthouse's CPU benchmark index read
680–1,290, against 3,241–3,453 in W04's tables. Total blocking time therefore swings by seconds between runs, and the
mobile scores below are noise-bound (W04's quiet-host numbers, 97–99, can't be reproduced here). Seven runs per page
per build, mobile (4× slowdown), median score [range]:

| Page | W04 perf | W05 perf | W04 LCP / TBT (median) | W05 LCP / TBT (median) | Accessibility | CLS | LCP element (both) |
|---|---|---|---|---|---|---|---|
| Home | 74 [61–86] | 71 [58–80] | 1.96 s / 746 ms | 2.18 s / 726 ms | 100 / 100 | 0 / 0 | the hero subline (7 of 7) |
| Product | 74 [44–87] | 77 [70–84] | 2.12 s / 612 ms | 2.11 s / 458 ms | 100 / 100 | 0 / 0 | the hero subline |
| Manufacturing | 72 [63–83] | 64 [56–74] | 2.27 s / 648 ms | 1.19 s / 1,818 ms | 100 / 100 | 0 / 0 | the hero subline |
| Security | 75 [68–87] | 77 [66–82] | 2.04 s / 554 ms | 2.23 s / 478 ms | 100 / 100 | 0 / 0 | the hero subline |
| Company | 81 [64–86] | 79 [63–86] | 1.82 s / 392 ms | 1.77 s / 482 ms | 100 / 100 | 0 / 0 | the hero subline |
| Home, desktop preset | 93 [60–95] | 85 [80–93] | 0.48 s / 64 ms | 1.75 s / 90 ms | 100 / 100 | 0 / 0 | W04: subline 7/7; W05: "lights-out." 5/6 |

Manufacturing's W05 changes are words only (four card labels, a heading, the closing). Its lower median comes from
blocking time, which the round didn't touch (its LCP is lower), and its W05 runs drew the lowest benchmark indexes.
Home's mobile LCP element is the subline in every run of both builds. The new line never appears as an LCP candidate
(PerformanceObserver at 1280, 1350, 1440, 1920 and 412 px). The desktop drop is DEFERRED 18. A clean comparison
against W04's table needs a quiet host: PageSpeed Insights on all five pages after the merge, or these runs again with
Docker idle.

### Left in DEFERRED

18 (desktop LCP on the headline's last word). After the merge (Raahil): re-scrape home in LinkedIn's Post Inspector,
and run PageSpeed Insights on all five pages.

## W04 — the full site: five pages, new copy, scroll animations (30 Nov 2026)

**Branch `w04`**, from `main` (ceb59ac, W03 live). Raahil approved new copy for the whole site on 30 Nov
(`docs/copy.md`): the single home becomes Home, Product, Manufacturing, Security and Company, with Product ▾ and
Industries ▾ menus, every section rewritten and some new, in the W02 look. Not live: merging `w04` into `main` is the
production deploy (Raahil's).

### Fixes before merge (Raahil, 30 Nov)

| Commit | What |
|---|---|
| `6595668` | the fixes, `docs/copy.md` first |
| `e8e57a0` | the copy check: panel lines, a slash line's note, an eyebrow's `[01]` |
| records | `CLAUDE.md`, `DEFERRED.md` (1 is now the top website item; 10), this section |

- **Clips with no recording** (`ClipSlot`, so every `Clip` without `src`): a quiet hatched panel with its label only. The
  play button and the "goes here" note are gone. The browser clip in "How it works" is now a `Clip` too, fed by
  `HOW.clip.src`.
- **Home's second hero button** reads "See how it works" and scrolls to `#how-it-works` (lands with the section's top at
  84 px, desktop and phone) until `HOW.clip.src` is set, then "Watch it work" to the clip.
- **Proof:** with `PROOF_STATS` empty, the heading is "An engineer on your floor, not a login in your inbox." and the
  rollout panel opens with its line (no second copy of the heading). "Measured on your numbers, not ours." returns with
  the stat cells.
- **Product hero:** "Reads like your best analyst." / "Works like a second shift." on their own lines from 768 px
  (`narrowBelow`); below that, one balanced headline as before.
- **Manufacturing hero band:** `mask-tb3.png`, the tighter mask home's Weir band uses (the page preloads it), so the
  top edge doesn't fade to grey haze.
- **Eyebrows** are `[01]  LABEL` again (W02's approved style); `docs/copy.md`'s rule said otherwise by mistake.
- **The problem panels' mono lines** are back: "Stock, BOMs, work orders" · "POs, confirmations, ship dates" ·
  "Accounts, orders, promise dates" · "What actually changed".

**Checks** (build of `6595668`): copy check passes on all five pages (home 109, Product 96, Manufacturing 109,
Security 42, Company 25); links all pass; scroll reveal 8/8; axe 0 at rest, the one known Radix hit with a menu open
(DEFERRED 15); layout: no text cut off, the same 320 px single-word lines as before (DEFERRED 16) and none wider;
screenshots of each change at 1440, 1024, 768, 767 and 390 px looked at.

**Lighthouse (mobile, default 4× CPU slowdown, Lighthouse 13.6.0, `scripts/checks/serve.cjs`), with Docker Desktop
quit** (benchmark index 3,287–3,453, a quiet host). Three runs each:

| Page | Performance (runs) | Accessibility | LCP | TBT | CLS |
|---|---|---|---|---|---|
| Home | **98** · 98 · 99 | 100 | 1.5–1.6 s | 30–50 ms | 0 |
| Product | **99** · 99 · 99 | 100 | 0.8 s | 20–40 ms | 0 |
| Manufacturing | 84 · **100** · 98 | 100 | 0.8–1.8 s | 30–50 ms (600 ms in the first run) | 0 |
| Security | **98** · 99 · 99 | 100 | 0.8–1.7 s | 10–30 ms | 0 |
| Company | **99** · 100 · 99 | 100 | 0.8–1.6 s | 0–30 ms | 0 |

Manufacturing's first run had one 600 ms blocking stretch that didn't recur in the next two; every page is 98 or more in
at least two runs of three. This supersedes the loaded-host table further down.

### The systems strip as a moving grid of tiles (Raahil, 30 Nov)

Home's strip under the hero, after a "Trusted by" wall of logo tiles. No testimonial card (one comes with a real one).
- **Tiles:** the 18 `SYSTEMS` (unchanged), each a `Framed` cell with the hatch: paper, `--line` border, corner
  brackets, 80 px high (64 px on phones), 36 px padding each side (28 px on phones), so a tile is as wide as its name.
  Logo and name in `--ink-2`, `--ink` on hover.
- **Rows:** 3 of 6 from 768 px, 2 of 9 below (`STRIP_ROWS`), each mixing long and short names; 12 px gaps.
- **Motion:** one Magic UI `Marquee` per row (`src/components/magicui/marquee.tsx` unchanged; the copies are
  `aria-hidden`, and the page's screen-reader list names the 18 once). Each row's duration is (one copy's width + 12 px)
  ÷ 30 px/s, measured after layout and again on resize; each row repeats enough copies to cover the screen plus one.
  Rows start 0, 46% and 21% into their loops (0 and 50% on phones). The whole grid pauses on hover, on focus (it is a
  focusable group) and while the tab is hidden. Edges: tiles cut at the screen's edge, with a 32 px fade.
- **Reduced motion:** a still grid that wraps, all 18 on screen.
- **Label:** unchanged, "Works in the software you already run. No rip-and-replace." (`docs/copy.md`).

**Checks** (Chromium and WebKit, 1440, 768 and 390 px, motion and reduced motion, frames looked at):
- every row moved at 30.0–30.5 px/s (1 s samples), so the grid moves as one;
- hover, focus and a hidden tab each stopped all rows (0.0 px in 0.7–0.8 s), and they started again when it was shown;
- CLS 0 at load at both sizes;
- reduced motion: 18 tiles, all fully on screen at every size;
- copy check: all five pages pass;
- axe: 0 at rest (the known menu-open Radix hit only);
- layout on home: no text cut off, only the known 320 px headings.

**Lighthouse, home** (mobile, 4×; Docker Desktop running for Raahil's product testing, benchmark index 3,210–3,376):
Performance 97 · 99 · 98, Accessibility 100, CLS 0, TBT 40–80 ms, LCP 0.8–1.8 s.

### The layer stack sits lower (Raahil, 30 Nov)

From 1024 px the stack in "How it works" (home 03, Product 01) was centred in a 680 px box at the top of its row, and
each layer lifts the stack, so by layer 5 its top ran under the nav (at 1440x786 it reached -5 px; at 1280x720, -27).
The stack's column now fills the row (`lg:h-auto`) and the stack sits 112 px lower (`lg:translate-y-28`), which
centres the full five-layer stack between the nav and the screen's foot. Layer 5's top, before → after, Chromium and
WebKit alike: 1440x786 -5 → 146 px, 1280x720 -27 → 113, 1024x768 -14 → 137, 1440x900 52 → 203, 1920x1080 138 → 293;
the bottom layer stays on screen (1440x786: ends at 680 of 786; 1280x720: 647 of 720). Below 1024 px nothing changed.

### Nothing under the nav (Raahil, 30 Nov)

Raahil's window is about 1440x786. There the pinned layer section's text column (about 780 px with one layer open) was
taller than the room below the nav, so while it was pinned the eyebrow sat under the nav's pill (its top at 14 px in
Chromium, 19 in WebKit; the pill spans 12–64) and the heading's first line ran under it too, for the whole pinned
stretch. The new site-wide rule: no text or layer rests under the nav, at any scroll position, on any page.

- **The layer section pins only when it fits** (`src/sections/HowItWorks.tsx`): from 1024 px, it measures its column
  with one layer's text open (closed texts keep their 20 px padding) against the screen less the nav (`navClear()`: the
  pill's bottom plus 12 px) and 16 px at the foot, on load, on resize and when the column reflows. Pinned, its content
  starts below the nav and is centred in the rest. With this copy that is about 875 px tall and up at 1440 wide
  (1440x900 and 1920x1080 pin). Shorter, it doesn't pin: the list scrolls with every layer's text open, the stack is
  sticky beside it 76 px down, centred in the screen below that, and a layer lights once its row passes 55% of the
  screen (clicking a row scrolls it there). I chose this over pinning below the nav, which would have cut off the list's
  foot (or the heading) for as long as it stayed pinned.
- **The layout check has a nav rule** (`scripts/checks/layout.cjs`, `checks=nav`): every page scrolled top to bottom
  in steps of 60% of the screen, at 1440x786, 1366x768, 1280x720, 1024x768, 1440x900 and 1920x1080, Chromium and WebKit,
  motion on and off. It fails on any text box or 3D layer that overlaps the pill with the page at its top, or stays
  there while the page scrolls (moved less than half the scroll). Text scrolling past under a fixed nav passes.

| Nav rule | 1440x786 | 1366x768 | 1280x720 | 1024x768 | 1440x900 | 1920x1080 |
|---|---|---|---|---|---|---|
| before (`f47db0a`), both browsers, motion on and off | fail | fail | fail | fail | pass | pass |
| after, both browsers, motion on and off | pass | pass | pass | pass | pass | pass |

Before, every failure was the layer section on home and Product: the eyebrow and heading under the nav while pinned
(1280x720: the heading only; the eyebrow was above the screen). Nothing else on the five pages rests under the nav.

### "How it works" pinned on short screens; links that land; art without empty bands (Raahil, 30 Nov)

**"How it works" (`src/sections/HowItWorks.tsx`)** replaces the unpinned fallback above. From 1024 px wide and 640 px
tall, with motion, it pins from its top (eyebrow 12 px below the nav) for five steps of **480 px of scroll each**
(2,400 px pinned), letting go only after step 5 has had its full 480. Only the active step's text shows, under its
title; the other steps are their title lines. The rows are placed by transform over a list of fixed height (five
titles plus the tallest text), so switching steps moves rows inside the list and nothing outside it (no layout
shift); a closed step's text is only transparent, so screen readers and search still read it. The step buttons carry
`aria-current="step"` (not `aria-expanded`: every text is in the page), and focusing one by keyboard scrolls to its
step. The column's sizes follow the screen's height (`FIT`: heading `clamp(32px, min(3.6vw, 10vh - 22px), 54px)`,
gaps and row padding in `vh`, capped at the usual sizes), so it fits at 640 tall. The same version on tall screens.
Under 640 tall, with reduced motion, or below 1024 wide: today's unpinned version, every step's text open. The plates
now drop 30 (not 160) as they come in, so the top plate never starts behind the nav.

Where it sits while pinned, both browsers (eyebrow, list foot, stack top–bottom; the screen's height in brackets):

| Screen | Eyebrow | List foot (step 1 / 2–5) | Stack at step 5 |
|---|---|---|---|
| 1440x786 | 76 | 698 / 674 (786) | 140–674 |
| 1366x768 | 76 | 682 / 658 (768) | 131–666 |
| 1280x720 | 76 | 659 / 635 (720) | 120–655 |
| 1024x768 | 76 | 637 / 613–638 (768) | 109–643 |
| 1440x900 | 76 | 724 / 700 (900) | 152–687 |
| 1920x1080 | 76 | 749 / 725 (1080) | 165–699 |
| 1440x640 | 76 | 624 / 600 (640) | 110–623 |
| 1024x640 | 76 | 607 / 583–607 (640) | 101–614 |

Frames at 1440x786 (wheel scrolling, a frame every 240 px), Chromium and WebKit alike: before the section the eyebrow
comes up from 476; from 0 to 2,400 px into the section it holds at 76 with step 1 (0–480), 2, 3, 4 and 5 (1,920–2,400)
open in turn and the stack building with it; at 2,480 it has let go (eyebrow −4). Keyboard: Tab (Option-Tab in WebKit)
through the five steps opens each in turn, the section pinned, each with its ring.

**In-page links (`src/site/scroll.ts`).** Why they drifted: a `#link` scrolled the section's top to `scroll-margin`
(84 px), but every section has 128–176 px of padding above its eyebrow, and "How it works" begins with its painting
band (Product's menu landed it half-scrolled, others a section's padding short); a link from another page jumped once
after the first render, before fonts, the measured headings and images had settled above it, so it drifted further;
the unpinned layer section's height depended on a measurement made after that jump. Now one function lands every
link: the target's eyebrow (`[data-eyebrow]`) 24 px below the nav, or a pinned section (`[data-pin]`) at the start of
its first step. Same-page links (the menus, any `#link`) are caught in one click handler and scrolled there smoothly,
then corrected once still; a loaded URL with a hash jumps there and is held on it while the page settles (up to 6 s,
until the reader scrolls); the phone sheet's links and the hero's button use the same function.
`scripts/checks/anchors.cjs` follows every in-page link three ways (results below).

**Company.** The founder cards rise over the hero painting's faded foot: from md their tops at 75% of its height,
below md the eyebrow at 86% and the cards from its foot (no face or text on the painting's busy part). The eyebrow's
label sits on paper (`Eyebrow onArt`: the grey mono text can't make 4.5:1 on any painted pixel). The cards rise 24 px
into place, the second 0.15 s after the first, once (`Rise y after`); the painting drifts slower than the page, as
before; under reduced motion the same overlap, still. The cards had a see-through background over art: `.framed`'s
gradient is unlayered CSS and beat their `bg-[var(--paper)]`, now `!bg-`. Height at 1440x786: 3,198 → 2,780 px.

**Product.** The second painting (Klee's coloured blocks) is gone from Product (`HowItWorks art={null}`); Klee stays
for Security's hero and home's security cards. "How it works" rises over the foot of the hero's Proun: its eyebrow
(on paper) at 84% of the band, its heading from about 88%, where Proun's left side is 0.58+ in luminance (dark ink at
8:1 or better). Height at 1440x786: 10,301 → 11,379 px: the Klee band and the clip's spare bands are gone, but the
section now pins at 786 tall, adding its 2,400 px of pinned scroll (`dd0f529` didn't pin there).

**Gaps.** Sections' top padding is `pt-sec` (128 px; from md 176, less under 680 px tall: 160 at 640), Security's
first section `pt-sec-art` (96 at 640, under its hero's fade). The clip's container (Aceternity's, a fixed 54/76rem
with the header and card centred) left 171–261 px empty under the card and up to 184 over the header: `WatchClip`
takes them back with negative margins. The clip panel's label sits on the panel's colour (`ClipSlot`): the hatch lines
behind it took the grey label to 3.5:1.

**The layout check** gained three rules beside the nav rule (`scripts/checks/layout.cjs`), all at 1440x786, 1366x768,
1280x720, 1024x768, 1440x900, 1920x1080, 1440x640 and 390x844, both browsers, motion on and off: never two paintings in
a row; no stretch over 40% of the screen with nothing in it (a painting's faded edges count as empty, its solid part,
images, clip panels, the stack and the dark panels as something; the pinned scroll doesn't count); text over a painting
at 4.5:1 against the captured pixels (text made transparent and the grain hidden for the capture, the 5th-percentile
pixel, decorative `aria-hidden` text left out). Read literally ("no text or controls"), the empty rule would flag
every painting band on the site, so a painting counts where it's at least half opaque.

**Checks** (Docker Desktop running for Raahil's product tests):

| Layout check, page rules | 1440x786 | 1366x768 | 1280x720 | 1024x768 | 1440x900 | 1920x1080 | 1440x640 | 390x844 |
|---|---|---|---|---|---|---|---|---|
| nav, paintings, empty, art: Chromium, WebKit, motion on and off | pass | pass | pass | pass | pass | pass | pass | pass |

Lowest text over art: 4.7:1 (an eyebrow's "[01]" on its paper label; 4.6:1 once, "Your yes" with reduced motion at
1280x720). The WebKit run first caught the plates' long drop under the nav (fixed above, then the nav rule run again in
both browsers: pass); one WebKit pass at 1440x786 read the hero under the nav mid-way through a smooth `scrollTo`, and
passed on two reruns; the check now scrolls instantly. The text rules: no text cut off, only the five known 320 px
headings (DEFERRED 16).

Every in-page link (`anchors.cjs`), 588 landings (8 links × 7 screens × 2 browsers × motion on and off × same page,
another page, loaded URL): all within 2 px. Eyebrow in px; the nav's pill ends at 64, so 88 is 24 below it; "pinned"
is "How it works" with motion on from 1024 wide, at its pinned place (76); the other value in that row is reduced motion
(not pinned, 88):

| Link | 1440x786 | 1366x768 | 1280x720 | 1024x768 | 1440x900 | 1920x1080 | 390x844 |
|---|---|---|---|---|---|---|---|
| Product ▾ How it works | 76.0 pinned, 88.3 | 76.0 pinned, 88.0 | 76.0 pinned, 88.2–88.3 | 76.0 pinned, 88.3 | 76.0 pinned, 88.3 | 76.0 pinned, 87.9 | 88.2 |
| Product ▾ Company brain | 87.5–88.1 | 88.1–88.3 | 87.6–88.2 | 88.1–88.4 | 87.5–88.1 | 88.0 | 88.0–88.2 |
| Product ▾ Build a coworker | 87.5–88.1 | 87.6–87.8 | 87.7–88.4 | 87.6–87.9 | 87.5–88.1 | 88.3 | 87.6–88.4 |
| Product ▾ Ask anywhere | 87.8–88.3 | 87.8–88.0 | 88.1–88.3 | 88.1–88.3 | 87.8–88.3 | 87.9 | 88.5 |
| Product ▾ Systems | 87.7–88.4 | 88.0–88.4 | 87.8–88.4 | 88.0–88.4 | 87.7–88.4 | 88.5 | 87.9–88.1 |
| Home: See how it works | 76.0 pinned, 87.9–88.1 | 76.0 pinned, 87.6–88.5 | 76.0 pinned, 87.7–88.0 | 76.0 pinned, 88.2–88.3 | 76.0 pinned, 87.9–88.1 | 76.0 pinned, 88.0 | 88.5 |
| Home: See every job | 87.9 | 88.0 | 87.8–87.9 | 88.1 | 87.9 | 88.5 | 87.7 |
| Home: How the brain works | 87.5–88.1 | 88.1–88.3 | 87.6–88.2 | 88.1–88.4 | 87.5–88.1 | 88.0 | 88.0–88.2 |

(One WebKit load dropped its connection in the full run; that screen's 42 landings were run again: all within 2 px.)
Industries ▾ and the footer link only to pages (they open at the top).

Copy check: all five pages pass. a11y: 0 axe violations at rest; the known menu-open Radix hit only; the sheet's "Ask
anywhere" now lands #ask's eyebrow 24 px below the nav (the check was updated to that). Its keyboard paths hold in
Chromium; in WebKit they fail from the first Tab on the pushed build too (DEFERRED 17). Lighthouse, home (mobile, 4×,
benchmark index 3,241–3,375): Performance 97 · 98 · 98, Accessibility 100, CLS 0, TBT 40–70 ms, LCP 1.7–1.8 s.

### The round

| Commit | What |
|---|---|
| `3bac39c` | `docs/copy.md` |
| `4647fd8` | library components: shadcn/ui navigation-menu, sheet, tabs; Magic UI marquee; Radix nav-menu 1.2.3, dialog 1.1.4, tabs 1.1.2 |
| `6365c5d` | `src/content/` (typed copy) |
| `3cfc94a` | motion helpers (`ScrollRevealLines`, `Rise`, `Heading`), `Clip`, scroll settling; eyebrows "01 · Label"; absolute art paths |
| `1a53aa1` | nav (menus, phone sheet) and footer |
| `0ff5ba1`, `1546a8d`, `e297291`, `776db5b` | sections: home and the shared ones; Product; Manufacturing; Company |
| `8515c5a` | the five pages and the build: Vite multi-page, heads, sitemap/robots, FLIP `security` and `about` retired, `vercel.json`, `contact_email` |
| `a94e70e` | the share card |
| `d1b277b`, `5c5ec40`, `f5e4d3f`, `9a73f7b` | fixes from the checks (below) |
| `e9ace9b` | the checks: `scripts/check-copy.mjs`, `scripts/checks/*`, `scripts/shots/pages.cjs` |
| records | `CLAUDE.md`, `DEFERRED.md`, this entry |

**What landed.**
- **Pages:** `index.html`, `product/`, `manufacturing/`, `security/`, `company/` (each its own head: title and
  description from the copy, canonical, `og:url`, the shared `og.png`, icons, the hero art and two fonts preloaded),
  entries in `src/pages/`, one shared chunk. `public/sitemap.xml` and `robots.txt` are new.
- **Retired:** `/security/` (now the new Security page) and `/about/`. `/about`, `/about/`, `/about.html` and
  `/landing-pages/about.html` answer 301 to `/company/` (`statusCode: 301`, one hop; the old `/about…` rules are gone).
  `product|manufacturing|company` joined the trailing-slash rule; `about` left it. The other FLIP pages regenerate
  byte-identical (`npm run pages`: 12 pages, no diff).
- **Nav:**
  - desktop: Logo · Product ▾ · Industries ▾ · Security · Company · Book a demo;
  - the panels are framed cells with the hatch, centred under the pill bar, and open in 180 ms;
  - the flashlight stays;
  - `aria-current="page"` marks the page being shown;
  - below md, a menu button opens a full-height sheet (240 ms). Focus is trapped, Escape closes it, and a link closes
    it, then scrolls once the sheet has gone;
  - below 360 px the logo is the mark alone.
- **Footer:** "Where every system meets.", the links, the © line, the painted wordmark (its painting now loads only
  near the footer).
- **Words:** `docs/copy.md`, word for word (the copy check below). The design decisions sent before building, as built:
  - eyebrows read "01 · Label" (back to "[01] Label" in the fixes above);
  - the problem panels' mono lines (restored in the fixes above), the old layer tags, the Weir band's subline and the
    hand's mono line are gone (no copy);
  - the FAQ and Security 01/02 use their eyebrow as the h2;
  - non-home heroes have a page-name eyebrow;
  - the scroll-reveal start is 18% of the line's colour over paper;
  - home's "lights-out." keeps its period in the light shade.
- **Paintings:** no painting twice on a page. The security cards are Klee, af Klint and Guillaumin on home, and Weir,
  af Klint and Kandinsky on Security. Product's layer band is Klee.
- **`--ink-light` #8a847b:** **3.09:1** on `--paper` #eeeae3 (large text only; the hero is 42–80 px). Measured with the
  WCAG formula.
- **Share card:** "The back office, / running lights-out." with "lights-out" in #8a847b (`og.png`, 1200x630, no
  wrapping, looked at). It replaces the live card at the same URL, so re-scrape it in LinkedIn's Post Inspector after
  the merge.

**Checks** (this Mac; build `9a73f7b` unless said; `dist/` matches the Vercel preview's file names exactly):
- `npm run build`: passes. The only warning is DEFERRED 7's DEP0205.
- **Copy check** (`node scripts/check-copy.mjs`): it reads `docs/copy.md` itself, opens both menus, every tab and every
  FAQ item. Home 106/106, Product 95/95, Manufacturing 110/110, Security 42/42, Company 25/25. Titles and descriptions
  match. No "[". A one-word change in a job headline made it fail, as it should.
- **Screenshots**, `shots/w04/` (536 frames):
  - every page at 1440x900 and 390x844, 85% steps, 900 ms waits;
  - Chromium and WebKit, each with motion and with reduced motion.

  Console: no errors in any run. WebKit alone warns that the preloaded `geist.woff2`/`geist-mono-500.woff2` went
  "unused" (Chromium uses them; the preloads stay as asked). No failed requests, no 404s. What the frames caught, and
  what changed for each:
  - headings ending in one word ("places.", "PO.", "desk.", "problem.", "dock.", "caught."): every h1–h3 now wraps
    balanced, animated headings come in line by line along the balanced lines, and phones get `narrowLines` where
    needed;
  - the Systems category line ran off a phone's edge (no break points between items): fixed;
  - the Security details were squeezed into ~300 px (a `ch` width measured in body text): fixed;
  - the Weir band heading broke in three: now two lines;
  - the Company closing at 390 px in WebKit: fixed;
  - under reduced motion the browser clip covered the end of its subline (Aceternity's header held at its start
    offset; the final state is −100 px): fixed, recorded in the provenance table;
  - at 320 px the wordmark touched Book a demo: the mark alone below 360 px.

  No overlaps or side-fading paintings remain. Text over a painting is only the Weir band (#efe9df and #d8d1c5 on the
  dark forge, text-shadowed).
- **Layout check** (`scripts/checks/layout.cjs`):
  - 5 pages × 320/390/768/1024/1440 × Chromium/WebKit × motion on/off;
  - **no text cut off anywhere;**
  - no single-word last line at 390 px and up;
  - at 320 px, five headings still end in one word (DEFERRED 16).
- **Scroll reveal** (`scripts/checks/reveal.cjs`, before/halfway/done shots in `shots/w04/reveal/`, both sizes): all
  four blocks start at 1.33–1.46:1 and end AA. Home's problem lines, "Meet Vertex" and Security's details end at ink,
  15.59:1. Product's brain subline ends at ink-2, 8.30:1. Halfway, the first lines are dark and the rest light. After
  resizing from 1440 to 390 mid-page, it still runs and ends dark.
- **Accessibility** (`scripts/checks/a11y.cjs`, axe-core 4.14.0):
  - **0 violations on every page at rest**, desktop and phone, at load and scrolled to the end, and with the phone sheet
    open;
  - with a desktop menu open: 1, Radix's focus proxy (`aria-hidden` + `tabindex=0`, inside
    `@radix-ui/react-navigation-menu`), DEFERRED 15;
  - keyboard:
    - menus: Tab to Product, Enter opens, Tab enters the panel (the current page's link has `aria-current`), Escape
      closes and returns focus, ArrowRight moves to Industries, and at 768 px the panel sits inside the screen
      (226–542);
    - phone sheet: Enter opens, focus stays inside for 25 Tabs, Escape returns focus to the button;
    - tabs: ArrowRight/End select, only the active panel shows, Tab enters the panel, and at 320 px the last tab scrolls
      into view;
    - FAQ: Enter toggles, Tab + Enter opens the next and closes the first;
    - every Tab stop on the five pages (14–24 each) has a 2 px ring and comes on screen.
- **DEFERRED 6 found and fixed.** Smooth scrolls through the pinned layer section stopped part way in Chromium: "Watch
  it work" stopped at scrollY 4580 of 7709, and phone links did the same. The cause was motion's frame-by-frame height
  animation on the open layer, and on phones a list that opened and closed under the reader. Now "Watch it work" from
  the top lands centred on the clip with the card flat (rotateX ≈ 0, centre 42 px off). The same holds from mid-tilt,
  in Chromium and WebKit.
- **Links** (`scripts/checks/links.cjs` against `scripts/checks/serve.cjs`, which applies `vercel.json`):
  - every internal link on the five pages (desktop, both menus, phone sheet) answers 200, and every `#fragment` exists;
  - every Book a demo is `BOOK` in a new tab with `noopener` and a `data-cta`;
  - `/about`, `/about/`, `/about.html` and `/landing-pages/about.html` answer **301 → /company/** in one hop;
  - `/product` etc. answer 308 to the slash;
  - the 12 FLIP pages answer 200.

  **On the preview itself** the redirect could not be checked: Deployment Protection answers every unauthenticated
  request with a 302 to Vercel's login, and I didn't make a bypass link. Signed in to Vercel, open
  `<preview>/about/`; or after the merge run `curl -sI https://www.tryvertex.tech/about/`.
- **Analytics** (`scripts/checks/analytics.cjs`, W02's method): a fake-key build served as www.tryvertex.tech with
  `/ingest` answered locally and every outside request refused. On each page: 1 `$pageview`, and one `cta_clicked` per
  click with the right name:
  - home: `demo_nav`, `demo_hero`, `demo_contact`, `demo_footer`;
  - Product and Manufacturing: those plus `demo_card`;
  - Security: `demo_nav`, `demo_contact`, `demo_footer`;
  - Company: `demo_nav`, `demo_contact`, `contact_email`, `demo_footer`.

  URLs kept only `utm_source`, there was no `$set`, nothing was stored, and nothing left the machine (30/30). The
  keyless build has no PostHog code in the site's chunks. No real event was sent.
- **Other ways it could break:**
  - **marquee at 320 px:** it scrolls inside its mask, nothing cut; it pauses on hover and on focus (the strip is a
    focusable group), and under reduced motion it is a still, wrapped row;
  - **tabs at 320 px:** the row scrolls sideways and the selected last tab scrolls into view;
  - **nav panel near the right edge:** panels are centred under the pill bar, inside the screen at 768 px;
  - **a long headline at 768 px:** none ends in a lone word;
  - **the dark closing panel in WebKit:** it renders as in Chromium;
  - **smooth scroll to the clip mid-tilt:** it lands flat (above);
  - **the scroll reveal after a resize:** it works (above);
  - **the typewriter in a background tab:** with frames withheld for 2 s, it resumes where it stopped (36 → 39 of 98
    characters, then finishes) instead of skipping ahead;
  - **several clips on a phone:** there are no recordings yet (DEFERRED 1), so every clip is a `ClipSlot`. The two-at-a-
    time player (`src/components/vx/Clip.tsx`) is in place and wasn't exercised with real video.

**Lighthouse (mobile, `scripts/checks/serve.cjs` with brotli; Lighthouse 13.6.0).** Accessibility is **100 on every page
in every run**, and CLS is **0** in every run. Performance depends on this Mac's load: Docker's VM ran at 140% CPU for
the later runs, and Lighthouse's own CPU benchmark fell from ~3,300 to ~1,600. It still applies its fixed 4× slowdown, so
the later runs emulate a phone about twice as slow.

| Page | quiet host (build `d1b277b`, index ~3,300) | final build, loaded host (best of 3, index ~1,500) | final build, loaded host, CPU slowdown 2× (best of 2) |
|---|---|---|---|
| Home | **97** · FCP 1.6 s · LCP 1.6 s · TBT 110 ms | 63 · LCP 0.9 s · TBT 3.2 s | **95** · LCP 0.9 s · TBT 130 ms |
| Product | **97** · LCP 1.7 s · TBT 60 ms | 80 · LCP 0.8 s · TBT 600 ms | **94** · LCP 0.8 s · TBT 150 ms |
| Manufacturing | **94** · LCP 1.9 s · TBT 200 ms | 76 · LCP 1.0 s · TBT 840 ms | **94** · LCP 1.0 s · TBT 150 ms |
| Security | **99** · LCP 0.8 s · TBT 60 ms | 88 · LCP 0.8 s · TBT 360 ms | 76 · LCP 0.8 s · TBT 690 ms |
| Company | **98** · LCP 1.6 s · TBT 20 ms | **95** · LCP 1.7 s · TBT 170 ms | **97** · LCP 1.6 s · TBT 60 ms |

What changed between those two builds lowers the work. Headings measure their lines once, as they near the screen. The
hero keeps its animated headline: handing back to a plain one had made a late LCP of 6.1 s, now 0.9 s. The grain starts
when the browser is idle. The run-to-run spread at the same index is wide: Security 71–99, Home's TBT 1.1–6.3 s. So **the
≥ 90 target is met on a quiet machine, and not shown on this loaded one.** Run Lighthouse or PageSpeed Insights on
production after the merge.

Other fixes from the checks:
- Lighthouse first scored home 80 / 96. Every below-the-fold block was armed at once at load: a ~1 s long task, plus the
  reveal lines' light tint sitting where axe reads it. Blocks now arm as they near the viewport.
- The keyless build ships no analytics code.

**Packages and components** (all new code pinned):
- npm, exact versions: `@radix-ui/react-navigation-menu` 1.2.3, `@radix-ui/react-dialog` 1.1.4 and
  `@radix-ui/react-tabs` 1.1.2 (Dec 2024, the accordion's release);
- shadcn/ui new-york-v4 navigation-menu, sheet and tabs at shadcn-ui/ui `e62c943`;
- Magic UI marquee at magicuidesign/magicui `6f7b531`.

Provenance and edits: `CLAUDE.md`.

**Preview:** https://vertex-site-1o3lpaoxj-vertex-745f.vercel.app (git, `w04` at `04c2899`: all of W04's code and
records, target preview, Ready). This line's own commit makes one more preview with nothing else changed. Earlier,
https://vertex-site-7b343iblm-vertex-745f.vercel.app (`f5e4d3f`). Behind Vercel's protection: open them signed in.

**DEFERRED:**
- 3 updated (`/security/` and `/about/` retired);
- 6 done;
- new: 9 job pages, 10 stat cells, 11 certifications, 12 a general home hero, 13 prerendering, 14 careers, 15 axe with a
  nav menu open (Radix), 16 headings at 320 px.

**To go live (Raahil):** merging `w04` into `main` is the production deploy. It is a fast-forward (`main` is
`w04`'s base). In a terminal, from `~/Raahil CP/Projects/vertex`, pull first:
`git fetch origin && git switch main && git pull --ff-only && git merge --ff-only origin/w04 && git push origin main`.
Then:
- open the five pages on www.tryvertex.tech;
- check that `curl -sI https://www.tryvertex.tech/about/` answers 301 → /company/;
- re-scrape the home URL in LinkedIn's Post Inspector for the new card;
- run PageSpeed Insights on each page.

## W03 — a favicon and a share card from the real logo; the logo grid stays (30 Nov 2026)

**Branch `w03`**, from `w02` (6e0af7b). Raahil's round, in his order: (1) the systems logo grid stays as it is
(DEFERRED 2 closed, no change to `SYSTEMS`); (2) a favicon from the real Vertex logo, and an Open Graph image with the
logo and the home headline, so shared links show a card. Everything else as it is. Not live: production is still W02
(`main` at c6daad2).

| Commit | What |
|---|---|
| `ab0d7a7` | DEFERRED 2 closed: the logo grid stays |
| `ca5ee34` | `public/icon.svg`, `favicon.ico`, `apple-touch-icon.png`, `og.png`; `scripts/brand/render.cjs`; the icon links and card tags in `index.html` |
| records | `CLAUDE.md` (the favicon and card section), `DEFERRED.md` (4 and 5 done for home, 8 new), this entry |

**The logo.** `Startup-IDEA/Vertex-logos/vertex_avatar_logo.svg` (28 Oct), whose 10 shapes are exactly
`Vertex_D9.svg`'s (the mark, then V E R T E X), in the avatar's `#111111` and `#f15a29`. The script takes the shapes
from the file and Chromium renders them; nothing is redrawn. The light variants D11/D12 use white for the dark half,
so `icon.svg` does too in dark mode.

**What was made** (all in `public/`, served from `/`):
- `icon.svg` (670 B): the mark in a square with 6% clear space; `#111111` turns `#ffffff` under
  `prefers-color-scheme: dark`.
- `favicon.ico` (3.8 KB): 16, 32 and 48 px PNG frames of the light mark on transparent.
- `apple-touch-icon.png` (180 px, 3.7 KB): the mark on white at the avatar's proportion (`vertex_avatar.png`).
- `og.png` (1200x630, 43 KB): paper `#eeeae3`, the site's six column rules, the logo as in the nav (mark 60 px,
  wordmark 26 px) top left, and "Twelve systems. / One coworker who reads them all." bottom left in the hero's type
  (Geist 400 from `public/fonts/geist.woff2`, -0.045em, line height 0.96, second line `#47423b`). The script fits
  the longer line to the card's width (74 px) and fails if Geist didn't load or a line overflows.
- `index.html`: `<link rel="icon" href="data:,">` became `favicon.ico` (`sizes="32x32"`), `icon.svg` and the apple
  touch icon. Added: `og:type`, `og:site_name`, `og:url` (https://www.tryvertex.tech/), `og:title` and
  `og:description` (the page's own title and description), `og:image` (https://www.tryvertex.tech/og.png, with
  type, 1200x630 and alt text) and `twitter:card` `summary_large_image`. No canonical link (not asked).

**Checks.**
- The page is unchanged: the screenshot diff against the approved build again, 22 + 20 pairs, highest 2 px
  (0.0002%), the same noise as W02; same heights (16,366 / 14,454 px); no console errors.
- `vite preview`: `/favicon.ico` (image/x-icon), `/icon.svg` (image/svg+xml), `/apple-touch-icon.png` and `/og.png`
  (image/png) all 200; `/flip/` 200.
- Desktop Chrome, against a server that logs requests: it fetched `/icon.svg` (not the ICO); 12 requests, none failed.
- Looked at: the SVG at 16, 32 and 64 px on a light and a dark tab colour (legible in both); the ICO frames (the dark
  half fades on a dark tab: it is the light-only fallback); the touch icon; the card (`shots/w03/`).
- The card can't be checked on a real unfurl until it is live: the preview is behind Vercel's protection, which link
  scrapers can't pass.

**Preview:** https://vertex-site-khpakvevn-vertex-745f.vercel.app (git, `w03` at `ca5ee34`, target preview, Ready;
the same `main-CLJjLTnK.js` and `main-ClG-kQdk.css` as W02; `index.html` 1.43 kB). Behind Vercel's protection.

**DEFERRED:** 2 closed; 4 and 5 done for home; 8 new (the FLIP pages have no favicon and no card image; Raahil's call).

**To go live (Raahil):** merging `w03` into `main` is the production deploy (git integration). It is a fast-forward
(`main` is an ancestor of `w03`). **terminal**, from `~/Raahil CP/Projects/vertex`:
`git fetch origin && git switch main && git merge --ff-only origin/w03 && git push origin main`. Then: the tab shows
the mark on https://www.tryvertex.tech; https://www.tryvertex.tech/og.png answers; paste the home URL into LinkedIn's
Post Inspector or a Slack message and see the card.

## W02 — the new homepage, exactly as approved (29–30 Nov 2026)

**Branch `w02`**, from local `w01` (8664da0). `w01` has no upstream and isn't on `origin`, so pushing `w02` also
publishes W01's 14 commits. **Live since 30 Nov 2026, 00:11 IST** (18:41 UTC on the 29th): on Raahil's word, `main`
was fast-forwarded to `w02` (`8fa31c7..c6daad2`, 21 commits, W01 and W02) and pushed, and Vercel's git integration
built production (`vertex-site-3bfw5ypz4`, target production, Ready, served at www.tryvertex.tech). Launch checks at
the end of this entry.

**What landed.** Vertex's new homepage (an AI coworker for manufacturers) is the home at `/`, copied byte for byte from
`~/Raahil CP/Projects/vertex-site-reference/source/`: `src/components/**`, `src/sections/**`, `src/lib/utils.ts`,
`public/art/*` (nine paintings, three masks), `public/fonts/*` (Geist, Geist Mono 400/500), `index.css` as
`src/site.css`, `main.tsx` as `src/site-main.tsx`. Wiring: `index.html` is the reference's (loading `site-main.tsx`,
the empty favicon kept, no `noindex`); Tailwind 4 runs in Vite and scans only the page; every "Book a demo" and "Ask
about your system" opens the booking page (`BOOK`, `src/lib/links.ts`) in a new tab; and the page's own `[data-cta]`
buttons send `cta_clicked`. The old ThreeUI home and every FLIP page are untouched and still answer at their URLs.

| Commit | What |
|---|---|
| `ffdea8c` | deps: motion 11.18.2, @radix-ui/react-accordion 1.2.2, clsx 2.1.1, tailwind-merge 3.7.1, tailwindcss and @tailwindcss/vite 4.1.18 (exact) |
| `ee33cbe` | copy: the reference files, unedited |
| `a0bdb4c` | wiring: `index.html`, `vite.config.ts`, `site-main.tsx`, `site.css`, `src/lib/links.ts`, the booking hrefs |
| `b778c54` | analytics: `listen()` in `src/posthog.ts` counts `[data-cta]` clicks; the six `data-cta` names |
| records | `CLAUDE.md`, `BUILD_LOG.md`, `DEFERRED.md`, `scripts/shotdiff/` (this entry's commit, and the one adding the preview URL) |

**Files changed outside the copy:** `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`,
`src/lib/links.ts` (new), `src/posthog.ts`, `scripts/shotdiff/capture.cjs` and `diff.cjs` (new), `CLAUDE.md`,
`BUILD_LOG.md`, `DEFERRED.md` (new). `tsconfig.json` needed no change: `tsc` accepts the copied files as they are.

**sha256, reference against this repo** (first 16 hex digits). The four Part 3 files differ by exactly the edits
listed in `CLAUDE.md`; every other file is identical.

| Reference (`source/`) → this repo | reference sha256 | this repo sha256 | |
|---|---|---|---|
| `public/art/forging.webp` | `af2fdf7f042bd73c` | `af2fdf7f042bd73c` | identical |
| `public/art/hand_wide.webp` | `ac09287115af4e6d` | `ac09287115af4e6d` | identical |
| `public/art/hero.webp` | `45c4f352545b50f3` | `45c4f352545b50f3` | identical |
| `public/art/ivry.webp` | `271d62e8b997763d` | `271d62e8b997763d` | identical |
| `public/art/kandinsky.webp` | `9acc0b8909debd5a` | `9acc0b8909debd5a` | identical |
| `public/art/klee.webp` | `82006c2a7eb3031c` | `82006c2a7eb3031c` | identical |
| `public/art/klint.webp` | `8e05967b65682751` | `8e05967b65682751` | identical |
| `public/art/lazare.webp` | `35b373904113c151` | `35b373904113c151` | identical |
| `public/art/mask-tb.png` | `d0df9da1950b8a07` | `d0df9da1950b8a07` | identical |
| `public/art/mask-tb2.png` | `5d1e8fe920536935` | `5d1e8fe920536935` | identical |
| `public/art/mask-tb3.png` | `0c976f3cd9c921c4` | `0c976f3cd9c921c4` | identical |
| `public/art/proun.webp` | `fc731ed71751359f` | `fc731ed71751359f` | identical |
| `public/fonts/geist-mono-400.woff2` | `3f98383b122fe015` | `3f98383b122fe015` | identical |
| `public/fonts/geist-mono-500.woff2` | `72971bd4908d3984` | `72971bd4908d3984` | identical |
| `public/fonts/geist.woff2` | `19f9c92546aa300c` | `19f9c92546aa300c` | identical |
| `src/components/aceternity/container-scroll-animation.tsx` | `773b1dc0764b56f2` | `773b1dc0764b56f2` | identical |
| `src/components/magicui/safari.tsx` | `27ecad069601a234` | `27ecad069601a234` | identical |
| `src/components/reactbits/BlurText.tsx` | `c29caee403216e9d` | `c29caee403216e9d` | identical |
| `src/components/reactbits/Noise.tsx` | `bb913f2b9d28c87d` | `bb913f2b9d28c87d` | identical |
| `src/components/ui/accordion.tsx` | `24c6f927216ba338` | `24c6f927216ba338` | identical |
| `src/components/vx/logo-data.ts` | `95a331f4cc26c879` | `95a331f4cc26c879` | identical |
| `src/components/vx/primitives.tsx` | `b92a9cd63f5cf958` | `b92a9cd63f5cf958` | identical |
| `src/lib/utils.ts` | `9304a861c8673bee` | `9304a861c8673bee` | identical |
| `src/sections/Bottom.tsx` | `178f47a20ec7e074` | `ddc016f92adcdf48` | edited (Part 3) |
| `src/sections/Middle.tsx` | `e5a13e65c0e4de4e` | `e5a13e65c0e4de4e` | identical |
| `src/sections/Top.tsx` | `e374cdb34604447a` | `b2659b41efa641df` | edited (Part 3) |
| `src/index.css` → `src/site.css` | `622633c834568db8` | `99fc2a3cec6aa644` | edited (Part 3) |
| `src/main.tsx` → `src/site-main.tsx` | `193eeaa7d36e52a0` | `10609824ad84f291` | edited (Part 3) |

**The CSS.** Every one of this build's 553 CSS rules is in the approved page's CSS, with the same body except three:
the font URLs (`/fonts/…` here, `./fonts/…` there, the same files at `/`), and fallback and theme variables that only
the approved CSS's 125 extra utility rules use. The reference's Tailwind scanned its whole folder (README, lockfile)
and generated classes like `.container`, `.sticky` and `.italic` that no element on the page uses.

**Screenshot diff** (`scripts/shotdiff/`, how-to in `CLAUDE.md`): the approved build on 4173 against `vite preview` on
4174, Playwright Chromium 1255, reduced motion, film grain hidden; pixelmatch at threshold 0.1. Both pages are 16,366 px
tall at 1440x900 and 14,454 px at 390x844 (22 and 20 steps; the reference's `shots/` has 21 phone shots, from a setup
not recorded). Highest pair: 0.0003% (1 px). The first run's highest was 0.001% (the seal's anti-aliased edge, and dots
where an eyebrow rule draws in across the column rules).

| 1440x900 | differing | 390x844 | differing |
|---|---|---|---|
| desktop_00 | 0.0000% (0 px) | phone_00 | 0.0000% (0 px) |
| desktop_01 | 0.0000% (0 px) | phone_01 | 0.0000% (0 px) |
| desktop_02 | 0.0001% (1 px) | phone_02 | 0.0000% (0 px) |
| desktop_03 | 0.0000% (0 px) | phone_03 | 0.0003% (1 px) |
| desktop_04 | 0.0000% (0 px) | phone_04 | 0.0000% (0 px) |
| desktop_05 | 0.0000% (0 px) | phone_05 | 0.0000% (0 px) |
| desktop_06 | 0.0001% (1 px) | phone_06 | 0.0000% (0 px) |
| desktop_07 | 0.0000% (0 px) | phone_07 | 0.0003% (1 px) |
| desktop_08 | 0.0000% (0 px) | phone_08 | 0.0000% (0 px) |
| desktop_09 | 0.0000% (0 px) | phone_09 | 0.0000% (0 px) |
| desktop_10 | 0.0000% (0 px) | phone_10 | 0.0000% (0 px) |
| desktop_11 | 0.0000% (0 px) | phone_11 | 0.0000% (0 px) |
| desktop_12 | 0.0000% (0 px) | phone_12 | 0.0000% (0 px) |
| desktop_13 | 0.0000% (0 px) | phone_13 | 0.0000% (0 px) |
| desktop_14 | 0.0000% (0 px) | phone_14 | 0.0000% (0 px) |
| desktop_15 | 0.0000% (0 px) | phone_15 | 0.0000% (0 px) |
| desktop_16 | 0.0001% (1 px) | phone_16 | 0.0000% (0 px) |
| desktop_17 | 0.0000% (0 px) | phone_17 | 0.0003% (1 px) |
| desktop_18 | 0.0000% (0 px) | phone_18 | 0.0000% (0 px) |
| desktop_19 | 0.0002% (2 px) | phone_19 | 0.0000% (0 px) |
| desktop_20 | 0.0000% (0 px) |  |  |
| desktop_21 | 0.0000% (0 px) |  |  |

**By eye, motion on, both pages driven the same way** (numbers compared as well as pictures): nothing looks different.
- Hover lines on boxes: the hatch shows at opacity 1 on hover, same pattern.
- The nav's grey glow: follows the pointer (`--mx`/`--my`), lit at 1, identical crop.
- Paintings fade at the top and bottom only: every band has the same mask (`mask-tb`, `mask-tb2`, `mask-tb3`).
- "How it connects": at nine scroll steps the tilt matches exactly (rotateX 20° → 15.84° → 11.68° → 7.52° → 3.36° → 0).
  It is flat by the time the card's middle reaches mid-screen, with its bottom still on screen.
- The layer stack: 1, 2, 3, 4, 5 plates as you scroll, the matching list item open, on both.
- Bento clip sizes: 1366x768 and four of 664x415 at 1440; five of 348x218 at 390; the same on both.
- The painted "Vertex" in the footer: `ivry.webp` clipped to the text at the same background position.

**Console and network** (`vite preview`, motion on, scrolled to the end at both sizes): 18 requests, all 200 (the
page, its CSS and JS, 12 `art/*`, 3 `fonts/*`), no console errors or warnings, no request off the machine.
`npm run dev` works. On this Mac it takes 3001 because Docker holds 127.0.0.1:3000; the page loads with no errors and
one motion dev-only warning.

**Booking and analytics.** All six booking links (`demo_nav`, `demo_hero`, `demo_card`, `demo_contact`, `demo_footer`
x2) open exactly `BOOK` in a new tab with no `window.opener` (the booking site answered by a local stub). With the key
unset (the preview build), home's bundle has no PostHog code and no request goes to `/ingest`. The tryvertex.tech
check, without sending a real event: a build with a fake key, served under the hostname tryvertex.tech (Chromium
`--host-resolver-rules` mapping it to 127.0.0.1). The test answered every `/ingest` request itself, refused every
other outside request, and cleared posthog-js's bot checks for the run (it drops `HeadlessChrome` and
`navigator.webdriver`). Opened with `?utm_source=w02check&gclid=DROPME&email=x#frag`, the page sent one `$pageview`
and one `cta_clicked` per click, each with the right `cta`. `$current_url` kept only `utm_source`. No `$set`; no cookie,
localStorage or sessionStorage; an in-page link click sent nothing.

**Keyboard** (1440x900): 30 Tab stops, each with the 2px ink outline (`:focus-visible`). They are the skip link, the
logo, the four nav links, both Book a demo buttons up top, See how it reads, Ask about your system, the five layers,
the five FAQ questions, and the hand's and the footer's links. On seven of them the ring was also checked in
screenshot pixels. Enter on "How it works" goes to `#how`; on the second FAQ question it opens it and closes the
first; on layer 03 it scrolls to it and opens it; on the nav's Book a demo it opens the booking page in a new tab. One
thing found, the same on the approved page: with smooth scrolling, Tab from the last layer to the first FAQ question
leaves the question off screen (DEFERRED 6).

**Anything not identical:** the CSS differs only in unused rules and the font URL spelling (above). The page's
markup differs only in the booking links (`href`, `target`, `rel`, `data-cta`) and `<Analytics />`, which renders
nothing. The build is `index.html` plus CSS and JS files instead of the approved one-file page (as instructed).

**Preview:** https://vertex-site-i5o5x3bg8-vertex-745f.vercel.app (`vercel` from a detached worktree of
`bceb6b6`, target preview, Ready). Pushing `w02` also made a git preview of the same commit,
https://vertex-site-pljgkabwc-vertex-745f.vercel.app. Both built `main-CLJjLTnK.js` and `main-ClG-kQdk.css`, the same
content hashes as the build the checks above ran on, and neither has a PostHog key. Both sit behind Vercel's
Deployment Protection, so open them signed in to Vercel. (No share link or bypass secret was made to check them.)

**DEFERRED:** 1 demo clips, 2 the logo grid against what Vertex has run on, 3 linking the FLIP pages, 4 favicon,
5 Open Graph image, 6 Tab from the layers to the FAQ, 7 Tailwind's DEP0205 warning under Node 26.

**How it went live.** Raahil chose the merge over the CLI step written here before: `git merge --ff-only w02` on
`main`, `git push origin main` at 18:41:36 UTC; the git build was Ready at 18:41:56. It built the same CSS
(`main-ClG-kQdk.css`) plus `main-Bur45ylq.js` and `posthog-DS7Y7tHu.js` (the production key is set; previews have none).
tryvertex.tech redirects to www.

**Launch checks on www.tryvertex.tech** (30 Nov, 00:13–00:17 IST):
- **The new home:** the screenshot diff against the approved build, run on production itself: 22 + 20 pairs, highest
  0.0001% (1 px; 4 pairs have 1 px, the rest none), same page heights. 19 requests per load at 1440 and 390, none
  failed or 3xx/4xx/5xx; all 12 `art/*` and 3 `fonts/*` 200. The one desktop run that took screenshots logged four
  Chrome "GPU stall due to ReadPixels" warnings; four runs without screenshots, two on production and two on the
  approved build, logged none, so it is the screenshot readback, not the page.
- **Book a demo:** all six links open `BOOK` in a new tab with no opener (the booking site stubbed in the browser).
- **PostHog:** one browser made to look like a real one (see CLAUDE.md), tagged `utm_source=claude-check` (the
  dashboard excludes it), sent one page view and one Book a demo click. `/ingest` answered `{"status":"Ok"}` for both,
  and PostHog's events (project FLIP, HogQL, `$host = 'www.tryvertex.tech'`, last 30 minutes) show exactly those
  two: `$pageview` 18:45:24 UTC and `cta_clicked` `demo_hero` 18:45:29 UTC, `$current_url`
  `https://www.tryvertex.tech/?utm_source=claude-check`. No cookie, localStorage or sessionStorage. The plain
  headless runs sent nothing (posthog-js treats them as bots).
- **/flip/:** 200, "FLIP | 2D engineering drawings to checked 3D CAD | Vertex", its h1, no console errors.

This launch record is committed on `w02` only. Pushing it to `main` would trigger a second production deploy (the same
build), so it reaches `main` with the next merge.
