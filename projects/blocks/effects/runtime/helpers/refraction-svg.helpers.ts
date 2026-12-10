import type { SliceRect } from '@effects/runtime/types/refraction-maps.types';

import { REGION } from '@effects/runtime/constants/refraction.constants';
import { UNPACK } from '@effects/runtime/constants/refraction-maps.constants';

/**
 * Create an SVG element in the parent's document, assign attributes, append it, and return it.
 *
 * @param parent - Element or fragment receiving the generated SVG child.
 * @param tag - SVG element tag determining the returned element type.
 * @param attrs - Initial SVG attribute names and string/numeric values. Defaults to `{}`.
 * @typeParam K - SVG element tag determining the concrete returned element type.
 */
export function el<K extends keyof SVGElementTagNameMap>(parent: Element | DocumentFragment, tag: K, attrs: Record<string, string | number> = {}) {
  const node = parent.ownerDocument.createElementNS('http://www.w3.org/2000/svg', tag);

  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));

  parent.appendChild(node);

  return node;
}

/**
 * Append a decorative, accessibility-hidden span for a material rendering layer.
 *
 * @param parent - Element or fragment receiving the decorative layer.
 * @param cls - CSS class names applied to the layer.
 */
export function layer(parent: Element | DocumentFragment, cls: string) {
  const node = parent.ownerDocument.createElement('span');

  node.className = cls;
  node.setAttribute('aria-hidden', 'true');
  parent.appendChild(node);

  return node;
}

/* Writing an SVG attribute, even to the same value, invalidates the filter
   and re-filters the backdrop. During a resize most values do not change
   (corners keep their size, only the edges grow), so compare first. */
/**
 * Update an SVG/DOM attribute only when its string value changes, avoiding redundant filter invalidation.
 *
 * @param node - Element whose attribute should be updated.
 * @param name - Attribute name to write.
 * @param value - Numeric or string attribute value to serialize.
 */
export const setAttr = (node: Element, name: string, value: number | string) => {
  const next = String(value);

  if (node.getAttribute(name) !== next) node.setAttribute(name, next);
};

/**
 * Apply the x, y, width, and height attributes of a filter slice rectangle.
 *
 * @param node - SVG element receiving the rectangle attributes.
 * @param r - Slice rectangle describing the desired position and dimensions.
 */
export const setRect = (node: Element, r: SliceRect) => {
  setAttr(node, 'x', r.x);
  setAttr(node, 'y', r.y);
  setAttr(node, 'width', r.w);
  setAttr(node, 'height', r.h);
};

/**
 * Write an inline CSS property only when its value changes.
 *
 * @param node - Element receiving the inline style.
 * @param name - CSS property name to update.
 * @param value - Serialized CSS value to apply.
 */
export const setStyle = (node: HTMLElement, name: string, value: string) => {
  if (node.style.getPropertyValue(name) !== value) node.style.setProperty(name, value);
};

/**
 * Apply matching standard and WebKit backdrop-filter values without redundant style writes.
 *
 * @param node - Decorative layer receiving the backdrop filter.
 * @param value - Serialized backdrop-filter expression.
 */
export const setBackdrop = (node: HTMLElement, value: string) => {
  setStyle(node, 'backdrop-filter', value);
  setStyle(node, '-webkit-backdrop-filter', value);
};

/**
 * Read a precomputed grayscale and alpha field into displacement channels inside the filter's sRGB color space.
 * @param filter - Owning SVG filter.
 * @param name - Unique result name for the decoded displacement map.
 * @param result - Result name for the displaced backdrop.
 */
export function displacementField(filter: SVGFilterElement, name: string, result: string) {
  const field = el(filter, 'feImage', { preserveAspectRatio: 'none', result: `${name}-packed` });

  el(filter, 'feColorMatrix', { in: `${name}-packed`, type: 'matrix', values: UNPACK, result: name });

  const displacement = el(filter, 'feDisplacementMap', { in: 'SourceGraphic', in2: name, xChannelSelector: 'R', yChannelSelector: 'G', result });

  return { field, displacement };
}

/**
 * Fit a preassembled grayscale field or alpha mask to the filter region.
 * @param node - Filter input receiving the decoded field.
 * @param source - Self-contained field image URL.
 * @param width - Local border-box width in CSS pixels.
 * @param height - Local border-box height in CSS pixels.
 */
export function layoutFieldImage(node: SVGFEImageElement, source: string, width: number, height: number): void {
  setRect(node, { x: -REGION, y: -REGION, w: width + REGION * 2, h: height + REGION * 2 });
  setAttr(node, 'href', source);
}
