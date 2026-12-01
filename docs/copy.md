# Vertex website copy

Approved by Raahil on 30 Nov 2026, from his "Vertex website copy map" doc. This file is the source of truth for every
word on the site. Change copy here first, then in code, in the same commit.

Changed 1 Dec 2026 (W05): autonomy for the work, augmentation for the person.

## Rules

- Use these words exactly. Curly apostrophes and quotes are fine.
- Every section keeps the approved eyebrow style (`[01] Label`), numbered from 01 on each page in the order listed.
  The headings below write it `01 · Label`; the page shows `[01] Label`. The home hero has no eyebrow.
- A demo clip with no recording yet is a quiet hatched panel with its label only: no play button and no note.
- Nothing in [square brackets] ships. Each bracket says what happens instead.

## Site map

| Page | URL | Painting for its hero band |
|---|---|---|
| Home | `/` | `hero.webp` (Pissarro, as now) |
| Product | `/product/` | `proun.webp` |
| Manufacturing | `/manufacturing/` | `forging.webp`, through the tighter mask for dark paintings (as home's security band) |
| Security | `/security/` | `klee.webp` |
| Company | `/company/` | `ivry.webp` |

`/about/` redirects to `/company/`. The FLIP pages (`/flip/` and the rest) stay as they are; the new nav and footer
don't link them.

## Nav

Logo (mark and wordmark, as now) · **Product ▾** · **Industries ▾** · **Security** · **Company** · button **Book a demo**

| Menu | Item | Its line | Goes to |
|---|---|---|---|
| Product | How it works | Read, connect, decide, do, and your yes. | `/product/#how-it-works` |
| Product | Company brain | One memory of your company, with sources. | `/product/#company-brain` |
| Product | Build a coworker | A new job from one sentence. | `/product/#build` |
| Product | Ask anywhere | Answers from any screen, with the records behind them. | `/product/#ask` |
| Product | Systems | Any software your team signs into. | `/product/#systems` |
| Industries | Manufacturing | From RFQ to remittance, handled. | `/manufacturing/` |

## Footer (every page)

- Brand line: **Where every system meets.**
- Links: Product · Manufacturing · Security · Company · Book a demo
- Bottom line: © 2026 Vertex · tryvertex.tech
- The painted "Vertex" wordmark, as now.

## Titles and descriptions

| Page | `<title>` | Description |
|---|---|---|
| Home | Vertex: the AI back office for manufacturers | Autonomy for the work, augmentation for the person. Vertex does the legwork in every system you run and brings your team the decisions. |
| Product | How Vertex works · Vertex | How Vertex reads every system you run, remembers it, does the work you describe and asks before anything leaves. |
| Manufacturing | AI coworkers for manufacturers · Vertex | AI coworkers for the desk work of a factory: quoting, purchasing, planning, quality and payables, inside the systems you already run. |
| Security | Security · Vertex | Read-only by default, every change approved, every step logged, one brain per company. |
| Company | About Vertex · Vertex | Vertex is built by Shubh Patel and Raahil Desai, who grew up around their fathers' CNC machining and die-casting shops. |

---

## Home (`/`)

### Hero (no eyebrow)

- Headline: **The back office, running _lights-out_.** The words "lights-out" are in a lighter shade than the rest.
- Line under the headline: Autonomy for the work. / Augmentation for the person. (one sentence per line from tablet
  width up; it may wrap on phones)
- Subline: Vertex does the legwork in every system you run, from purchasing to quoting to payables. Your team makes
  the calls.
- Buttons: **Book a demo** · **See how it works** (scrolls to "How it works"; once the browser clip has a recording it reads Watch it work and scrolls to the clip)

### Systems strip (under the hero)

- Label: Works in the software you already run.
- A grid of logo tiles moving slowly left: the 18 apps already in `SYSTEMS` (three rows on desktop, two on phones;
  a still, wrapped grid under reduced motion). No testimonial card until there's a real one.

### 01 · The problem

- Heading: Every answer lives in four places.
- Subline, as four short lines: The PO is in the ERP. / The new ship date is in an email. / The promise date is in the
  CRM. / The drawing is on a shared drive.
- Then: Someone stitches them together every morning, and the late order still surprises everyone.
- Panels (as now): ERP: has the stock. · Supplier portal: has the PO. · CRM: has the customer. · Inbox: has the truth.
- Panel lines: Stock, BOMs, work orders · POs, confirmations, ship dates · Accounts, orders, promise dates · What
  actually changed (small mono, one under each panel, in that order)
- Dark bar: Vertex reads all four, and connects them. · One answer, with its sources
- [Stat slot: not shipped until there's a real pilot number.]

### 02 · Meet Vertex

- Heading, one beat per line: It reads. / It remembers. / It works. / It asks.
- Subline: Vertex is a coworker that already knows your systems, your parts and your suppliers. You name the job; it
  does the legwork and brings you the decision.
- Four cells:
  - **Reads.** Every system your team signs into: ERP, supplier portals, CRM, email, spreadsheets, PDFs and
    drawings. Even the ERP with no API.
  - **Remembers.** One memory for the whole company. Every fact linked to where it came from and when it changed.
  - **Works.** Chases suppliers, warns customers, keys in orders, drafts quotes and reconciles stock: the work that
    eats your team's mornings.
  - **Asks.** Nothing leaves the building, and nothing changes in your ERP, until a person says yes.

### 03 · How it works

- Heading: How a late part becomes a handled problem.
- Subline: A supplier emails a new ship date. Here's what Vertex does with it before anyone opens their inbox.
- Layers:
  - **01 Read.** It signs in with its own account and reads the screens your team uses, in a browser that runs in
    the background. You keep working.
  - **02 Connect.** The email names a PO. The PO feeds a sales order. The sales order is due Friday, to your biggest
    customer.
  - **03 Decide.** It works out what's at stake: which order slips, by how many days, what it's worth, and what would
    fix it.
  - **04 Do.** It drafts the supplier chase, the customer note and the ERP change, and lines them up for you.
  - **05 Your yes.** One click and it goes. Vertex enters it, reads it back to check it landed, and logs who
    approved it.
- Browser clip: heading **Watch it work in your own software.** Subline: Vertex runs in its own browser, out of your
  way. You keep your screen; it keeps reading.

### 04 · The jobs (preview)

- Heading: Take the legwork off one desk. Then every desk.
- Subline: Start with the job that hurts most. Add the next one by describing it.
- Six cards: Expediting (wide), Customer service, Estimating, Data entry, Inventory control, Accounts payable (copy
  under Manufacturing).
- Link: **See every job →** `/manufacturing/#jobs`

### 05 · The company brain (short)

- Heading: One brain for your company. It never forgets a PO.
- Subline: Everything Vertex reads becomes linked memory: this supplier, that order, the email where they promised
  it, the day it changed. Ask about anything and it answers with the receipts.
- Kicker: Tribal knowledge that doesn't retire.
- Link: **How the brain works →** `/product/#company-brain`

### 06 · Security (short)

- Heading: Your data stays yours. Your yes stays required.
- The three cards (copy under Security).
- Link: **How we keep it safe →** `/security/`

### 07 · Proof and rollout

- Heading: An engineer on your floor, not a login in your inbox.
- [Stat cells: not shipped until there are real pilot numbers. Planned cells: hours of supplier chasing saved a week ·
  late orders caught before the customer called · $ found in stock at job shops and unmatched invoices · days from
  kickoff to the first coworker live. When they ship, the section heading becomes "Measured on your numbers, not
  ours.", and "An engineer on your floor, not a login in your inbox." moves back to head the rollout panel.]
- Rollout line: A forward-deployed engineer maps your systems with your team, sets up the first coworkers on real
  work, and stays until they've earned their keep.
- Three beats: Week one: we learn your systems. · Week two: your first coworker runs on real work. · After that: a new
  job whenever you describe one.

### Closing (the pointing hand)

- Heading: Your team, minus the legwork.
- Subline: See Vertex work in software like yours, on a problem like yours. Thirty minutes.
- Button: **Book a demo**

---

## Product (`/product/`)

### Hero

- Heading: Reads like your best analyst. / Works like a second shift. (one sentence per line at tablet width and up)
- Subline: Vertex signs into the systems you run, keeps one memory of your company, and does the work you describe.
  You sign off.
- Button: **Book a demo**

### 01 · How it works (`#how-it-works`)

As on home: heading, subline, the five layers and the browser clip.

### 02 · Ask anything (`#ask`)

- Heading: Ask from wherever you're stuck.
- Subline: Press one shortcut over any screen, whether it's a PO, a drawing or a spreadsheet, and ask. The answer
  comes back in seconds, with the records behind it.
- Where it answers: Any screen · Your inbox · Teams and Slack · Your phone · The Vertex app
- Example questions: Who are we supplying these parts to? · What's the stock on this item? · What did we quote them
  last time? · Which supplier slipped most this quarter?
- Kicker: Every answer shows its work.

### 03 · Build a coworker (`#build`)

- Heading: Describe the job. Vertex builds the coworker.
- Subline: No flowcharts and no code. Say what you want done in plain English. Vertex plans it, tests it on your real
  data and waits for your sign-off.
- Example prompt: Every Monday, find open POs over $10,000 with no confirmation, and draft a chase to each supplier.
- Steps:
  1. **Describe.** Say the job the way you'd tell a new hire.
  2. **Plan.** Vertex lists the systems, the checks, the schedule, who it will message and what needs your approval.
  3. **Dry run.** It runs once on your real data and shows exactly what it would have done.
  4. **Approve.** You sign off and give it only the access the job needs.
  5. **Run.** It works on schedule, logs every step and gets better each week.
- Footnote: Or show it once: do the task while Vertex watches, and it learns the clicks.

### 04 · The company brain (`#company-brain`)

- Heading and subline: as on home.
- Points:
  - **Linked.** Suppliers, parts, orders, customers and emails, joined the way your business actually runs.
  - **Sourced.** Every fact carries where it came from and when. One click takes you to the screen or the email.
  - **Learns your ways.** Your part numbers, your customers' habits, the supplier who always ships a week late.
  - **Stays.** When your best buyer retires, what they knew stays.
  - **Yours alone.** One brain per company, with its own keys. Never mixed with anyone else's, never used to train AI.
- Kicker: Tribal knowledge that doesn't retire.

### 05 · Systems (`#systems`)

- Heading: If your team signs into it, Vertex can work in it.
- Subline: Vertex uses an app's own connector where there is one. Everywhere else, including the ERP nobody has
  updated in years, it signs in with its own account and works screen by screen.
- Category line: ERP and MRP · Supplier portals · CRM · Email · Teams and Slack · Spreadsheets · Shared drives · PDFs
  and drawings · Windows-only software
- The logo grid, as now.
- Row under the grid: Don't see yours? If your team can open it, Vertex can learn it. · **Ask about your system**
- Kicker: Old ERP, new tricks.

### 06 · FAQ

FAQ items 2, 6, 7 and 1 (below).

### Closing

Heading **Your next hire doesn't need a desk.**, the subline from home, **Book a demo**.

---

## Manufacturing (`/manufacturing/`)

### Hero

- Heading: From RFQ to remittance, handled.
- Subline: AI coworkers for the desk work of a factory: quoting, purchasing, planning, quality and payables, inside
  the systems you already run.
- Button: **Book a demo**

### 01 · The jobs (`#jobs`)

- Heading: Take the legwork off one desk. Then every desk.
- Subline: Start with the job that hurts most. Add the next one by describing it.

| Card label | Headline | Line |
|---|---|---|
| Expediting (wide card) | Every PO, on time and in full. | Chases every open PO, reads every reply and updates the date. When a slip will hit a customer order, you hear first. |
| Customer service | Bad news, early and handled. | Warns the customer before they have to ask, with the new date you set, in the thread they're already in. |
| Estimating | Quotes out the same day. | Turns an RFQ and its drawings into a priced quote, using your past jobs and today's material costs. |
| Data entry | No more re-keying. | Enters orders, receipts and confirmations in the ERP, then reads them back to check they landed. |
| Inventory control | Find the stock you forgot you had. | Spots material sitting at job shops, receipts with no PO, and the double order before it ships. |
| Accounts payable | Three-way match, zero hunting. | Matches invoice to PO to receipt, and flags only the ones that don't agree. |
| Planning | Know what's short before the job starts. | Checks each job on the schedule against stock and incoming POs, and lists what will hold it up. |
| Engineering checks | Every dimension, checked. | Reads 2D drawings, builds the 3D model, and checks dimensions and tolerances against the spec. |
| Quality | Certs filed. NCRs closed. | Collects supplier certs, matches them to receipts, and follows each nonconformance until it's closed. |
| Documents | Any record, any format. | Turns any record or list into a PDF, then files it, emails it or prints it. |
| Morning brief | What needs you, by 7:00. | One short list each morning: the decisions only you can make. |

The morning brief card is the only place on the site that mentions morning cards.

### 02 · By team

- Heading: Built for every desk between the order and the dock.
- Subline: Each team gets a coworker that knows its part of the job, and everyone else's.

| Tab | Headline | Line | A question they ask it |
|---|---|---|---|
| Purchasing | Every supplier answered. Every slip caught. | Open POs chased daily, confirmations logged, and late parts traced to the orders they hold up. | Which suppliers still owe us a date? |
| Sales and customer service | Promise dates you can keep. | Order status in seconds, early warnings to customers, and quotes out the same day. | When will this order really ship? |
| Production and planning | No surprises at the machine. | Material checked against the schedule before a job is released, and shortages flagged in time to fix them. | What's short for next week's jobs? |
| Quality and engineering | The spec, checked every time. | Drawings read and checked, certs matched to lots, and NCRs followed to closed. | Which lots are missing certs? |
| Finance | Find the money before month-end does. | Invoices matched, stock at job shops counted, and the PO with no receipt found. | What are we paying for that hasn't arrived? |
| Owner and GM | The whole plant in one answer. | What's late, what's at risk and what it's worth, across every system, with the source behind each number. | Which customer orders are at risk this month, and why? |

### 03 · Systems

As on Product.

### 04 · Proof and rollout

As on home.

### 05 · FAQ

FAQ items 1, 2, 4 and 8.

### Closing

Heading **Your team, minus the legwork.**, the subline from home, **Book a demo**.

---

## Security (`/security/`)

### Hero

- Heading: Your data stays yours. / Your yes stays required.
- Subline: Read-only by default, every change approved, every step written down. Here's exactly how.

### 01 · Control

- Subline: Vertex works inside the systems that run your business, so it treats them that way.
- Three cards (the painted cards, as now):
  - **Asks before it acts.** Reads by default. Every email, entry and change waits for a person's yes, and is read
    back afterwards to confirm it landed.
  - **Signs in as itself.** Its own account, with the least access the job needs. Your ERP's logs show Vertex, never
    a borrowed password.
  - **Yours alone.** One brain per company, with its own keys. Never mixed, never used to train AI, deleted when you
    say.

### 02 · The details

- Every action logged: who asked, what it read, what it changed, who approved.
- Email is data, never orders. A message that tries to instruct Vertex gets flagged, not followed.
- Runs in the cloud, or through a connector inside your network for systems that never leave the building.
- [Certifications: not shipped until achieved.]
- Kicker: Nothing leaves without your yes.

### 03 · FAQ

FAQ items 3, 5, 6 and 2.

### Closing

As on Product.

---

## Company (`/company/`)

### Hero

- Heading: We grew up on shop floors.
- Subline: Shubh Patel and Raahil Desai grew up around their fathers' CNC machining and die-casting shops. The machines
  ran on time; the paperwork never did. Vertex is the coworker those back offices never had.

### 01 · Founders

The two founder cards from `site-src/pages/about.mjs`, with the same photos, names, roles, one-line bios and badges.

### Closing

- Heading: Talk to the founders.
- Line: Write to founder@tryvertex.tech, or book a demo.
- Buttons: **Book a demo** · **Email us** (`mailto:founder@tryvertex.tech`)

---

## FAQ items

1. **Do we have to replace or upgrade our ERP?** No. Vertex works in the software you already run, old or new.
2. **Our ERP has no API. Can Vertex still use it?** Yes. It signs in with its own account and reads the screens, the
   way your team does.
3. **Will it send or change anything without us?** No. Every email and every change in your systems waits for a
   person's yes.
4. **How soon is it useful?** Your first coworker runs on real work in the second week after kickoff.
5. **Where does our data live, and who sees it?** In your company's own brain, with its own keys. Only the people you
   invite see it, and it's never used to train AI.
6. **What if it isn't sure?** It tells you what it couldn't find and asks. It never fills a gap with a guess.
7. **Does it work with supplier and customer portals?** If your team signs into it, Vertex can work in it.
8. **What does it cost?** A yearly plan per company, based on your systems and the jobs you give it. Book a demo for a
   quote.
