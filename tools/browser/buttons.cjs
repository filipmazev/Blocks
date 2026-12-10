// Run against a running playground: BLOCKS_PLAYWRIGHT_PATH=/path/to/playwright node --test tools/browser/buttons.cjs
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium, webkit } = require(process.env.BLOCKS_PLAYWRIGHT_PATH || 'playwright');
const origin = process.env.BLOCKS_PLAYGROUND_URL || 'http://localhost:8080';
let browser;
before(async () => {
  browser = process.env.BLOCKS_BROWSER === 'webkit' ? await webkit.launch() : await chromium.launch({ channel: 'chrome' });
});
after(async () => browser?.close());

async function pageFor(t, mode = 'dark', reducedMotion = 'reduce') {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: mode, reducedMotion });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  page.setDefaultTimeout(10000);
  page.setDefaultNavigationTimeout(30000);
  await page.goto(origin + '/appearance');
  await page.locator('.preview-icon-button[data-bx-surface]').first().waitFor();
  return page;
}

async function translucency(page, value) {
  await page.getByRole('slider', { name: 'Translucency', exact: true }).evaluate((input, value) => {
    input.value = String(value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await page.waitForFunction((value) => Number(getComputedStyle(document.documentElement).getPropertyValue('--bx-translucency')) === value, value);
}

async function openExamples(page, component) {
  await page.goto(origin + '/components/' + component);
  await page.getByRole('tab', { name: 'Examples', exact: true }).click();
}

const alpha = (color) => {
  const match = color.match(/\/\s*([\d.]+)\s*\)$/) ?? (color.startsWith('rgba(') ? color.match(/,\s*([\d.]+)\s*\)$/) : null);
  return match ? Number(match[1]) : 1;
};
const backgrounds = (page, selector) =>
  page.locator(selector).evaluateAll((elements) =>
    elements.map((element) => {
      const background = getComputedStyle(element).backgroundColor;
      const material = element.querySelector(':scope > .bx-refraction-defs feFlood[result="material-tint"]');

      // Decoded optical panes paint their tint in SVG rather than as a CSS background; solid host backings remain authoritative.
      return material && background === 'rgba(0, 0, 0, 0)' ? `rgba(0, 0, 0, ${getComputedStyle(material).floodOpacity})` : background;
    })
  );

test('translucency updates every visible surface in the input frame with motion enabled', async (t) => {
  const page = await pageFor(t, 'dark', 'no-preference');
  const samples = await page.getByRole('slider', { name: 'Translucency', exact: true }).evaluate(async (input) => {
    const samples = [];
    for (const value of [0, 1, 0.2, 0.8, 0]) {
      input.value = String(value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      samples.push(
        [...document.querySelectorAll('[data-bx-surface]')]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.width && rect.height && rect.bottom > 0 && rect.top < innerHeight;
          })
          .map((element) => {
            const actual = getComputedStyle(element).backgroundColor;
            // An unanimated clone provides the target color for custom material curves too.
            const clone = element.cloneNode(false);
            clone.style.setProperty('transition', 'none', 'important');
            element.parentElement.append(clone);
            const expected = getComputedStyle(clone).backgroundColor;
            clone.remove();
            return { element: element.className, actual, expected };
          })
      );
      await new Promise(requestAnimationFrame);
    }
    return samples;
  });
  assert.ok(samples.every((sample) => sample.length > 10));
  for (const sample of samples)
    for (const surface of sample) {
      assert.equal(surface.actual, surface.expected, JSON.stringify(surface));
    }
  for (const component of ['input-field', 'select', 'checkbox', 'radio', 'slide-toggle']) {
    await openExamples(page, component);
    await page.locator('.demo-stage [data-bx-surface]').first().waitFor();
    const transitions = await page.locator('.demo-stage [data-bx-surface]').evaluateAll((elements) =>
      elements.map((element) => {
        const style = getComputedStyle(element);
        return { element: element.className, transition: style.transitionProperty, durations: style.transitionDuration };
      })
    );
    assert.ok(
      transitions.every(
        ({ transition, durations }) => !/background|all/.test(transition) || durations.split(',').every((duration) => parseFloat(duration) === 0)
      ),
      JSON.stringify(transitions)
    );
  }
});

