// Accessibility check (W04, Part 6): axe-core on every page (desktop and phone, with a nav menu and the phone sheet
// open too), then the keyboard paths: the nav menus, the phone sheet, the By team tabs and the FAQ accordions. Every
// focused element must show a focus ring (a non-zero outline).
//
// NODE_PATH=<dir with playwright-core and axe-core>/node_modules node scripts/checks/a11y.cjs [base=http://localhost:4180]
//   [browser=chromium|webkit]
const pw = require('playwright-core');
const AXE = require.resolve('axe-core/axe.min.js');

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const BASE = args.base || 'http://localhost:4180';
const BROWSER = args.browser || 'chromium';
const PAGES = ['/', '/product/', '/manufacturing/', '/security/', '/company/'];
let fails = 0;
const ok = (cond, msg) => { if (!cond) fails++; console.log(`${cond ? 'ok  ' : 'FAIL'} ${msg}`); };

async function axe(page, label) {
  await page.addScriptTag({ path: AXE });
  const r = await page.evaluate(async () => {
    const res = await window.axe.run(document, { resultTypes: ['violations'] });
    return res.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  });
  ok(r.length === 0, `axe ${label}: ${r.length} violations${r.length ? `\n      ${r.join('\n      ')}` : ''}`);
}

const focused = (page) => page.evaluate(() => {
  const el = document.activeElement;
  const s = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return {
    tag: el.tagName.toLowerCase(), text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40), role: el.getAttribute('role'),
    ring: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0, inDialog: !!el.closest('[role=dialog]'),
    onScreen: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth,
  };
});

async function tabTo(page, test, max = 60) {
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab');
    const f = await focused(page);
    if (test(f)) { await page.waitForTimeout(800); return focused(page); } // a smooth scroll to it has finished
  }
  return null;
}

