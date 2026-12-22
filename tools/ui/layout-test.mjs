#!/usr/bin/env node
/* Layout test for BlockWorld GO Parkour.
 * Renders every screen at 800x360, 1280x720, 1600x720, 2400x1080 and 2560x1080.
 * Checks: safe area, overlaps, tap targets >= 48 px, clipped text, horizontal scroll,
 * HUD top band <= 18% of viewport height, minimum 12 px text, no emoji.
 * Simulates a camera cutout with CSS safe-area tokens (24 px top, 40 px left/right, 20 px bottom).
 *
 * Run:  PLAYWRIGHT=/path/to/playwright-core/index.js node tools/ui/layout-test.mjs
 *   or: node tools/ui/layout-test.mjs            (uses require('playwright-core'))
 * Env:  PK_URL (default http://127.0.0.1:3000/blockman/parkour.html), PK_CHROMIUM (executable path)
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT || 'playwright-core');
const URL = process.env.PK_URL || 'http://127.0.0.1:3000/blockman/parkour.html';
const SIZES = [[800, 360], [1280, 720], [1600, 720], [2400, 1080], [2560, 1080]];
const SAFE = { '--sat': '24px', '--sar': '40px', '--sab': '20px', '--sal': '40px' };

const browser = await pw.chromium.launch({
  headless: true,
  executablePath: process.env.PK_CHROMIUM || undefined,
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});
const results = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));

for (const [w, h] of SIZES) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto(URL, { waitUntil: 'load' });
  await sleep(2500);
  await page.addScriptTag({ path: join(here, 'layout-checks.js') });
  await page.evaluate(safe => { localStorage.removeItem('pk_ui'); localStorage.removeItem('pk_best100'); for (const k in safe) document.documentElement.style.setProperty(k, safe[k]); }, SAFE);
  await page.reload({ waitUntil: 'load' });
  await sleep(2500);
  await page.addScriptTag({ path: join(here, 'layout-checks.js') });
  await page.evaluate(safe => { for (const k in safe) document.documentElement.style.setProperty(k, safe[k]); }, SAFE);

  const check = async name => {
    await sleep(320);
    const r = await page.evaluate(n => window.PKLayoutCheck(n), name);
    results.push(r);
    console.log((r.ok ? 'PASS ' : 'FAIL ') + r.size.padEnd(10) + name.padEnd(14) + ' targets=' + r.interactive + ' minTap=' + r.minTap + ' minFont=' + r.minFont + ' hud=' + (r.hudBand ? r.hudBand.pct + '%' : '-') + (r.ok ? '' : '\n      - ' + r.issues.join('\n      - ')));
  };

  await check('hub');
  await page.click('#hubLevels'); await check('levels');
  await page.click('#lvlBack'); await sleep(300);
  await page.click('#hubPlay'); await sleep(900); await check('first-run');
  await page.click('#coachSkip'); await sleep(250); await check('hud');
  await page.click('#pauseBtn'); await check('pause');
  await page.click('#pSettings'); await check('settings');
  await page.evaluate(() => document.getElementById('setScroll').scrollTo(0, 99999)); await sleep(200);
  await page.click('#btnCredits'); await check('credits');
  await page.click('#crClose'); await sleep(250);
  await page.click('#btnReset'); await check('confirm');
  await page.click('#cfCancel'); await sleep(250);
  await page.click('#setBack'); await sleep(350);
  await page.click('#pResume'); await sleep(350);
  await page.evaluate(() => { const P = window.__PK.player, m = window.__PK.meta; P.x = m.goal.x; P.z = m.goal.z; P.y = m.goal.y + 0.05; });
  await sleep(700); await check('clear');
  await page.evaluate(() => window.__PK.startWorld()); await sleep(1200); await check('world');
  await page.click('#pauseBtn'); await sleep(350);
  await page.evaluate(() => window.__PK.ui.showLoading(62)); await check('loading');
  await page.evaluate(() => window.__PK.ui.showError()); await check('error');
  await page.click('#errRetry'); await sleep(2600);
  const retryOk = await page.evaluate(() => window.__PK.state.mode === 'hub' && document.getElementById('loading').hidden);
  console.log((retryOk ? 'PASS ' : 'FAIL ') + (w + 'x' + h).padEnd(15) + 'error-retry recovers: ' + retryOk + (errs.length ? ' pageErrors=' + errs.join('|') : ''));
  await page.close();
}
await browser.close();
const failed = results.filter(r => !r.ok);
const byRule = {};
results.forEach(r => r.issues.forEach(i => { const k = i.split(':')[0]; byRule[k] = (byRule[k] || 0) + 1; }));
console.log('\n' + (results.length - failed.length) + ' of ' + results.length + ' state checks passed across ' + SIZES.length + ' sizes.');
console.log('Issues by rule: ' + (Object.keys(byRule).length ? JSON.stringify(byRule) : 'none'));
process.exit(failed.length ? 1 : 0);
