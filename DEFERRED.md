# DEFERRED — what the website still owes

Newest items at the end. Each has what, why it matters, when it is done, and a size (XS–L). Website items in the
product repo's `../Startup-IDEA/DEFERRED.md` stay there (212–216, 491–492, 637–638); this file is for this repo.

## From W02, the new homepage (29 Nov 2026)

### 1. The demo clips — **OPEN (needs recordings; S once they exist)**

**What.** Six places on the home wait for a screen recording from the live demo, each drawn as a play-button
placeholder:
- "How it connects" (`Reads`, `src/sections/Middle.tsx`): the `ClipSlot` inside `Safari`, "Demo clip · reading a
  supplier portal" (Vertex signs into a supplier portal with its own read-only account and reads the open POs);
- the bento (`Features`, same file), five `Clip`s: asking a question; orders at risk; the morning cards; approving a
  draft; following a source.

**Done when** each has a recording (no customer data; demo tenant only) and is passed as `src` (`Clip` plays it muted
on a loop). The `Safari` slot takes the same `Clip`. A new file goes in `public/` beside `art/`; sizes stay as approved.

### 2. The systems logo grid against what Vertex has really run on — **CLOSED (Raahil, 30 Nov, W03): the grid stays as it is**

**What.** The systems section (`SYSTEMS` in `src/sections/Top.tsx`) shows 18 apps (SAP, NetSuite, Dynamics 365, Odoo,
Sage, Epicor, Coupa, SAP Ariba, Salesforce, HubSpot, Zoho CRM, QuickBooks, Outlook, Gmail, Teams, Slack, Excel,
Drive), and the problem section and layer plates repeat some. Nothing checks them against the apps Vertex has
actually been run on.

**Why it matters.** A logo reads as "works with". It has to be true.

**Done when** Raahil marks each as run on, or the list is cut to the ones that are.

**W03 (30 Nov).** Raahil's call: the logo grid stays. No change to `SYSTEMS`.

### 3. Whether to link the FLIP pages from the new site — **OPEN (Raahil's call)**

**What.** `/flip/`, `/how-it-works/`, `/samples/`, `/security/`, `/about/`, `/resources/`, `/use-cases/`, `/privacy/`
and `/terms/` still answer at their URLs, but the new nav and footer don't link them (as approved). Their own nav still
links home. The old home (`public/landing-pages/sublevel-studio.html`) is also served and linked from nowhere.

**Done when** Raahil decides: link them (and from where), redirect them, or take them down.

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

### 6. Tabbing out of the layer list leaves the FAQ question off screen — **OPEN (S; same on the approved page)**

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

