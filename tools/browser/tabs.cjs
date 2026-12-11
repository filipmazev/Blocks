// Run against a running playground: BLOCKS_PLAYWRIGHT_PATH=/path/to/playwright node --test tools/browser/tabs.cjs
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium, webkit } = require(process.env.BLOCKS_PLAYWRIGHT_PATH || 'playwright');
const origin = process.env.BLOCKS_PLAYGROUND_URL || 'http://localhost:8080';
let browser;
before(async () => {
  browser = process.env.BLOCKS_BROWSER === 'webkit' ? await webkit.launch() : await chromium.launch({ channel: 'chrome' });
});
after(async () => browser?.close());

async function pageFor(t, path = '/components/tabs', options = {}) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1100 },
    colorScheme: 'dark',
    ...options
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  page.setDefaultTimeout(10000);
  await page.goto(origin + path);
  await page.locator('.app-toolbar').waitFor();
  if (path === '/components/tabs') await page.getByRole('tab', { name: 'Examples', exact: true }).click();

  return page;
}
const header = (page, label = 'Project information') => page.getByRole('tablist', { name: label, exact: true });
const colorAlpha = (color) => {
  const match = color.match(/\/\s*([\d.e+-]+)\s*\)|rgba\([^,]+,[^,]+,[^,]+,\s*([\d.e+-]+)\)/);
  return match ? Number(match[1] ?? match[2]) : 1;
};
async function selected(list, label) {
  await list.getByRole('tab', { name: label, exact: true, selected: true }).waitFor();
}
async function checkRelationships(list) {
  const tabs = await list.getByRole('tab').evaluateAll((elements) =>
    elements.map((element) => {
      const panel = document.getElementById(element.getAttribute('aria-controls'));
      return {
        linked: panel?.getAttribute('aria-labelledby') === element.id,
        role: panel?.getAttribute('role'),
        hidden: panel?.hidden,
        selected: element.getAttribute('aria-selected') === 'true',
        tabIndex: element.tabIndex
      };
    })
  );
  assert.equal(tabs.filter((tab) => tab.selected).length, 1);
  assert.equal(tabs.filter((tab) => tab.tabIndex === 0).length, 1);
  for (const tab of tabs) {
    assert.equal(tab.linked, true);
    assert.equal(tab.role, 'tabpanel');
    assert.equal(tab.hidden, !tab.selected);
  }
}

test('tabs support roving focus, wrapping, disabled tabs and lazy panel state', async (t) => {
  const page = await pageFor(t);
  const list = header(page);
  await selected(list, 'Overview');
  await page.getByRole('textbox', { name: 'Project note' }).fill('Persistent project note');
  await list.getByRole('tab', { name: 'Overview', exact: true }).press('ArrowRight');
  await selected(list, 'Details');
  assert.equal(await page.getByRole('textbox', { name: 'Project note' }).count(), 0);
  await list.getByRole('tab', { name: 'Details', exact: true }).press('End');
  await selected(list, 'Recent project activity');
  await list.getByRole('tab', { name: 'Recent project activity', exact: true }).press('ArrowRight');
  await selected(list, 'Overview');
  assert.equal(await page.getByRole('textbox', { name: 'Project note' }).inputValue(), 'Persistent project note');
  await list.getByRole('tab', { name: 'Overview', exact: true }).press('ArrowLeft');
  await selected(list, 'Recent project activity');
  await list.getByRole('tab', { name: 'Recent project activity', exact: true }).press('Home');
  await selected(list, 'Overview');
  assert.equal(await list.getByRole('tab', { name: 'Unavailable', exact: true }).isDisabled(), true);
  await checkRelationships(list);
});

