# vertex — the tryvertex.tech website

Read this first, then `BUILD_LOG.md` (newest first) and `DEFERRED.md`. The round's prompt is `W0x_PROMPT.md` in the repo
root (gitignored). The standing rules of the product repo apply here too (`../Startup-IDEA/CLAUDE.md`): never print or
commit a key, no customer names or customer drawings anywhere, and nothing deployed by you except `vercel` previews.
**Raahil runs `vercel --prod`.** Keep this file current whenever anything below changes.

Vite 5 + React 18 + TypeScript (strict off), Tailwind 4 and motion for the five pages. Vercel project `vertex-site`
(team vertex-745f), production at www.tryvertex.tech, `vercel.json` (PostHog `/ingest` rewrites, old-URL redirects).

## What serves what

| URL | Comes from |
|---|---|
| `/` (home), `/product/`, `/manufacturing/`, `/security/`, `/company/` | `index.html`, `product/index.html`, `manufacturing/index.html`, `security/index.html`, `company/index.html` (each page's head: title, description, canonical, `og:`, icons, preloads), each loading its entry `src/pages/<page>.tsx`. Every entry calls `mount()` in `src/site/Shell.tsx` (skip link, `Nav`, `Footer`, `Noise`, `<Analytics />`) with its sections from `src/sections/`. Words: `src/content/`. CSS: `src/site.css`. |
| `/flip/`, `/how-it-works/`, `/samples/` (+ `engine/`, `bracket/`), `/use-cases/`, `/resources/` (+ three guides), `/privacy/`, `/terms/` | the FLIP pages: written in `site-src/` (`layout.mjs`, `pages/`), rendered by `npm run pages` into `public/<path>/index.html`; their CSS and JS are `public/site/`. They don't load the site bundle. |
| `/about`, `/about/`, `/about.html`, `/landing-pages/about.html` | 301 to `/company/`, one hop (`vercel.json`) |
| `/assets/site-analytics.js` | `src/site-analytics.ts`, a separate rollup input under a fixed name; the FLIP pages load it |
| `/art/*`, `/fonts/*`, `/images/*` | `public/art` (paintings, masks), `public/fonts` (Geist), `public/images` (the founders' photos) |
| `/icon.svg`, `/favicon.ico`, `/apple-touch-icon.png`, `/og-w05.png` | `public/`, made by `scripts/brand/render.cjs` from the real logo (W03; the share card renamed in W05); linked from the five pages' heads |
| `/sitemap.xml`, `/robots.txt` | `public/` (the five pages) |

- Vite builds the five HTML files as a multi-page app (`rollupOptions.input` in `vite.config.ts`, plus `site-analytics`).
  The shared code lands in one chunk; each page's own entry is small.
- **Art paths are absolute** (`/art/…`, `url(/art/…)`), so pages below the root find them. The fonts are `/fonts/…`.
- **Retired FLIP pages (W04):** `security` and `about` are gone from `MODULES` in `site-src/build.mjs`, with their modules
  and their output (`/security/` is now the new Security page; `/about…` redirects to `/company/`). The other FLIP pages
  are as they were; their own nav still links `/security/` and `/about/`, which now land on the new pages.
- **The old ThreeUI home is kept but unused:** `src/main.tsx`, `src/index.css`, `src/Scene.tsx`, `src/shaders/`,
  `public/landing-pages/` (`sublevel-studio.html` still answers at its URL; nothing links to it). Don't delete it unless
  a round says so.
- The new nav and footer have no links to the FLIP pages (DEFERRED 3).
- **Tailwind scans only the five pages' files:** `src/site.css` starts with `@import "tailwindcss" source(none);` and
  `@source` lines for `./components`, `./sections`, `./pages`, `./site` and `./content`. A new folder whose files use
  Tailwind classes needs its own `@source` line. Without `source(none)` it would read `public/` (the 1.9 MB ThreeUI page,
  the FLIP pages) and `site-src/` and put their class names in the CSS.

## Copy and components (W04; the W02 copy-exactly rule has ended for layout and words)

- **`docs/copy.md` is the source of every word on the five pages** (Raahil's approved copy, 30 Nov 2026). Change the copy
  there first, then in `src/content/` (typed modules: `site.ts` for nav, footer, closings and paths; `sections.ts`;
  `jobs.ts`; `teams.ts`; `faq.ts`; `founders.ts`; `systems.ts`), in the same commit. Nothing in [brackets] ships.
  Words that aren't in it don't ship either (the only extras are screen-reader labels and the `ClipSlot` labels).
- **Eyebrows are `[01]  LABEL`** (W02's approved style, restored in the W04 fixes; `docs/copy.md`'s headings write
  `01 · Label`). Hero eyebrows (the page's name) have no number.
- **Library components keep the rule:** don't regenerate, update or restyle the React Bits, Aceternity, Magic UI or
  shadcn/ui components beyond the edits recorded below. A new one is copied from its registry at a pinned commit and
  recorded here. New npm packages: `npm i -E`, a release at least two weeks old.
- **No new hand-made illustrations.** Sections are built from the Vertex primitives (`Framed`, the hatch, `VRules`,
  `Painting`, `ClipSlot`, `Eyebrow`), the paintings in `public/art/`, and library components. Every demo-clip spot is a
  `ClipSlot` until there are recordings (DEFERRED 1, the top website item; `src/components/vx/Clip.tsx` plays a `src`
  when given one): a quiet hatched panel with its label, no play button and no note. Home's second hero button reads
  "See how it works" (to `#how-it-works`) until `HOW.clip.src` is set, then "Watch it work" (to the clip).
- **Proof:** while `PROOF_STATS` is empty the section's heading is the rollout's ("An engineer on your floor…") and the
  panel doesn't repeat it; the stat cells bring back "Measured on your numbers, not ours." (`src/sections/Proof.tsx`).
- **Vertex augments people (W05):** the copy says what Vertex does for a team, not whom it replaces: no "AI
  workforce", the job cards are named for the work (Expediting, Estimating, Planning, Engineering checks), and the
  closings alternate so pages don't repeat each other: `TEAM_CLOSING` ("Your team, minus the legwork.") on home and
  Manufacturing, `CLOSING` ("Your next hire doesn't need a desk.") on Product and Security (`src/content/site.ts`).
  Internal keys (`expediter`, `#jobs`) keep their old names.
- **Paintings:** each band fades at the top and bottom only (the `mask-tb*` masks); no painting twice on one page (the
  footer's painted wordmark is chrome). Re-crop with `object-position`, never re-encode. The security cards' art is per
  page (`CARD_ART` in `src/content/sections.ts`): home Klee, af Klint, Guillaumin; Security Weir, af Klint, Kandinsky.
  Never two paintings in a row (the layout check): Product's "How it works" has no band of its own (`art={null}`) and
  sits over the foot of the hero's Proun instead. Dark paintings (Weir's forge: home's security band, Manufacturing's
  hero) use the tighter `mask-tb3.png`, so the top edge doesn't fade to grey haze; a hero's mask is `art.mask` on
  `PageHero`, and the page's `index.html` preloads that mask.
- **Content over a painting** (W04, Company and Product): the next section rises over the hero painting with a
  negative top margin worked out from the hero band's height, `clamp(380px, 54vw, 760px)`. Company (W05): the painting
  is the founder cards' backdrop, their tops at 45% of its height from md (overlap 0.55H + 76 px: the eyebrow's 28 px label and its 48 px gap) (the upper smoke and the poplars above them,
  the skyline beside them at wide screens; 50% would leave about 40% of a 1280x720 screen as bare art above them), and
  below md the first card from two-thirds of the way down, under the skyline. Product: over its faded foot, the eyebrow
  at 84%, the heading from about 88%. Text on art must read at 4.5:1 against the pixels behind it (the layout check's
  art rule): dark ink does from the fade down; the grey eyebrow never does, so `Eyebrow onArt` puts its label on paper.
  A card over art needs `!bg-[var(--paper)]`: `.framed`'s own background is unlayered CSS and beats a `bg-` class.

### Where each library component comes from

| File | Origin | Changed from the original |
|---|---|---|
| `src/components/reactbits/Noise.tsx` | React Bits, github.com/DavidHDev/react-bits, `src/ts-tailwind/Animations/Noise` (W02, via the reference) | none |
| `src/components/reactbits/BlurText.tsx` | React Bits, `src/ts-tailwind/TextAnimations/BlurText` (W02) | an `as` prop (W02) |
| `src/components/aceternity/container-scroll-animation.tsx` | Aceternity UI, ui.aceternity.com/registry/container-scroll-animation.json (W02) | paper bezel, softer shadow, reduced motion, straightens by mid-screen (W02); under reduced motion the header sits at its final lift (-100 px), so the card no longer covers its subline (W04) |
| `src/components/magicui/safari.tsx` | Magic UI, github.com/magicuidesign/magicui, `apps/www/registry/magicui/safari.tsx` (W02) | a `screen` slot (W02) |
| `src/components/ui/accordion.tsx` | shadcn/ui new-york-v4 Accordion (W02) | Radix import path, inline plus/minus, Vertex colours (W02) |
| `src/components/magicui/marquee.tsx` | Magic UI, magicuidesign/magicui@`6f7b531e77659855d4bc1bec8e20fdb0c8199b20`, `apps/www/registry/magicui/marquee.tsx`; keyframes from `apps/www/registry/registry-ui.ts` (in `site.css`) (W04) | `pauseOnHover` also pauses on focus inside it; the repeated copies are `aria-hidden` |
| `src/components/ui/navigation-menu.tsx` | shadcn/ui new-york-v4, shadcn-ui/ui@`e62c9435fff729a175f38983dee73b2cb4f6a069`, `apps/v4/registry/new-york-v4/ui/navigation-menu.tsx` (W04) | Radix import path (`@radix-ui/react-navigation-menu` 1.2.3), inline chevron (no lucide-react), trigger style as a string (no cva), Vertex colours, open/close motion in `site.css` (no tw-animate-css), the viewport centred under the whole pill bar |
| `src/components/ui/sheet.tsx` | shadcn/ui new-york-v4, same commit, `ui/sheet.tsx` (W04) | Radix import path (`@radix-ui/react-dialog` 1.1.4), inline close icon, Vertex colours, motion in `site.css` |
| `src/components/ui/tabs.tsx` | shadcn/ui new-york-v4, same commit, `ui/tabs.tsx` (W04) | Radix import path (`@radix-ui/react-tabs` 1.1.2), the "line" variant only (no cva), Vertex colours; the sliding underline is the page's (`src/sections/Teams.tsx`) |
| `ScrollRevealLines` in `src/components/vx/motion.tsx` | Vertex; its mechanics from Magic UI's Text Reveal (`apps/www/registry/magicui/text-reveal.tsx` at the same Magic UI commit) | by line instead of by word, colour instead of opacity, no sticky wrapper |
| `src/components/vx/logo-data.ts` | Simple Icons (CC0) via `@iconify-json/simple-icons` (W02) | the 20 app marks used |

The three Radix packages are from the same December 2024 release as `@radix-ui/react-accordion` 1.2.2, so they share
its internals (one copy of `react-primitive`, `dismissable-layer` and the rest).

## Motion (W04, Part 4)

The helpers are in `src/components/vx/motion.tsx`; `src/site/scroll.ts` settles the scroll position after the first
render (a `#fragment`, or a reload's saved position) before any of them decides anything.

- One thing moves per screen at a time. Only transform, opacity, filter and colour animate (the layer list's open text,
  inside the pinned section, uses a CSS grid-row transition; never motion's JS height animation there, which cancelled
  Chromium's smooth scrolls). Ease `[0.22, 1, 0.36, 1]`, 400 to 900 ms.
- Entry effects play once; scroll-linked effects follow the scroll both ways. The page is complete at rest, and the text
  is always real text in the DOM.
- **A starting state is set late:** `whenNear` arms a block once it comes within 30% of a screen below the viewport, and
  only if it is still below its trigger. A block already on screen or above it (a deep link, a reload halfway down, a
  fast scroll) stays final. Until armed, everything shows final, which is also what Lighthouse's and axe's runs see.
- Under `prefers-reduced-motion` nothing moves and the final state shows.
- **Effects:** hero headlines come in word by word (BlurText), after the plain headline's balanced lines are measured,
  then hand back to the plain headline; home's "lights-out" then dims from ink to `--ink-light` (#8a847b, 3.09:1 on
  paper, large text only). **Home's principle line** (W05, `HEROES.home.principle` in `src/content/sections.ts`,
  `PrincipleLine` in `src/sections/Hero.tsx`, `.t-principle` in `site.css`: 28–46 px, weight 300, ink): "Autonomy for
  the work. / Augmentation for the person.", a `<p>` under the `<h1>`, one sentence per line (two lines down to 390 px;
  balanced, so a narrower phone never leaves one word last). It is in the DOM from the first paint but transparent; its
  lines are read once the font has loaded, and each fades up 14 px, 120 ms apart, when the headline's last word lands
  (`onLand`; 6 s at most). Each line is a `w-fit` block (text-wide) that fades up without blur: as full-width blocks the first line outweighed
  the subline and became a late desktop LCP element (W05 review). Desktop LCP is "lights-out." from 1280 up (DEFERRED 18). Plain and still under reduced motion (so are the column rules, `.vrules`, since W05). Section headings: `Heading` (BlurText when 30% in view, same measuring). Cards and cells:
  `Rise` (fade up 12 px, 60 ms apart). Home's systems strip: a grid of framed logo tiles (3 rows
  from 768 px, 2 below; `STRIP_ROWS` in `src/content/systems.ts`) sliding left, one Magic UI `Marquee` per row. Every
  row moves at 30 px/s: its duration is its measured loop width over that speed, and each starts at its own offset so
  the seams don't line up. The whole grid pauses on hover, on focus and while the tab is hidden (`.vx-strip` in
  `site.css`); under reduced motion it is a still grid that wraps. Product: the example questions crossfade every
  3 s (paused on hover, focus and while hidden), the ⌘K/Ctrl K keycap presses once, the prompt types itself at 30 ms a
  character (time counts only while the page is visible), and a line fills across the five steps as the section
  scrolls. Manufacturing: the tab underline slides (`layoutId`), panels crossfade in 200 ms. Nav: panels 180 ms, the
  phone sheet 240 ms. Clips (once they exist) play only on screen, two at most.
