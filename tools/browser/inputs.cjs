// Run against the Playground: BLOCKS_PLAYWRIGHT_PATH=/path/to/playwright node --test tools/browser/inputs.cjs
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium, webkit } = require(process.env.BLOCKS_PLAYWRIGHT_PATH || 'playwright');
const origin = process.env.BLOCKS_PLAYGROUND_URL || 'http://localhost:8080';
let browser;

before(async () => {
  browser = await (process.env.BLOCKS_BROWSER === 'webkit' ? webkit.launch() : chromium.launch({ channel: 'chrome' }));
});
after(async () => browser?.close());

async function setup(t, component = 'input-field', options = {}) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, ...options });
  const errors = [];

  page.on('pageerror', (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.goto(`${origin}/components/${component}`);
  await page.locator(`app-${component}-story`).waitFor();
  return page;
}

async function configure(page, args) {
  await page.evaluate((args) => {
    const workbench = ng.getComponent(document.querySelector('app-demo-workbench'));

    workbench.args.update((current) => ({ ...current, ...args }));
  }, args);
  await page.waitForTimeout(100);
}

test('password reveal preserves the editor, selection, accessible name and model; readonly stays inspectable', async (t) => {
  const page = await setup(t);

  await configure(page, { type: 'password', label: 'Account password', value: 'Example secret', autocomplete: 'current-password' });

  const host = page.locator('app-input-field-story bx-input-field');
  const editor = host.locator('input');

  await editor.fill('Changed secret');
  await editor.evaluate((element) => {
    window.inputEditor = element;
    element.setSelectionRange(2, 7);
  });
  await host.getByRole('button', { name: 'Show password', exact: true }).click();
  assert.equal(await editor.getAttribute('type'), 'text');
  assert.deepEqual(await editor.evaluate((element) => [element === window.inputEditor, element.selectionStart, element.selectionEnd]), [true, 2, 7]);
  assert.equal(await editor.inputValue(), 'Changed secret');
  await assert.doesNotReject(() => page.getByRole('textbox', { name: 'Account password', exact: true }).waitFor());
  assert.equal(await editor.getAttribute('autocomplete'), 'current-password');
  await configure(page, { readOnly: true });
  await host.getByRole('button', { name: 'Hide password', exact: true }).click();
  assert.equal(await editor.getAttribute('type'), 'password');
  await configure(page, { disabled: true });
  assert.equal(await host.getByRole('button', { name: 'Show password', exact: true }).isDisabled(), true);
});

test('native temporal bounds, email feedback, numeric grid and multiline strings follow their contracts', async (t) => {
  const page = await setup(t);
  const host = page.locator('app-input-field-story bx-input-field');

  for (const args of [
    { type: 'date', value: '2026-12-10', min: '2026-01-01', max: '2026-12-31' },
    { type: 'time', value: '09:30', min: '09:00', max: '17:00' },
    { type: 'datetime-local', value: '2026-12-10T09:30', min: '2026-01-01T09:00', max: '2026-12-31T17:00' }
  ]) {
    await configure(page, args);
    assert.equal(await host.locator('input').getAttribute('min'), args.min);
    assert.equal(await host.locator('input').getAttribute('max'), args.max);
    assert.equal(await host.locator('input').getAttribute('step'), null);
  }
  await configure(page, { type: 'email', value: 'bad address', errorPolicy: 'always', min: undefined, max: undefined });
  assert.equal(await host.locator('input').getAttribute('aria-invalid'), 'true');
  await configure(page, { value: 'person@example.com,other@example.com', multiple: true });
  assert.equal(await host.locator('input').getAttribute('aria-invalid'), 'false');
  await configure(page, { type: 'number', value: 0.3, min: 0.2, step: 0.5 });
  await host.getByRole('button', { name: 'Increase value', exact: true }).click();
  assert.equal(await host.locator('input').inputValue(), '0.7');
  await configure(page, { multiline: true, type: 'number', value: 'First line\nSecond line' });
  assert.equal(await host.locator('textarea').inputValue(), 'First line\nSecond line');
  assert.equal(await host.getByRole('button', { name: 'Increase value', exact: true }).count(), 0);
});

test('explicit copy announces success and denial without changing the field value', async (t) => {
  const page = await setup(t);

  await configure(page, { label: 'Reference', value: 'Example reference', copyable: true });
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.copiedText = text;
        }
      }
    })
  );

  const host = page.locator('app-input-field-story bx-input-field');

  await host.getByRole('button', { name: 'Copy value', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('app-input-field-story .bx-input-copy-status')?.textContent === 'Value copied');
  assert.equal(await page.evaluate(() => window.copiedText), 'Example reference');
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw new Error('Denied');
        }
      }
    })
  );
  await host.getByRole('button', { name: 'Copy value', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('app-input-field-story .bx-input-copy-status')?.textContent === 'Could not copy value');
  assert.equal(await host.locator('input').inputValue(), 'Example reference');
});

