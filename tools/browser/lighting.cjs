// Run: BLOCKS_PLAYWRIGHT_PATH=/path/to/playwright node --test tools/browser/lighting.cjs
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const { readFileSync } = require('node:fs');
const { build } = require('esbuild');
const { chromium, webkit } = require(process.env.BLOCKS_PLAYWRIGHT_PATH || 'playwright');
let browser, server, origin;
before(async () => {
  const bundle = await build({
    stdin: {
      contents: "export * from './index'; export { lightingVisibility } from './helpers/lighting-visibility.helpers';",
      resolveDir: 'projects/blocks/effects/runtime'
    },
    bundle: true,
    format: 'esm',
    write: false
  });
  const css = readFileSync('projects/blocks/effects/effects.css', 'utf8');
  server = createServer((req, res) => {
    res.setHeader('Content-Type', req.url === '/runtime.js' ? 'text/javascript' : 'text/html');
    res.end(
      req.url === '/runtime.js'
        ? bundle.outputFiles[0].text
        : `<!doctype html><style>${css}
      body { margin:0; background:#101014; color:white; font:16px sans-serif }
      #receiver { position:absolute; left:300px; top:180px; width:320px; height:180px; border-radius:20px; }
      .source { position:absolute; top:180px; width:100px; height:180px; }
      #left { left:168px; background:rgb(255,0,0); } #right { left:652px; background:rgb(0,0,255); }
      #backdrop { position:absolute; inset:0; width:1000px; height:600px; pointer-events:none; }
    </style><script type="module">
      import * as runtime from '/runtime.js'; window.runtime = runtime;
      window.metrics = { pixels:0, hits:0, topHits:0, rects:0, lights:0 };
      for (const [prototype, name, metric] of [[CanvasRenderingContext2D.prototype,'getImageData','pixels'],[Document.prototype,'elementsFromPoint','hits'],[Document.prototype,'elementFromPoint','topHits'],[Element.prototype,'getBoundingClientRect','rects']]) {
        const original = prototype[name]; prototype[name] = function(...args) { metrics[metric]++; return original.apply(this,args); };
      }
      window.fixture = (canvas = false, mount = false) => {
        document.body.innerHTML = (canvas ? '<canvas id="backdrop" width="1000" height="600"></canvas>' : '') + '<div id="left" class="source"></div><div id="right" class="source"></div><div id="receiver"></div>';
        window.receiver = document.getElementById('receiver');
        if (canvas) {
          window.context = document.getElementById('backdrop').getContext('2d');
          context.fillStyle = 'rgb(0,200,120)'; context.fillRect(0,0,1000,600);
        }
        window.handles = [];
        if (mount) handles.push(runtime.mountSurface(receiver));
        else handles.push({ destroy: runtime.observeGlassLighting(receiver, value => { window.lighting = value; metrics.lights++; }) });
      };
    </script>`
    );
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = process.env.BLOCKS_BROWSER === 'webkit' ? await webkit.launch() : await chromium.launch({ channel: 'chrome' });
});
after(async () => {
  await browser?.close();
  await new Promise((resolve) => server?.close(resolve));
});
async function pageFor(t, canvas = false, mount = false) {
  const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
  t.after(() => page.close());
  await page.goto(origin);
  await page.waitForFunction(() => window.fixture);
  await page.evaluate(([canvas, mount]) => fixture(canvas, mount), [canvas, mount]);
  if (mount) await page.waitForFunction(() => [...document.querySelectorAll('.bx-glass-environment')].some((node) => node.style.backgroundImage));
  else await page.waitForFunction(() => window.lighting?.contributions.some((light) => light.ambient));
  await page.waitForTimeout(250);
  return page;
}
const ambient = (page) => page.evaluate(() => lighting.contributions.filter((light) => light.ambient));

test('a curved rim bends and separates colors from a neutral backdrop while the center stays flat', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('SVG backdrop displacement is Chromium-only.');

  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    document.querySelectorAll('.source').forEach((element) => element.remove());

    const pattern = document.createElement('div');

    pattern.style.cssText = 'position:fixed; inset:0; background:repeating-linear-gradient(#fff 0 12px, #000 12px 24px);';
    document.body.prepend(pattern);
    receiver.style.cssText = '--bx-glass-surface: transparent; --bx-glass-blur: 0.5px; --bx-glass-rim-visibility: 0; --bx-glass-decoration-opacity: 0;';
    handles[0].update({ glassiness: 'on' });
  });

  const clip = { x: 455, y: 180, width: 10, height: 90 };
  const sample = async (strength) => {
    await page.evaluate((value) => {
      receiver.style.setProperty('--bx-refraction-strength', String(value));
      handles[0].update({ glassiness: 'on' });
    }, strength);

    const png = await page.screenshot({ clip });

    return page.evaluate(
      async ({ data, width, height }) => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0);

        return [...context.getImageData(Math.floor(width / 2), 0, 1, height).data];
      },
      { data: png.toString('base64'), width: clip.width, height: clip.height }
    );
  };

  const flat = await sample(0);
  const bent = await sample(1);
  const difference = bent.map((value, index) => Math.abs(value - flat[index]));
  const rimDifference = Math.max(...difference.slice(4, 56));
  const faceDifference = Math.max(...difference.slice(152, 176));
  const channelSeparation = (pixels, begin, end) => {
    const separation = [];

    for (let i = begin * 4; i < end * 4; i += 4) separation.push(Math.abs(pixels[i] - pixels[i + 2]));

    return Math.max(...separation);
  };

  assert.ok(await page.locator('#receiver feDisplacementMap[result="bent-red"]').count());
  assert.ok(rimDifference > 30, `the page stripes bend at the rim (rendered difference ${rimDifference})`);
  assert.ok(faceDifference < 6, `the interior retains the page pattern (rendered difference ${faceDifference})`);
  assert.ok(channelSeparation(bent, 1, 14) >= 50, 'default dispersion produces visibly separated colors at the rim');
  assert.ok(channelSeparation(bent, 24, 90) <= 5, 'the flat center remains neutral');

  await page.evaluate(() => receiver.style.setProperty('--bx-refraction-dispersion', '0'));

  const neutral = await sample(1);

  assert.equal(await page.locator('#receiver feDisplacementMap[result="bent-red"]').count(), 0);
  assert.ok(channelSeparation(neutral, 1, 14) <= 5, 'zero dispersion leaves the displaced rim neutral');
});

test('the optical filter preserves empty space in reused vector magnifiers', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('SVG backdrop displacement is Chromium-only.');

  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    document.querySelectorAll('.source').forEach((element) => element.remove());
    receiver.style.cssText = '--bx-glass-surface: rgb(30,110,220); --bx-glass-opacity: 0.6;';
    handles[0].update({ glassiness: 'on' });
  });
  await page.locator('#receiver .bx-refraction-pane[data-bx-optics-ready]').waitFor();
  await page.evaluate(() => {
    const artwork = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    artwork.id = 'vector-magnifier';
    artwork.setAttribute('width', '320');
    artwork.setAttribute('height', '180');
    artwork.style.cssText = 'position:absolute; left:660px; top:180px;';
    artwork.innerHTML = '<circle cx="160" cy="90" r="8" fill="white"/>';
    document.body.append(artwork);
  });

  const clip = { x: 700, y: 260, width: 8, height: 8 };
  const empty = await page.screenshot({ clip });
  await page.evaluate(() => {
    document.getElementById('vector-magnifier').style.filter = `url(#${receiver.querySelector('filter').id})`;
  });
  const filtered = await page.screenshot({ clip });

  assert.deepEqual(filtered, empty, 'semantic tint must not paint an opaque disk into transparent vector artwork');
});