test('tab drag release follows the pointer near a gap and the lens when it leads the pointer', async (t) => {
  const page = await pageFor(t);
  const list = header(page);
  const overview = list.getByRole('tab', { name: 'Overview', exact: true });
  const details = list.getByRole('tab', { name: 'Details', exact: true });

  for (const direction of ['ltr', 'rtl']) {
    await list.evaluate((element, value) => (element.dir = value), direction);

    for (const drop of ['gap', 'lens', 'target edge', 'cancel']) {
      await overview.click();
      const start = await overview.boundingBox();
      const target = await details.boundingBox();
      const x = (box, fraction) => box.x + box.width * (direction === 'ltr' ? fraction : 1 - fraction);
      const y = start.y + start.height / 2;
      const startX = x(start, drop === 'lens' ? 0.08 : 0.93);
      const gapX = x(start, 1) + (x(target, 0) - x(start, 1)) * 0.8;
      const endX = drop === 'lens' ? x(start, 0.85) : drop === 'gap' ? gapX : x(target, 0.04);

      await page.mouse.move(startX, y);
      await page.mouse.down();
      await page.mouse.move(endX, y, { steps: 8 });
      await page.waitForTimeout(140);
      await selected(list, 'Overview');

      if (drop === 'cancel') await page.keyboard.press('Escape');

      await page.mouse.up();
      await selected(list, drop === 'cancel' ? 'Overview' : 'Details');
      await checkRelationships(list);
    }
  }
});

test('selection falls back when a tab is disabled or removed and both appearances work', async (t) => {
  const page = await pageFor(t);
  const list = header(page);
  await list.getByRole('tab', { name: 'Details', exact: true }).click();
  await selected(list, 'Details');
  await page.getByRole('button', { name: 'Disable details', exact: true }).click();
  await selected(list, 'Overview');
  await page.waitForFunction(() => document.querySelector('.demo-stage output').textContent.includes('overview'));
  await list.getByRole('tab', { name: 'Recent project activity', exact: true }).click();
  await selected(list, 'Recent project activity');
  await page.getByRole('button', { name: 'Show activity', exact: true }).click();
  await selected(list, 'Overview');
  assert.equal(await list.getByRole('tab', { name: 'Recent project activity', exact: true }).count(), 0);
  await page.getByRole('button', { name: 'Underline appearance', exact: true }).click();
  await page.locator('.demo-stage bx-tabs.bx-tabs-underline').waitFor();
  await checkRelationships(list);
});

test('tab headers avoid spurious scrollbars and selected primary light persists after blur', async (t) => {
  const page = await pageFor(t);
  const list = header(page);
  await selected(list, 'Overview');
  await page.mouse.move(250, 90);
  await page.waitForFunction(() => document.querySelector('.demo-stage .bx-tab-trigger.is-selected .bx-glass-rim [data-bx-light-source="emitter"]'));
  const geometry = await list.evaluate((element) => {
    const inner = element.querySelector('.bx-tab-list');
    return {
      x: inner.scrollWidth - inner.clientWidth,
      y: inner.scrollHeight - inner.clientHeight,
      outerX: getComputedStyle(element).overflowX,
      outerY: getComputedStyle(element).overflowY,
      background: getComputedStyle(element.querySelector('[aria-selected="true"]')).backgroundColor
    };
  });
  assert.ok(geometry.x <= 1, JSON.stringify(geometry));
  assert.ok(geometry.y <= 1, JSON.stringify(geometry));
  assert.equal(geometry.outerX, 'visible');
  assert.equal(geometry.outerY, 'visible');
  assert.ok(colorAlpha(geometry.background) < 0.01, geometry.background);
  // The selected trigger owns its semantic emission; parent reflections depend on geometry and occlusion.
  await list.getByRole('tab', { name: 'Details', exact: true }).click();
  await selected(list, 'Details');
  await list.getByRole('tab', { name: 'Details', exact: true }).evaluate((element) => element.blur());
  await page.mouse.move(250, 90);
  await page.waitForFunction(() => document.querySelector('.demo-stage .bx-tab-trigger.is-selected .bx-glass-rim [data-bx-light-source="emitter"]'));
});