test('text adornments remain bounded in narrow RTL layouts, large text and both themes', async (t) => {
  const page = await setup(t, 'input-field', { viewport: { width: 390, height: 844 }, isMobile: process.env.BLOCKS_BROWSER !== 'webkit', hasTouch: true });

  await configure(page, { showTextAdornments: true, label: 'Record ID', value: '1204' });

  const host = page.locator('app-input-field-story bx-input-field');

  assert.equal(await host.locator('[bxTextPrefix]').count(), 1);
  assert.equal(await host.locator('[bxTextSuffix]').count(), 1);
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    for (const theme of ['light', 'dark']) {
      await page.evaluate((theme) => {
        document.documentElement.dir = 'rtl';
        document.documentElement.style.fontSize = '24px';
        ng.getComponent(document.querySelector('app-root')).themingService.setApplicationTheme(theme);
      }, theme);
      assert.equal(await host.evaluate((element) => element.scrollWidth <= element.clientWidth + 1), true);
    }
  }
});

test('phone entry preserves invalid drafts and canonical values and formats extensions on blur', async (t) => {
  const page = await setup(t, 'phone-input');
  const host = page.locator('app-phone-input-story bx-phone-input');
  const editor = host.locator('input');

  await editor.fill('+389 (70) 123-456 ext. 12');
  await editor.press('Tab');
  await page.waitForFunction(() => document.querySelector('app-phone-input-story input')?.value === '+38970123456 ext. 12');
  assert.equal(await editor.inputValue(), '+38970123456 ext. 12');
  await editor.fill('+');
  await editor.press('Tab');
  assert.equal(await editor.inputValue(), '+');
  await page.waitForFunction(() => document.querySelector('app-phone-input-story input')?.getAttribute('aria-invalid') === 'true');
  assert.equal(await editor.getAttribute('aria-invalid'), 'true');
  assert.deepEqual(await host.evaluate((element) => ng.getComponent(element).value()), { e164: '+38970123456', extension: '12' });
});

test('password action icons match the content inset and the search clear icon at pointer and touch sizes', async (t) => {
  for (const touch of [false, true]) {
    const page = await setup(t, 'input-field', {
      viewport: touch ? { width: 390, height: 844 } : { width: 1280, height: 900 },
      isMobile: touch && process.env.BLOCKS_BROWSER !== 'webkit',
      hasTouch: touch
    });

    await configure(page, { type: 'password', label: 'Password', value: 'Example password' });

    const measurements = await page.locator('app-input-field-story bx-input-field').evaluate((host) => {
      const field = host.querySelector('.bx-input-wrapper');
      const editor = host.querySelector('input');
      const icon = host.querySelector('.bx-input-action .icon');
      const style = getComputedStyle(field);
      const label = host.querySelector('.bx-floating-label');

      return {
        contentInset: parseFloat(getComputedStyle(editor).paddingInlineStart),
        labelInset: label.getBoundingClientRect().left - field.getBoundingClientRect().left - parseFloat(style.borderLeftWidth),
        iconInset: field.getBoundingClientRect().right - parseFloat(style.borderRightWidth) - icon.getBoundingClientRect().right
      };
    });

    assert.ok(Math.abs(measurements.contentInset - measurements.iconInset) < 0.5, JSON.stringify(measurements));
    assert.ok(Math.abs(measurements.labelInset - measurements.iconInset) < 0.5, JSON.stringify(measurements));
    await page.goto(`${origin}/components/search-input`);
    await page.locator('app-search-input-story').waitFor();
    await configure(page, { label: 'Search', value: 'Example query' });

    const clearInset = await page.locator('app-search-input-story bx-search-input').evaluate((host) => {
      const field = host.querySelector('.bx-search-input-wrapper');
      const icon = host.querySelector('.bx-search-clear-btn .icon');

      return field.getBoundingClientRect().right - parseFloat(getComputedStyle(field).borderRightWidth) - icon.getBoundingClientRect().right;
    });

    assert.ok(Math.abs(measurements.iconInset - clearInset) < 0.5, JSON.stringify({ ...measurements, clearInset }));
  }
});

