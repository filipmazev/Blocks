import type { OpticalFieldImages, ReflectionMap, RefractionMap } from '@effects/runtime/types/refraction-maps.types';

export const REGION = 2;
export const DECODED_OPTICAL_MAPS = new WeakMap<ReflectionMap | RefractionMap, Map<string, Promise<OpticalFieldImages>>>();
export const REFLECTION_CACHE = new Map<string, ReflectionMap | null>();
export const REFRACTION_CACHE = new Map<string, RefractionMap>();

export const DEFAULT_REFRACTION_DISPERSION = 0.26;
export const MAX_REFRACTION_DISPERSION = 0.4;

/** Maximum change in SVG displacement scale per color channel, in CSS pixels. */
export const MAX_REFRACTION_DISPERSION_SPREAD = 4;

/** Inward coordinate ramps used to magnify the backdrop around a surface's center. */
export const REFRACTION_MAGNIFICATION_MAPS = {
  x: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="1"><defs><linearGradient id="r"><stop stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient></defs><rect width="256" height="1" fill="url(#r)"/></svg>')}`,
  y: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="256"><defs><linearGradient id="r" x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient></defs><rect width="1" height="256" fill="url(#r)"/></svg>')}`
} as const;