test('the optical fallback keeps frost and source-driven rim light while honoring live transparency preferences', async (t) => {
  const page = await pageFor(t, false, true);
  const result = await page.evaluate(() => {
    Object.defineProperty(navigator, 'userAgent', { value: 'Optical fallback fixture' });
    handles[0].update({ glassiness: 'auto' });

    const fallback = {
      mode: receiver.dataset.bxRefraction,
      filter: getComputedStyle(receiver).getPropertyValue('backdrop-filter') || getComputedStyle(receiver).getPropertyValue('-webkit-backdrop-filter'),
      fixedRim: getComputedStyle(receiver.querySelector('.bx-glass-rim')).backgroundImage,
      litRim: getComputedStyle(receiver.querySelector('.bx-glass-environment')).backgroundImage
    };

    handles[0].update({ glassiness: 'auto', reducedTransparency: true });

    return { ...fallback, opaque: receiver.dataset.bxReducedTransparency, modeAfter: receiver.dataset.bxRefraction };
  });

  assert.equal(result.mode, 'fallback');
  assert.match(result.filter, /^blur\(.*saturate\(.*contrast\(/);
  assert.match(result.fixedRim, /radial-gradient\(/, 'the resting contour remains beneath source-driven lighting');
  assert.match(result.litRim, /radial-gradient\(/);
  assert.equal(result.opaque, 'true');
  assert.equal(result.modeAfter, undefined);
});

test('opaque materials resolve locally and accessibility takes precedence over surface opt-outs', async (t) => {
  const page = await pageFor(t, false, true);
  const result = await page.evaluate(() => {
    const appearance = runtime.configureAppearance(document.documentElement, { reducedTransparency: true, reducedMotion: false });
    receiver.style.setProperty('--bx-glass-surface', 'rgb(255 0 0 / 15%)');
    receiver.style.setProperty('--bx-glass-opaque-surface', 'rgb(250 220 220)');
    handles[0].update({ reducedTransparency: false });
    const child = document.createElement('div');
    child.style.setProperty('--bx-glass-surface', 'rgb(30 40 50)');
    receiver.append(child);
    const surface = runtime.mountSurface(child, { reducedTransparency: false });
    const opaque = {
      parent: getComputedStyle(receiver).backgroundColor,
      child: getComputedStyle(child).backgroundColor,
      preference: child.getAttribute('data-bx-reduced-transparency'),
      motion: child.getAttribute('data-bx-reduced-motion'),
      blur: getComputedStyle(child).backdropFilter
    };
    appearance.update({ reducedTransparency: false });
    const restored = child.getAttribute('data-bx-reduced-transparency');
    surface.update({ reducedTransparency: true });
    const local = child.getAttribute('data-bx-reduced-transparency');
    surface.destroy();
    child.remove();
    appearance.destroy();
    return { opaque, restored, local };
  });
  assert.deepEqual(result, {
    opaque: { parent: 'rgb(250, 220, 220)', child: 'rgb(30, 40, 50)', preference: 'true', motion: 'false', blur: 'none' },
    restored: 'false',
    local: 'true'
  });
});

test('frosted glass keeps one blur while an opted-in nested control refracts its backdrop', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('SVG backdrop displacement is Chromium-only.');

  const page = await pageFor(t);

  await page.evaluate(() => {
    const shell = document.createElement('div');
    const search = document.createElement('div');
    const nearby = document.createElement('div');

    shell.id = 'frost-shell';
    shell.style.cssText = 'position:absolute;inset:40px;--bx-refraction-treatment:frost';
    search.id = 'local-lens';
    search.style.cssText = 'width:200px;height:48px;border-radius:12px;--bx-refraction-treatment:local';
    nearby.id = 'shared-glass';
    nearby.style.cssText = 'width:200px;height:48px;border-radius:12px;--bx-refraction-treatment:initial';
    document.documentElement.setAttribute('data-bx-glass-quality', 'enhanced');
    document.body.append(shell);
    shell.append(search, nearby);
    for (const element of [shell, search, nearby]) handles.push(runtime.mountSurface(element, { glassiness: 'on' }));
  });

  const shell = page.locator('#frost-shell');
  const search = page.locator('#local-lens');

  await search.locator('[data-bx-optics-ready]').waitFor({ state: 'attached' });
  assert.equal(await shell.getAttribute('data-bx-refraction'), 'fallback');
  assert.match(await shell.evaluate((element) => getComputedStyle(element).backdropFilter), /blur\(/);
  assert.equal(await page.locator('#shared-glass').getAttribute('data-bx-refraction'), null);

  await page.emulateMedia({ forcedColors: 'active' });
  await search.locator('.bx-refraction-pane').waitFor({ state: 'detached' });
  assert.equal(await shell.getAttribute('data-bx-refraction'), null);
});

test('live OS reduced transparency overrides an explicit local false', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('CDP media-feature emulation is Chromium-only.');
  const page = await pageFor(t, false, true);
  await page.evaluate(() => handles[0].update({ reducedTransparency: false }));
  const session = await page.context().newCDPSession(page);
  for (const value of ['reduce', 'no-preference']) {
    await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-transparency', value }] });
    await page.waitForFunction((expected) => receiver.getAttribute('data-bx-reduced-transparency') === expected, String(value === 'reduce'));
    assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-transparency: reduce)').matches), value === 'reduce');
  }
  await session.detach();
});

test('scrolling updates image lighting within three frames even during the sampling cooldown', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(async () => {
    document.body.style.height = '2400px';
    document.getElementById('left').remove();
    document.getElementById('right').remove();
    receiver.style.position = 'fixed';
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 1800;
    const context = canvas.getContext('2d');
    context.fillStyle = '#ff0000';
    context.fillRect(0, 0, 1000, 600);
    context.fillStyle = '#0000ff';
    context.fillRect(0, 600, 1000, 1200);
    const image = new Image();
    image.src = canvas.toDataURL();
    image.style.cssText = 'position:absolute;inset:0;width:1000px;height:1800px;pointer-events:none';
    await image.decode();
    document.body.prepend(image);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color.startsWith('rgb(255 0 0')));
  const colors = await page.evaluate(async () => {
    const colors = [];
    // Start a fresh sample so subsequent scrolls must bypass the cooldown.
    runtime.refreshGlassLighting(receiver);
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
    for (const top of [700, 0, 700, 0]) {
      scrollTo(0, top);
      for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
      colors.push(lighting.contributions.filter((light) => light.ambient).map((light) => light.color));
    }
    return colors;
  });
  for (let index = 0; index < colors.length; index++) {
    const expected = index % 2 === 0 ? 'rgb(0 0 255' : 'rgb(255 0 0';
    assert.ok(colors[index].length && colors[index].every((color) => color.startsWith(expected)), JSON.stringify(colors));
  }
});

test('offscreen receivers retain their last paint and return with current lighting without a fade', async (t) => {
  const page = await pageFor(t, false, true);
  const result = await page.evaluate(async () => {
    document.body.style.height = '2400px';
    const environment = receiver.querySelector('.bx-glass-environment');
    const colors = () =>
      [...environment.style]
        .filter((property) => property.startsWith('--bx-glass-environment-color-'))
        .map((property) => environment.style.getPropertyValue(property));
    const previous = colors();
    // Fully outside the viewport but inside the observer's optimization margin.
    scrollTo(0, 400);
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
    const outside = colors();
    scrollTo(0, 1100);
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
    document.getElementById('left').style.backgroundColor = '#00ff00';
    scrollTo(0, 0);
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
    return {
      previous,
      outside,
      returned: colors().join(','),
      opacity: getComputedStyle(environment).opacity,
      animations: environment.getAnimations().length
    };
  });
  assert.ok(result.previous.length);
  assert.deepEqual(result.outside, result.previous);
  assert.match(result.returned, /rgb\(0,? 255,? 0\)/);
  assert.equal(result.opacity, '1');
  assert.equal(result.animations, 0);
});

test('image lighting interpolates smoothly between cached raster pixels while scrolling', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(async () => {
    document.body.style.height = '2000px';
    document.getElementById('left').remove();
    document.getElementById('right').remove();
    receiver.style.cssText = 'position:fixed;left:300px;top:180px;width:100px;height:40px';
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1000;
    const context = canvas.getContext('2d');
    context.fillStyle = '#ff0000';
    context.fillRect(0, 0, 1000, 500);
    context.fillStyle = '#0000ff';
    context.fillRect(0, 500, 1000, 500);
    const image = new Image();
    image.src = canvas.toDataURL();
    image.style.cssText = 'position:absolute;inset:0;width:1000px;height:1000px;pointer-events:none';
    await image.decode();
    document.body.prepend(image);
  });
  const colors = await page.evaluate(async () => {
    const colors = [];
    for (let top = 278; top <= 300; top += 2) {
      scrollTo(0, top);
      for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
      colors.push(lighting.contributions.find((light) => light.key.endsWith(':4'))?.color);
    }
    return colors;
  });
  assert.ok(new Set(colors).size >= 10, JSON.stringify(colors));
  const red = colors.map((color) => Number(color.match(/^rgb\((\d+)/)[1]));
  for (let index = 1; index < red.length; index++) assert.ok(Math.abs(red[index] - red[index - 1]) < 32, JSON.stringify(colors));
});

test('changing canvases update lighting throughout animation without repeating hit tests', async (t) => {
  const page = await pageFor(t, true);
  const before = await page.evaluate(() => ({ ...metrics }));
  await page.evaluate(async () => {
    for (let frame = 0; frame < 72; frame++) {
      context.fillStyle = `rgb(${frame * 3} 200 120)`;
      context.fillRect(0, 0, 1000, 600);
      await new Promise(requestAnimationFrame);
    }
  });
  const after = await page.evaluate(() => ({ ...metrics }));
  assert.ok(after.lights - before.lights >= 24, JSON.stringify({ before, after }));
  assert.equal(after.hits, before.hits);
});

test('environmental colors blend continuously while visible and finish promptly', async (t) => {
  const page = await pageFor(t, false, true);
  const result = await page.evaluate(async () => {
    const environment = receiver.querySelector('.bx-glass-environment');
    const property = [...environment.style].find((property) => environment.style.getPropertyValue(property).includes('255, 0, 0'));
    const before = getComputedStyle(environment).getPropertyValue(property);
    document.getElementById('left').style.backgroundColor = '#00ff00';
    runtime.refreshGlassLighting(receiver);
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
    return {
      property,
      before,
      rendered: getComputedStyle(environment).getPropertyValue(property),
      transitions: environment.getAnimations().filter((animation) => animation.transitionProperty === property).length
    };
  });
  assert.equal(result.transitions, 1, JSON.stringify(result));
  assert.notEqual(result.rendered, result.before);
  await page.waitForTimeout(100);
  assert.equal(await page.evaluate(() => receiver.querySelector('.bx-glass-environment').getAnimations().length), 0);
});

test('overlay springs reverse continuously, restore styles and stop settled writes', async (t) => {
  const page = await pageFor(t);
  const result = await page.evaluate(async () => {
    const target = document.createElement('div');
    target.style.cssText = 'position:fixed;inset:20px;width:200px;height:100px;opacity:.8;transform:translateX(24px)';
    document.body.append(target);
    const transition = runtime.createGlassTransition(receiver, target);
    const mutations = [];
    const observer = new MutationObserver((records) => mutations.push(...records));
    observer.observe(target, { attributes: true, attributeFilter: ['style'] });
    const opening = transition.enter();
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const duringOpen = Number(getComputedStyle(target).opacity);
    const closing = transition.exit();
    const afterReverse = Number(getComputedStyle(target).opacity);
    const cancelled = await opening;
    const closed = await closing;
    const hidden = getComputedStyle(target).visibility;
    const reopened = await transition.enter();
    const opacity = getComputedStyle(target).opacity;
    const transform = target.style.transform;
    const opacityWritten = target.style.opacity !== '0.8';
    await new Promise(requestAnimationFrame);
    mutations.length = 0;
    for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
    const idleMutations = mutations.length;
    transition.destroy();
    observer.disconnect();
    return {
      duringOpen,
      afterReverse,
      cancelled,
      closed,
      hidden,
      reopened,
      opacity,
      opacityWritten,
      transform,
      idleMutations,
      animations: target.getAnimations().length
    };
  });
  assert.ok(result.duringOpen > 0 && result.duringOpen < 0.8, JSON.stringify(result));
  assert.ok(Math.abs(result.duringOpen - result.afterReverse) < 0.05, JSON.stringify(result));
  assert.equal(result.cancelled, 'cancelled');
  assert.equal(result.closed, 'finished');
  assert.equal(result.hidden, 'hidden');
  assert.equal(result.reopened, 'finished');
  assert.equal(result.opacity, '0.8');
  assert.equal(result.opacityWritten, false);
  assert.equal(result.transform, 'translateX(24px)');
  assert.equal(result.idleMutations, 0, JSON.stringify(result));
  assert.equal(result.animations, 0);
});

test('overlay fades settle for reduced motion and cancel safely on destroy', async (t) => {
  const page = await pageFor(t);
  const result = await page.evaluate(async () => {
    const target = document.createElement('div');
    document.body.append(target);
    const reduced = runtime.createGlassTransition(receiver, target, { reducedMotion: true });
    const opened = await reduced.enter();
    const closed = await reduced.exit();
    const hidden = target.style.visibility;
    reduced.destroy();
    const transition = runtime.createGlassTransition(receiver, target);
    const pending = transition.enter();
    transition.destroy();
    return { opened, closed, hidden, pending: await pending, animations: target.getAnimations().length, visibility: target.style.visibility };
  });
  assert.deepEqual(result, { opened: 'finished', closed: 'finished', hidden: 'hidden', pending: 'cancelled', animations: 0, visibility: '' });
});

test('nearby red and blue backgrounds light opposite edges with distance falloff', async (t) => {
  const page = await pageFor(t);
  let lights = await ambient(page);
  const red = lights.find((light) => light.color === 'rgb(255, 0, 0)');
  const blue = lights.find((light) => light.color === 'rgb(0, 0, 255)');
  assert.ok(red && blue, JSON.stringify(lights));
  assert.equal(red.x, 0);
  assert.equal(blue.x, 100);
  await page.evaluate(() => (document.getElementById('left').style.left = '110px'));
  await page.waitForTimeout(300);
  lights = await ambient(page);
  assert.ok(lights.find((light) => light.color === 'rgb(255, 0, 0)').edgeStrength < red.edgeStrength);
  await page.evaluate(() => (document.getElementById('left').style.left = '0px'));
  await page.waitForTimeout(300);
  assert.ok(!(await ambient(page)).some((light) => light.color === 'rgb(255, 0, 0)'));
});

test('canvas preserves spatial colors; unchanged media does no receiver resampling', async (t) => {
  const page = await pageFor(t, true);
  const initialHits = await page.evaluate(() => metrics.hits);
  await page.evaluate(() => {
    context.fillStyle = '#ff0000';
    context.fillRect(0, 0, 460, 600);
    context.fillStyle = '#0000ff';
    context.fillRect(460, 0, 540, 600);
  });
  await page.waitForFunction(
    () =>
      lighting.contributions.some((light) => light.color.startsWith('rgb(255 0 0')) &&
      lighting.contributions.some((light) => light.color.startsWith('rgb(0 0 255'))
  );
  assert.equal(await page.evaluate(() => metrics.hits), initialHits, 'canvas color changes reuse source bindings');
  await page.waitForTimeout(300);
  const start = await page.evaluate(() => ({ ...metrics }));
  await page.waitForTimeout(1600);
  const end = await page.evaluate(() => ({ ...metrics }));
  assert.equal(end.hits, start.hits);
  assert.equal(end.lights, start.lights);
  assert.ok(end.pixels - start.pixels <= 8, JSON.stringify({ start, end }));
});

test('disabling backdrop sampling clears ambient colors while keeping explicit scene light', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    handles.push(runtime.mountGlassScene(document.body, { lights: [{ x: 500, y: 240, z: 24, color: '#3355ff', radius: 400 }] }));
    receiver.style.setProperty('--bx-glass-environment-sampling', 'none');
  });

  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === '#3355ff') && !lighting.contributions.some((light) => light.ambient));
  await page.locator('#receiver').evaluate((element) => element.style.removeProperty('--bx-glass-environment-sampling'));
  await page.waitForFunction(() => lighting.contributions.some((light) => light.ambient));
});

