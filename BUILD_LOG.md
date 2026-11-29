# BUILD_LOG — the tryvertex.tech website

Newest round first. Each round: what landed, its commits, how it was checked, the preview, and what it left in `DEFERRED.md`.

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