- **Nothing sits under the nav.** The nav is a fixed pill (12 px down, 52 px tall); text scrolling past under it is fine,
  but nothing may rest there: not at a page's top, not in anything pinned or sticky. Pinned content starts 12 px below
  the pill (`navClear()` in `src/sections/HowItWorks.tsx`). The layout check's nav rule enforces it.
- **The layer section ("How it works", home 03 and Product 01)** pins from 1024 px wide and 640 px tall, with motion:
  from its top (eyebrow 12 px below the nav) through five steps of 480 px (`STEP`), letting go only after step 5 has had
  its 480. Only the active step's text shows; the others collapse to their titles. The rows move by transform over a
  list of fixed height (titles plus the tallest text), so nothing outside the list moves (no layout shift), and closed
  texts are only transparent (screen readers and search still read them). The column's sizes follow the screen's
  height (`FIT`), so it fits at 640 tall. A step's button has `aria-current="step"` when active; focusing one by
  keyboard scrolls to its step. Under 640 tall, with reduced motion, or below 1024 wide it doesn't pin: every step's
  text is open, and from 1024 the stack is sticky beside the list, a step lighting once its row passes 55% of the
  screen. The stack's base sits 112 px low so the full five-layer stack is centred.
- **In-page links** (`src/site/scroll.ts`): every `#link` (the menus, the footer, any link, on the same page or from
  another, or a loaded URL) lands its section's eyebrow (`[data-eyebrow]`) 24 px below the nav; a pinned section
  (`[data-pin]`) lands at its first step, pinned. After a load the page is held on the target while fonts, images and
  measured headings settle (up to 6 s, until the reader scrolls). `scroll-margin` alone landed short: every section has
  128–176 px of padding above its eyebrow. `scripts/checks/anchors.cjs` checks every link.