test('hover, focus and explicit sources coexist above bounded ambient layers', async (t) => {
  const page = await pageFor(t, true, true);
  await page.evaluate(() => {
    const left = document.getElementById('left');
    left.setAttribute('role', 'button');
    left.tabIndex = 0;
    handles.push(runtime.mountSurface(left, { emission: '#ff3300', focusEmission: '#ff3300', emissionSpill: 'color' }));
    handles.push(
      runtime.mountGlassScene(document.body, {
        lights: [{ x: 650, y: 250, z: 24, color: '#3355ff', radius: 400 }]
      })
    );
  });
  await page.locator('#left').hover();
  await page.waitForFunction(() => receiver.querySelector('[data-bx-light-source^="hover:"]'));
  await page.waitForTimeout(300);
  const structure = await page.evaluate(() => ({
    keys: [...receiver.querySelector('.bx-glass-rim').children].map((node) => node.dataset.bxLightSource ?? 'ambient'),
    ambientNodes: receiver.querySelectorAll('.bx-glass-environment').length,
    semantic: [...receiver.querySelectorAll('.bx-glass-rim [data-bx-light-source]')].map((node) => node.style.backgroundImage)
  }));
  assert.equal(structure.ambientNodes, 1);
  assert.equal(structure.keys[0], 'ambient');
  assert.ok(structure.semantic.some((image) => image.includes('rgb(255, 51, 0)')));
  assert.match(
    structure.semantic.find((image) => image.includes('rgb(255, 51, 0)')),
    /radial-gradient\((?:circle )?120px at /
  );
  assert.ok(structure.semantic.some((image) => image.includes('rgb(51, 85, 255)')));
  const before = await page.evaluate(() => ({ ...metrics }));
  await page.mouse.move(400, 50);
  await page.locator('#left').focus();
  await page.waitForTimeout(240);
  const after = await page.evaluate(() => ({ ...metrics }));
  assert.ok(after.hits - before.hits <= 6, 'focus/hover reuses ambient samples with a bounded set of visibility checks');
  assert.ok(await page.locator('#receiver [data-bx-light-source^="hover:"]').count());
});

test('default interaction color stays local and neutral press reflections lose energy with distance and obstruction', async (t) => {
  const page = await pageFor(t);
  const source = page.locator('#left');
  const spill = () => page.evaluate(() => lighting.contributions.find((light) => light.key.startsWith('hover:')));

  await page.evaluate(() => {
    const source = document.getElementById('left');
    source.setAttribute('role', 'button');
    source.tabIndex = 0;
    receiver.style.left = '280px';
    handles.push(runtime.mountSurface(source, { emission: '#00ff00', reducedMotion: true }));
  });
  await source.hover();
  await waitForEmission(page, 'left', true);
  await page.waitForFunction(() => lighting.contributions.some((light) => light.key.startsWith('hover:')));

  const hover = await spill();
  assert.equal(hover.color, 'white');
  assert.ok(hover.edgeStrength > 0.025 && hover.edgeStrength < 0.05);

  await page.keyboard.press('Tab');
  await source.focus();
  await page.mouse.down();
  await page.waitForFunction(() => lighting.contributions.some((light) => light.key.startsWith('hover:') && light.spread === 72));

  const near = await spill();
  assert.equal(near.color, 'white');
  assert.ok(near.edgeStrength > hover.edgeStrength && near.edgeStrength < 0.11);
  assert.ok(near.strength > 0 && near.strength < near.edgeStrength);

  await page.evaluate(() => {
    const blocker = document.createElement('span');
    blocker.id = 'press-light-blocker';
    blocker.style.cssText = 'position:absolute;left:272px;top:230px;width:4px;height:80px;z-index:99;background:rgb(0 0 0 / 50%)';
    document.body.append(blocker);
  });
  await page.waitForFunction(
    (initial) => lighting.contributions.some((light) => light.key.startsWith('hover:') && Math.abs(light.edgeStrength - initial / 2) < 0.0001),
    near.edgeStrength
  );
  await page.locator('#press-light-blocker').evaluate((blocker) => (blocker.style.background = 'black'));
  await page.waitForFunction(() => lighting.contributions.every((light) => !light.key.startsWith('hover:')));
  await page.evaluate(() => {
    document.getElementById('press-light-blocker').remove();
    receiver.style.left = '300px';
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.key.startsWith('hover:')));

  const far = await spill();
  assert.ok(far.edgeStrength < near.edgeStrength && far.strength < near.strength);

  await page.mouse.move(900, 600);
  await page.mouse.up();
  await page.waitForFunction(() => lighting.contributions.every((light) => !light.key.startsWith('hover:')));
});

test('simultaneous authored lights share a bounded receiving budget', async (t) => {
  const page = await pageFor(t);

  await page.evaluate(() => {
    const lights = ['red', 'green', 'blue', 'yellow', 'cyan'].map((color, index) => ({ x: 290, y: 242 + index, z: 24, intensity: 4, radius: 300, color }));
    handles.push(runtime.mountGlassScene(document.body, { lights }));
  });
  await page.waitForFunction(() => lighting.contributions.filter((light) => !light.ambient).length === 4);

  const sceneLights = await page.evaluate(() => lighting.contributions.filter((light) => !light.ambient));
  assert.ok(sceneLights.reduce((total, light) => total + light.edgeStrength, 0) <= 0.240001);
  assert.ok(sceneLights.reduce((total, light) => total + light.strength, 0) <= 0.060001);
});

test('a diagonal light follows the visible round contour and responds to source brightness', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    receiver.style.cssText = 'position:absolute;left:300px;top:180px;width:36px;height:36px;border-radius:50%';
    const position = { x: 280, y: 160, z: 16, radius: 140 };
    const lights = [
      { ...position, color: '#404040' },
      { ...position, color: '#ffffff' }
    ];
    handles.push(runtime.mountGlassScene(document.body, { lights }));
  });
  await page.waitForFunction(() => lighting.contributions.filter((light) => !light.ambient).length === 2);

  const [dim, bright] = await page.evaluate(() => ['#404040', '#ffffff'].map((color) => lighting.contributions.find((light) => light.color === color)));
  assert.ok(Math.abs(bright.rimX - 14.64) < 0.1 && Math.abs(bright.rimY - 14.64) < 0.1, JSON.stringify(bright));
  assert.ok(bright.edgeStrength > dim.edgeStrength * 3);
  assert.ok(bright.strength > dim.strength * 3);
});

