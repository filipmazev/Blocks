import type { IStepperMagnifier } from '@navigation/interfaces/istepper-magnifier.interface';

import { uuidv4 } from '@filip.mazev/blocks/core';

/**
 * Magnify live marker symbols and bend them through the outer rim of the selection surface.
 * @param source - Rendered step list; native controls remain the sole interaction and accessibility targets.
 * @param lens - Persistent circular selection surface, positioned by the owning component's spring.
 * @returns A decorative controller whose updates reuse cached geometry and whose teardown restores the source.
 */
export function createStepperMagnifier(source: HTMLElement, lens: HTMLElement): IStepperMagnifier {
  const doc = source.ownerDocument;
  const view = doc.defaultView;
  const track = lens.parentElement;

  if (!view || !track) throw new Error('Stepper magnification requires a rendered track.');

  const prefix = `bx-step-lens-${uuidv4()}`;
  // Resolve SVG paint resources against this document even when an application sets a base href.
  const fragmentUrl = (id: string): string => `url("${doc.URL.split('#')[0]}#${id}")`;
  const originalMask = source.style.getPropertyValue('mask-image');
  const originalMaskPriority = source.style.getPropertyPriority('mask-image');
  const ownedIds = new Map<SVGSVGElement, string>();
  const nativeMarkers: DOMRect[] = [];
  const markerBounds: DOMRect[] = [];
  const traveling = source.matches('.step-list');
  const container = doc.createElement('div');
  const rimClip = doc.createElement('div');
  const centerClip = doc.createElement('div');
  const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const rimSvg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const backingSvg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const backings = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
  const vectors = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
  const rimVectors = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
  const node = <K extends keyof SVGElementTagNameMap>(parent: DocumentFragment, name: K, attrs: Readonly<Record<string, string>>): SVGElementTagNameMap[K] => {
    const element = doc.createElementNS('http://www.w3.org/2000/svg', name);

    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);

    parent.append(element);

    return element;
  };

  container.classList.add('step-vector-lens');
  container.setAttribute('aria-hidden', 'true');

  for (const element of [container, rimClip, centerClip, svg, rimSvg, backingSvg]) {
    Object.assign(element.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      borderRadius: 'inherit',
      cornerShape: 'inherit',
      overflow: 'hidden',
      pointerEvents: 'none'
    });
  }

  container.style.zIndex = '2';
  // Blend the sharp center and optical rim across the same annulus, preserving
  // the independent semantic backing and avoiding a visible filter boundary.
  centerClip.style.maskImage = 'radial-gradient(ellipse 36% 36% at 50% 50%, black 70%, transparent 100%)';
  rimClip.style.maskImage = 'radial-gradient(ellipse 36% 36% at 50% 50%, transparent 70%, black 100%)';

  for (const element of [svg, rimSvg, backingSvg]) element.setAttribute('focusable', 'false');

  backingSvg.classList.add('step-lens-backings');
  backingSvg.append(backings);
  svg.append(vectors);
  rimSvg.append(rimVectors);
  rimClip.append(rimSvg);
  centerClip.append(svg);
  container.append(backingSvg, rimClip, centerClip);
  lens.append(container);

  let nextIconId = 0;
  let geometry: readonly number[] | null = null;
  let sourceX = 0;
  let sourceY = 0;
  let magnification = 1;
  let destroyed = false;

  const paint = (): void => {
    if (destroyed || !geometry) return;

    const [x, y, width, height, scaleX, scaleY] = geometry;
    const coversNativeMarker = nativeMarkers.some((marker) => marker.left < x + width && marker.right > x && marker.top < y + height && marker.bottom > y);
    const refraction = lens.dataset['bxRefraction'];
    const enabled = refraction === 'true' && !coversNativeMarker;

    if (refraction && (!traveling || !enabled)) {
      const coverage = markerBounds.reduce((most, marker) => {
        const dx = marker.x + marker.width / 2 - x - width / 2;
        const dy = marker.y + marker.height / 2 - y - height / 2;
        const distance = Math.hypot(dx / ((width + marker.width) / 2), dy / ((height + marker.height) / 2));

        return Math.max(most, 1 - distance);
      }, 0);

      lens.style.setProperty('--bx-stepper-lens-coverage', String(coverage));
    }

    lens.toggleAttribute('data-bx-stepper-native-marker', traveling && coversNativeMarker);
    container.style.display = enabled ? 'block' : 'none';

    if (!enabled) {
      if (originalMask) source.style.setProperty('mask-image', originalMask, originalMaskPriority);
      else source.style.removeProperty('mask-image');

      return;
    }

    source.style.setProperty(
      'mask-image',
      'radial-gradient(ellipse var(--bx-stepper-optic-rx) var(--bx-stepper-optic-ry) at var(--bx-stepper-optic-x) var(--bx-stepper-optic-y), transparent calc(100% - 0.5px), black 100%)'
    );

    const filter = lens.querySelector('filter')?.id;

    if (filter) rimClip.style.filter = fragmentUrl(filter);

    for (const element of [svg, rimSvg, backingSvg]) element.setAttribute('viewBox', `0 0 ${width} ${height}`);

    // The filter magnifies the rim pass. The central artwork uses the same zoom without the edge displacement.
    const zoom = `translate(${width / 2} ${height / 2}) scale(${magnification}) translate(${-x - width / 2} ${-y - height / 2})`;

    backings.setAttribute('transform', zoom);
    rimVectors.setAttribute('transform', `translate(${-x} ${-y})`);
    vectors.setAttribute('transform', zoom);

    source.style.setProperty('--bx-stepper-optic-x', `${x + width / 2 - sourceX}px`);
    source.style.setProperty('--bx-stepper-optic-y', `${y + height / 2 - sourceY}px`);
    source.style.setProperty('--bx-stepper-optic-rx', `${(width / 2) * scaleX}px`);
    source.style.setProperty('--bx-stepper-optic-ry', `${(height / 2) * scaleY}px`);
  };

  const refresh = (): void => {
    if (destroyed) return;

    // A synchronous refresh already includes all pending content and appearance mutations.
    content.takeRecords();
    appearance.takeRecords();

    const origin = track.getBoundingClientRect();
    const layoutWidth = parseFloat(view.getComputedStyle(track).width);
    const scale = origin.width > 0 && layoutWidth > 0 ? origin.width / layoutWidth : 1;
    const listBounds = source.getBoundingClientRect();
    const configured = parseFloat(view.getComputedStyle(lens).getPropertyValue('--bx-refraction-magnification'));

    magnification = Number.isFinite(configured) ? Math.max(1, Math.min(2, configured)) : 1;
    sourceX = (listBounds.x - origin.x) / scale;
    sourceY = (listBounds.y - origin.y) / scale;
    nativeMarkers.length = 0;
    markerBounds.length = 0;

    // Stage all three SVG layers off-document. Inserting individual shapes between
    // marker measurements would force layout for every connector and glyph.
    const nextBackings = doc.createDocumentFragment();
    const nextVectors = doc.createDocumentFragment();
    const elements = [...source.querySelectorAll<HTMLElement>('.step-connector, .step-connector-fill, .marker-content')];

    if (source.matches('.marker-content')) elements.unshift(source);

    for (const element of elements) {
      const bounds = element.getBoundingClientRect();
      const style = view.getComputedStyle(element);
      const x = (bounds.x - origin.x) / scale;
      const y = (bounds.y - origin.y) / scale;
      const width = bounds.width / scale;
      const height = bounds.height / scale;

      if (element.matches('.step-connector, .step-connector-fill')) {
        node(nextVectors, 'rect', { x: String(x), y: String(y), width: String(width), height: String(height), fill: style.backgroundColor });

        continue;
      }

      const visuals = Array.from(element.querySelectorAll<SVGSVGElement | HTMLElement>('svg, .marker-symbol:not(bx-icon)')).filter(
        (visual) => visual.getClientRects().length > 0
      );
      const marker = element.parentElement;
      const boundsOfMarker = marker?.getBoundingClientRect() ?? bounds;
      const markerBox = new view.DOMRect(
        (boundsOfMarker.x - origin.x) / scale,
        (boundsOfMarker.y - origin.y) / scale,
        boundsOfMarker.width / scale,
        boundsOfMarker.height / scale
      );

      markerBounds.push(markerBox);

      // Magnify live spinners, CSS status marks, and custom HTML artwork directly through the backdrop.
      if (!visuals.length || element.querySelector('bx-loading-spinner')) {
        nativeMarkers.push(new view.DOMRect(x, y, width, height));

        continue;
      }

      const error = !!marker?.closest('.is-error');
      const disabled = !!marker?.closest('.is-unavailable');
      const markerStyle = marker && view.getComputedStyle(marker);
      const ink = traveling && !disabled ? markerStyle?.getPropertyValue('--step-lens-ink').trim() : undefined;

      if (traveling && markerStyle && !disabled) {
        node(nextBackings, 'rect', {
          x: String(markerBox.x),
          y: String(markerBox.y),
          width: String(markerBox.width),
          height: String(markerBox.height),
          rx: String(parseFloat(markerStyle.borderTopLeftRadius)),
          fill: error ? markerStyle.backgroundColor : markerStyle.getPropertyValue('--step-lens-backing').trim(),
          stroke: error ? markerStyle.borderColor : 'none',
          'stroke-width': error ? String(parseFloat(markerStyle.borderTopWidth)) : '0'
        });
      }

      for (const visual of visuals) {
        const visualBounds = visual.getBoundingClientRect();
        const visualStyle = view.getComputedStyle(visual);

        let opacity = 1;
        let visualScale = 1;

        for (let ancestor: Element | null = visual; ancestor; ancestor = ancestor.parentElement) {
          const ancestorStyle = view.getComputedStyle(ancestor);
          const localScale = Number.parseFloat(ancestorStyle.scale);

          opacity *= Number(ancestorStyle.opacity);

          if (Number.isFinite(localScale)) visualScale *= localScale;

          if (ancestor === element) break;
        }

        if (visual instanceof view.SVGSVGElement) {
          if (!visual.id) {
            const id = `${prefix}-icon-${nextIconId++}`;

            ownedIds.set(visual, id);
            visual.id = id;
          }

          const use = node(nextVectors, 'use', {
            href: `#${visual.id}`,
            x: String((visualBounds.x - origin.x) / scale),
            y: String((visualBounds.y - origin.y) / scale),
            width: String(visualBounds.width / scale),
            height: String(visualBounds.height / scale),
            opacity: String(opacity)
          });

          use.style.color = ink || visualStyle.color;
        } else {
          const text = node(nextVectors, 'text', {
            x: String((visualBounds.x + visualBounds.width / 2 - origin.x) / scale),
            y: String((visualBounds.y + visualBounds.height / 2 - origin.y) / scale),
            'text-anchor': 'middle',
            'dominant-baseline': 'central',
            opacity: String(opacity)
          });

          text.textContent = visual.textContent?.trim() ?? '';
          text.style.font = visualStyle.font;
          text.style.fontSize = `${Number.parseFloat(visualStyle.fontSize) * visualScale}px`;
          text.style.fill = ink || visualStyle.color;
        }
      }
    }

    for (const [icon, id] of ownedIds) {
      if (source.contains(icon)) continue;

      if (icon.id === id) icon.removeAttribute('id');

      ownedIds.delete(icon);
    }

    backings.replaceChildren(nextBackings);
    rimVectors.replaceChildren(nextVectors.cloneNode(true));
    vectors.replaceChildren(nextVectors);
    paint();
  };

  const content = new view.MutationObserver((records) => {
    // Only presence styles carry the crossfade; ignore mask writes and unrelated material animation.
    if (
      records.some(
        (record) =>
          record.type !== 'attributes' ||
          record.attributeName !== 'style' ||
          (record.target instanceof view.Element && record.target.classList.contains('bx-visual-layer'))
      )
    ) {
      refresh();
    }
  });
  const appearance = new view.MutationObserver(refresh);

  content.observe(source, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'data-status'] });
  appearance.observe(lens, { attributes: true, attributeFilter: ['data-bx-refraction'] });

  for (let ancestor = source.parentElement; ancestor; ancestor = ancestor.parentElement) {
    appearance.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
  }

  // The owning stepper refreshes after positioning its connectors and before the first paint.
  return {
    source,
    lens,
    refresh,
    update(x, y, width, height, scaleX, scaleY) {
      geometry = [x, y, width, height, scaleX, scaleY];
      paint();
    },
    destroy() {
      destroyed = true;
      content.disconnect();
      appearance.disconnect();
      container.remove();
      lens.style.removeProperty('--bx-stepper-lens-coverage');
      lens.removeAttribute('data-bx-stepper-native-marker');

      if (originalMask) source.style.setProperty('mask-image', originalMask, originalMaskPriority);
      else source.style.removeProperty('mask-image');

      for (const property of ['x', 'y', 'rx', 'ry']) source.style.removeProperty(`--bx-stepper-optic-${property}`);

      for (const [icon, id] of ownedIds) if (icon.id === id) icon.removeAttribute('id');

      ownedIds.clear();
    }
  };
}