- **Gaps:** no stretch of a page taller than 40% of the screen with nothing in it (the layout check). Sections' top
  padding is `pt-sec` (`site.css`: 128 px, 176 from md, less under 680 px tall); the clip's fixed-height container gives
  its spare bands back with negative margins in `WatchClip`.
- **Kept as they were:** the layer stack's look (its plates now drop 30, not 160, as they come in: the top plate
  started behind the nav on short screens), the ContainerScroll clip, the painting parallax, the grain (it now starts
  after the load event), the hand. **Not now:** page transitions, number tickers, smooth-scroll libraries.
- **Scroll-reveal text, `ScrollRevealLines`:** each line starts at 18% of its own colour over `--paper` and darkens across
  its slice of the block's progress (the block's top at 85% of the screen to its bottom at 40%). Used in four places
  only: home's problem lines, home's "Meet Vertex" heading, Product's brain subline, Security's details. More would wear
  it out.
- Headings (`h1`–`h3`) wrap with `text-wrap: balance`. Where a phone still leaves a word alone, the copy module gives
  `narrowLines` (used below 640 px).

## The booking link and analytics

- **`BOOK` lives in two places:** `src/lib/links.ts` (the five pages) and `site-src/layout.mjs` (the FLIP pages). Change
  both together, then `npm run pages`.