test('opaque tabs keep the selection visible through live preference and appearance changes', async (t) => {
  for (const colorScheme of ['light', 'dark']) {
    const page = await pageFor(t, '/components/tabs', { colorScheme });
    const list = header(page);
    const sample = () =>
      list.evaluate((element) => {
        const trigger = element.querySelector('[aria-selected="true"]');
        const selection = element.querySelector('.bx-tab-selection');
        const rect = trigger.getBoundingClientRect();
        const selectedRect = selection.getBoundingClientRect();
        return {
          opaque: element.getAttribute('data-bx-reduced-transparency'),
          background: getComputedStyle(element).backgroundColor,
          trigger: getComputedStyle(trigger).backgroundColor,
          selection: getComputedStyle(selection).backgroundColor,
          visible: getComputedStyle(selection).visibility,
          aligned: Math.abs(rect.x - selectedRect.x) < 1 && Math.abs(rect.width - selectedRect.width) < 1,
          geometry: { x: rect.x, width: rect.width, selectionX: selectedRect.x, selectionWidth: selectedRect.width },
          blur: getComputedStyle(element).backdropFilter
        };
      });
    for (const underline of [false, true]) {
      if (underline) await page.getByRole('button', { name: 'Underline appearance', exact: true }).click();
      await page.evaluate(() => window.ng.getComponent(document.querySelector('app-root')).themingService.setAppearance({ reducedTransparency: true }));
      await page.waitForFunction(() => document.querySelector('.demo-stage .bx-tab-trigger').getAttribute('data-bx-reduced-transparency') === 'true');
      await list.getByRole('tab', { name: 'Overview', exact: true }).press('ArrowRight');
      await selected(list, 'Details');
      await page.waitForTimeout(700);
      const opaque = await sample();
      assert.equal(opaque.opaque, 'true');
      assert.equal(opaque.trigger, 'rgba(0, 0, 0, 0)', JSON.stringify(opaque));
      assert.notEqual(opaque.selection, opaque.background);
      assert.equal(opaque.visible, 'visible');
      assert.equal(opaque.aligned, true, JSON.stringify(opaque));
      assert.equal(opaque.blur, 'none');
      await page.evaluate(() => window.ng.getComponent(document.querySelector('app-root')).themingService.setAppearance({ reducedTransparency: false }));
      await page.waitForFunction(() => document.querySelector('.demo-stage .bx-tab-trigger').getAttribute('data-bx-reduced-transparency') === 'false');
      await selected(list, 'Details');
      await list.getByRole('tab', { name: 'Details', exact: true }).press('Home');
      await selected(list, 'Overview');
    }
  }
});

