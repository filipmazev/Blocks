import type { GlassinessMode } from '@effects/runtime/types/refraction.types';
import type { ReflectAvail, ReflectionMap, RefractionMap } from '@effects/runtime/types/refraction-maps.types';

import { DEFAULT_REFRACTION_DISPERSION, MAX_REFRACTION_DISPERSION, REFLECTION_CACHE, REFRACTION_CACHE } from '@effects/runtime/constants/refraction.constants';
import { REFR_BAND } from '@effects/runtime/constants/refraction-maps.constants';

import { finiteClamp } from './dom.helpers';
import { buildReflection, buildRefraction, reflectionPad } from './refraction-maps.helpers';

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
 * Nine-slice maps describe equal circular corners. Preserve other shapes with the existing material.
 *
 * @param host - Surface element whose rendered dimensions are checked.
 * @param style - Computed style used to validate material geometry.
 */
export const hasRefractionGeometry = (host: HTMLElement, style: CSSStyleDeclaration): boolean => {
  const radius = style.borderTopLeftRadius;
  const axes = radius.split(' ');
  const uniform = ['border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius'].every(
    (property) => style.getPropertyValue(property) === radius
  );

  return uniform && axes.every((value) => value === axes[0]) && (!axes[0].endsWith('%') || host.offsetWidth === host.offsetHeight);
};

/**
 * Reuse or build a bounded cached refraction map for the requested surface geometry.
 *
 * @param short - Shorter surface dimension in CSS pixels.
 * @param radius - Requested corner radius in CSS pixels, clamped to fit the surface.
 * @param band - Optional curved fraction of the optical depth. Defaults to the shared rim profile.
 */
export const cachedRefraction = (short: number, radius: number, band = REFR_BAND): RefractionMap => {
  radius = Math.max(0.01, Math.min(radius, short / 2));

  const reach = Math.max(2, Math.min(Math.floor(short / 2), Math.ceil(radius)));
  const key = `${radius}|${reach}|${band}`;

  let map = REFRACTION_CACHE.get(key);

  if (!map) {
    map = buildRefraction(short, radius, band);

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
 * @returns The matching map, or null when the surface has insufficient reflection space.
 */
export function cachedReflection(width: number, height: number, radius: number, rim: number, strength: number, avail: ReflectAvail): ReflectionMap | null {
  const pad = reflectionPad(Math.min(width, height), avail);
  const key = `${width}|${height}|${radius}|${rim}|${strength}|${pad.join('|')}`;
  const cached = REFLECTION_CACHE.get(key);

  if (cached !== undefined) return cached;

  const map = buildReflection(width, height, radius, rim, strength, pad);
  const oldest = REFLECTION_CACHE.keys().next().value;

  if (REFLECTION_CACHE.size >= 24 && oldest !== undefined) REFLECTION_CACHE.delete(oldest);

  REFLECTION_CACHE.set(key, map);

  return map;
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
  finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-band')), 0.1, 1, REFR_BAND);

/**
 * Resolve optical depth independently of the surface silhouette.
 * @param style - Computed style with an optional unitless `--bx-refraction-depth-scale` and a `--bx-refraction-min-depth` in pixels.
 * @param radius - Physical corner radius in CSS pixels; the multiplier is clamped between 0.25 and four.
 * @returns Optical radius in CSS pixels, subsequently fitted independently to half of each surface dimension.
 */
export const readRefractionDepth = (style: CSSStyleDeclaration, radius: number): number =>
  Math.max(
    finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-min-depth')), 0, 64, 0),
    radius * finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-depth-scale')), 0.25, 4, 1)
  );
