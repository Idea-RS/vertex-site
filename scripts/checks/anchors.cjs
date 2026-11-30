// In-page links land on their section (W04): every #link on the five pages, followed the three ways a reader can
// follow it (from the same page through the real menu, from another page, and by loading the URL), at each screen,
// in Chromium and WebKit, motion on and off. Passes when the section's eyebrow ends 24 px below the nav's pill
// (88 px down), within 2 px; a link to "How it works" lands at step 1 with the section pinned, its eyebrow at the
// pinned place (12 px below the pill, 76 px), and where it doesn't pin (phones, under 640 px tall, reduced motion)
// at 88 like the rest. src/site/scroll.ts does the landing.
//
// NODE_PATH=<dir with playwright-core>/node_modules node scripts/checks/anchors.cjs [base=http://localhost:4180]
//   [browsers=chromium,webkit] [sizes=1440x786,1366x768,1280x720,1024x768,1440x900,1920x1080,390x844]
const pw = require('playwright-core');

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const BASE = args.base || 'http://localhost:4180';
const BROWSERS = (args.browsers || 'chromium,webkit').split(',');
const SIZES = (args.sizes || '1440x786,1366x768,1280x720,1024x768,1440x900,1920x1080,390x844').split(',').map((s) => s.split('x').map(Number));

// [label, href, where the link is (the page it's on), how to reach it: 'menu' (Product ▾ / the phone sheet) or 'page']
const LINKS = [
  ['Product ▾ How it works', '/product/#how-it-works', null, 'menu'],
  ['Product ▾ Company brain', '/product/#company-brain', null, 'menu'],
  ['Product ▾ Build a coworker', '/product/#build', null, 'menu'],
  ['Product ▾ Ask anywhere', '/product/#ask', null, 'menu'],
  ['Product ▾ Systems', '/product/#systems', null, 'menu'],
  ['Home: See how it works', '/#how-it-works', '/', 'page'],
  ['Home: See every job', '/manufacturing/#jobs', '/', 'page'],
  ['Home: How the brain works', '/product/#company-brain', '/', 'page'],
];

async function settle(page) {
  // until the page has stopped moving for a second (smooth scrolls, the hold while it loads)
  let last = -1; let still = 0;
  for (let t = 0; t < 120 && still < 10; t++) {
    await page.waitForTimeout(100);
    const y = await page.evaluate(() => window.scrollY);
    if (y === last) still++; else { still = 0; last = y; }
  }
}

async function measure(page, id) {
  return page.evaluate((id) => {
    const el = document.getElementById(id);
    const eb = el.querySelector('[data-eyebrow]');
    const pin = el.querySelector('[data-pin]');
    const nav = document.querySelector('header .pillbar').getBoundingClientRect().bottom;
    let pinned = false; let step = 0;
    if (pin) {
      const r = pin.getBoundingClientRect();
      pinned = r.top <= 0 && r.bottom >= innerHeight;
      const rows = [...pin.querySelectorAll('ol > li')];
      step = rows.findIndex((li) => +getComputedStyle(li.lastElementChild).opacity > 0.5) + 1;
    }
    return { eyebrow: Math.round(eb.getBoundingClientRect().top * 10) / 10, nav, pinned: !!pin, stuck: pinned, step };
  }, id);
}

async function openMenuAndClick(page, href, width) {
  if (width >= 768) {
    await page.locator('nav[aria-label="Main"] button', { hasText: 'Product' }).first().click();
    const link = page.locator(`nav[aria-label="Main"] a[href="${href}"]`).first();
    await link.waitFor({ state: 'visible', timeout: 4000 });
    await page.waitForTimeout(250);
    await link.click();
  } else {
    await page.locator('button[aria-label="Menu"]').click();
    const link = page.locator(`[role="dialog"] a[href="${href}"]`).first();
    await link.waitFor({ state: 'visible', timeout: 4000 });
    await page.waitForTimeout(300);
    await link.click();
  }
}

(async () => {
  let fails = 0; let runs = 0;
  const rows = [];
  for (const b of BROWSERS) {
    const browser = await pw[b].launch();
    for (const reduce of [false, true]) {
      for (const [w, h] of SIZES) {
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduce ? 'reduce' : 'no-preference' });
        for (const [label, href, on, how] of LINKS) {
          const [path, id] = href.split('#');
          const modes = how === 'menu' ? ['same page', 'other page', 'direct'] : (on === path ? ['same page', 'direct'] : ['other page', 'direct']);
          for (const mode of modes) {
            const page = await ctx.newPage();
            try {
              if (mode === 'direct') {
                await page.goto(BASE + href, { waitUntil: 'load' });
              } else {
                const from = mode === 'same page' ? path : (how === 'menu' ? '/company/' : on);
                await page.goto(BASE + from, { waitUntil: 'networkidle' });
                await page.waitForTimeout(600);
                if (how === 'menu') await openMenuAndClick(page, href, w);
                else {
                  const a = page.locator(`main a[href="${href.startsWith(path) && mode === 'same page' ? `#${id}` : href}"]`).first();
                  await a.scrollIntoViewIfNeeded();
                  await page.waitForTimeout(300);
                  await a.click();
                }
                if (mode === 'other page') await page.waitForURL((u) => u.pathname === path, { timeout: 8000 });
              }
              await page.waitForLoadState('networkidle');
              await settle(page);
              const m = await measure(page, id);
              const want = m.pinned ? (m.nav + 12) : (m.nav + 24);
              const ok = Math.abs(m.eyebrow - want) <= 2 && (!m.pinned || (m.stuck && m.step === 1));
              runs++; if (!ok) fails++;
              rows.push({ b, reduce, size: `${w}x${h}`, label, mode, eyebrow: m.eyebrow, want, pinned: m.pinned, ok });
              console.log(`${ok ? 'ok  ' : 'FAIL'} ${b}${reduce ? ' reduced' : ''} ${w}x${h} ${label} (${mode}): eyebrow ${m.eyebrow} px, want ${want}${m.pinned ? `, pinned ${m.stuck}, step ${m.step}` : ''}`);
            } catch (e) {
              runs++; fails++;
              console.log(`FAIL ${b}${reduce ? ' reduced' : ''} ${w}x${h} ${label} (${mode}): ${e.message.split('\n')[0]}`);
            }
            await page.close();
          }
        }
        await ctx.close();
      }
    }
    await browser.close();
  }
  if (args.json) require('fs').writeFileSync(args.json, JSON.stringify(rows));
  console.log(fails ? `${fails} of ${runs} landed wrong` : `all ${runs} landed within 2 px`);
  process.exit(fails ? 1 : 0);
})();