test('article controls keep receiving image colors during continuous nested scrolling', async (t) => {
  const page = await pageFor(t, 'dark', 'no-preference');
  await page.locator('.preview-reader').dispatchEvent('pointerdown');
  await page.waitForTimeout(300);
  const changes = await page.evaluate(async () => {
    const reader = document.querySelector('.preview-reader');
    const environments = [...document.querySelectorAll('.preview-tools .bx-glass-environment')];
    const previous = environments.map((element) => element.style.cssText);
    const changes = environments.map(() => 0);
    for (let frame = 0; frame < 90; frame++) {
      reader.scrollTop = frame * 3;
      await new Promise(requestAnimationFrame);
      environments.forEach((element, index) => {
        if (element.style.cssText !== previous[index]) {
          changes[index]++;
          previous[index] = element.style.cssText;
        }
      });
    }
    return changes;
  });
  assert.equal(changes.length, 4);
  assert.ok(
    changes.every((count) => count >= 20),
    JSON.stringify(changes)
  );
});

test('glass buttons respond across the scale with a readable refraction floor in light and dark modes', async (t) => {
  for (const mode of ['light', 'dark']) {
    const page = await pageFor(t, mode);
    const values = [0, 0.25, 0.35, 0.45, 0.55, 0.65, 0.7, 1];
    const samples = [];
    const refracted = (await page.locator('.preview-icon-button').first().getAttribute('data-bx-refraction')) === 'true';
    for (const value of values) {
      await translucency(page, value);
      const colors = await backgrounds(page, '.preview-icon-button, .global-controls .bx-btn-tonal');
      const opacities = colors.map(alpha);
      assert.ok(
        opacities.every((opacity) => Math.abs(opacity - opacities[0]) < 0.002),
        `${mode}/${value}: ${colors}`
      );
      const position = 1.08 * value - 0.08 * value * value;
      const strength = 0.85 * position;
      const expected = refracted ? 0.72 + 0.2 * strength : 0.06 + 1.02 * strength - 0.28 * strength * strength;
      assert.ok(
        opacities.every((opacity) => Math.abs(opacity - expected) < 0.002),
        `${mode}/${value}: expected ${expected}, got ${colors}`
      );
      samples.push(opacities[0]);
    }
    assert.ok(refracted ? samples[0] >= 0.72 : samples[0] < 0.1, `${mode}: ${samples}`);
    for (let index = 1; index < samples.length; index++) {
      assert.ok(samples[index] > samples[index - 1] + 0.005, `${mode}: ${samples}`);
    }
    // Unmounted buttons retain the classic material; active refraction adds its readability floor.
    await translucency(page, 0.1);
    const colors = await page
      .locator('.preview-icon-button')
      .first()
      .evaluate((button) => {
        const clone = button.cloneNode(false);
        for (const attribute of [...clone.attributes]) if (attribute.name.startsWith('data-bx-')) clone.removeAttribute(attribute.name);
        button.parentElement.append(clone);
        const colors = [button, clone].map((element) => {
          const material = element.querySelector(':scope > .bx-refraction-defs feFlood[result="material-tint"]');

          return material ? `rgba(0, 0, 0, ${getComputedStyle(material).floodOpacity})` : getComputedStyle(element).backgroundColor;
        });
        clone.remove();
        return colors;
      });
    const position = 1.08 * 0.1 - 0.08 * 0.1 * 0.1;
    const strength = 0.85 * position;
    const fallback = 0.06 + 1.02 * strength - 0.28 * strength * strength;
    assert.ok(Math.abs(alpha(colors[1]) - fallback) < 0.002, String(colors));
    assert.ok(refracted ? alpha(colors[0]) >= 0.72 : Math.abs(alpha(colors[0]) - alpha(colors[1])) < 0.002, String(colors));
  }
});

