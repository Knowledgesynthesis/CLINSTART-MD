/* End-to-end smoke + accessibility crawl.
 * Usage: npm run build && npm run test:e2e   (optional: SHOTS=/path/to/dir to save screenshots)
 * Crawls every internal link from the home page, fails on console errors, broken links,
 * missing h1 or serious/critical axe violations, then exercises the interactive features.
 */
const { spawn } = require('node:child_process');
const path = require('node:path');
const { chromium } = (() => {
  try {
    return require('playwright');
  } catch {
    return require('playwright-core'); // installed with @axe-core/playwright; run `npx playwright install chromium` once
  }
})();
const { AxeBuilder } = require('@axe-core/playwright');

const PORT = 4321;
const BASE = `http://localhost:${PORT}`;
const SHOTS = process.env.SHOTS;
const failures = [];
const visible = (loc, timeout = 6000) => loc.waitFor({ state: 'visible', timeout }).then(() => true, () => false);
const fail = (msg) => {
  failures.push(msg);
  console.error('  ✗', msg);
};

async function startServer() {
  const proc = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(BASE);
      if (r.ok) return proc;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  proc.kill();
  throw new Error('preview server did not start');
}

function watch(page, label) {
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`${label}: console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`${label}: pageerror: ${e.message}`));
  return errors;
}

async function axe(page, label) {
  const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  for (const v of res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')) {
    fail(`${label}: axe ${v.id} (${v.impact}) — ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`);
  }
}

async function crawl(browser, theme) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: theme });
  const page = await ctx.newPage();
  const errors = watch(page, theme);
  const seen = new Set();
  const queue = ['/'];
  while (queue.length) {
    const route = queue.shift();
    if (seen.has(route)) continue;
    seen.add(route);
    const resp = await page.goto(BASE + route, { waitUntil: 'networkidle' });
    if (!resp || resp.status() !== 200) fail(`${route}: HTTP ${resp && resp.status()}`);
    const h1 = await page.locator('h1').first().textContent().catch(() => null);
    if (!h1) fail(`${route}: no h1`);
    if (h1 && /Page not found/.test(h1)) fail(`${route}: rendered 404 (broken link)`);
    if (theme === 'dark' || seen.size <= 25) await axe(page, `${theme} ${route}`);
    const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')));
    for (const h of hrefs) {
      const clean = h.split('#')[0];
      if (clean && !seen.has(clean)) queue.push(clean);
    }
  }
  errors.forEach(fail);
  await ctx.close();
  return seen.size;
}

async function flows(browser) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: 'dark' });
  const page = await ctx.newPage();
  const errors = watch(page, 'flows');
  const shot = async (name) => SHOTS && page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: false });

  // 404
  await page.goto(`${BASE}/definitely-not-a-page`);
  if (!(await visible(page.getByRole('heading', { name: 'Page not found' })))) fail('404 page not shown');

  // Home + command palette
  await page.goto(BASE + '/');
  await visible(page.locator('h1'));
  await shot('home-mobile-dark');
  const combo = page.getByRole('combobox', { name: 'Search' });
  // React commits after the load event; retry the shortcut until the listener is attached.
  for (let i = 0; i < 10 && !(await combo.isVisible()); i++) {
    await page.keyboard.press('Control+k');
    await visible(combo, 500);
  }
  await combo.fill('potassium');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/condition/hyperkalemia');

  // Condition page: self-test reveal + checklist
  await page.getByRole('switch', { name: /Self-test mode/ }).click();
  const reveal = page.getByRole('button', { name: /recall first, then tap to reveal/ }).first();
  if (!(await reveal.isVisible())) fail('self-test reveal buttons missing');
  await reveal.click();
  await page.getByRole('button', { name: /Mark step 1/ }).click();
  await shot('condition-mobile');
  await page.getByRole('switch', { name: /Self-test mode/ }).click();

  // Case simulation, choosing the first option every time
  await page.goto(`${BASE}/cases/case-sepsis`);
  await page.getByRole('button', { name: /Take over/ }).click();
  for (let i = 0; i < 10; i++) {
    const confirm = page.getByRole('button', { name: 'Confirm orders' });
    const options = page.locator('section[aria-labelledby="stage-prompt"] li button');
    await options.first().click();
    if (await confirm.isVisible()) await confirm.click();
    if (i === 0) await shot('case-feedback');
    const next = page.getByRole('button', { name: /Next decision|See debrief/ });
    const label = await next.textContent();
    await next.click();
    if (/See debrief/.test(label)) break;
  }
  if (!(await visible(page.getByRole('heading', { name: 'Debrief' })))) fail('case debrief not reached');
  await shot('case-debrief');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('clinstart-v2') || '{}'));
  if (!saved.state || !saved.state.cases || !saved.state.cases['case-sepsis']) fail('case result not persisted');

  // Quiz: 5 questions
  await page.goto(`${BASE}/quiz`);
  await page.getByRole('button', { name: '5', exact: true }).click();
  await page.getByRole('button', { name: /^Start/ }).click();
  for (let i = 0; i < 5; i++) {
    const check = page.getByRole('button', { name: 'Check order' });
    if (await check.isVisible()) {
      const pool = page.locator('[aria-label="Steps to place"] button');
      while ((await pool.count()) > 0) await pool.first().click();
      await check.click();
    } else {
      await page.locator('article ul li button').first().click();
    }
    if (i === 0) await shot('quiz-feedback');
    await page.getByRole('button', { name: /Next question|See results/ }).click();
  }
  if (!(await visible(page.getByText('Session complete')))) fail('quiz results not shown');

  // Sequence question via the condition page (hyperkalemia has one)
  await page.goto(`${BASE}/condition/hyperkalemia#practice`);

  // Flashcards
  await page.goto(`${BASE}/flashcards`);
  await page.getByRole('button', { name: /Start|Review/ }).first().click();
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: /Show answer/ }).click();
    if (i === 0) await shot('flashcard');
    await page.getByRole('button', { name: /^Good/ }).click();
  }

  // Algorithm path
  await page.goto(`${BASE}/algorithms/chest-pain`);
  await page.getByRole('button', { name: 'No STEMI' }).click();
  await page.getByRole('button', { name: 'No', exact: true }).click();
  if (!(await visible(page.getByRole('heading', { name: 'Could this be aortic dissection?' })))) fail('algorithm did not advance');
  await shot('algorithm');

  // Calculator
  await page.goto(`${BASE}/calculators/shock-index`);
  await page.getByRole('spinbutton').nth(0).fill('118');
  await page.getByRole('spinbutton').nth(1).fill('104');
  if (!(await visible(page.getByText('1.13')))) fail('shock index result wrong');

  // Mobile "More" sheet + theme toggle
  await page.goto(BASE + '/');
  await page.getByRole('button', { name: 'More' }).click();
  if (!(await visible(page.getByRole('dialog', { name: 'More sections' })))) fail('more sheet did not open');
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.getByRole('button', { name: /Switch to light theme/ }).click();
  if (!(await page.evaluate(() => document.documentElement.classList.contains('light')))) fail('theme toggle failed');
  await shot('home-mobile-light');

  // Progress reflects activity
  await page.goto(`${BASE}/progress`);
  if (!(await visible(page.getByText('Cases completed')))) fail('progress page missing stats');

  errors.forEach(fail);
  await ctx.close();

  if (SHOTS) {
    const d = await browser.newContext({ viewport: { width: 1280, height: 860 }, colorScheme: 'light', deviceScaleFactor: 1 });
    const p = await d.newPage();
    for (const [name, url] of [
      ['desktop-home', '/'],
      ['desktop-condition', '/condition/pulmonary-embolism'],
      ['desktop-learn', '/learn'],
      ['desktop-calculator', '/calculators/heart'],
    ]) {
      await p.goto(BASE + url, { waitUntil: 'networkidle' });
      await p.screenshot({ path: path.join(SHOTS, `${name}.png`) });
    }
    await d.close();
  }
}

(async () => {
  const server = await startServer();
  const browser = await chromium.launch();
  try {
    const n = await crawl(browser, 'dark');
    console.log(`crawled ${n} routes (dark, mobile) with axe`);
    await crawl(browser, 'light');
    console.log('crawled again in light mode');
    await flows(browser);
    console.log('interaction flows done');
  } catch (e) {
    fail(`exception: ${e.stack || e.message}`);
  } finally {
    await browser.close();
    server.kill();
  }
  if (failures.length) {
    console.error(`\n${failures.length} failure(s)`);
    process.exit(1);
  }
  console.log('\nE2E OK');
})();
