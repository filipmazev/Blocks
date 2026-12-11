// Run against a running Playground with BLOCKS_PLAYWRIGHT_PATH set to an existing Playwright installation.
const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.BLOCKS_PLAYWRIGHT_PATH || 'playwright');
const origin = process.env.BLOCKS_PLAYGROUND_URL || 'http://localhost:8080';
let browser;

before(async () => {
  browser = await chromium.launch({ channel: 'chrome' });
});
after(async () => browser?.close());

async function pageFor(t, width = 1440, options = {}) {
  const page = await browser.newPage({ viewport: { width, height: 1000 }, ...options });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  return page;
}

for (const width of [1440, 390, 320]) {
  test(`category popups freeze the nested page, allow option scrolling and unlock on Escape at ${width}px`, async (t) => {
    const page = await pageFor(t, width, width === 390 ? { hasTouch: true, isMobile: true } : {});
    await page.goto(origin + '/tokens');
    const scroller = page.locator('.token-scroll');
    const trigger = page.getByRole('combobox', { name: 'Categories', exact: true });
    await trigger.click();
    const before = await scroller.evaluate((element) => element.scrollTop);
    await page.mouse.move(width - 4, 900);
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(250);
    assert.equal(await scroller.evaluate((element) => element.scrollTop), before);
    if (width === 390) {
      const session = await page.context().newCDPSession(page);
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: width - 4, y: 850 }] });
      for (let step = 1; step <= 6; step++) {
        await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: width - 4, y: 850 - step * 30 }] });
      }
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await page.waitForTimeout(200);
      assert.equal(await scroller.evaluate((element) => element.scrollTop), before);
    }
    const menu = page.locator('.bx-select-menu-container');
    await menu.hover();
    await page.mouse.wheel(0, 150);
    await page.waitForFunction(() => document.querySelector('.bx-select-menu-container').scrollTop > 0);
    assert.equal(await scroller.evaluate((element) => element.scrollTop), before);
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
    await page.mouse.move(width - 4, 900);
    await page.mouse.wheel(0, 250);
    await page.waitForFunction((top) => document.querySelector('.token-scroll').scrollTop > top, before);
  });

  test(`tabs and stepper catalog previews fit without horizontal overflow at ${width}px`, async (t) => {
    const page = await pageFor(t, width);
    await page.goto(origin + '/components');
    for (const [query, selector] of [
      ['tabs', '.bx-tab-viewport'],
      ['stepper', '.step-scroll']
    ]) {
      await page.getByRole('searchbox', { name: 'Search components' }).fill(query);
      const viewport = page.locator('app-component-preview ' + selector);
      await viewport.waitFor();
      const geometry = await viewport.evaluate((element) => ({ width: element.clientWidth, content: element.scrollWidth }));
      assert.ok(geometry.content <= geometry.width + 1, JSON.stringify(geometry));
      const frame = page.locator('app-component-preview .preview-frame-viewport');
      const containment = await frame.evaluate((element) => ({ height: element.clientHeight, content: element.scrollHeight }));
      assert.ok(containment.content <= containment.height + 1, JSON.stringify(containment));
    }
  });
}

test('the compact radius catalog scrolls natively and returns keyboard focus to the results', async (t) => {
  const page = await pageFor(t, 628);
  await page.goto(origin + '/components/layout/container');
  await page.getByRole('button', { name: 'Properties', exact: true }).click();

  const properties = page.getByRole('dialog', { name: 'Properties' });

  await properties.getByRole('tab', { name: 'API', exact: true }).click();
  await properties.getByRole('button', { name: 'borderConfig', exact: true }).click();
  await properties.getByRole('button', { name: /JSON reference: borderConfig/ }).click();
  await properties.getByRole('link', { name: 'Browse radius tokens', exact: true }).first().click();

  const dialog = page.getByRole('dialog', { name: 'Browse radius tokens' });
  const viewport = dialog.locator('.token-scroll');
  const action = dialog.getByRole('button', { name: 'Scroll to catalog top' });
  const cdp = await page.context().newCDPSession(page);
  const hasBlockingWheel = async () => {
    const { result } = await cdp.send('Runtime.evaluate', {
      expression: 'getEventListeners(window).wheel?.some(listener => !listener.passive) ?? false',
      includeCommandLineAPI: true,
      returnByValue: true
    });

    return result.value;
  };

  await dialog.locator('.token-card').first().waitFor();
  assert.equal(await hasBlockingWheel(), false);
  await dialog.getByRole('combobox', { name: 'Categories' }).click();
  assert.equal(await hasBlockingWheel(), true);
  await page.keyboard.press('Escape');
  await page.locator('.bx-select-menu-container').waitFor({ state: 'hidden' });
  assert.equal(await hasBlockingWheel(), false);

  await viewport.hover();
  await page.mouse.wheel(0, 1800);
  await action.waitFor();
  await action.press('Enter');
  await page.waitForFunction(() => {
    const region = document.activeElement;
    const viewport = region?.closest('.token-scroll');

    return viewport && region.classList.contains('token-results') && Math.abs(region.getBoundingClientRect().top - viewport.getBoundingClientRect().top) < 1;
  });
  assert.equal(await action.isVisible(), false);
});

