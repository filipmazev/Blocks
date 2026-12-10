import type { GlassinessMode } from '@effects/runtime/types/refraction.types';
import type { Corner, OpticalFieldImages, ReflectAvail, ReflectionMap, RefractionMap } from '@effects/runtime/types/refraction-maps.types';

import {
  DECODED_OPTICAL_MAPS,
  DEFAULT_REFRACTION_DISPERSION,
  MAX_REFRACTION_DISPERSION,
  REFLECTION_CACHE,
  REFRACTION_CACHE
} from '@effects/runtime/constants/refraction.constants';
import { REFR_BAND } from '@effects/runtime/constants/refraction-maps.constants';

import { finiteClamp } from './dom.helpers';
import { opticalFieldImage } from './optical-field.helpers';
import { buildReflection, buildRefraction, reflectionPad, tiltGain } from './refraction-maps.helpers';

/**
 * CSS.supports checks parsing, not whether an SVG filter actually processes backdrop pixels.
 *
 * @param view - Browser window whose filter, observer, and device capabilities are inspected.
 * @param mode - Requested refraction policy; off disables support and auto applies capability/device constraints. Defaults to `'auto'`.
 */
export const supportsRefraction = (view: Window & typeof globalThis, mode: GlassinessMode = 'auto'): boolean => {
  if (mode === 'off' || !view.CSS?.supports || typeof view.ResizeObserver !== 'function') return false;

  const css = view.CSS;
  const syntax = css.supports('backdrop-filter', 'url("#bx-refraction-probe")') || css.supports('-webkit-backdrop-filter', 'url("#bx-refraction-probe")');
  const masks = css.supports('mask-composite', 'intersect') || css.supports('-webkit-mask-composite', 'source-in');
  const chromium = /(?:Chrome|Chromium|Edg|OPR)\//.test(view.navigator.userAgent) && !/(?:iPhone|iPad|iPod)/.test(view.navigator.userAgent);

  return syntax && masks && (mode === 'on' || chromium);
};

/**
 * Read the host's computed top-left corner radius as a finite CSS-pixel value.
 *
 * @param host - Surface element whose computed corner radius is measured.
 */
export const readRadius = (host: HTMLElement): number => {
  const style = host.ownerDocument.defaultView?.getComputedStyle(host);

  if (!style) return 0;

  const raw = style.borderTopLeftRadius.split(' ')[0];
  const radius = parseFloat(raw) || 0;

  return raw.endsWith('%') ? (Math.min(host.offsetWidth, host.offsetHeight) * radius) / 100 : radius;
};

/**
 * Nine-slice maps support independent circular corners. Preserve elliptical corners with the existing material.
 *
 * @param host - Surface element whose rendered dimensions are checked.
 * @param style - Computed style used to validate material geometry.
 */
export const hasRefractionGeometry = (host: HTMLElement, style: CSSStyleDeclaration): boolean => {
  return ['border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius'].every((property) => {
    const axes = style.getPropertyValue(property).split(' ');

    return axes.every((value) => value === axes[0]) && (!axes[0].endsWith('%') || host.offsetWidth === host.offsetHeight);
  });
};

/**
 * Reuse or build a bounded cached refraction map for the requested surface geometry.
 *
 * @param width - Surface border-box width in CSS pixels.
 * @param height - Surface border-box height in CSS pixels.
 * @param radius - Requested optical depth in CSS pixels, clamped to fit the surface.
 * @param band - Curved fraction of the optical depth.
 * @param corners - Physical radius of each corner.
 */
export const cachedRefraction = (width: number, height: number, radius: number, band: number, corners: Record<Corner, number>): RefractionMap => {
  const short = Math.min(width, height);

  radius = Math.max(0.01, Math.min(radius, short / 2));

  const tilt = tiltGain(Math.max(radius, ...Object.values(corners)), width, height);
  const key = `${radius}|${tilt}|${band}|${Object.values(corners).join('|')}`;

  let map = REFRACTION_CACHE.get(key);

  if (!map) {
    map = buildRefraction(short, radius, band, corners, tilt);

    const oldest = REFRACTION_CACHE.keys().next().value;

    if (REFRACTION_CACHE.size >= 96 && oldest !== undefined) REFRACTION_CACHE.delete(oldest);

    REFRACTION_CACHE.set(key, map);
  }

  return map;
};

/**
 * Reuse the same reflected rim tiles for surfaces with matching optical geometry.
 * @param width - Surface width in CSS pixels.
 * @param height - Surface height in CSS pixels.
 * @param radius - Surface corner radius in CSS pixels.
 * @param rim - Reflection rim thickness in CSS pixels.
 * @param strength - Requested reflection displacement strength.
 * @param avail - Reflection space available on each side in CSS pixels.
 * @param depth - Optical depth in CSS pixels; defaults to the physical radius.
 * @param corners - Optional individual physical radii; defaults to the radius for all corners.
 * @returns The matching map, or null when the surface has insufficient reflection space.
 */
export function cachedReflection(
  width: number,
  height: number,
  radius: number,
  rim: number,
  strength: number,
  avail: ReflectAvail,
  depth = radius,
  corners?: Record<Corner, number>
): ReflectionMap | null {
  const pad = reflectionPad(Math.min(width, height), avail);
  const key = `${width}|${height}|${radius}|${rim}|${strength}|${pad.join('|')}|${depth}|${corners ? Object.values(corners).join('|') : ''}`;
  const cached = REFLECTION_CACHE.get(key);

  if (cached !== undefined) return cached;

  const map = buildReflection(width, height, radius, rim, strength, pad, depth, corners);
  const oldest = REFLECTION_CACHE.keys().next().value;

  if (REFLECTION_CACHE.size >= 24 && oldest !== undefined) REFLECTION_CACHE.delete(oldest);

  REFLECTION_CACHE.set(key, map);

  return map;
}