- Analytics: `src/Analytics.tsx` loads `src/posthog.ts` only when `NEXT_PUBLIC_POSTHOG_KEY` is set (production only)
  and the host is tryvertex.tech or www.tryvertex.tech. No cookie, no localStorage, no person profiles; URLs keep only
  utm_* and ref. Events: `$pageview` (its path tells the pages apart) and `cta_clicked { cta }`. `listen()` counts a
  click on any `[data-cta]` whose name is in `CTAS`; use an existing name, or add it to `CTAS` in the same change.
  Names: `demo_nav` (the nav's Book a demo and the phone sheet's), `demo_hero` (any hero), `demo_card` (Ask about your
  system), `demo_contact` (the closings: the hand and the dark panels), `demo_footer`, `contact_email` (Company's Email us).
- posthog-js drops events from a browser that looks automated (a `HeadlessChrome` user agent or brand, or
  `navigator.webdriver`), so a Playwright check of analytics must clear those (`scripts/checks/analytics.cjs`).

## Running it

- `npm run dev`: port 3000 in `vite.config.ts`. On this Mac Docker holds 127.0.0.1:3000, so Vite takes 3001. The five
  pages answer at their URLs in dev. `vite dev` answers `/flip/` with the home shell; open `/flip/index.html` there, or
  use `npm run build && npx vite preview`, which serves every page at its real URL.
- `npm run build` = `tsc && vite build`. Under Node 26 it prints one `DEP0205 module.register()` warning from
  `@tailwindcss/node` 4.1.18 (DEFERRED 7); nothing else.
- Dev-only console noise: motion warns once "Please ensure that the container has a non-static position" (its
  `useScroll` check on `<html>`); production builds don't have it.

## The favicon and the share card (W03)

- Made by `NODE_PATH=<playwright dir>/node_modules node scripts/brand/render.cjs [logo.svg]`, which overwrites
  `public/icon.svg`, `favicon.ico`, `apple-touch-icon.png` and the share card (`CARD`, `og-w05.png`). The logo's shapes come from the logo file
  (default `../Startup-IDEA/Vertex-logos/vertex_avatar_logo.svg`: the same 10 shapes as `Vertex_D9.svg`, the mark
  then the six letters, in `#111111` and `#f15a29`); never redraw them by hand. The card's headline is `HEADLINE` in
  that script (W04: "The back office, / running {lights-out}.", braces in `--ink-light`): change it with the home hero
  in `src/content/sections.ts`, then render again. Under it (W05) the principle line, `PRINCIPLE` (38 px, weight
  300, one sentence per line), readable at LinkedIn's ~520 px preview.
- Chrome, Edge, Firefox and current Safari use `icon.svg` (the `sizes="32x32"` on the ICO link keeps Chrome on the
  SVG); its dark half turns white in dark mode. The ICO is the light version only.
- Sites that unfurl links cache the card by URL, so a changed card gets a new name (`CARD`; W05: `og-w05.png`, the
  old `og.png` deleted) and `og:image` in the five heads follows it; then re-scrape home in LinkedIn's Post Inspector.
- The FLIP pages keep `<link rel="icon" href="data:,">` and have no `og:image` (DEFERRED 8).

## Checks

Tools outside this repo (nothing added to `package.json`): a `playwright-core` whose Chromium and WebKit are installed
(on this Mac `~/Raahil CP/Projects/vertex-agents/web/node_modules/playwright-core` 1.65.1 matches the cached
`chromium-1255` and `webkit-2388`), and in a scratch folder `axe-core@4.14.0`, `lighthouse@13.6.0`, `pixelmatch@5.3.0`,
`pngjs@7.0.0` (`npm i --prefix <scratch> -E …`). Point `NODE_PATH` at a folder holding them.

1. `npm run build`, then serve `dist/` as Vercel would: `node scripts/checks/serve.cjs 4180` (brotli, `/assets` cached,
   `vercel.json`'s redirects). `vite preview` sends files uncompressed, so Lighthouse under-reports on it.
2. **The copy check:** `node scripts/check-copy.mjs http://localhost:4180` (or against `npx vite preview --port 4174`).
   It reads `docs/copy.md` itself, opens both menus, every tab and every FAQ item on each page, and confirms every
   heading, subline, card line, tab line and FAQ question and answer is there word for word (case, white space and
   curly quotes aside), the `<title>` and description match, and no `[` shows. Run it after any copy change.
3. `node scripts/checks/layout.cjs`: no text cut off and no heading ending in a word alone, at 320–1440 px, Chromium and
   WebKit, motion on and off (320 px still has a few; BUILD_LOG W04). Then the page rules, every page scrolled top to
   bottom at 1440x786, 1366x768, 1280x720, 1024x768, 1440x900, 1920x1080, 1440x640 and 390x844, motion on and off:
   nav (no text or 3D layer under the pill at a page's top or held there while it scrolls), paintings (never two in a
   row), empty (no stretch over 40% of the screen without text, a control, an image, a clip panel or a painting's solid
   part; the pinned scroll doesn't count) and art (text over a painting at 4.5:1 against the captured pixels, with the
   grain hidden). Then two W05 rules for single places: first (home's principle line whole and opaque in the first
   screen at 1440x900, 1280x720, 1024x768 and 390x844, and the hero's buttons too at the first two) and company (at
   1440x900, 1280x720, 1920x1080 and 1024x768, scrolled to where the cards first come fully into view: half of each
   card over the painting's solid part, at most 40% of the screen of bare art above them; at 390x844 the first card
   starts on the painting). `checks=` picks rules, `sizes=` the screens; `NODE_PATH` needs `pngjs` too. All of it in
   both browsers takes about 90 minutes.
4. `node scripts/checks/a11y.cjs`: axe on every page (0 violations at rest) and the keyboard paths (menus, sheet, tabs,
   FAQ, every Tab stop with a ring). One known axe hit only while a nav menu is open: Radix's focus proxy (BUILD_LOG W04).
   Its keyboard paths press Tab, so they hold in Chromium only: WebKit (like Safari by default) moves to buttons and
   links with Option-Tab (DEFERRED 17).
5. `node scripts/checks/reveal.cjs <out>`: the four scroll-reveal blocks, before/halfway/done, final colours AA.
6. `node scripts/checks/links.cjs`: internal links and fragments, Book a demo hrefs, the redirects, the FLIP pages.
   `node scripts/checks/anchors.cjs`: every in-page link (Product ▾ and the pages' own) followed from the same page
   (through the real menu or sheet), from another page and as a loaded URL, at seven screens, both browsers, motion on
   and off; each eyebrow must land 24 px below the nav (±2), "How it works" pinned at step 1 where it pins.
7. `node scripts/checks/analytics.cjs` (with a fake-key build served on 4181; the command is in the file).
8. Screenshots: `node scripts/shots/pages.cjs shots/<name> [browser=webkit] [reduce=1]` (1440x900 and 390x844, 85%
   steps, 900 ms waits; logs console errors and failed requests). `shots/` is gitignored.
9. Lighthouse (mobile): `CHROME_PATH=<Chromium> node <scratch>/node_modules/lighthouse/cli/index.js http://localhost:4180/<page>/ --only-categories=performance,accessibility`.

`scripts/shotdiff/` (W02's diff against the approved build) no longer applies to the home page: W04 changed it.

## Previews and commits

- **Git integration is on** (Idea-RS/vertex-site, production branch `main`): pushing a branch makes a preview of it,
  and **a push or merge to `main` deploys production**. Merging to `main` is a production deploy, so it is Raahil's.
- Previews by CLI: `vercel --scope vertex-745f` (never `--prod`) from a detached worktree under the scratchpad, linked
  with `vercel link --yes --project vertex-site --scope vertex-745f`; never from this checkout (the untracked `demo/`
  is 1.7 GB). `vercel link` pulls the Development env into `.env.local` and edits `.gitignore`: delete the file unread
  and `git checkout .gitignore` before deploying. Out of a TTY the CLI prints JSON; take the URL from a saved log.
- Previews sit behind Vercel's Deployment Protection (a plain request gets a 302 to the login page). Check one with
  `vercel inspect <url>` and `vercel inspect <url> --logs` (read-only); `vercel curl` and the Vercel connector's
  fetch create a bypass secret or a share link, so don't use them unless Raahil says so.
- Never commit `.claude/` or `demo/`. Each round on its own branch (`w0x`), small commits, records in the round's commits.
