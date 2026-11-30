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
| `/icon.svg`, `/favicon.ico`, `/apple-touch-icon.png`, `/og.png` | `public/`, made by `scripts/brand/render.cjs` from the real logo (W03); linked from the five pages' heads |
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
- **Paintings:** each band fades at the top and bottom only (the `mask-tb*` masks); no painting twice on one page (the
  footer's painted wordmark is chrome). Re-crop with `object-position`, never re-encode. The security cards' art is per
  page (`CARD_ART` in `src/content/sections.ts`): home Klee, af Klint, Guillaumin; Security Weir, af Klint, Kandinsky.
  Product's layer band is Klee (Proun is its hero). Dark paintings (Weir's forge: home's security band, Manufacturing's
  hero) use the tighter `mask-tb3.png`, so the top edge doesn't fade to grey haze; a hero's mask is `art.mask` on
  `PageHero`, and the page's `index.html` preloads that mask.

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
  paper, large text only). Section headings: `Heading` (BlurText when 30% in view, same measuring). Cards and cells:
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
- **The layer section ("How it works", home 03 and Product 01)** pins from 1024 px only while its text column (with
  one layer's text open) fits between the nav and the screen's foot: at 1440 wide, screens about 875 px tall and up.
  Shorter (1440x786, 1366x768, 1280x720, 1024x768) it doesn't pin: the list scrolls with every layer's text open, the
  stack is sticky beside it below the nav, and a layer lights once its row passes 55% of the screen. The stack's base
  sits 112 px low so the full five-layer stack is centred.
- **Kept as they were:** the layer stack's look, the ContainerScroll clip, the painting parallax, the grain (it now
  starts after the load event), the hand. **Not now:** page transitions, number tickers, smooth-scroll libraries.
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
  `public/icon.svg`, `favicon.ico`, `apple-touch-icon.png` and `og.png`. The logo's shapes come from the logo file
  (default `../Startup-IDEA/Vertex-logos/vertex_avatar_logo.svg`: the same 10 shapes as `Vertex_D9.svg`, the mark
  then the six letters, in `#111111` and `#f15a29`); never redraw them by hand. The card's headline is `HEADLINE` in
  that script (W04: "The back office, / running {lights-out}.", braces in `--ink-light`): change it with the home hero
  in `src/content/sections.ts`, then render again.
- Chrome, Edge, Firefox and current Safari use `icon.svg` (the `sizes="32x32"` on the ICO link keeps Chrome on the
  SVG); its dark half turns white in dark mode. The ICO is the light version only.
- Sites that unfurl links cache `og.png` by URL. After changing it (W04 did), re-scrape it in each site's link inspector,
  or give it a new name and update `og:image` in the five heads.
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
   WebKit, motion on and off (320 px still has a few; BUILD_LOG W04). Then the nav rule: every page scrolled top to
   bottom at 1440x786, 1366x768, 1280x720, 1024x768, 1440x900 and 1920x1080, motion on and off; it fails on any text
   or 3D layer under the nav's pill at the page's top or held there while the page scrolls. `checks=nav` or
   `checks=text` runs one; `sizes=` changes the screens. Both rules in both browsers take about 40 minutes.
4. `node scripts/checks/a11y.cjs`: axe on every page (0 violations at rest) and the keyboard paths (menus, sheet, tabs,
   FAQ, every Tab stop with a ring). One known axe hit only while a nav menu is open: Radix's focus proxy (BUILD_LOG W04).
5. `node scripts/checks/reveal.cjs <out>`: the four scroll-reveal blocks, before/halfway/done, final colours AA.
6. `node scripts/checks/links.cjs`: internal links and fragments, Book a demo hrefs, the redirects, the FLIP pages.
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
