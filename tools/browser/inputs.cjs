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

async function colorFringeFraction(page, png) {
  return page.evaluate(async (data) => {
    const image = new Image();

    image.src = `data:image/png;base64,${data}`;
    await image.decode();

    const canvas = document.createElement('canvas');

    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext('2d');

    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, image.width, image.height).data;

    let colored = 0;

    for (let index = 0; index < pixels.length; index += 4) {
      const [red, green, blue] = pixels.subarray(index, index + 3);

      if (Math.max(red, green, blue) - Math.min(red, green, blue) > 10) colored++;
    }

    return colored / (image.width * image.height);
  }, png.toString('base64'));
}

test('the enhanced time wheel bends moving digits with bounded color separation', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('This scenario exercises the Chromium SVG lens.');

  const page = await setup(t, 'time-picker', { colorScheme: 'dark', deviceScaleFactor: 2 });
  await configure(page, { value: '23:31', locale: 'en-US', hourCycle: 12, timePresentation: 'wheel' });
  await page.getByRole('button', { name: 'Choose time', exact: true }).click();
  const wheels = page.locator('.bx-wheel-viewport');
  await wheels.nth(2).waitFor();
  await page.evaluate(() => {
    document.documentElement.setAttribute('data-bx-glass-quality', 'enhanced');
    document.dispatchEvent(new Event('bx-glass-config-change'));
  });

  for (const name of ['Hour', 'AM or PM']) {
    const wheel = page.getByRole('listbox', { name, exact: true });
    const band = wheel.locator('.bx-wheel-band');
    await band.locator('[data-bx-optics-ready]').waitFor();
    await page.waitForTimeout(200);
    const rect = await wheel.boundingBox();

    await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
    await page.mouse.down();
    await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2 + 10, { steps: 4 });
    await page.waitForTimeout(150);
    const png = await wheel.screenshot();
    const rainbow = await colorFringeFraction(page, png);

    assert.ok(rainbow > 0, `${name} retains rendered color separation`);
    assert.ok(rainbow < 0.025, `${name} confines the fringe to the rim (${rainbow})`);
    const bent = await band.locator('feDisplacementMap[result="bent"]').getAttribute('scale');

    assert.ok(Number(bent) > 4 && Number(bent) <= 15, `${name} bends within its band (${bent})`);
    await page.mouse.up();
  }

  const period = page.getByRole('listbox', { name: 'AM or PM', exact: true });
  await period.focus();
  await period.press('ArrowUp');
  await period.getByRole('option', { name: 'AM', selected: true }).waitFor();
});

test('the slider initializes live refraction on its first hold and keeps the CSS fallback cap rounded', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('This scenario exercises the Chromium SVG lens.');

  const page = await setup(t, 'slider', { colorScheme: 'dark' });
  const slider = page.getByRole('slider', { name: 'Volume', exact: true });
  const shell = page.locator('app-slider-story .bx-slider-shell');
  const thumb = shell.locator('.bx-slider-thumb');
  const optic = thumb.locator('.bx-slider-optic');

  await page.evaluate(() => {
    document.documentElement.setAttribute('data-bx-glass-quality', 'enhanced');
    document.dispatchEvent(new Event('bx-glass-config-change'));
  });
  await shell.evaluate((element) => {
    element.style.setProperty('--bx-accent', '#888');
    element.style.setProperty('--bx-bg-surface', '#222');
    element.style.background = 'repeating-linear-gradient(55deg, #111 0 5px, #eee 5px 10px)';
  });
  await slider.focus();
  await slider.press('Home');
  await slider.press('ArrowRight');
  await slider.press('ArrowRight');
  const start = await slider.inputValue();
  const rect = await thumb.boundingBox();
  const dragTo = rect.x + rect.width / 2;

  await page.mouse.move(dragTo, rect.y + rect.height / 2);
  await page.mouse.down();
  const pane = optic.locator('[data-bx-optics-ready]');
  await pane.waitFor();
  assert.match(await pane.evaluate((node) => getComputedStyle(node).backdropFilter), /url\(/);
  assert.ok(await optic.locator('feDisplacementMap[result="bent"]').evaluate((node) => Number(node.getAttribute('scale')) > 0));
  await page.waitForTimeout(200);
  const chromatic = await colorFringeFraction(page, await thumb.screenshot());

  await optic.evaluate((node) => node.style.setProperty('--bx-slider-refraction-dispersion', '0'));
  await page.waitForFunction(() => !document.querySelector('app-slider-story [result="bent-red"]'));
  const neutral = await colorFringeFraction(page, await thumb.screenshot());

  assert.ok(chromatic > neutral + 0.001, `the held thumb renders subtle color separation (${chromatic} vs ${neutral})`);
  await page.mouse.move(dragTo + 65, rect.y + rect.height / 2, { steps: 4 });
  assert.ok(Number(await slider.inputValue()) > Number(start));
  await page.mouse.up();
  await optic.waitFor({ state: 'hidden' });
  assert.match(await shell.evaluate((node) => getComputedStyle(node, '::before').borderEndEndRadius), /px$/);

  await page.evaluate(() => {
    const supports = CSS.supports.bind(CSS);

    CSS.supports = (...args) => !args[1]?.includes('bx-refraction-probe') && supports(...args);
    document.dispatchEvent(new Event('bx-glass-config-change'));
  });
  const current = await thumb.boundingBox();

  await page.mouse.move(current.x + current.width / 2, current.y + current.height / 2);
  await page.mouse.down();
  const fallback = thumb.locator('.bx-slider-lens');

  await page.locator('.bx-slider-optic[data-bx-refraction="fallback"]').waitFor({ state: 'attached' });
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('app-slider-story .bx-slider-lens')).opacity) > 0.5);
  assert.ok(await fallback.evaluate((node) => parseFloat(getComputedStyle(node, '::after').borderEndEndRadius) >= node.offsetHeight / 2));
  await page.mouse.up();
});
