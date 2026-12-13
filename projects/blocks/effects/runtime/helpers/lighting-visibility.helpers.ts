import { lightBoundarySelector, lightingOrigins } from '@effects/runtime/constants/lighting-visibility.constants';
/**
 * Let an overlay receive light from its trigger's context without allowing its sources to illuminate that context. Register before mounting its surfaces.
 *
 * @param overlay - Overlay receiving the source lighting context.
 * @param origin - Source element whose incoming lighting context the overlay should inherit; its physical boundary remains separate.
 * @returns Cleanup callback removing the inherited context when the overlay is disposed.
 */
export function inheritGlassLighting(overlay: HTMLElement, origin: HTMLElement): () => void {
  if (overlay.contains(origin)) throw new Error('A lighting origin must be outside its overlay.');

  lightingOrigins.set(overlay, origin);

  return () => lightingOrigins.delete(overlay);
}

/**
 * Resolve the recorded source element whose theme/lighting context an overlay inherits.
 *
 * @param element - Overlay or surface element whose inherited lighting origin should be found.
 */
export function lightingOrigin(element: Element): Element {
  let current: Element | null = element;

  while (current) {
    const origin = lightingOrigins.get(current as HTMLElement);

    if (origin) return origin;

    current = current.parentElement;
  }

  return element;
}

/**
 * A short-lived snapshot: caches style reads within a lighting batch, never tracks pointer motion.
 *
 * @param doc - Document providing paint-order and visibility queries.
 * @param view - Window associated with the document and viewport.
 */