test('phone Examples opens its own interactive page rather than the modal fallback', async (t) => {
  const page = await setup(t, 'phone-input');

  await page.getByRole('tab', { name: 'Examples', exact: true }).click();

  const examples = page.locator('app-phone-input-examples');

  await examples.waitFor();
  assert.equal(await examples.getByRole('heading', { name: 'International phone numbers', exact: true }).count(), 1);
  assert.equal(await page.getByRole('button', { name: 'Open phone input', exact: true }).count(), 0);
  const phone = examples.getByRole('textbox', { name: 'Contact phone', exact: true });

  await phone.fill('+44 (20) 7946-0958 ext. 12');
  await phone.press('Tab');
  await page.waitForFunction(() => document.querySelector('app-phone-input-examples bx-phone-input input')?.value === '+442079460958 ext. 12');
  assert.equal(await phone.inputValue(), '+442079460958 ext. 12');
  assert.match(await examples.locator('pre').textContent(), /\+442079460958/);
  await examples.getByRole('button', { name: 'Reset phone', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('app-phone-input-examples bx-phone-input input')?.value === '');
  assert.equal(await phone.inputValue(), '');
});

test('clear, reveal and copy share centered hover backings with an outside margin', async (t) => {
  for (const touch of [false, true]) {
    const page = await setup(t, 'input-field', { viewport: { width: touch ? 390 : 1280, height: 900 }, hasTouch: touch, isMobile: touch });

    await configure(page, { type: 'password', value: 'Example secret', copyable: true });
    const host = page.locator('app-input-field-story bx-input-field');
    const actions = host.locator('button[bxFieldAction]');

    assert.equal(await actions.count(), 2);
    await actions.last().hover();
    const inputBoxes = await host.evaluate((element) => {
      const field = element.querySelector('.bx-input-wrapper').getBoundingClientRect();
      return [...element.querySelectorAll('button[bxFieldAction]')].map((button) => {
        const box = button.getBoundingClientRect();
        const glyph = button.querySelector('.icon').getBoundingClientRect();
        return {
          width: box.width,
          height: box.height,
          iconWidth: glyph.width,
          iconHeight: glyph.height,
          centerOffset: Math.abs((box.left + box.right) / 2 - (glyph.left + glyph.right) / 2),
          rightMargin: field.right - box.right,
          topMargin: box.top - field.top,
          hover: getComputedStyle(button).backgroundColor
        };
      });
    });
    for (const box of inputBoxes) {
      assert.equal(box.width, box.height);
      assert.equal(box.iconWidth, box.iconHeight);
      assert.ok(box.centerOffset < 0.5, JSON.stringify(box));
      assert.ok(box.rightMargin >= 4 && box.topMargin >= 4, JSON.stringify(box));
    }
    assert.notEqual(inputBoxes[1].hover, 'rgba(0, 0, 0, 0)');
    await host.screenshot({ path: `/tmp/blocks-shared-actions-${touch ? 'touch' : 'desktop'}.png` });
    await page.goto(`${origin}/components/search-input`);
    await page.locator('app-search-input-story').waitFor();
    await configure(page, { value: 'Example query' });
    const clear = page.locator('app-search-input-story .bx-search-clear-btn');
    await clear.hover();
    const clearBox = await clear.evaluate((button) => {
      const box = button.getBoundingClientRect();
      const glyph = button.querySelector('.icon').getBoundingClientRect();
      const field = button.closest('.bx-search-input-wrapper').getBoundingClientRect();
      return { width: box.width, height: box.height, iconWidth: glyph.width, rightMargin: field.right - box.right };
    });
    assert.equal(clearBox.width, inputBoxes[1].width);
    assert.equal(clearBox.height, inputBoxes[1].height);
    assert.equal(clearBox.iconWidth, inputBoxes[1].iconWidth);
    assert.ok(Math.abs(clearBox.rightMargin - inputBoxes[1].rightMargin) < 0.5);
  }
});

test('picker and selection clear actions share geometry without covering their text or adjacent actions', async (t) => {
  for (const [component, args, selector] of [
    ['date-picker', { value: '2026-12-10' }, '.bx-date-clear'],
    ['time-picker', { value: '09:30' }, '.bx-time-clear'],
    ['select', {}, '.bx-select-clear'],
    ['multi-select', { value: [] }, '.bx-select-clear']
  ]) {
    const page = await setup(t, component);
    await configure(page, { ...args, clearable: true });
    const host = page.locator(`app-${component}-story bx-${component}`);
    if (component === 'select' || component === 'multi-select') {
      const trigger = host.locator('[role="combobox"]');
      await trigger.click();
      await page.getByRole('option').first().click();
      await page.keyboard.press('Escape');
    }
    const clear = host.locator(selector);
    await clear.waitFor();
    const result = await clear.evaluate((button) => {
      const box = button.getBoundingClientRect();
      const glyph = button.querySelector('.icon').getBoundingClientRect();
      const root = button.closest('.bx-date-field,.bx-time-field,.bx-select-control');
      const opener = root.querySelector('.bx-date-trigger-icon-button,.bx-time-icon-button,.bx-select-caret');
      const target = opener?.getBoundingClientRect();
      return {
        width: box.width,
        height: box.height,
        icon: glyph.width,
        overlap: target ? Math.max(0, Math.min(box.right, target.right) - Math.max(box.left, target.left)) : 0
      };
    });
    assert.equal(result.width, 32, component);
    assert.equal(result.height, 32, component);
    assert.equal(result.icon, 16, component);
    assert.equal(result.overlap, 0, component);
  }
});