test('initial tab frames use their glass styles without an opaque button-color flash', async (t) => {
  const page = await pageFor(t);
  await page.addInitScript(() => {
    window.initialTabPaints = [];
    const sample = () => {
      const tabs = [...document.querySelectorAll('app-component-info .bx-tab-trigger')];
      if (tabs.length)
        window.initialTabPaints.push(
          tabs.map((tab) => ({
            skin: tab.hasAttribute('data-bx-surface'),
            background: getComputedStyle(tab).backgroundColor,
            selected: tab.getAttribute('aria-selected') === 'true'
          }))
        );
      if (window.initialTabPaints.length < 12) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  await page.goto(origin + '/modal');
  await page.waitForFunction(() => window.initialTabPaints.length === 12);
  const frames = await page.evaluate(() => window.initialTabPaints);
  for (const frame of frames)
    for (const tab of frame) {
      assert.equal(tab.skin, true);
      const alpha = colorAlpha(tab.background);
      assert.ok(alpha <= (tab.selected ? 0.5 : 0.01), JSON.stringify(tab));
    }
});

test('RTL navigation and narrow headers preserve page width and hide vertical header overflow', async (t) => {
  const page = await pageFor(t, '/components/tabs', {
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce'
  });
  const list = header(page);
  await list.evaluate((element) => {
    element.dir = 'rtl';
  });
  await list.getByRole('tab', { name: 'Overview', exact: true }).press('ArrowRight');
  await selected(list, 'Recent project activity');
  await list.getByRole('tab', { name: 'Recent project activity', exact: true }).press('ArrowLeft');
  await selected(list, 'Overview');
  const geometry = await list.evaluate((element) => ({
    overflow: getComputedStyle(element.querySelector('.bx-tab-viewport')).overflowY,
    y: element.querySelector('.bx-tab-list').scrollHeight - element.querySelector('.bx-tab-list').clientHeight,
    right: element.getBoundingClientRect().right,
    containerRight: element.closest('.demo-stage').getBoundingClientRect().right
  }));
  assert.equal(geometry.overflow, 'hidden');
  assert.ok(geometry.y <= 1, JSON.stringify(geometry));
  assert.ok(geometry.right <= geometry.containerRight, JSON.stringify(geometry));
});

test('individual tab colors, highlight overrides, panel text and both icons are rendered', async (t) => {
  const page = await pageFor(t, '/components/tabs', { reducedMotion: 'reduce' });
  const list = header(page);
  const details = list.getByRole('tab', { name: 'Details', exact: true });
  await details.click();
  await selected(list, 'Details');
  await details.locator('bx-icon svg').nth(1).waitFor();
  assert.equal(await details.locator('bx-icon').count(), 2);
  const matchesToken = (element, token) => {
    const probe = document.createElement('span');
    probe.style.color = `var(--bx-${token})`;
    element.append(probe);
    const expected = getComputedStyle(probe).color;
    probe.remove();
    return getComputedStyle(element).color === expected;
  };
  assert.equal(await details.evaluate(matchesToken, 'text-accent'), true);
  await list.getByRole('tab', { name: 'Recent project activity', exact: true }).click();
  await selected(list, 'Recent project activity');
  const activity = list.getByRole('tab', { name: 'Recent project activity', exact: true });
  assert.equal(await activity.evaluate(matchesToken, 'text-warn'), true);
  assert.equal(await page.locator('.demo-stage [role="tabpanel"]:not([hidden])').evaluate(matchesToken, 'text-info'), true);
  await page.waitForFunction(() => {
    const emitter = document.querySelector('.demo-stage .bx-tab-trigger.is-selected .bx-glass-rim [data-bx-light-source="emitter"]');
    if (!emitter) return false;
    const probe = document.createElement('span');
    const color = 'color-mix(in srgb, color-mix(in srgb, var(--bx-text-warn) 15%, transparent) 80%, transparent)';
    probe.style.backgroundImage = `linear-gradient(${color}, ${color})`;
    emitter.parentElement.append(probe);
    const expected = getComputedStyle(probe).backgroundImage;
    probe.remove();
    return getComputedStyle(emitter).backgroundImage === expected;
  });
});

test('narrow tab headers scroll independently and unbounded panels stay in page flow', async (t) => {
  const mobile = process.env.BLOCKS_BROWSER !== 'webkit';
  const page = await pageFor(t, '/components/tabs', {
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: mobile
  });
  const list = page.locator('.demo-stage .bx-tab-viewport');
  await list.scrollIntoViewIfNeeded();
  const geometry = await list.evaluate((element) => ({
    width: element.clientWidth,
    content: element.scrollWidth,
    panelOverflow: getComputedStyle(element.closest('bx-tabs').querySelector('.bx-tab-panels')).overflow,
    pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
  }));
  assert.ok(geometry.content > geometry.width, JSON.stringify(geometry));
  assert.equal(geometry.panelOverflow, 'visible');
  assert.ok(geometry.pageOverflow <= 1, JSON.stringify(geometry));
  if (mobile) {
    const session = await page.context().newCDPSession(page);
    const box = await list.boundingBox();
    const start = box.x + box.width - 20;
    const y = box.y + box.height / 2;
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: start, y }] });
    for (let step = 1; step <= 8; step++) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: start - step * 20, y }] });
      await page.waitForTimeout(16);
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  } else {
    await list.hover();
    await page.mouse.wheel(250, 0);
  }
  await page.waitForFunction(() => document.querySelector('.demo-stage .bx-tab-viewport').scrollLeft > 50);
});

