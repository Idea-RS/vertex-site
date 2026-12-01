# DEFERRED — what the website still owes

**The top website item is 1, the demo clips.** Newest items at the end. Each has what, why it matters, when it is
done, and a size (XS–L). Website items in the
product repo's `../Startup-IDEA/DEFERRED.md` stay there (212–216, 491–492, 637–638); this file is for this repo.

## From W02, the new homepage (29 Nov 2026)

### 1. The demo clips — **OPEN · THE TOP WEBSITE ITEM (Raahil, 30 Nov): needs recordings; S once they exist**

**What.** Every demo-clip spot on the five pages is a quiet hatched panel with its label (`ClipSlot`; since the W04
fixes, no play button and no note):
- "How it works" (home 03, Product 01): the browser clip inside `Safari`, "Demo clip · watching it work" (Vertex reads
  a supplier's email, finds the PO and the order it holds up, and lines up the drafts). Its recording goes in
  `HOW.clip.src` (and `poster`) in `src/content/sections.ts`. **That also changes home's second hero button** from
  "See how it works" (scrolls to the section) to "Watch it work" (scrolls to the clip, centred where the card is flat).
- Product 02, Ask: "Demo clip · asking from any screen" (`src/sections/Ask.tsx`).
- Every job card (`src/sections/Jobs.tsx`, words in `src/content/jobs.ts`): eleven on Manufacturing, six of them on
  home, "Demo clip · <job>". Each job needs a `clip` field passed to `Clip` as `src`.

**Why it matters.** Until then the site shows the product only in words. The panels are honest placeholders, but the
pages were designed around these clips.

**Done when** each has a recording (no customer data; demo tenant only, no customer names or drawings in frame) and is
passed as `src` (`Clip` plays it muted on a loop while on screen, two at most at once, poster under reduced motion).
Files go in `public/` beside `art/` (say `public/clips/`); sizes stay as they are. Then check the clips play on a
phone with several on screen (the two-at-a-time logic has never run with real video).

### 2. The systems logo grid against what Vertex has really run on — **CLOSED (Raahil, 30 Nov, W03): the grid stays as it is**

**What.** The systems section (`SYSTEMS` in `src/sections/Top.tsx`) shows 18 apps (SAP, NetSuite, Dynamics 365, Odoo,
Sage, Epicor, Coupa, SAP Ariba, Salesforce, HubSpot, Zoho CRM, QuickBooks, Outlook, Gmail, Teams, Slack, Excel,
Drive), and the problem section and layer plates repeat some. Nothing checks them against the apps Vertex has
actually been run on.

**Why it matters.** A logo reads as "works with". It has to be true.

**Done when** Raahil marks each as run on, or the list is cut to the ones that are.

**W03 (30 Nov).** Raahil's call: the logo grid stays. No change to `SYSTEMS`.

### 3. Whether to link the FLIP pages from the new site — **OPEN (Raahil's call); W04 retired `/security/` and `/about/`**

**What.** `/flip/`, `/how-it-works/`, `/samples/`, `/security/`, `/about/`, `/resources/`, `/use-cases/`, `/privacy/`
and `/terms/` still answer at their URLs, but the new nav and footer don't link them (as approved). Their own nav still
links home. The old home (`public/landing-pages/sublevel-studio.html`) is also served and linked from nowhere.

**Done when** Raahil decides: link them (and from where), redirect them, or take them down.

**W04 (30 Nov).** The FLIP `/security/` and `/about/` are gone: `/security/` is now the new Security page, and `/about`,
`/about/`, `/about.html` and `/landing-pages/about.html` answer 301 to `/company/`. The rest (`/flip/`, `/how-it-works/`,
`/samples/`, `/use-cases/`, `/resources/`, `/privacy/`, `/terms/`) are unchanged and still unlinked from the new nav and
footer; their own nav still lists Security and About, which now land on the new pages.

### 4. A favicon from the Vertex mark — **DONE for home (W03, 30 Nov); the FLIP pages are item 8**

**What.** `index.html` keeps the empty `<link rel="icon" href="data:,">`, so the tab shows no icon.

**Done when** a favicon (SVG plus a PNG fallback) is made from the mark (`VertexMark` in
`src/components/vx/primitives.tsx`, from `Vertex-logos/Vertex_D9.svg`) and linked from `index.html` and the FLIP
pages' head (`site-src/layout.mjs`).

**W03.** `public/icon.svg`, `favicon.ico` (16/32/48) and `apple-touch-icon.png`, made by `scripts/brand/render.cjs`
from `vertex_avatar_logo.svg` (the D9 shapes, `#111111`/`#f15a29`), linked from home's `index.html`. The FLIP pages
were left as they are (Raahil: "keep everything else as it is").

### 5. An Open Graph image — **DONE for home (W03, 30 Nov); the FLIP pages are item 8**

**What.** Home has a title and description and no `og:` or `twitter:` tags, so a shared link shows no picture. The
FLIP pages have `og:title`/`og:description` and no image.

**Done when** one image (1200x630) exists, approved by Raahil, and home's `index.html` has `og:title`,
`og:description`, `og:url`, `og:image` and a canonical link.

**W03.** `public/og.png` (1200x630: the logo and the home headline), and home's `og:` tags with `twitter:card`
`summary_large_image`. No canonical link was added (not asked for). Check it on a real unfurl once it is live.

### 6. Tabbing out of the layer list leaves the FAQ question off screen — **DONE (W04); the accordion offset remains (XS)**

**What.** With smooth scrolling on (no `prefers-reduced-motion`), Tab from "05 Your yes" to the first FAQ question:
focus moves, and the page scrolls about 300–500 px and stops, so the focused question stays far below the screen.
Seen in Playwright's Chromium and in desktop Chrome, on the approved build and on this repo alike (W02). With reduced
motion the page jumps straight to it. Likely cause, not proven: `html { scroll-behavior: smooth }` and the scroll-linked
layer state re-rendering during the smooth scroll. Every other Tab stop scrolls into view.
Also small: the accordion's `focus-visible:outline-offset-4` never applies, because the global `:focus-visible` in
`site.css` is unlayered and wins (offset 3px).

**Why it matters.** A keyboard user loses sight of where focus is.

**Done when** a tweaks round fixes it (for example scrolling the focused element into view on focus, or
`scroll-behavior: auto` while the layer section is pinned), checked by Tab from the top to the end of the page.

**W04.** The cause was the layer list's open text: motion's frame-by-frame height animation inside the pinned section
cancelled Chromium's smooth scrolls through it (any of them: focus, "Watch it work", in-page links). It now opens with a
CSS grid-row transition, and below lg every layer's text stays open. Checked: "Watch it work" from the top runs to the
clip (scrollY 7709, card flat); Tab from layer 05 lands on "See every job" on screen; every Tab stop on the five pages is
on screen with a ring. The `outline-offset-4` note above is unchanged.

### 7. Build noise from Tailwind's Node package under Node 26 — **OPEN (XS)**

**What.** `vite build` prints `[DEP0205] DeprecationWarning: module.register() is deprecated` from
`@tailwindcss/node` 4.1.18 on this Mac's Node 26.13. Not from the page's files; Vercel builds on Node 24.x.

**Done when** Tailwind is moved to a version that uses `module.registerHooks()` in a round that allows changing the
pinned versions, then the screenshot diff is rerun.

## From W03, the favicon and the share card (30 Nov 2026)

### 8. The FLIP pages have no favicon and no card image — **OPEN (Raahil's call; XS)**

**What.** `/flip/`, `/how-it-works/`, `/samples/`, `/security/`, `/about/`, `/resources/`, `/use-cases/`, `/privacy/`
and `/terms/` keep `<link rel="icon" href="data:,">` (no tab icon) and have `og:title`/`og:description` but no
`og:image`, so their shared links show no picture. W03 changed home only.

**Done when** Raahil says whether they get the same icons and card: then the three icon links and `og:image` (plus
`twitter:card`) go in `page()` in `site-src/layout.mjs`, and `npm run pages` regenerates them; check the regenerated
pages differ only in their head.


## From W04, the five-page site (30 Nov 2026)

### 9. The job pages — **OPEN (M; needs copy)**

**What.** `/manufacturing/expediter` and one page per job card (eleven). The cards link nowhere yet.

**Done when** each job has approved copy in `docs/copy.md` and a page; the bento cards link to them.

### 10. The stat cells — **OPEN (S once there are numbers)**

**What.** "Proof and rollout" (home 07, Manufacturing 04) has its stat cells in code behind `PROOF_STATS` in
`src/content/sections.ts`, empty, so nothing renders. Planned: hours of supplier chasing saved a week · late orders caught
before the customer called · $ found in stock at job shops and unmatched invoices · days from kickoff to the first
coworker live.

**Until then** (W04 fixes, Raahil, 30 Nov) the section's heading is "An engineer on your floor, not a login in your
inbox." and the rollout panel doesn't repeat it. Filling `PROOF_STATS` brings back "Measured on your numbers, not
ours." as the heading and the rollout panel's own heading (`src/sections/Proof.tsx` does both).

**Done when** there are real pilot numbers, approved, in `docs/copy.md`; then fill `PROOF_STATS` (and consider the number
tickers Part 4 left out).

### 11. Certifications on Security — **OPEN (when achieved)**

**What.** `docs/copy.md` holds a place for certifications under Security 02; nothing ships until one is achieved.

### 12. A general home hero — **OPEN (when a second industry opens)**

**What.** Home's hero speaks to manufacturers only, and Industries ▾ lists Manufacturing alone. When a second industry
opens, home needs a general hero and the industry pages carry their own.

### 13. Prerendering each page to static HTML — **OPEN (M)**

**What.** The five pages render in the browser: the HTML Vite ships is an empty `#root` with the head. Search engines that
run JavaScript see the page; others see only the title and description. Prerendering (at build time) would also let the
text show before the script runs.

**Done when** `npm run build` writes each page's markup into its HTML, hydration matches, and the motion rules still hold
(the starting states are applied after mount only, so this should be safe).

### 14. Careers on the Company page — **OPEN (needs copy)**

### 15. axe's one hit with a nav menu open — **OPEN (XS; in Radix)**

**What.** With Product ▾ or Industries ▾ open, axe reports `aria-hidden-focus` on Radix NavigationMenu's focus proxy (a
visually hidden `<span aria-hidden tabindex=0>` after the open trigger, which forwards Tab into the panel). It is part of
`@radix-ui/react-navigation-menu` (1.2.3 and current), not this site's markup; the pages at rest have 0 violations.