test('validation reflects danger light onto nearby glass without changing its field state', async (t) => {
  const page = await pageFor(t);
  await page.goto(origin + '/components/signal-forms');

  const form = page.locator('.signal-form-scene');
  const email = form.getByRole('textbox', { name: 'Email' });
  const notes = form.getByRole('textbox', { name: 'Project notes' });
  const surface = form
    .locator('bx-input-field')
    .filter({ has: page.getByRole('textbox', { name: 'Project notes' }) })
    .locator('.bx-field-control > [data-bx-surface]');
  const rim = surface.locator(':scope > .bx-glass-rim [data-bx-light-source^="scene:"]');
  const face = surface.locator(':scope > .bx-glass-decoration [data-bx-light-source^="scene:"]');
  const material = () =>
    surface.evaluate((element) => {
      const style = getComputedStyle(element);
      return [style.backgroundColor, style.borderTopColor, style.color];
    });
  const resting = await material();

  await email.fill('invalid');
  await page.keyboard.press('Tab');
  await notes.blur();
  await rim.waitFor({ state: 'attached' });

  assert.equal(await email.getAttribute('aria-invalid'), 'true');
  assert.equal(await notes.getAttribute('aria-invalid'), 'false');
  assert.deepEqual(await material(), resting);
  const rimImage = await rim.evaluate((element) => element.style.backgroundImage);
  const peak = Number(rimImage.match(/var\(--bx-text-danger\)\s+([\d.]+)%/)?.[1]);
  assert.ok(peak >= 5 && peak < 16, rimImage);
  assert.match(await face.evaluate((element) => element.style.backgroundImage), /--bx-text-danger/);

  await page.emulateMedia({ forcedColors: 'active' });
  await surface.locator(':scope > .bx-glass-rim').waitFor({ state: 'hidden' });
  assert.equal(await email.getAttribute('aria-invalid'), 'true');
  await page.emulateMedia({ forcedColors: 'none' });

  await email.fill('valid@example.com');
  await email.blur();
  await rim.waitFor({ state: 'detached' });
  await face.waitFor({ state: 'detached' });
  assert.equal(await email.getAttribute('aria-invalid'), 'false');
});

test('the Chrome article preview visibly bends a patterned backdrop', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') {
    t.skip('Automatic SVG backdrop refraction uses the Chromium renderer.');
    return;
  }

  const page = await pageFor(t);
  const search = page.locator('.preview-search').first();
  const pane = search.locator(':scope > .bx-refraction-pane');

  await search.scrollIntoViewIfNeeded();
  await pane.waitFor();
  await page.locator('.article-hero').evaluate(async (image) => {
    const stripes =
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300"><defs><pattern id="a" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="15" height="30" fill="#ff684d"/><rect x="15" width="15" height="30" fill="#49bbff"/><path d="M0 4H30" stroke="white" stroke-width="2"/></pattern></defs><rect width="600" height="300" fill="url(#a)"/></svg>';
    image.removeAttribute('srcset');
    image.src = 'data:image/svg+xml,' + encodeURIComponent(stripes);
    await image.decode();
  });
  await page.waitForFunction(() => document.querySelector('.preview-search .bx-glass-environment')?.style.backgroundImage);

  assert.match(await pane.evaluate((layer) => getComputedStyle(layer).backdropFilter), /^blur\(.*url\(/);

  const refracted = (await search.screenshot()).toString('base64');
  await pane.evaluate((layer) => (layer.style.backdropFilter = layer.style.backdropFilter.replace(/url\([^)]+\)/, '')));
  const blurred = (await search.screenshot()).toString('base64');

  const difference = await page.evaluate(
    async (images) => {
      const pixels = async (data) => {
        const image = await createImageBitmap(await (await fetch('data:image/png;base64,' + data)).blob());
        const canvas = new OffscreenCanvas(image.width, image.height);
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0);
        return context.getImageData(0, 0, image.width, image.height).data;
      };
      const [lens, plain] = await Promise.all(images.map(pixels));
      let total = 0;
      for (let index = 0; index < lens.length; index += 4) {
        total += Math.abs(lens[index] - plain[index]) + Math.abs(lens[index + 1] - plain[index + 1]) + Math.abs(lens[index + 2] - plain[index + 2]);
      }
      return total / (lens.length * 0.75);
    },
    [refracted, blurred]
  );

  assert.ok(difference > 2.5, `Mean RGB channel difference from blur alone was ${difference.toFixed(2)}`);
});