test('the diffuse fallback picks up colors from both sides of the same surface', async (t) => {
  const page = await pageFor(t, false, true);
  const faces = await page.locator('#receiver > .bx-glass-decoration > .bx-glass-ambient').evaluate((element) => ({
    right: element.style.getPropertyValue('--bx-glass-environment-color-1'),
    left: element.style.getPropertyValue('--bx-glass-environment-color-3'),
    paint: element.style.backgroundImage
  }));
  assert.match(faces.right, /rgb\(0, 0, 255\)/);
  assert.match(faces.left, /rgb\(255, 0, 0\)/);
  assert.match(faces.paint, /var\(--bx-glass-environment-color-1\).*var\(--bx-glass-environment-color-3\)/);
});

async function checkedControlsFor(t) {
  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    receiver.style.left = '250px';
    document.getElementById('left').innerHTML = `
      <label id="radio-a-label"><input type="radio" name="frequency" checked><span id="radio-a" class="is-checked"></span><span>Daily</span></label>
      <label id="radio-b-label"><input type="radio" name="frequency"><span id="radio-b"></span><span>Weekly</span></label>
      <label id="toggle-label"><input type="checkbox" checked><span id="toggle" class="is-checked"></span><span>On</span></label>`;
    for (const label of document.querySelectorAll('#left label')) {
      label.style.cssText = 'display:flex;align-items:center;gap:8px;height:32px;cursor:pointer';
      label.control.style.cssText = 'position:absolute;width:1px;height:1px;clip-path:inset(50%)';
    }
    for (const id of ['radio-a', 'radio-b', 'toggle']) {
      const element = document.getElementById(id);
      element.style.cssText = 'display:block;flex:none;width:20px;height:20px;border-radius:10px;background:#222';
      handles.push(runtime.mountSurface(element, { emission: '#ff3300' }));
    }
  });
  return page;
}

const waitForEmission = (page, id, active) =>
  page.waitForFunction(([id, active]) => !!document.querySelector(`#${id} .bx-glass-rim [data-bx-light-source="emitter"]`) === active, [id, active]);

test('checked native radios and switches keep emitting after release and blur, and radio peers stop', async (t) => {
  const page = await checkedControlsFor(t);
  await waitForEmission(page, 'radio-a', true);
  await waitForEmission(page, 'toggle', true);
  await waitForEmission(page, 'radio-b', false);
  await page.locator('#radio-b-label').click();
  await page.mouse.move(900, 600);
  await page.evaluate(() => document.activeElement.blur());
  await waitForEmission(page, 'radio-a', false);
  await waitForEmission(page, 'radio-b', true);
  await waitForEmission(page, 'toggle', true);
  await page.waitForTimeout(250);
  assert.equal(await page.locator('#radio-a-label input').isChecked(), false);
  assert.equal(await page.locator('#radio-b-label input').isChecked(), true);
  assert.equal(await page.locator('#receiver [data-bx-light-source^="hover:"]').count(), 0);
});

test('form-style checked class updates and native disabled state update persistent emission', async (t) => {
  const page = await checkedControlsFor(t);
  await waitForEmission(page, 'toggle', true);
  await page.evaluate(() => {
    const visual = document.getElementById('toggle');
    visual.closest('label').control.checked = false;
    visual.classList.remove('is-checked');
  });
  await waitForEmission(page, 'toggle', false);
  await page.evaluate(() => {
    const visual = document.getElementById('toggle');
    visual.closest('label').control.checked = true;
    visual.classList.add('is-checked');
  });
  await waitForEmission(page, 'toggle', true);
  await page.evaluate(() => (document.getElementById('toggle-label').control.disabled = true));
  await waitForEmission(page, 'toggle', false);
  await page.locator('#toggle-label').hover();
  await waitForEmission(page, 'toggle', false);
  await page.evaluate(() => (document.getElementById('toggle-label').control.disabled = false));
  await page.mouse.move(900, 600);
  await waitForEmission(page, 'toggle', true);
});

test('hovering an unchecked radio label emits through its visual and stops on leave', async (t) => {
  const page = await checkedControlsFor(t);
  await page.locator('#radio-b-label > span:last-child').hover();
  await waitForEmission(page, 'radio-b', true);
  await page.locator('#radio-b').hover();
  await waitForEmission(page, 'radio-b', true);
  await page.mouse.move(900, 600);
  await waitForEmission(page, 'radio-b', false);
});

test('ARIA checked state emits for custom radio and switch surfaces', async (t) => {
  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    const source = document.getElementById('left');
    source.setAttribute('role', 'switch');
    source.setAttribute('aria-checked', 'true');
    handles.push(runtime.mountSurface(source, { emission: '#ff3300' }));
  });
  await waitForEmission(page, 'left', true);
  await page.evaluate(() => document.getElementById('left').setAttribute('aria-checked', 'false'));
  await waitForEmission(page, 'left', false);
});

test('visual mutations are coalesced and decorations do not cause a feedback loop', async (t) => {
  const page = await pageFor(t, false, true);
  const before = await page.evaluate(() => ({ ...metrics }));
  await page.evaluate(async () => {
    for (let i = 0; i < 30; i++) {
      document.getElementById('left').style.backgroundColor = `rgb(${200 + i},0,0)`;
      await new Promise(requestAnimationFrame);
    }
  });
  await page.waitForTimeout(350);
  const end = await page.evaluate(() => ({ ...metrics }));
  assert.ok(end.hits - before.hits <= 16 * 6, JSON.stringify({ before, end }));
  await page.waitForTimeout(500);
  assert.equal(await page.evaluate(() => metrics.hits), end.hits);
});

test('solid/reduced-transparency and covered receivers reject ambient light', async (t) => {
  const page = await pageFor(t, true);
  await page.evaluate(() => receiver.setAttribute('data-bx-surface', 'solid'));
  await page.waitForFunction(() => lighting.contributions.every((light) => !light.ambient));
  await page.evaluate(() => {
    receiver.setAttribute('data-bx-surface', 'glass');
    receiver.setAttribute('data-bx-reduced-transparency', 'true');
  });
  await page.waitForTimeout(250);
  assert.equal((await ambient(page)).length, 0);
  await page.evaluate(() => {
    receiver.removeAttribute('data-bx-reduced-transparency');
    const cover = document.createElement('div');
    cover.style.cssText = 'position:absolute;inset:0;background:black;z-index:99';
    document.body.append(cover);
  });
  await page.waitForTimeout(300);
  assert.equal((await ambient(page)).length, 0);
});