**Done when** Radix changes the proxy, or a round accepts patching it (for example removing `aria-hidden` from it after
open), then `scripts/checks/a11y.cjs` reports 0 with a menu open.

### 16. Headings at 320 px — **OPEN (XS)**

**What.** At 320 px (the narrowest phones) a few headings still end with one word on their own line, where the words
are too long to balance: home's hero ("lights-out."), Manufacturing's hero ("handled."), two job cards ("checked.",
"does."), and in WebKit home's security band ("required."). None at 390 px or wider (`scripts/checks/layout.cjs`).

**Done when** Raahil wants them fixed: smaller hero type below 360 px, or `narrowLines` for those strings.

### 17. The a11y check's keyboard paths in WebKit — **OPEN (S)**

**What.** `scripts/checks/a11y.cjs` walks the keyboard paths with Tab. WebKit, like Safari with its default setting,
moves only between form fields on Tab and reaches buttons and links with Option-Tab, so with `browser=webkit` the
menu, sheet and tab paths fail from the first step (they did on the W04 build before this too). The paths themselves
were checked in Chromium, and the layer steps by hand in WebKit with Option-Tab (BUILD_LOG W04).

**Done when** the check presses Option-Tab (`Alt+Tab` in Playwright) under WebKit and passes there.

### 18. Desktop LCP on home is the headline's last word — **OPEN (S)**