test('reduced transparency and high contrast keep glass buttons opaque', async (t) => {
  const page = await pageFor(t);
  await translucency(page, 0);
  await page.getByRole('switch', { name: 'Reduce transparency', exact: true }).locator('..').click();
  await page.waitForFunction(() => document.getElementById('appearance-translucency').disabled);
  assert.equal(await page.getByRole('slider', { name: 'Translucency', exact: true }).isDisabled(), true);
  for (const color of await backgrounds(page, '.preview-icon-button')) assert.equal(alpha(color), 1, color);
  await page.getByRole('switch', { name: 'Reduce transparency', exact: true }).locator('..').click();
  await page.waitForFunction(() => !document.getElementById('appearance-translucency').disabled);
  await page.getByRole('switch', { name: 'High contrast', exact: true }).locator('..').click();
  await page.waitForFunction(() => document.documentElement.classList.contains('high-contrast'));
  for (const color of await backgrounds(page, '.preview-icon-button')) assert.equal(alpha(color), 1, color);
});

test('selected buttons retain a contour or underline without translucent lighting', async (t) => {
  for (const mode of ['light', 'dark']) {
    const page = await pageFor(t, mode);
    await page.getByRole('switch', { name: 'Reduce transparency', exact: true }).locator('..').click();
    await openExamples(page, 'button');
    await page.locator('.demo-stage .bx-btn-filled[data-bx-surface]').first().waitFor();
    for (const variant of ['filled', 'tonal', 'icon', 'text']) {
      const button = page.locator('.demo-stage .bx-btn-' + variant + ':not([disabled], [aria-disabled="true"])').first();
      const resting = await button.evaluate((element) => getComputedStyle(element).boxShadow);
      await button.evaluate((element) => element.setAttribute('aria-pressed', 'true'));
      await page.waitForTimeout(250);
      const selected = await button.evaluate((element) => ({
        opaque: element.getAttribute('data-bx-reduced-transparency'),
        shadow: getComputedStyle(element).boxShadow,
        underline: getComputedStyle(element).textDecorationLine
      }));
      assert.equal(selected.opaque, 'true');
      if (variant === 'text') assert.match(selected.underline, /underline/);
      else {
        assert.notEqual(selected.shadow, resting);
        assert.match(selected.shadow, /inset/);
      }
    }
  }
});

test('filled actions remain solid and text actions stay transparent at minimum translucency', async (t) => {
  const page = await pageFor(t);
  await translucency(page, 0);
  await openExamples(page, 'button');
  await page.locator('.demo-stage .bx-btn-filled[data-bx-surface]').first().waitFor();
  for (const color of await backgrounds(page, '.demo-stage .bx-btn-filled, .demo-stage .bx-btn-fab')) assert.equal(alpha(color), 1, color);
  for (const color of await backgrounds(page, '.demo-stage .bx-btn-text')) assert.equal(alpha(color), 0, color);
});

test('disabled and inert catalog actions retain readable foregrounds over their visible backing', async (t) => {
  for (const mode of ['light', 'dark']) {
    const page = await pageFor(t, mode);
    await openExamples(page, 'button');

    const disabled = page.locator('.demo-stage button:disabled').first();
    const contrast = await disabled.evaluate((element) => {
      const style = getComputedStyle(element);
      const luminance = (color) =>
        color
          .match(/[\d.]+/g)
          .slice(0, 3)
          .map(Number)
          .map((channel) => {
            const value = channel / 255;
            return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
          })
          .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
      const foreground = luminance(style.color);
      const background = luminance(style.backgroundColor);

      return { ratio: (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05), opacity: style.opacity };
    });

    assert.ok(contrast.ratio >= 4.5, `${mode}: ${JSON.stringify(contrast)}`);
    assert.equal(contrast.opacity, '1', 'disabled presentation must not erase backdrop sampling through whole-control opacity');

    await page.goto(origin + '/components');
    await page.locator('.catalog-filters input').first().fill('Button');
    const save = page.locator('app-component-preview button.bx-btn-filled').first();
    await save.scrollIntoViewIfNeeded();
    assert.equal(alpha(await save.evaluate((element) => getComputedStyle(element).backgroundColor)), 1, `${mode}: inert preview keeps its semantic fill`);
  }
});