(async () => {
  const browser = await pw[BROWSER].launch();
  // 1. axe, every page, desktop and phone
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    for (const p of PAGES) {
      const page = await ctx.newPage();
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      await page.waitForTimeout(2500); // the hero's words have landed
      await axe(page, `${w} ${p}`);
      // scrolled to the end: every armed block is on its way in or done
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(1500);
      await axe(page, `${w} ${p} (scrolled to the end)`);
      await page.close();
    }
    await ctx.close();
  }

  // 2. the nav menus by keyboard (desktop)
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/product/`, { waitUntil: 'networkidle' });
    const trig = await tabTo(page, (f) => f.text.startsWith('Product'));
    ok(trig && trig.ring, `Tab reaches the Product menu button, ring shown (${JSON.stringify(trig)})`);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    ok(await page.locator('[data-slot=navigation-menu-viewport][data-state=open]').count() === 1, 'Enter opens the Product panel');
    await axe(page, 'desktop /product/ with the Product menu open');
    await page.keyboard.press('Tab');
    let f = await focused(page);
    ok(f.text.startsWith('How it works') && f.ring, `Tab moves into the panel, ring shown (${f.text})`);
    const current = await page.evaluate(() => document.activeElement.getAttribute('aria-current'));
    ok(current === 'page', `a panel link to the page being shown has aria-current="page" (${current})`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    f = await focused(page);
    ok(f.text.startsWith('Product') && await page.locator('[data-slot=navigation-menu-viewport][data-state=open]').count() === 0, 'Escape closes it and focus returns to the button');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(100); // Radix moves focus on the next tick
    f = await focused(page);
    ok(f.text.startsWith('Industries'), `ArrowRight moves to Industries (${f.text})`);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    await page.keyboard.press('Tab');
    f = await focused(page);
    ok(f.text.startsWith('Manufacturing') && f.ring, `Industries opens with Enter; Tab reaches Manufacturing (${f.text})`);
    // the Industries panel stays on screen at the narrowest desktop width
    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(300);
    const box = await page.locator('[data-slot=navigation-menu-viewport]').boundingBox();
    ok(box && box.x >= 0 && box.x + box.width <= 768, `at 768 px the open panel is inside the screen (${box && Math.round(box.x)}..${box && Math.round(box.x + box.width)})`);
    await page.keyboard.press('Escape');
    await ctx.close();
  }

  // 3. the phone sheet
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/product/`, { waitUntil: 'networkidle' });
    const btn = await tabTo(page, (f) => f.text === 'Menu');
    ok(btn && btn.ring, `Tab reaches the menu button, ring shown`);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    ok(await page.getByRole('dialog').count() === 1, 'Enter opens the sheet');
    await axe(page, 'phone /product/ with the sheet open');
    let trapped = true;
    for (let i = 0; i < 25; i++) { await page.keyboard.press('Tab'); const f = await focused(page); if (!f.inDialog) trapped = false; if (!f.ring) { trapped = trapped && f.ring; } }
    ok(trapped, 'focus stays inside the sheet for 25 Tabs, each with a ring');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    let f = await focused(page);
    ok(await page.getByRole('dialog').count() === 0 && f.text === 'Menu', 'Escape closes it and focus returns to the menu button');
    // a link to a part of this page closes the sheet and scrolls there
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    await page.getByRole('dialog').getByRole('link', { name: /Ask anywhere/ }).click();
    await page.waitForTimeout(2500);
    // it lands the section's eyebrow 24 px below the nav (src/site/scroll.ts; scripts/checks/anchors.cjs checks every link)
    const top = await page.evaluate(() => document.querySelector('#ask [data-eyebrow]').getBoundingClientRect().top - document.querySelector('header .pillbar').getBoundingClientRect().bottom);
    if (process.env.DEBUG) console.log(await page.evaluate(() => [scrollY, location.hash, document.querySelectorAll('[role=dialog]').length]));
    ok(await page.getByRole('dialog').count() === 0 && Math.abs(top - 24) <= 2, `following "Ask anywhere" closes the sheet and lands #ask's eyebrow 24 px below the nav (${Math.round(top)} px)`);
    await ctx.close();
  }

  // 4. the By team tabs
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/manufacturing/`, { waitUntil: 'networkidle' });
    const t = await tabTo(page, (f) => f.role === 'tab', 120);
    ok(t && t.ring && t.text === 'Purchasing', `Tab reaches the first tab, ring shown (${t && t.text})`);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(300);
    const sel = await page.evaluate(() => document.querySelector('[role=tab][aria-selected=true]').textContent);
    const vis = await page.evaluate(() => [...document.querySelectorAll('[role=tabpanel]')].filter((p) => getComputedStyle(p).visibility === 'visible').map((p) => p.textContent.slice(0, 30)));
    ok(sel === 'Sales and customer service' && vis.length === 1 && vis[0].startsWith('Promise dates'), `ArrowRight selects the next tab and only its panel shows (${sel}; ${vis.join(' / ')})`);
    await page.keyboard.press('End');
    await page.waitForTimeout(300);
    ok(await page.evaluate(() => document.querySelector('[role=tab][aria-selected=true]').textContent) === 'Owner and GM', 'End selects the last tab');
    await page.keyboard.press('Tab');
    const panel = await focused(page);
    ok(panel.role === 'tabpanel' && panel.ring, `Tab moves into the active panel, ring shown`);
    // 320 px: the tab row scrolls sideways; the last tab can be reached
    await page.setViewportSize({ width: 320, height: 700 });
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('End');
    await page.waitForTimeout(400);
    const lastBox = await page.getByRole('tab', { name: 'Owner and GM' }).boundingBox();
    ok(lastBox && lastBox.x >= 0 && lastBox.x + lastBox.width <= 321, `at 320 px the selected last tab scrolls into view (${lastBox && Math.round(lastBox.x)}..${lastBox && Math.round(lastBox.x + lastBox.width)})`);
    await ctx.close();
  }

  // 5. the FAQ
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/security/`, { waitUntil: 'networkidle' });
    const q = await tabTo(page, (f) => f.text.startsWith('Will it send'), 120);
    ok(q && q.ring && q.onScreen, `Tab reaches the first FAQ question, on screen, ring shown`);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    ok(await page.evaluate(() => document.activeElement.getAttribute('data-state')) === 'closed', 'Enter closes the open question');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    ok(await page.evaluate(() => document.activeElement.getAttribute('data-state')) === 'open', 'Enter opens it again');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    const states = await page.evaluate(() => [...document.querySelectorAll('[data-slot=accordion-trigger]')].map((t) => t.getAttribute('data-state')).join(','));
    ok(states === 'closed,open,closed,closed', `Tab and Enter open the next one and close the first (${states})`);
    await ctx.close();
  }

  // 6. every Tab stop on every page shows a ring and comes on screen
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    for (const p of PAGES) {
      const page = await ctx.newPage();
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      const bad = [];
      let n = 0;
      for (; n < 150; n++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(40);
        const f = await focused(page);
        if (f.tag === 'body') break;
        if (!f.ring || !f.onScreen) bad.push(`${f.tag} "${f.text}" ring=${f.ring} onScreen=${f.onScreen}`);
        if (n > 3 && f.text.startsWith('Vertex, home') && f.tag === 'a') break;
      }
      ok(bad.length === 0, `${p}: ${n} Tab stops, each with a ring and on screen${bad.length ? `\n      ${bad.join('\n      ')}` : ''}`);
      await page.close();
    }
    await ctx.close();
  }

  await browser.close();
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