test('component detail tabs keep visited panels mounted and hide inactive content and actions', async (t) => {
  const page = await pageFor(t, '/components/time-picker');
  const sections = header(page, 'Component documentation and examples');
  const story = page.locator('app-time-picker-story');
  const examples = page.locator('app-time-picker-examples');
  const docs = page.locator('app-component-demo app-readme');
  const reset = page.getByRole('button', { name: 'Reset story', exact: true });

  await story.waitFor();
  const original = await story.elementHandle();

  assert.equal(await examples.count(), 0);
  assert.equal(await docs.count(), 0);
  await reset.waitFor();

  await sections.getByRole('tab', { name: 'Playground', exact: true }).press('ArrowRight');
  await examples.waitFor();
  assert.equal(await story.isVisible(), false);
  assert.equal(await reset.count(), 0);
  assert.equal(await docs.count(), 0);

  await sections.getByRole('tab', { name: 'Examples', exact: true }).press('End');
  await docs.waitFor();
  assert.equal(await examples.count(), 1);
  assert.equal(await examples.isVisible(), false);
  await checkRelationships(sections);
  assert.equal(await page.getByRole('tabpanel').filter({ has: story }).count(), 0);

  await sections.getByRole('tab', { name: 'Documentation', exact: true }).press('Home');
  await story.waitFor();
  await reset.waitFor();
  assert.ok(await story.evaluate((element, mountedStory) => element === mountedStory, original));
  assert.equal(await docs.isVisible(), false);
  await checkRelationships(sections);

  await story.locator('.bx-time-icon-button').click();
  const picker = page.locator('.bx-time-panel-content');

  await picker.waitFor();
  await sections.getByRole('tab', { name: 'Examples', exact: true }).click();
  await picker.waitFor({ state: 'hidden' });
});

for (const route of ['/modal', '/toastr']) {
  test(`${route} uses independent lazy documentation and source-file tabs`, async (t) => {
    const page = await pageFor(t, route);
    const outer = header(page, 'Documentation and code examples');
    await selected(outer, 'Documentation');
    assert.equal(await page.locator('app-component-info app-code').count(), 0);
    await outer.getByRole('tab', { name: 'Code Examples', exact: true }).click();
    await page.locator('app-component-info app-code').waitFor();
    await selected(outer, 'Code Examples');
    assert.equal(await page.locator('app-component-info app-readme').count(), 0);
    const files = header(page, 'Code files');
    const names = await files.getByRole('tab').allTextContents();
    const first = names[0].trim(),
      last = names.at(-1).trim();
    await files.getByRole('tab', { name: first, exact: true }).press('End');
    await selected(files, last);
    await selected(outer, 'Code Examples');
    await files.getByRole('tab', { name: last, exact: true }).press('Home');
    await selected(files, first);
    await page.locator('app-code code.hljs').waitFor();
    assert.equal(await page.locator('app-code pre').count(), 1);
    assert.equal(await page.locator('app-code code.hljs').evaluate((element) => getComputedStyle(element).overflowX), 'visible');
    await checkRelationships(outer);
    await checkRelationships(files);
    const unique = await page
      .locator('[role="tab"], [role="tabpanel"]')
      .evaluateAll((elements) => new Set(elements.map((element) => element.id)).size === elements.length);
    assert.equal(unique, true);
    await outer.getByRole('tab', { name: 'Code Examples', exact: true }).press('ArrowLeft');
    await selected(outer, 'Documentation');
    await page.locator('app-component-info app-readme').waitFor();
    assert.equal(await page.locator('app-component-info app-code').count(), 0);
  });
}

test('Bring home uses the Blocks button and icon and still returns the orb', async (t) => {
  const page = await pageFor(t, '/home');
  await page.locator('.orb-ready').waitFor();
  const button = page.getByRole('button', { name: 'Bring the light home', exact: true });
  assert.equal(await button.getAttribute('bx-button'), '');
  assert.equal(await button.locator('bx-icon svg').count(), 1);
  await page.locator('.light-orb').hover();
  await page.waitForFunction(() => document.querySelector('.light-orb').dataset.state === 'flying');
  await button.click();
  await page.waitForFunction(() => document.querySelector('.light-orb').dataset.state === 'asleep');
  await page.locator('.orb-home-action').hover();
  await page.locator('.bx-tooltip-pane').filter({ hasText: 'Bring the orb back' }).waitFor();
});