**What.** On desktop, Chrome's LCP element on home is the hero headline's last word, "lights-out.". BlurText makes
each word its own element, and Chrome measures text at the font's full height rather than the CSS line-height. That
puts the word at 293 × 92 = 27,048 px² at 1280 wide, against the new subline's 26,509 (W04's longer subline was
28,567). The blur doesn't matter: the size is the same with a 14, 10 or 8 px blur. Because the word is transparent
until its turn, its LCP time is when it starts coming in. Lighthouse's desktop preset (1350x940) named it in 5 of 6
runs: median performance 85 against W04's 93, LCP 1.75 s against 0.48 s, on a heavily loaded machine (benchmark index
about 1,000). Once it lands, LCP moves from the subline's first paint (about 1 s on a quiet
machine) to the moment that word starts coming in (about 1.3 s later).
- **W04:** this happened from 1440 px wide.
- **W05:** the shorter subline (26,509 px² against W04's 28,567 at 1280) means it now happens from 1280 px.
- **Phones:** the subline stays the LCP element, the same in W04 and W05. That covers Lighthouse mobile, the gate the
  rounds use, and the 412 px measure.

The W05 principle line is not a candidate at any width: its lines are text-wide and fade without blur.

**Done when** Raahil picks one of three fixes:
- a longer home subline;
- the headline's last line animated as one element, whose larger box then becomes the LCP element, painted on time;
- that last word coming in first.

Then the desktop LCP is painted no later than the subline. Measure with a `largest-contentful-paint`
PerformanceObserver at 1280x720, 1350x940 and 1440x900, and with Lighthouse's desktop preset.
Measure with a `largest-contentful-paint` PerformanceObserver at 1280x720, 1350x940 and 1440x900.