test('selected child tabs illuminate their tablist without lighting ordinary ancestor cards', async (t) => {
  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    receiver.setAttribute('role', 'tablist');
    const tab = document.createElement('button');
    tab.id = 'selected-tab';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', 'true');
    tab.textContent = 'Selected';
    tab.style.cssText = 'position:absolute;left:20px;top:25px;width:100px;height:40px';
    receiver.append(tab);
    handles.push(runtime.mountSurface(tab, { emission: '#ff3300' }));
  });
  await page.waitForFunction(() => receiver.querySelector(':scope > .bx-glass-rim [data-bx-light-source^="hover:"]'));
  await page.mouse.move(900, 650);
  await page.evaluate(() => document.activeElement.blur());
  assert.ok(await page.locator('#selected-tab [data-bx-light-source="emitter"]').count());
  await page.evaluate(() => {
    receiver.setAttribute('role', 'group');
    runtime.refreshGlassLighting(receiver);
  });
  await page.waitForFunction(() => !receiver.querySelector(':scope > .bx-glass-rim [data-bx-light-source^="hover:"]'));
});

test('lighting boundaries isolate overlays and removing sources clears their colors', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => document.getElementById('left').setAttribute('role', 'dialog'));
  await page.evaluate(() => runtime.refreshGlassLighting(receiver));
  await page.waitForTimeout(250);
  assert.ok(!(await ambient(page)).some((light) => light.color === 'rgb(255, 0, 0)'));
  await page.evaluate(() => document.getElementById('right').remove());
  await page.waitForTimeout(250);
  assert.ok(!(await ambient(page)).some((light) => light.color === 'rgb(0, 0, 255)'));
});

test('containing materials shield nested receivers from external CSS and passive raster colors', async (t) => {
  const page = await pageFor(t, true);
  await page.evaluate(() => {
    const panel = document.createElement('aside');
    panel.id = 'material-panel';
    panel.style.cssText = 'position:absolute;left:270px;top:140px;width:400px;height:320px;--bx-glass-surface:#202020;--bx-glass-opacity:0.4';
    document.body.append(panel);
    receiver.style.cssText = 'position:absolute;left:30px;top:40px;width:320px;height:180px';
    panel.append(receiver);
    handles.push(runtime.mountSurface(panel));
    const local = document.createElement('div');
    local.id = 'local-color';
    local.style.cssText = 'position:absolute;left:30px;top:225px;width:320px;height:30px;background:rgb(255,170,0)';
    panel.append(local);
  });
  await page.waitForFunction(() =>
    document.querySelector('#material-panel > .bx-glass-rim > .bx-glass-environment')?.getAttribute('style')?.includes('rgb(0 200 120')
  );
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === 'rgb(255, 170, 0)'));
  for (const solid of [false, true]) {
    await page.evaluate((solid) => {
      document.getElementById('material-panel').setAttribute('data-bx-surface', solid ? 'solid' : 'glass');
      runtime.refreshGlassLighting(receiver);
    }, solid);
    await page.waitForTimeout(300);
    const colors = (await ambient(page)).map((light) => light.color);
    assert.ok(colors.includes('rgb(255, 170, 0)'), 'sources inside the panel remain available');
    assert.ok(!colors.some((color) => color.startsWith('rgb(0 200 120') || color === 'rgb(255, 0, 0)' || color === 'rgb(0, 0, 255)'), colors.join(', '));
  }
  await page.evaluate(() => {
    const host = document.createElement('div');
    document.getElementById('material-panel').append(host);
    host.attachShadow({ mode: 'open' }).append(receiver);
  });
  await page.waitForTimeout(300);
  assert.ok((await ambient(page)).every((light) => !light.color.startsWith('rgb(0 200 120')));
  assert.ok((await ambient(page)).some((light) => light.color === 'rgb(255, 170, 0)'));
  await page.evaluate(() => document.body.append(receiver));
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color.startsWith('rgb(0 200 120')));
});

test('portalled receivers inherit the material shielding of their origin', async (t) => {
  const page = await pageFor(t, true);
  await page.evaluate(() => {
    const panel = document.createElement('div');
    panel.style.cssText = 'position:absolute;left:100px;top:140px;width:130px;height:260px;--bx-glass-surface:#202020';
    const origin = document.createElement('button');
    origin.style.cssText = 'width:80px;height:40px';
    panel.append(origin);
    const local = document.createElement('div');
    local.style.cssText = 'position:absolute;left:100px;top:40px;width:30px;height:180px;background:rgb(255,170,0)';
    panel.append(local);
    document.body.append(panel);
    handles.push(runtime.mountSurface(panel));
    handles.push({ destroy: runtime.inheritGlassLighting(receiver, origin) });
    runtime.refreshGlassLighting(receiver);
  });
  await page.waitForFunction(() => lighting.contributions.every((light) => !light.color.startsWith('rgb(0 200 120')));
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === 'rgb(255, 170, 0)'));
  assert.ok(!(await ambient(page)).some((light) => light.color === 'rgb(255, 0, 0)' || light.color === 'rgb(0, 0, 255)'));
  await page.evaluate(() => {
    const pane = document.createElement('div');
    pane.className = 'cdk-overlay-pane';
    pane.style.cssText = 'position:absolute;left:280px;top:160px;width:400px;height:240px';
    document.body.append(pane);
    receiver.style.left = '20px';
    receiver.style.top = '20px';
    pane.append(receiver);
    const local = document.createElement('div');
    local.style.cssText = 'position:absolute;left:350px;top:20px;width:30px;height:180px;background:rgb(0,170,170)';
    pane.append(local);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === 'rgb(0, 170, 170)'));
  assert.ok((await ambient(page)).every((light) => !light.color.startsWith('rgb(0 200 120')));
});

test('inherited overlay backgrounds do not become ambient sources for the page', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    const overlay = document.getElementById('right');
    overlay.classList.add('cdk-overlay-pane');
    handles.push({ destroy: runtime.inheritGlassLighting(overlay, document.getElementById('left')) });
    runtime.refreshGlassLighting(receiver);
  });
  await page.waitForFunction(() => lighting.contributions.every((light) => light.color !== 'rgb(0, 0, 255)'));
  assert.ok((await ambient(page)).some((light) => light.color === 'rgb(255, 0, 0)'));
});

test('emission can be disabled independently of press feedback and explicitly restored for focus', async (t) => {
  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    const source = document.getElementById('left');
    source.setAttribute('role', 'button');
    source.tabIndex = 0;
    window.sourceSurface = runtime.mountSurface(source, { emission: false });
    handles.push(sourceSurface);
  });
  await page.locator('#left').hover();
  await page.evaluate(() => sourceSurface.update({ emission: '#ff3300', emissionSpill: 'color' }));
  await page.waitForFunction(() => receiver.querySelector('[data-bx-light-source^="hover:"]'));
  await page.evaluate(() => sourceSurface.update({ emission: false }));
  await page.waitForFunction(() => !document.querySelector('[data-bx-light-source="emitter"], [data-bx-light-source^="hover:"]'));
  await page.mouse.down();
  assert.ok(await page.locator('#left').evaluate((element) => Number(getComputedStyle(element).getPropertyValue('--bx-glass-press')) > 0));
  await page.mouse.up();
  await page.mouse.move(900, 650);
  await page.keyboard.press('Tab');
  await page.locator('#left').focus();
  await page.waitForTimeout(250);
  assert.equal(await page.locator('[data-bx-light-source="emitter"], [data-bx-light-source^="hover:"]').count(), 0);
  await page.evaluate(() => sourceSurface.update({ emission: false, focusEmission: '#ff3300' }));
  await waitForEmission(page, 'left', true);
  assert.equal(await page.locator('#receiver [data-bx-light-source^="hover:"]').count(), 0);
  await page.evaluate(() => sourceSurface.update({ emission: false }));
  await page.waitForFunction(() => !document.querySelector('[data-bx-light-source="emitter"], [data-bx-light-source^="hover:"]'));
});