test('icon filters resize the wide grid once and scroll independently', async (t) => {
  const page = await pageFor(t, 1699, { viewport: { width: 1699, height: 800 }, colorScheme: 'dark' });
  await page.goto(origin + '/icons');
  await page.locator('.icon-card').first().waitFor();
  const filters = page.getByRole('button', { name: 'Filters', exact: true });
  const panel = page.getByRole('complementary', { name: 'Filters' });
  const catalog = page.locator('.catalog-scroll');

  const sizes = await catalog.evaluateHandle((element) => {
    const widths = new Set([element.clientWidth]);
    const observer = new ResizeObserver(() => widths.add(element.clientWidth));

    observer.observe(element);

    return { widths, observer };
  });

  await filters.press('Enter');
  await panel.waitFor();
  assert.equal(await panel.getAttribute('data-bx-refraction'), 'fallback');
  await panel.evaluate((element) => Promise.allSettled(element.getAnimations().map((animation) => animation.finished)));

  const widths = await sizes.evaluate(({ widths, observer }) => {
    observer.disconnect();

    return [...widths];
  });

  assert.equal(widths.length, 2, JSON.stringify(widths));
  assert.ok(widths[1] < widths[0], JSON.stringify(widths));

  const body = panel.locator('.panel-body');

  await body.hover();
  await page.mouse.wheel(0, 500);
  await page.waitForFunction((element) => element.scrollTop > 0, await body.elementHandle());
  assert.equal(await catalog.evaluate((element) => element.scrollTop), 0);

  const lastCategory = panel.getByRole('group', { name: 'Filter icons by category' }).getByRole('button').last();

  await lastCategory.scrollIntoViewIfNeeded();
  await lastCategory.press('Enter');
  await lastCategory.and(page.locator('[aria-pressed="true"]')).waitFor();
  await panel.getByRole('button', { name: 'Reset all', exact: true }).click();
  await lastCategory.and(page.locator('[aria-pressed="false"]')).waitFor();
  await page.keyboard.press('Escape');
  await panel.waitFor({ state: 'hidden' });
  assert.equal(await filters.getAttribute('aria-expanded'), 'false');
  assert.equal(await catalog.evaluate((element) => element.clientWidth), widths[0]);
});

test('code is highlighted in its first frame and keeps its height while formatting', async (t) => {
  const page = await pageFor(t);
  const themeRequests = [];
  page.on('request', (request) => {
    if (/assets\/styles\/(github|vs2015)/.test(request.url())) themeRequests.push(request.url());
  });
  await page.addInitScript(() => {
    window.codeFrames = [];
    const sample = () => {
      const code = document.querySelector('app-code code');
      if (code) {
        window.codeFrames.push({
          length: code.textContent.length,
          height: code.parentElement.getBoundingClientRect().height,
          highlighted: code.querySelectorAll('span').length
        });
      }
      if (window.codeFrames.length < 30) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  await page.goto(origin + '/components/tabs');
  await page.waitForFunction(() => window.codeFrames.length === 30);
  const frames = await page.evaluate(() => window.codeFrames);
  assert.ok(
    frames.every((frame) => frame.length > 0 && frame.highlighted > 0),
    JSON.stringify(frames)
  );
  assert.ok(
    frames.every((frame) => Math.abs(frame.height - frames[0].height) < 1),
    JSON.stringify(frames)
  );
  assert.deepEqual(themeRequests, []);
});

for (const colorScheme of ['light', 'dark']) {
  test(`sidenav hover and active use their neutral tokens in ${colorScheme} mode`, async (t) => {
    const page = await pageFor(t, 1440, { colorScheme });
    await page.goto(origin + '/components/tabs');
    const active = page.locator('bx-side-nav .bx-nav-link.is-active');
    await active.waitFor();
    const matchesBackground = (element, token) => {
      const probe = document.createElement('span');
      probe.style.backgroundColor = `var(${token})`;
      element.append(probe);
      const expected = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return getComputedStyle(element).backgroundColor === expected;
    };
    await page.waitForFunction(() => document.querySelector('app-root'));
    assert.equal(await active.evaluate(matchesBackground, '--bx-bg-neutral-hover'), true);
    const link = page.locator('bx-side-nav .bx-nav-link:not(.is-active)').first();
    await link.hover();
    await page.waitForTimeout(200);
    assert.equal(await link.evaluate(matchesBackground, '--bx-bg-neutral'), true);
  });
}