export function lightingVisibility(doc: Document, view: Window) {
  const styles = new Map<Element, CSSStyleDeclaration>();
  const boundaries = new Map<HTMLElement, HTMLElement>();
  const layers = new Map<HTMLElement, HTMLElement>();
  const ambientBoundaries = new Map<Element, HTMLElement>();
  const ambientSourceBoundaries = new Map<Element, HTMLElement>();
  const materials = new Map<Element, Element | null>();
  const hitStacks = new Map<string, Element[]>();
  const topHits = new Map<string, Element | null>();
  const exposure = new Map<HTMLElement, boolean>();
  const isolatedReceivers = new Map<HTMLElement, boolean>();
  const clippingBounds = new Map<Element, DOMRect>();
  const style = (element: Element) => {
    let value = styles.get(element);

    if (!value) {
      value = view.getComputedStyle(element);
      styles.set(element, value);
    }

    return value;
  };

  const elementsAt = (x: number, y: number): Element[] => {
    const key = `${Math.round(x)},${Math.round(y)}`;
    const cached = hitStacks.get(key);

    if (cached) return cached;

    const elements = [...doc.elementsFromPoint(x, y)];

    for (let index = 0; index < elements.length; index++) {
      const root = elements[index].shadowRoot;

      if (!root) continue;

      const shadowElements = root.elementsFromPoint(x, y);

      if (!shadowElements.length) continue;

      elements.splice(index, 0, ...shadowElements);
      index += shadowElements.length;
    }

    // Transparent dismissal backdrops block input, but do not cover the pixels used by lighting.
    const painted = elements.filter((element) => !element.matches('.cdk-overlay-transparent-backdrop') || Number(style(element).opacity) !== 0);

    hitStacks.set(key, painted);
    topHits.set(key, painted[0] ?? null);

    return painted;
  };

  const topElementAt = (x: number, y: number): Element | null => {
    const key = `${Math.round(x)},${Math.round(y)}`;

    if (topHits.has(key)) return topHits.get(key) ?? null;

    // Projection needs only the frontmost painted element. Asking for the full
    // stack walks every overlapping surface, including their decorative layers.
    let hit = doc.elementFromPoint(x, y);

    while (hit?.shadowRoot) {
      const inner = hit.shadowRoot.elementFromPoint(x, y);

      if (!inner || inner === hit) break;

      hit = inner;
    }

    if (hit?.matches('.cdk-overlay-transparent-backdrop') && Number(style(hit).opacity) === 0) hit = elementsAt(x, y)[0] ?? null;

    topHits.set(key, hit);

    return hit;
  };

  const ambientBoundary = (element: Element, inherit = true): HTMLElement => {
    const cache = inherit ? ambientBoundaries : ambientSourceBoundaries;
    const cached = cache.get(element);

    if (cached) return cached;

    const origin = inherit ? lightingOrigin(element) : element;

    if (origin !== element) {
      const result = ambientBoundary(origin);

      cache.set(element, result);

      return result;
    }

    let current: Element | null = element;

    const visited: Element[] = [];

    while (current) {
      visited.push(current);

      const boundary = cache.get(current) ?? current.closest<HTMLElement>(lightBoundarySelector);

      if (boundary) {
        for (const ancestor of visited) cache.set(ancestor, boundary);

        return boundary;
      }

      const root = current.getRootNode() as ShadowRoot;

      current = current.parentElement ?? root.host ?? null;
    }

    for (const ancestor of visited) cache.set(ancestor, doc.documentElement);

    return doc.documentElement;
  };

  const materialBoundary = (element: Element): Element | null => {
    if (materials.has(element)) return materials.get(element) ?? null;

    const root = element.getRootNode() as ShadowRoot;
    const parent = element.parentElement ?? root.host;
    const material = parent ? (parent.matches('[data-bx-surface]') ? parent : materialBoundary(parent)) : null;
    const origin = lightingOrigin(element);
    const result = material ?? (origin !== element ? materialBoundary(origin) : null);

    materials.set(element, result);

    return result;
  };

  const boundary = (element: HTMLElement): HTMLElement => {
    const cached = boundaries.get(element);

    if (cached) return cached;

    const css = style(element);
    const result =
      element.matches(lightBoundarySelector) || css.position === 'fixed' || css.position === 'sticky'
        ? element
        : element.parentElement
          ? boundary(element.parentElement)
          : element;

    boundaries.set(element, result);

    return result;
  };

  const layer = (element: HTMLElement): HTMLElement => {
    const cached = layers.get(element);

    if (cached) return cached;

    const css = style(element);
    const positionedLayer = css.position !== 'static' && css.zIndex !== 'auto';
    const result =
      element.matches(lightBoundarySelector) || css.position === 'fixed' || css.position === 'sticky' || positionedLayer
        ? element
        : element.parentElement
          ? layer(element.parentElement)
          : element;

    layers.set(element, result);

    return result;
  };

  const isIsolated = (element: HTMLElement): boolean => {
    const cached = isolatedReceivers.get(element);

    if (cached !== undefined) return cached;

    // Use the browser's effective inertness. Native modal dialogs can escape an inert ancestor,
    // and passive tooltips intentionally project through their triggering surface.
    const isolated =
      style(element).getPropertyValue('interactivity') === 'inert' &&
      !!element.closest('[inert][aria-hidden="true"]') &&
      !element.closest('bx-tooltip, [role="tooltip"]') &&
      !element.querySelector('dialog[open]');

    isolatedReceivers.set(element, isolated);

    return isolated;
  };

  const pointExposed = (element: HTMLElement, x: number, y: number, bounds: DOMRect, rounded = true): boolean => {
    if (!element.isConnected || bounds.width <= 0 || bounds.height <= 0 || isIsolated(element)) return false;

    // Stay inside rounded corners: their bounding-box corners are not painted pixels.
    const css = style(element);
    const radius = rounded
      ? Math.min(
          bounds.width / 2,
          bounds.height / 2,
          Math.max(
            ...[css.borderTopLeftRadius, css.borderTopRightRadius, css.borderBottomLeftRadius, css.borderBottomRightRadius].map(
              (value) => parseFloat(value) || 0
            )
          )
        )
      : 0;
    const inset = Math.min(bounds.width / 2, bounds.height / 2, 1 + radius * (1 - Math.SQRT1_2));
    const px = Math.max(bounds.left + inset, Math.min(x, bounds.right - inset));
    const py = Math.max(bounds.top + inset, Math.min(y, bounds.bottom - inset));

    if (px < 0 || py < 0 || px >= view.innerWidth || py >= view.innerHeight) return false;

    // Passive help bubbles are intentionally absent from pointer hit testing.
    if (css.pointerEvents === 'none' && element.closest('bx-tooltip, [role="tooltip"]')) {
      if (css.visibility !== 'visible' || css.display === 'none' || Number(css.opacity) === 0) return false;

      const origin = lightingOrigin(element);

      if (origin !== element) {
        const rect = origin.getBoundingClientRect();

        return exposed(origin as HTMLElement, rect.left + rect.width / 2, rect.top + rect.height / 2, rect);
      }

      const behind = topElementAt(px, py);

      return !!behind && ambientBoundary(behind) === ambientBoundary(element);
    }

    const hit = topElementAt(px, py);

    return !!hit && (hit === element || element.contains(hit));
  };

  const exposed = (element: HTMLElement, x: number, y: number, bounds: DOMRect): boolean => {
    const cached = exposure.get(element);

    if (cached !== undefined) return cached;

    if (isIsolated(element)) return false;

    if (pointExposed(element, x, y, bounds)) {
      exposure.set(element, true);

      return true;
    }

    // A covered center or projected corner does not hide the rest of a surface.
    // Probe its clipped area only after the preferred point fails, once per batch.
    let left = Math.max(0, bounds.left);
    let top = Math.max(0, bounds.top);
    let right = Math.min(view.innerWidth, bounds.right);
    let bottom = Math.min(view.innerHeight, bounds.bottom);
    let ancestor: Element | null = element.parentElement ?? (element.getRootNode() as ShadowRoot).host ?? null;

    while (ancestor && right > left && bottom > top) {
      const css = style(ancestor);

      if (css.overflowX !== 'visible' || css.overflowY !== 'visible') {
        let rect = clippingBounds.get(ancestor);

        if (!rect) {
          rect = ancestor.getBoundingClientRect();
          clippingBounds.set(ancestor, rect);
        }

        if (css.overflowX !== 'visible') {
          left = Math.max(left, rect.left);
          right = Math.min(right, rect.right);
        }

        if (css.overflowY !== 'visible') {
          top = Math.max(top, rect.top);
          bottom = Math.min(bottom, rect.bottom);
        }
      }

      ancestor = ancestor.parentElement ?? (ancestor.getRootNode() as ShadowRoot).host ?? null;
    }

    const clipped = new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top));
    const insetX = Math.min(1, clipped.width / 2);
    const insetY = Math.min(1, clipped.height / 2);
    const visible =
      clipped.width > 0 &&
      clipped.height > 0 &&
      [top + clipped.height / 2, top + insetY, bottom - insetY].some((py) =>
        [left + clipped.width / 2, left + insetX, right - insetX].some((px) => pointExposed(element, px, py, clipped, false))
      );

    exposure.set(element, visible);

    return visible;
  };

  const pathTransmission = (source: HTMLElement, receiver: HTMLElement, x: number, y: number): number => {
    const related = (element: Element): boolean =>
      source.contains(element) || element.contains(source) || receiver.contains(element) || element.contains(receiver);
    const front = topElementAt(x, y);

    if (front && related(front)) return 1;

    for (const element of elementsAt(x, y)) {
      // Paint behind the first source/receiver layer cannot occlude the light arriving at that layer.
      if (related(element)) return 1;

      const css = style(element);
      const opacity = Number(css.opacity);

      if (opacity === 0 || css.visibility !== 'visible') continue;

      const color = css.backgroundColor;
      const alpha = color.match(/\/\s*([\d.]+)(%?)\s*\)$/) ?? (color.startsWith('rgba(') ? color.match(/,\s*([\d.]+)\s*\)$/) : null);
      const coverage = alpha ? Number(alpha[1]) / (alpha[2] ? 100 : 1) : color && color !== 'transparent' ? 1 : 0;

      if (coverage > 0) return 1 - Math.min(1, coverage * opacity);
    }

    return 1;
  };

  return { boundary, layer, exposed, pointExposed, pathTransmission, style, elementsAt, ambientBoundary, materialBoundary };
}