test('inherited overlays receive external light while internal emitters remain inside their physical boundary', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    document.getElementById('right').remove();
    const trigger = document.createElement('button');
    trigger.id = 'overlay-trigger';
    trigger.textContent = 'Open';
    trigger.style.cssText = 'position:absolute;left:625px;top:270px;width:25px;height:30px';
    document.body.append(trigger);
    const pane = document.createElement('div');
    pane.className = 'cdk-overlay-pane';
    pane.style.cssText = 'position:absolute;left:660px;top:180px;width:250px;height:220px;z-index:99;background:#111';
    pane.innerHTML = '<button id="overlay-source">Action</button><div id="overlay-receiver"></div>';
    document.body.append(pane);
    const source = pane.querySelector('button');
    source.style.cssText = 'position:absolute;left:15px;top:20px;width:90px;height:40px';
    const target = pane.querySelector('#overlay-receiver');
    target.style.cssText = 'position:absolute;left:15px;top:70px;width:100px;height:90px';
    handles.push({ destroy: runtime.inheritGlassLighting(pane, trigger) });
    handles.push(runtime.mountSurface(trigger, { emission: '#33ff00', emissionSpill: 'color' }));
    handles.push(runtime.mountSurface(source, { emission: '#ff3300', emissionSpill: 'color' }));
    handles.push({ destroy: runtime.observeGlassLighting(target, (value) => (window.overlayLighting = value)) });
  });
  await page.locator('#overlay-source').hover();
  await page.waitForFunction(() => overlayLighting.contributions.some((light) => !light.ambient && light.color === 'rgb(255, 51, 0)'));
  assert.ok(await page.evaluate(() => lighting.contributions.every((light) => light.ambient)));
  assert.equal(await page.evaluate(() => overlayLighting.contributions.find((light) => !light.ambient).spread), 120);
  await page.locator('#overlay-trigger').hover();
  await page.waitForFunction(() => overlayLighting.contributions.some((light) => !light.ambient && light.color === 'rgb(51, 255, 0)'));
  await page.evaluate(() => {
    const pane = document.querySelector('.cdk-overlay-pane');
    const nested = document.createElement('div');
    nested.className = 'cdk-overlay-pane';
    nested.style.cssText = 'position:absolute;left:660px;top:430px;width:180px;height:60px;z-index:100';
    nested.innerHTML = '<button id="nested-overlay-source">Nested</button>';
    document.body.append(nested);
    const source = nested.querySelector('button');
    source.style.cssText = 'width:120px;height:40px';
    handles.push({ destroy: runtime.inheritGlassLighting(nested, pane.querySelector('button')) });
    handles.push(runtime.mountSurface(source, { emission: '#0044ff', emissionSpill: 'color' }));
  });
  await page.locator('#nested-overlay-source').hover();
  await page.waitForTimeout(250);
  assert.ok(await page.evaluate(() => lighting.contributions.every((light) => light.ambient)));
  assert.ok(await page.evaluate(() => overlayLighting.contributions.every((light) => light.ambient)));
  await page.evaluate(() => {
    handles
      .splice(1)
      .reverse()
      .forEach((handle) => handle.destroy());
    document.querySelectorAll('.cdk-overlay-pane, #overlay-trigger').forEach((element) => element.remove());
  });
  assert.ok(await page.evaluate(() => lighting.contributions.every((light) => light.ambient)));
});

test('a partly exposed receiver rejects light at its covered receiving edge', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    window.scene = runtime.mountGlassScene(document.body, { lights: [{ x: 280, y: 270, z: 24, radius: 120, color: '#ff00ff' }] });
    handles.push(scene);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === '#ff00ff'));
  await page.evaluate(() => {
    const cover = document.createElement('div');
    cover.id = 'edge-cover';
    cover.style.cssText = 'position:absolute;left:290px;top:240px;width:40px;height:70px;z-index:99;background:black';
    document.body.append(cover);
    runtime.refreshGlassLighting(receiver);
  });
  await page.waitForFunction(() => lighting.contributions.every((light) => light.color !== '#ff00ff'));
  await page.evaluate(() => {
    document.getElementById('edge-cover').remove();
    runtime.refreshGlassLighting(receiver);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === '#ff00ff'));
});

test('inherited explicit lights and reflections stay directional and an overlay can own its own scene', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    document.getElementById('right').remove();
    const origin = document.getElementById('left');
    const pane = document.createElement('div');
    pane.className = 'cdk-overlay-pane';
    pane.style.cssText = 'position:absolute;left:640px;top:160px;width:320px;height:240px;z-index:99;background:#111';
    pane.innerHTML = '<span id="internal-light"></span><div id="internal-receiver"></div>';
    document.body.append(pane);
    const source = pane.querySelector('span');
    source.style.cssText = 'position:absolute;left:20px;top:10px;width:60px;height:20px;background:#cc44aa';
    const target = pane.querySelector('div');
    target.style.cssText = 'position:absolute;left:20px;top:40px;width:120px;height:100px';
    handles.push({ destroy: runtime.inheritGlassLighting(pane, origin) });
    handles.push({ destroy: runtime.observeGlassLighting(target, (value) => (window.overlayLighting = value)) });
    window.externalLight = { element: origin, z: 24, radius: 800, color: '#ff7700' };
    window.internalLight = { element: source, z: 24, radius: 400, color: '#cc44aa' };
    window.scene = runtime.mountGlassScene(document.body, {
      lights: [externalLight, internalLight],
      reflectors: [
        { element: origin, color: '#33cc44' },
        { element: source, color: '#aa44cc' }
      ]
    });
    handles.push(scene);
  });
  await page.waitForFunction(() => overlayLighting.contributions.some((light) => light.color === '#ff7700'));
  assert.ok(await page.evaluate(() => overlayLighting.contributions.some((light) => light.color === '#cc44aa')));
  assert.ok(await page.evaluate(() => lighting.contributions.every((light) => light.color !== '#cc44aa')));
  assert.equal(await page.evaluate(() => lighting.reflection), '#33cc44');
  await page.evaluate(() => scene.update({ lights: [internalLight], reflectors: [{ element: internalLight.element, color: '#aa44cc' }] }));
  await page.waitForFunction(() => lighting.contributions.every((light) => light.ambient) && lighting.reflectionStrength === 0);
  assert.equal(await page.evaluate(() => overlayLighting.reflection), '#aa44cc');
  await page.evaluate(() => {
    handles.push(runtime.mountGlassScene(document.querySelector('.cdk-overlay-pane'), { lights: [{ x: 700, y: 190, z: 24, radius: 200, color: '#00aaff' }] }));
  });
  await page.waitForFunction(() => overlayLighting.contributions.some((light) => light.color === '#00aaff'));
  assert.ok(await page.evaluate(() => overlayLighting.contributions.every((light) => light.ambient || light.color === '#00aaff')));
  assert.ok(await page.evaluate(() => lighting.contributions.every((light) => light.ambient)));
});

test('interior sources use the distance to the receiver perimeter instead of illuminating distant borders', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    handles.push(runtime.mountGlassScene(document.body, { lights: [{ x: 460, y: 270, z: 24, radius: 60, color: '#ff00ff' }] }));
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === '#ff00ff'));
  const light = await page.evaluate(() => lighting.contributions.find((light) => light.color === '#ff00ff'));
  assert.ok(light.strength > 0);
  assert.equal(light.edgeStrength, 0);
});

test('offscreen media is never read and destroying receivers stops all sampling', async (t) => {
  const page = await pageFor(t, true);
  await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;top:3000px';
    document.body.append(canvas);
    const original = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (source, ...args) {
      if (source === canvas) throw new Error('offscreen source was read');
      return original.call(this, source, ...args);
    };
    handles.forEach((handle) => handle.destroy());
  });
  const start = await page.evaluate(() => ({ ...metrics }));
  await page.waitForTimeout(1100);
  assert.deepEqual(await page.evaluate(() => ({ ...metrics })), start);
  await page.evaluate(() => (handles = [{ destroy: runtime.observeGlassLighting(receiver, (value) => (window.lighting = value)) }]));
  await page.waitForTimeout(300);
  assert.ok((await ambient(page)).length);
});

test('native lighting callbacks cannot invalidate their own host styles forever', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    handles.forEach((handle) => handle.destroy());
    handles = [
      {
        destroy: runtime.observeGlassLighting(receiver, (light) => {
          metrics.lights++;
          receiver.style.setProperty('--native-light-color', light.color);
          receiver.style.setProperty('--native-light-x', `${light.x}%`);
        })
      }
    ];
  });
  await page.waitForTimeout(500);
  const start = await page.evaluate(() => ({ ...metrics }));
  await page.waitForTimeout(600);
  assert.deepEqual(await page.evaluate(() => ({ ...metrics })), start);
});

