# vertex — the tryvertex.tech website

Read this first, then `BUILD_LOG.md` (newest first) and `DEFERRED.md`. The round's prompt is `W0x_PROMPT.md` in the repo
root (gitignored). The standing rules of the product repo apply here too (`../Startup-IDEA/CLAUDE.md`): never print or
commit a key, no customer names or customer drawings anywhere, and nothing deployed by you except `vercel` previews.
**Raahil runs `vercel --prod`.** Keep this file current whenever anything below changes.

Vite 5 + React 18 + TypeScript (strict off), Tailwind 4 and motion for the home page. Vercel project `vertex-site`
(team vertex-745f), production at www.tryvertex.tech, `vercel.json` (PostHog `/ingest` rewrites, old-URL redirects).

## What serves what

| URL | Comes from |
|---|---|
| `/` (home) | `index.html` → `src/site-main.tsx` (the `App`), `src/site.css`, `src/sections/` (`Top`, `Middle`, `Bottom`), `src/components/`, `src/lib/utils.ts`, `src/lib/links.ts` |
| `/flip/`, `/how-it-works/`, `/samples/` (+ `engine/`, `bracket/`), `/use-cases/`, `/security/`, `/about/`, `/resources/` (+ three guides), `/privacy/`, `/terms/` | the FLIP pages: written in `site-src/` (`layout.mjs`, `pages/`), rendered by `npm run pages` into `public/<path>/index.html`; their CSS and JS are `public/site/`. They don't load the home bundle. |
| `/assets/site-analytics.js` | `src/site-analytics.ts`, a second rollup input under a fixed name; the FLIP pages load it |
| `/art/*`, `/fonts/*` | `public/art`, `public/fonts` (the home's paintings, masks and Geist fonts) |
| `/icon.svg`, `/favicon.ico`, `/apple-touch-icon.png`, `/og.png` | `public/`, made by `scripts/brand/render.cjs` from the real logo (W03); linked from home's `index.html` only |

- **The home must stay at `/`.** The sections ask for art with relative paths (`art/hero.webp`, `url(art/mask-tb.png)`),
  which only resolve from the root. The fonts are absolute (`/fonts/…` in `site.css`).
- **The old ThreeUI home is kept but unused:** `src/main.tsx`, `src/index.css`, `src/Scene.tsx`, `src/shaders/`,
  `public/landing-pages/` (`sublevel-studio.html` still answers at its URL; nothing links to it). Don't delete it unless
  a round says so.
- The new nav and footer have no links to the FLIP pages (as approved; DEFERRED 3). The FLIP pages' own nav links `/`.
- **Tailwind scans only the home's files:** `src/site.css` starts with `@import "tailwindcss" source(none);` and
  `@source` lines for `./components`, `./sections` and `./site-main.tsx`. A new folder whose files use Tailwind classes
  needs its own `@source` line. Without `source(none)` it would read `public/` (the 1.9 MB ThreeUI page, the FLIP pages)
  and `site-src/` and put their class names in the CSS.

## The copy-exactly rule (W02)

The home is Raahil's approved page, copied byte for byte from `~/Raahil CP/Projects/vertex-site-reference/source/`
(its `README.md` says where each component came from: React Bits `Noise` and `BlurText`, Aceternity's container scroll,
Magic UI's `Safari`, shadcn/ui's accordion, Simple Icons logo paths, and Vertex's own primitives, CSS and sections).
Never regenerate a component, fetch a newer version from those libraries, restyle, re-crop or re-encode art, or change
copy, unless a round asks for that exact change. The approved build is `vertex-site-reference/approved-build/`.

The only differences from the reference, all W02 integration edits:
- `src/site-main.tsx` (was `main.tsx`): imports `./site.css` instead of `./index.css`; renders `<Analytics />` beside `<App />`.
- `src/site.css` (was `index.css`): the `source(none)` import and three `@source` lines above. Nothing else.
- `src/sections/Top.tsx`, `src/sections/Bottom.tsx`: `import { BOOK } from '@/lib/links'`, and the six booking links
  (nav, hero, "Ask about your system", the pointing hand, the footer button, the footer's "Book a demo") get
  `href={BOOK} target="_blank" rel="noopener noreferrer"` and a `data-cta` name. In-page links (`#how`, `#systems`,
  `#features`, `#security`, `#brain`, `#faq`, `#top`) are as copied.
- `index.html` is the reference's, with `src="/src/site-main.tsx"`; W03 (Raahil's round) replaced its empty favicon
  link with the three icon links and added `og:` and `twitter:card` tags (they reuse the page's title and description).

`BUILD_LOG.md` (W02) has the sha256 table, reference against copy, for every copied file.

## The booking link and analytics

- **`BOOK` lives in two places:** `src/lib/links.ts` (home) and `site-src/layout.mjs` (the FLIP pages). Change both
  together, then `npm run pages`.
- Analytics: `src/Analytics.tsx` loads `src/posthog.ts` only when `NEXT_PUBLIC_POSTHOG_KEY` is set (production only)
  and the host is tryvertex.tech or www.tryvertex.tech. No cookie, no localStorage, no person profiles; URLs keep only
  utm_* and ref. Events: `$pageview` and `cta_clicked { cta }`. `listen()` counts a click on any `[data-cta]` whose name
  is in `CTAS`; use an existing name, or add it to `CTAS` in the same change. Home's names: `demo_nav`, `demo_hero`,
  `demo_card` (Ask about your system), `demo_contact` (the pointing hand), `demo_footer` (both footer links).
- posthog-js drops events from a browser that looks automated (a `HeadlessChrome` user agent or brand, or
  `navigator.webdriver`), so a Playwright check of analytics must clear those (W02's check in `BUILD_LOG.md`).

## Running it

- `npm run dev`: port 3000 in `vite.config.ts`. On this Mac Docker holds 127.0.0.1:3000, so Vite says "Port 3000 is
  in use" and takes 3001. `vite dev` answers `/flip/` with the home shell; open `/flip/index.html` there, or use
  `npm run build && npx vite preview`, which serves every page at its real URL.
- `npm run build` = `tsc && vite build`. Under Node 26 it prints one `DEP0205 module.register()` warning from
  `@tailwindcss/node` 4.1.18 (DEFERRED 7); nothing else.
- Dev-only console noise: motion warns once "Please ensure that the container has a non-static position" (its
  `useScroll` check on `<html>`); production builds don't have it.

## The favicon and the share card (W03)

- Made by `NODE_PATH=<playwright dir>/node_modules node scripts/brand/render.cjs [logo.svg]`, which overwrites
  `public/icon.svg`, `favicon.ico`, `apple-touch-icon.png` and `og.png`. The logo's shapes come from the logo file
  (default `../Startup-IDEA/Vertex-logos/vertex_avatar_logo.svg`: the same 10 shapes as `Vertex_D9.svg`, the mark
  then the six letters, in `#111111` and `#f15a29`); never redraw them by hand. The card's headline is `HEADLINE` in
  that script: change it with the hero in `src/sections/Top.tsx`, then render again.
- Chrome, Edge, Firefox and current Safari use `icon.svg` (the `sizes="32x32"` on the ICO link keeps Chrome on the
  SVG); its dark half turns white in dark mode. The ICO is the light version only.
- Sites that unfurl links cache `og.png` by URL. After changing it, give it a new name (and update `og:image`) or
  re-scrape it in each site's link inspector.
- The FLIP pages keep `<link rel="icon" href="data:,">` and have no `og:image` (DEFERRED 8).

## The screenshot diff (home against the approved build)

1. `npm run build`, then serve both: `python3 -m http.server 4173 -d ~/"Raahil CP/Projects/vertex-site-reference/approved-build"`
   and `npx vite preview --port 4174 --strictPort`.
2. Dependencies outside this repo (nothing added to `package.json`): a `playwright-core` whose Chromium is installed,
   and `pixelmatch@5.3.0` + `pngjs@7.0.0` in a scratch folder (`npm i --prefix <scratch> pixelmatch@5.3.0 pngjs@7.0.0`).
   On this Mac, `~/Raahil CP/Projects/vertex-agents/web/node_modules/playwright-core` (1.65.1) matches the cached
   `chromium-1255`; otherwise `npm i --prefix <scratch> playwright-core && npx --prefix <scratch> playwright install chromium`.
3. `NODE_PATH=<playwright dir>/node_modules node scripts/shotdiff/capture.cjs shots/<name> approved=http://localhost:4173/ mine=http://localhost:4174/`
   captures 1440x900 and 390x844, starting at the top, scrolling 85% of the screen height per step, waiting 900 ms, with
   `prefers-reduced-motion: reduce` and the film grain hidden (`[class*="pointer-events-none fixed inset-0"]`).
4. `NODE_PATH=<scratch>/node_modules node scripts/shotdiff/diff.cjs shots/<name>` prints the % of differing pixels per
   pair (pixelmatch, threshold 0.1) and writes diff images. Any pair above 0.5% means something differs.
   `shots/` is gitignored.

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
