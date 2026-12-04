const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium, webkit } = require(process.env.BLOCKS_PLAYWRIGHT_PATH || 'playwright');

const origin = process.env.BLOCKS_PLAYGROUND_URL || 'http://localhost:8080';

test('toast motion keeps the live backdrop from entrance through collapse', async (t) => {
  const isWebKit = process.env.BLOCKS_BROWSER === 'webkit';
  const browser = isWebKit ? await webkit.launch() : await chromium.launch({ channel: 'chrome' });

  t.after(() => browser.close());

  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

  await page.addInitScript(() => {
    if (navigator.hardwareConcurrency < 5) Object.defineProperty(navigator, 'hardwareConcurrency', { value: 8 });
  });
  await page.goto(`${origin}/components/simple-toast`);

  const trigger = page.getByRole('button', { name: 'Persistent notification' });
  const toast = page.locator('.toast-wrapper');

  await trigger.waitFor();
  await page.evaluate(() => {
    window.toastFrames = [];

    const sample = () => {
      const wrapper = document.querySelector('.toast-wrapper');

      if (wrapper) {
        const style = getComputedStyle(wrapper);
        const slot = wrapper.parentElement;
        const pane = wrapper.querySelector(':scope > .bx-refraction-pane');

        if (style.visibility === 'visible')
          window.toastFrames.push({
            opacity: Number(style.opacity),
            transform: style.transform,
            filter: pane ? getComputedStyle(pane).backdropFilter : style.backdropFilter || style.webkitBackdropFilter,
            height: wrapper.offsetHeight,
            slot: slot.offsetHeight,
            closing: slot.parentElement.classList.contains('collapsing')
          });
      }

      if (wrapper || window.toastFrames.length === 0) requestAnimationFrame(sample);
    };

    requestAnimationFrame(sample);
  });
  await trigger.click();
  await toast.waitFor();
  await page.waitForFunction(() => window.toastFrames.some((frame) => frame.transform === 'matrix(1, 0, 0, 1, 0, 0)'));

  const close = toast.getByRole('button', { name: 'Close toast' });

  await close.focus();
  await page.keyboard.press('Enter');
  await toast.waitFor({ state: 'detached' });

  const frames = await page.evaluate(() => window.toastFrames);
  const entrance = frames.filter((frame) => !frame.closing);
  const exit = frames.filter((frame) => frame.closing);

  assert.ok(new Set(entrance.map((frame) => frame.transform)).size > 1, 'sampled entrance motion');
  assert.ok(
    exit.some((frame) => frame.slot < frame.height),
    'sampled stack collapse around the toast'
  );
  assert.equal(new Set(frames.map((frame) => frame.height)).size, 1, 'material keeps its height during collapse');
  assert.ok(
    frames.every((frame) => frame.opacity === 1),
    'no visible frame blocks backdrop sampling with opacity'
  );
  assert.equal(new Set(frames.map((frame) => frame.filter)).size, 1, 'material filter stays stable throughout');
  assert.match(frames[0].filter, isWebKit ? /blur\(/ : /url\(/);
  assert.equal(await trigger.evaluate((element) => element === document.activeElement), true);
});

test('a remaining toast keeps its reflected rim as it moves to the top of the stack', { skip: process.env.BLOCKS_BROWSER === 'webkit' }, async (t) => {
  const browser = await chromium.launch({ channel: 'chrome' });

  t.after(() => browser.close());

  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

  await page.addInitScript(() => {
    if (navigator.hardwareConcurrency < 5) Object.defineProperty(navigator, 'hardwareConcurrency', { value: 8 });
  });
  await page.goto(`${origin}/components/simple-toast`);

  const trigger = page.getByRole('button', { name: 'Persistent notification' });

  await trigger.click();
  await trigger.click();

  const toasts = page.locator('.toast-wrapper.show');

  await toasts.nth(1).waitFor();
  await page.waitForFunction(() => {
    const toasts = [...document.querySelectorAll('.toast-wrapper.show')];

    return toasts.length === 2 && toasts.every((toast) => getComputedStyle(toast).transform === 'matrix(1, 0, 0, 1, 0, 0)');
  });

  const result = await page.evaluate(async () => {
    const [oldest, remaining] = document.querySelectorAll('.toast-wrapper.show');
    const reflection = remaining.querySelector('.bx-refraction-reflect');
    const top = remaining.getBoundingClientRect().top;
    const initialClip = reflection.style.clipPath;
    const clips = new Set([initialClip]);

    oldest.querySelector('button').click();

    const end = performance.now() + 1000;

    await new Promise((resolve) => {
      const sample = (now) => {
        clips.add(reflection.style.clipPath);

        if (now < end) requestAnimationFrame(sample);
        else resolve();
      };

      requestAnimationFrame(sample);
    });

    return { top, settledTop: remaining.getBoundingClientRect().top, closed: !oldest.isConnected, initialClip, clips: [...clips] };
  });

  assert.ok(result.closed && result.settledTop < result.top);
  assert.match(result.initialClip, /^inset\(/);
  assert.deepEqual(result.clips, [result.initialClip]);
});