test('reduced motion stops live media polling and an explicit override restores it', async (t) => {
  const page = await pageFor(t, true, true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(300);
  const before = await page.evaluate(() => metrics.pixels);
  await page.waitForTimeout(1200);
  assert.equal(await page.evaluate(() => metrics.pixels), before);
  await page.evaluate(() => handles[0].update({ reducedMotion: false }));
  await page.waitForFunction((before) => metrics.pixels > before, before);
});

test('failed media readbacks are cached without contaminating other sources', async (t) => {
  const page = await pageFor(t, true);
  await page.evaluate(() => {
    const failed = document.createElement('canvas');
    failed.width = 1000;
    failed.height = 600;
    failed.style.cssText = 'position:absolute;inset:0;width:1000px;height:600px;pointer-events:none';
    window.failures = 0;
    const original = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (source, ...args) {
      if (source === failed) {
        failures++;
        throw new DOMException('Tainted', 'SecurityError');
      }
      return original.call(this, source, ...args);
    };
    document.body.append(failed);
  });
  await page.waitForTimeout(400);
  assert.equal(await page.evaluate(() => failures), 1);
  assert.ok((await ambient(page)).some((light) => light.color.startsWith('rgb(0 200 120')));
  await page.evaluate(() => {
    receiver.style.top = '181px';
    runtime.refreshGlassLighting(receiver);
  });
  await page.waitForTimeout(1200);
  assert.equal(await page.evaluate(() => failures), 1);
});

test('image object positioning and letterboxing sample the displayed pixels', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 100;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(0, 0, 200, 100);
    ctx.fillStyle = '#00ffff';
    ctx.fillRect(200, 0, 200, 100);
    const image = new Image();
    image.id = 'photo';
    image.src = canvas.toDataURL();
    await image.decode();
    image.style.cssText = 'position:absolute;left:300px;top:180px;width:320px;height:180px;object-fit:cover;object-position:0% 50%;pointer-events:none';
    document.body.prepend(image);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color.startsWith('rgb(255 0 255')));
  let lights = await ambient(page);
  assert.ok(!lights.some((light) => light.color.startsWith('rgb(0 255 255')));
  await page.evaluate(() => (document.getElementById('photo').style.objectPosition = '100% 50%'));
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color.startsWith('rgb(0 255 255')));
  lights = await ambient(page);
  assert.ok(!lights.some((light) => light.color.startsWith('rgb(255 0 255')));
  await page.evaluate(() => (document.getElementById('photo').style.objectFit = 'contain'));
  await page.waitForTimeout(300);
  lights = await ambient(page);
  assert.ok(!lights.some((light) => light.color.startsWith('rgb(0 255 255') || light.color.startsWith('rgb(255 0 255')));
});

test('new media inserted into an open shadow root is discovered and updates', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    const host = document.createElement('div');
    host.style.cssText = 'position:absolute;inset:0;pointer-events:none';
    window.shadow = host.attachShadow({ mode: 'open' });
    document.body.prepend(host);
  });
  await page.waitForTimeout(200);
  await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 600;
    canvas.style.cssText = 'position:absolute;inset:0;width:1000px;height:600px;pointer-events:none';
    const context = canvas.getContext('2d');
    context.fillStyle = '#ff8800';
    context.fillRect(0, 0, 1000, 600);
    shadow.append(canvas);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color.startsWith('rgb(255 136 0')));
});

test('canvas transparency changes rediscover the newly visible layer', async (t) => {
  const page = await pageFor(t, true);
  const before = await page.evaluate(() => metrics.hits);
  await page.evaluate(() => context.clearRect(0, 0, 1000, 600));
  await page.waitForFunction(() => lighting.contributions.every((light) => !light.color.startsWith('rgb(0 200 120')));
  assert.ok((await page.evaluate(() => metrics.hits)) > before);
  await page.evaluate(() => {
    context.fillStyle = '#aa00ff';
    context.fillRect(0, 0, 1000, 600);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color.startsWith('rgb(170 0 255')));
});

test('explicit edge sources, exclusions and reflections retain independent behavior', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    window.leftLight = {
      element: document.getElementById('left'),
      edge: 'bottom',
      z: 24,
      color: '#ff4400',
      radius: 400
    };
    window.rightLight = {
      element: document.getElementById('right'),
      z: 24,
      color: '#0044ff',
      radius: 400
    };
    window.scene = runtime.mountGlassScene(document.body, {
      lights: [leftLight, rightLight],
      reflectors: [{ element: leftLight.element, color: '#aa33cc', depth: -80 }]
    });
    handles.push(scene);
  });
  await page.waitForFunction(() => lighting.contributions.filter((light) => !light.ambient).length === 2);
  const result = await page.evaluate(() => ({
    lights: lighting.contributions.filter((light) => !light.ambient),
    reflection: lighting.reflection,
    strength: lighting.reflectionStrength
  }));
  const bottom = result.lights.find((light) => light.color === '#ff4400');
  assert.equal(bottom.x, 0);
  assert.equal(bottom.y, 100);
  assert.equal(result.reflection, '#aa33cc');
  assert.ok(result.strength > 0);
  await page.evaluate(() => scene.update({ lights: [{ ...leftLight, excludeElement: receiver }, rightLight] }));
  await page.waitForFunction(() => lighting.contributions.filter((light) => !light.ambient).length === 1);
  assert.equal(await page.evaluate(() => lighting.contributions.find((light) => !light.ambient).color), '#0044ff');
  await page.evaluate(() => scene.destroy());
  await page.waitForFunction(() => lighting.contributions.every((light) => light.ambient));
});

test('retiring semantic light nodes do not invalidate ambient sampling', async (t) => {
  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    const source = document.getElementById('left');
    source.setAttribute('role', 'button');
    handles.push(runtime.mountSurface(source, { emission: '#ff3300' }));
  });
  await page.locator('#left').hover();
  await page.waitForTimeout(500);
  const hits = await page.evaluate(() => metrics.hits);
  await page.mouse.move(500, 50);
  await page.waitForTimeout(650);
  assert.equal(await page.evaluate(() => metrics.hits), hits);
  assert.equal(await page.locator('#receiver [data-bx-light-source^="hover:"]').count(), 0);
});

test('light-only updates can reuse receiver geometry and skip identical paints without changing normal refreshes', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    window.options = {
      reuseGeometry: true,
      lights: [{ x: 670, y: 260, z: 30, color: '#ff00ff', radius: 400 }]
    };
    window.scene = runtime.mountGlassScene(document.body, options);
    handles.push(scene);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === '#ff00ff'));
  await page.waitForTimeout(300);
  const before = await page.evaluate(() => ({ ...metrics }));
  await page.evaluate(async () => {
    for (let i = 0; i < 12; i++) {
      scene.update(options);
      await new Promise(requestAnimationFrame);
    }
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
  });
  const after = await page.evaluate(() => ({ ...metrics }));
  assert.equal(after.rects, before.rects);
  assert.equal(after.lights, before.lights);
  await page.evaluate(() => {
    receiver.style.left = '350px';
    scene.update(options);
  });
  await page.waitForFunction((before) => metrics.rects > before.rects && metrics.lights > before.lights, before);
  const moved = await page.evaluate(() => ({ ...metrics }));
  await page.evaluate(() => scene.update({ ...options, reuseGeometry: false }));
  await page.waitForFunction((before) => metrics.rects > before.rects && metrics.lights > before.lights, moved);
});

test('animated scene projection uses frontmost hit tests while retaining shadow and overlay occlusion', async (t) => {
  const page = await pageFor(t);
  await page.evaluate(() => {
    const host = document.createElement('div');
    document.body.append(host);
    receiver.style.cssText = 'position:absolute;left:300px;top:180px;width:320px;height:180px;border-radius:20px';
    host.attachShadow({ mode: 'open' }).append(receiver);
    window.scene = runtime.mountGlassScene(receiver, { reuseGeometry: true, lights: [{ x: 460, y: 220, z: 30, color: '#ff00ff', radius: 400 }] });
    handles.push(scene);
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === '#ff00ff'));
  await page.waitForTimeout(300);
  const before = await page.evaluate(() => ({ ...metrics }));
  await page.evaluate(async () => {
    for (let frame = 0; frame < 8; frame++) {
      scene.update({ reuseGeometry: true, lights: [{ x: 460 + frame, y: 220, z: 30, color: '#ff00ff', radius: 400 }] });
      await new Promise(requestAnimationFrame);
    }
  });
  const after = await page.evaluate(() => ({ ...metrics }));
  assert.equal(after.hits, before.hits, JSON.stringify({ before, after }));
  assert.ok(after.topHits > before.topHits, JSON.stringify({ before, after }));
  await page.evaluate(() => {
    const cover = document.createElement('div');
    cover.className = 'cdk-overlay-transparent-backdrop';
    cover.style.cssText = 'position:fixed;inset:0;z-index:99;opacity:0';
    document.body.append(cover);
    window.cover = cover;
  });
  await page.waitForFunction(() => lighting.contributions.some((light) => light.color === '#ff00ff'));
  await page.evaluate(() => {
    cover.style.opacity = '1';
    cover.style.background = '#000';
    scene.refresh();
  });
  await page.waitForFunction(() => lighting.contributions.every((light) => light.color !== '#ff00ff'));
});

test('moving lights and scrolling reuse local refraction geometry while live style and size changes refresh it', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('SVG backdrop displacement is Chromium-only.');

  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    document.body.style.height = '1600px';
    receiver.style.position = 'fixed';
    handles[0].update({ glassiness: 'on' });
  });
  await page.locator('#receiver [data-bx-optics-ready]').waitFor();
  await page.evaluate(() => {
    window.scene = runtime.mountGlassScene(document.body, { reuseGeometry: true, lights: [{ x: 460, y: 220, z: 30, color: '#ff00ff', radius: 400 }] });
    handles.push(scene);
  });
  await page.waitForTimeout(350);
  const reads = await page.evaluate(async () => {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth');
    let reads = 0;
    Object.defineProperty(receiver, 'offsetWidth', {
      configurable: true,
      get() {
        reads++;
        return descriptor.get.call(this);
      }
    });
    for (let frame = 0; frame < 8; frame++) {
      scene.update({ reuseGeometry: true, lights: [{ x: 460 + frame * 4, y: 220, z: 30, color: '#ff00ff', radius: 400 }] });
      await new Promise(requestAnimationFrame);
    }
    for (let frame = 1; frame <= 8; frame++) {
      scrollTo(0, frame * 20);
      await new Promise(requestAnimationFrame);
    }
    await new Promise(requestAnimationFrame);
    delete receiver.offsetWidth;
    return reads;
  });
  assert.equal(reads, 0);
  await page.evaluate(() => (receiver.style.borderRadius = '36px'));
  await page.waitForFunction(() => receiver.style.getPropertyValue('--bx-refraction-r') === '36px');
  const filterWidth = Number(await page.locator('#receiver .bx-refraction-defs filter').getAttribute('width'));
  await page.evaluate(() => (receiver.style.width = '400px'));
  await page.waitForFunction((width) => Number(receiver.querySelector('.bx-refraction-defs filter').getAttribute('width')) > width, filterWidth);
});