/**
 * Prepare immutable displacement and optional Fresnel mask images once per geometry.
 * @param map - Cached reflection or refraction tiles.
 * @param document - Owning browser document used to decode the images.
 * @param width - Local border-box width in CSS pixels.
 * @param height - Local border-box height in CSS pixels.
 * @returns The decoded field URL and the mask URL for reflection maps. Failed entries can be retried.
 */
export function prepareOpticalMap(map: ReflectionMap | RefractionMap, document: Document, width: number, height: number): Promise<OpticalFieldImages> {
  const key = `${width}|${height}`;
  const cache = DECODED_OPTICAL_MAPS.get(map) ?? new Map<string, Promise<OpticalFieldImages>>();
  const existing = cache.get(key);

  if (existing) return existing;

  const field = opticalFieldImage(map.slice, width, height, true);
  const fields: OpticalFieldImages = 'mask' in map ? [field, opticalFieldImage(map.mask, width, height, false)] : [field];
  const ready = Promise.all(
    fields.map(async (source) => {
      const image = document.createElement('img');

      image.src = source;
      await image.decode();
    })
  )
    .then(() => fields)
    .catch((error: unknown) => {
      if (cache.get(key) === ready) cache.delete(key);

      throw error;
    });
  const oldest = cache.keys().next().value;

  if (cache.size >= 4 && oldest !== undefined) cache.delete(oldest);

  cache.set(key, ready);
  DECODED_OPTICAL_MAPS.set(map, cache);

  return ready;
}

/**
 * Resolve a surface's optional optical displacement multiplier without changing its cached geometry.
 * @param style - Computed surface style containing the optional `--bx-refraction-strength` value.
 * @returns A multiplier from zero to one; omitted or malformed values preserve the default strength of one.
 */
export const readRefractionStrength = (style: CSSStyleDeclaration): number =>
  finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-strength')), 0, 1, 1);

/**
 * Resolve an optional backdrop magnification around the center of a glass lens.
 * @param style - Computed surface style containing `--bx-refraction-magnification`.
 * @returns A magnification from one to two; omitted or malformed values retain the original size.
 */
export const readRefractionMagnification = (style: CSSStyleDeclaration): number =>
  finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-magnification')), 1, 2, 1);

/**
 * Resolve the relative RGB separation of a surface's rim, with zero disabling the additional filter passes.
 * @param style - Computed surface style containing the optional `--bx-refraction-dispersion` value.
 * @returns A multiplier from zero to 0.4. Omitted or malformed values default to 0.26.
 */
export const readRefractionDispersion = (style: CSSStyleDeclaration): number =>
  finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-dispersion')), 0, MAX_REFRACTION_DISPERSION, DEFAULT_REFRACTION_DISPERSION);

/**
 * Resolve how much of the optical depth is curved, leaving the rest flat.
 * @param style - Computed surface style containing `--bx-refraction-band`.
 * @returns A fraction from 0.1 to 1. Omitted or malformed values use the shared rim profile.
 */
export const readRefractionBand = (style: CSSStyleDeclaration): number =>
  finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-band') || style.getPropertyValue('--bx-refraction-default-band')), 0.1, 1, REFR_BAND);

/**
 * Resolve optical depth independently of the surface silhouette.
 * @param style - Computed style with an optional unitless `--bx-refraction-depth-scale` and a `--bx-refraction-min-depth` in pixels.
 * @param radius - Physical corner radius in CSS pixels; the multiplier is clamped between 0.25 and four.
 * @param short - Local shorter surface dimension; defaults to zero for callers that supply only corner geometry.
 * @returns Optical radius in CSS pixels, subsequently fitted independently to half of each surface dimension.
 */
export const readRefractionDepth = (style: CSSStyleDeclaration, radius: number, short = 0): number =>
  Math.max(
    style.getPropertyValue('--bx-refraction-min-depth').trim()
      ? finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-min-depth')), 0, 64, 0)
      : Math.min(
          64,
          Math.max(
            finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-default-min-depth')), 0, 64, 0),
            short * finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-default-depth-fraction')), 0, 0.5, 0)
          )
        ),
    radius *
      finiteClamp(
        parseFloat(style.getPropertyValue('--bx-refraction-depth-scale') || style.getPropertyValue('--bx-refraction-default-depth-scale')),
        0.25,
        4,
        1
      )
  );

/**
 * Detect an optical ancestor within the same painted layer. Opaque containers do not suppress refraction, and a top-layer popup starts a new backdrop.
 * @param host - Surface whose enclosing optical material is inspected.
 * @returns Whether this surface would add a nested refraction pass within an existing glass material.
 */
export function hasGlassAncestor(host: HTMLElement): boolean {
  for (let ancestor: HTMLElement | null = host; ancestor; ancestor = ancestor.parentElement) {
    if (ancestor !== host && ancestor.hasAttribute('data-bx-material')) return ancestor.getAttribute('data-bx-material') === 'glass';

    if (ancestor.matches(':popover-open, dialog[open], .cdk-overlay-pane')) return false;
  }

  return false;
}
