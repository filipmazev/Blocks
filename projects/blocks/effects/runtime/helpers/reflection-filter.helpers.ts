import type { ReflectionMap, Slot } from '@effects/runtime/types/refraction-maps.types';

import { SLOTS } from '@effects/runtime/constants/refraction-maps.constants';

import { reflectionScale, sliceRect } from './refraction-maps.helpers';
import { buildField, el, layField, packField, setAttr, setFieldImages, setRect } from './refraction-svg.helpers';

/**
 * Append sampled reflection and its Fresnel mask to the same filter as refraction.
 * @param filter - Owning optical filter; both branches read its original backdrop.
 */
export function createReflectionFilter(filter: SVGFilterElement) {
  const start = filter.children.length;
  const field = buildField(filter, 'f');
  const displacement = packField(filter, 'fx', 'fy', 'fmap');

  setAttr(displacement, 'result', 'reflected');

  const blur = el(filter, 'feGaussianBlur', { in: 'reflected', result: 'reflection' });
  const masks = {} as Record<Slot, SVGFEImageElement>;

  for (const slot of SLOTS) masks[slot] = el(filter, 'feImage', { preserveAspectRatio: 'none', result: `mask-${slot}` });

  const mask = el(filter, 'feMerge', { result: 'reflection-mask' });

  for (const slot of SLOTS) el(mask, 'feMergeNode', { in: `mask-${slot}` });

  // Tint inside the shared filter so an opaque semantic fill can retain sampled
  // reflections without losing its contrast against the paired foreground.
  const material = el(filter, 'feFlood', { result: 'material-tint' });

  material.style.floodColor = 'var(--bx-glass-surface, var(--bx-bg-surface, Canvas))';
  material.style.floodOpacity = 'var(--bx-refraction-tint-opacity)';

  // Vector magnifiers reuse this filter. Tint only sampled pixels so transparent
  // artwork does not acquire an opaque disk around its curved rim.
  const tint = el(filter, 'feComposite', { in: 'material-tint', in2: 'bent', operator: 'in', result: 'sampled-material-tint' });
  const base = el(filter, 'feComposite', { in: 'sampled-material-tint', in2: 'bent', operator: 'over', result: 'material-base' });
  const reflectionTint = el(filter, 'feFlood', { result: 'reflection-tint' });

  reflectionTint.style.floodColor = 'var(--bx-glass-surface, var(--bx-bg-surface, Canvas))';
  reflectionTint.style.floodOpacity = 'min(var(--bx-refraction-tint-opacity), var(--bx-glass-material-opacity))';
  el(filter, 'feComposite', { in: 'reflection-tint', in2: 'reflection', operator: 'in', result: 'sampled-reflection-tint' });
  el(filter, 'feComposite', { in: 'sampled-reflection-tint', in2: 'reflection', operator: 'over', result: 'tinted-reflection' });
  el(filter, 'feComposite', { in: 'tinted-reflection', in2: 'reflection-mask', operator: 'in', result: 'masked-reflection' });

  const opacity = el(filter, 'feComponentTransfer', { in: 'masked-reflection', result: 'weighted-reflection' });
  const alpha = el(opacity, 'feFuncA', { type: 'linear', slope: 1 });
  const composite = el(filter, 'feComposite', { in: 'weighted-reflection', in2: 'material-base', operator: 'over', result: 'optical-material' });
  const overlay = el(filter, 'feFlood', { result: 'overlay-tint' });

  overlay.style.floodColor = 'var(--bx-refraction-tint, transparent)';

  const output = el(filter, 'feComposite', { in: 'overlay-tint', in2: 'optical-material', operator: 'over' });
  const nodes = Array.from(filter.children).slice(start);

  return { field, displacement, blur, masks, alpha, tint, base, composite, output, nodes };
}

/**
 * Fit reflection to local surface geometry, independently of screen position or rotation.
 * @param filter - Reflection primitives sharing the refraction filter's backdrop input.
 * @param map - Cached reflection field and Fresnel alpha tiles.
 * @param width - Local border-box width in CSS pixels.
 * @param height - Local border-box height in CSS pixels.
 * @param source - Refraction branch result to blend under the sampled reflection.
 * @param opacity - Optional reflection weight from zero to one; defaults to one.
 */
export function layoutReflectionFilter(
  filter: ReturnType<typeof createReflectionFilter>,
  map: ReflectionMap,
  width: number,
  height: number,
  source: string,
  opacity = 1
): void {
  setFieldImages(filter.field, map);
  layField(filter.field, map.slice, width, height);
  setAttr(filter.displacement, 'scale', reflectionScale(map, width, height));
  setAttr(filter.blur, 'stdDeviation', map.blur);
  setAttr(filter.tint, 'in2', source);
  setAttr(filter.base, 'in2', source);
  setAttr(filter.alpha, 'slope', opacity);

  for (const slot of SLOTS) {
    setAttr(filter.masks[slot], 'href', map.mask.img[slot]);
    setRect(filter.masks[slot], sliceRect(slot, width, height, map.mask.r, map.mask.reach));
  }

  // Dispersion can be enabled after mounting. Keep the reflection branch after
  // that result without introducing a second CSS backdrop/compositing layer.
  const parent = filter.composite.parentElement;

  if (parent && parent.lastElementChild !== filter.output) for (const node of filter.nodes) parent.append(node);
}