test('a live magnifier reuses its packed rim and restores the ordinary lens when zoom returns to one', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('SVG backdrop displacement is Chromium-only.');

  const page = await pageFor(t, false, true);
  await page.evaluate(() => handles[0].update({ glassiness: 'on' }));
  await page.locator('#receiver [data-bx-optics-ready]').waitFor();
  const inputs = page.locator('#receiver filter feImage');
  assert.equal(await inputs.count(), 3, 'ordinary lenses sample the two packed fields and a reflection mask');
  await inputs.evaluateAll((images) => {
    window.originalFields = images.map((image) => ({ image, href: image.getAttribute('href') }));
  });
  await page.evaluate(() => receiver.style.setProperty('--bx-refraction-magnification', '1.25'));
  await page.waitForFunction(() => receiver.querySelector('[result="bent"]').getAttribute('in') === 'magnified');
  assert.equal(await inputs.count(), 5);
  await page.evaluate(() => receiver.style.setProperty('--bx-refraction-magnification', '1'));
  await page.waitForFunction(() => receiver.querySelector('[result="bent"]').getAttribute('in') === 'SourceGraphic');
  assert.equal(await inputs.count(), 3);
  assert.ok(await page.evaluate(() => originalFields.every(({ image, href }) => image.isConnected && image.getAttribute('href') === href)));
});

test('offscreen glass allocates optics on approach and reuses them on re-entry', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('SVG backdrop displacement is Chromium-only.');

  const page = await pageFor(t);
  await page.evaluate(() => {
    const control = document.createElement('button');
    control.id = 'distant-glass';
    document.body.style.background = 'repeating-linear-gradient(90deg, #111 0 8px, #eee 8px 16px)';
    control.style.cssText =
      'position:absolute;top:2400px;left:100px;width:120px;height:48px;border-radius:16px;--bx-glass-surface:#278b90;--bx-glass-opacity:0.4;--bx-glass-decoration-opacity:0;--bx-glass-rim-visibility:0';
    document.body.append(control);
    handles.push(runtime.mountSurface(control, { glassiness: 'on' }));
  });
  const control = page.locator('#distant-glass');
  await page.waitForTimeout(200);
  assert.equal(await control.locator('filter').count(), 0);
  await control.scrollIntoViewIfNeeded();
  await control.locator('[data-bx-optics-ready]').waitFor();
  const clip = await control.boundingBox();
  const painted = await page.screenshot({ clip });
  const ready = await control.evaluate((host) => {
    const pane = host.querySelector('[data-bx-optics-ready]');
    const filter = host.querySelector('filter');
    const material = () => ({
      samePane: host.querySelector('[data-bx-optics-ready]') === pane,
      sameFilter: host.querySelector('filter') === filter,
      painted: getComputedStyle(pane).display !== 'none',
      backdrop: getComputedStyle(pane).backdropFilter,
      backing: getComputedStyle(host).backgroundColor
    });
    window.readMaterial = material;
    return material();
  });
  assert.equal(ready.painted, true);
  assert.match(ready.backdrop, /url\(/);
  const returned = await control.evaluate(async (host) => {
    const position = scrollY;
    // Wait for the exit notification, then reverse before a re-entry notification can run.
    await new Promise((resolve) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) return;
          observer.disconnect();
          resolve();
        },
        { rootMargin: '64px' }
      );
      observer.observe(host);
      scrollTo(0, 0);
    });
    await new Promise(requestAnimationFrame);
    const away = window.readMaterial();
    scrollTo(0, position);
    const first = window.readMaterial();
    await new Promise(requestAnimationFrame);
    return [away, first, window.readMaterial()];
  });
  for (const material of returned) assert.deepEqual(material, ready);
  const reentered = await page.screenshot({ clip });
  assert.ok(painted.equals(reentered), 'the returned lens paints the same tinted pattern');
  await control.locator('[data-bx-optics-ready]').evaluate((pane) => (pane.style.visibility = 'hidden'));
  assert.ok(!painted.equals(await page.screenshot({ clip })), 'the comparison includes pixels painted by the optical pane');
});

test('glass prepares refraction before entering a nested scrollport', async (t) => {
  if (process.env.BLOCKS_BROWSER === 'webkit') return t.skip('SVG backdrop displacement is Chromium-only.');

  const page = await pageFor(t, false, true);
  await page.evaluate(() => {
    const scrollport = document.createElement('div');
    const control = document.createElement('button');

    scrollport.id = 'glass-scrollport';
    scrollport.style.cssText = 'position:relative;width:300px;height:200px;overflow:auto';
    control.id = 'nested-glass';
    control.style.cssText = 'position:absolute;top:650px;width:120px;height:48px;border-radius:16px';
    scrollport.append(control);
    document.body.append(scrollport);
    handles.push(runtime.mountSurface(control, { glassiness: 'on' }));
  });

  const scrollport = page.locator('#glass-scrollport');
  const control = scrollport.locator('#nested-glass');

  await page.waitForTimeout(200);
  assert.equal(await control.locator('filter').count(), 0);
  await scrollport.evaluate((element) => (element.scrollTop = 350));
  const pane = control.locator('[data-bx-optics-ready]');

  await pane.waitFor({ state: 'attached' });
  assert.ok(await scrollport.evaluate((element) => element.firstElementChild.getBoundingClientRect().top > element.getBoundingClientRect().bottom));
  await scrollport.evaluate((element) => (element.scrollTop = 520));
  assert.match(await pane.evaluate((element) => getComputedStyle(element).backdropFilter), /url\(/);
});

test('modal isolation skips background paint probes and allows a native dialog inside the isolated branch', async (t) => {
  const page = await pageFor(t);
  if (!(await page.evaluate(() => CSS.supports('interactivity', 'inert')))) return t.skip('Requires the effective CSS inert state.');
  const result = await page.evaluate(() => {
    const parent = document.createElement('section');
    document.body.append(parent);
    parent.append(receiver);
    parent.inert = true;
    parent.setAttribute('aria-hidden', 'true');
    const sample = (element) => {
      const bounds = element.getBoundingClientRect();
      return runtime.lightingVisibility(document, window).exposed(element, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, bounds);
    };
    const before = metrics.topHits + metrics.hits;
    const isolated = sample(receiver);
    const hits = metrics.topHits + metrics.hits - before;
    const dialog = document.createElement('dialog');
    const button = document.createElement('button');

    button.textContent = 'Native task';
    dialog.append(button);
    parent.append(dialog);
    dialog.showModal();
    const active = sample(button);
    dialog.close();
    parent.inert = false;
    parent.removeAttribute('aria-hidden');
    return { isolated, hits, active, restored: sample(receiver) };
  });
  assert.deepEqual(result, { isolated: false, hits: 0, active: true, restored: true });
});

test('replacing modal content resamples the task while a mixed page edit still refreshes the background', async (t) => {
  const page = await pageFor(t);

  await page.evaluate(() => {
    const task = document.createElement('bx-modal');

    task.className = 'has-backdrop';
    task.dataset.bxModalTask = 'catalog';
    task.innerHTML = '<section><div id="local" style="width:80px;height:80px"></div><div id="rows"></div></section>';
    receiver.inert = true;
    document.body.append(task);
    const local = task.querySelector('#local');
    const countMeasurements = (element, key) => {
      const measure = element.getBoundingClientRect.bind(element);

      element.getBoundingClientRect = () => {
        metrics[key]++;
        return measure();
      };
    };

    metrics.local = metrics.background = 0;
    countMeasurements(receiver, 'background');
    countMeasurements(local, 'local');
    handles.push({ destroy: runtime.observeGlassLighting(local, () => {}) });
  });
  await page.waitForFunction(() => metrics.local > 0 && metrics.background > 0);
  await page.waitForTimeout(250);
  await page.evaluate(() => {
    metrics.background = metrics.local = 0;
    document.querySelector('#rows').replaceChildren(document.createElement('span'));
  });
  await page.waitForFunction(() => metrics.local > 0);
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => metrics.background), 0);
  await page.evaluate(() => {
    document.querySelector('#rows').replaceChildren(document.createElement('span'));
    document.querySelector('#left').style.backgroundColor = 'orange';
  });
  await page.waitForFunction(() => metrics.background > 0);
});
