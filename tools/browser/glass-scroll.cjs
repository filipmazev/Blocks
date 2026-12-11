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
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 2 });
    t.after(() => page.close());
    await page.goto(origin + route);
    await page.locator('main h1').first().waitFor();
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-bx-glass-quality', 'enhanced');
      document.dispatchEvent(new Event('bx-glass-config-change'));
    });
    const scroller = page.locator('main.app-content-container');
    const preview = scroller.locator(route === '/home' ? 'app-theme-material-preview' : 'app-theme-palette-preview');
    const panes = preview.locator('[data-bx-optics-ready]');
    const panelCount = route === '/home' ? 1 : 6;

    await panes.nth(panelCount - 1).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1000);

    const filters = () => panes.evaluateAll((lenses) => lenses.map((lens) => getComputedStyle(lens).backdropFilter));
    const initialFilters = await filters();

    assert.equal(initialFilters.length, panelCount);
    for (const filter of initialFilters) assert.match(filter, /url\(/);

    if (route === '/home') {
      const backing = await preview
        .locator('.mini-site')
        .evaluateAll((cards) => cards.map((card) => ({ material: card.getAttribute('data-bx-material'), filter: getComputedStyle(card).backdropFilter })));

      assert.deepEqual(
        backing,
        Array.from({ length: 2 }, () => ({ material: 'opaque', filter: 'none' }))
      );
    }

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
      assert.deepEqual(await filters(), initialFilters);
      t.diagnostic(`${pass}: median ${result.median.toFixed(1)} ms, p90 ${result.p90.toFixed(1)} ms, ${result.slow}/36 frames over 25 ms`);
      await page.waitForTimeout(400);
    }
  });
}
