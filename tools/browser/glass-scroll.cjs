// Run against the Playground with BLOCKS_PLAYWRIGHT_PATH set to an existing Playwright installation.
const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { chromium } = require(process.env.BLOCKS_PLAYWRIGHT_PATH || 'playwright');

const origin = process.env.BLOCKS_PLAYGROUND_URL || 'http://localhost:8080';
let browser;

before(async () => {
  browser = await chromium.launch({ channel: 'chrome' });
});
after(async () => browser?.close());

for (const route of ['/home', '/studio']) {
  test(`enhanced glass scroll frame times on ${route}`, async (t) => {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    t.after(() => page.close());
    await page.goto(origin + route);
    await page.locator('main h1').first().waitFor();
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-bx-glass-quality', 'enhanced');
      document.dispatchEvent(new Event('bx-glass-config-change'));
    });
    const scroller = page.locator('main.app-content-container');
    await scroller.locator('[data-bx-optics-ready]').first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1000);

    const pane = scroller.locator('[data-bx-optics-ready]').first();
    const filter = await pane.evaluate((lens) => getComputedStyle(lens).backdropFilter);
    assert.match(filter, /url\(/);

    for (const pass of ['first descent', 'return', 'repeat descent']) {
      const result = await scroller.evaluate(async (element, forward) => {
        const intervals = [];
        const start = element.scrollTop;
        const end = forward ? 900 : 0;
        let previous = await new Promise(requestAnimationFrame);

        for (let step = 1; step <= 36; step++) {
          element.scrollTop = start + ((end - start) * step) / 36;
          const now = await new Promise(requestAnimationFrame);
          intervals.push(now - previous);
          previous = now;
        }
        intervals.sort((a, b) => a - b);
        const percentile = (fraction) => intervals[Math.ceil(intervals.length * fraction) - 1];
        return { top: element.scrollTop, median: percentile(0.5), p90: percentile(0.9), slow: intervals.filter((ms) => ms > 25).length };
      }, pass !== 'return');
      assert.equal(result.top, pass === 'return' ? 0 : 900);
      assert.equal(await pane.evaluate((lens) => getComputedStyle(lens).backdropFilter), filter);
      t.diagnostic(`${pass}: median ${result.median.toFixed(1)} ms, p90 ${result.p90.toFixed(1)} ms, ${result.slow}/36 frames over 25 ms`);
      await page.waitForTimeout(400);
    }
  });
}
