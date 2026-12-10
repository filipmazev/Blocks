// Adapted from Nordify refraction (MIT). See effects/THIRD_PARTY_NOTICES.md.
import type { Corner, Edge, ReflectAvail, ReflectionMap, RefractionMap, SliceRect, Slot, V3 } from '@effects/runtime/types/refraction-maps.types';

import {
  CSTOPS,
  EYE_DIST,
  IOR,
  R0,
  REFL_BLUR,
  REFL_BLUR_PER_STEP,
  REFL_CURVE,
  REFL_FADE,
  REFL_FLOOR,
  REFL_INNER,
  REFL_REACH,
  REFL_REACH_MAX,
  REFR_BAND,
  REFR_DEPTH,
  REFR_HEAD,
  REFR_PEAK,
  REFR_RIM_ANGLE,
  REFR_TILT,
  RIM_SPAN,
  SIN_CRIT
} from '@effects/runtime/constants/refraction-maps.constants';

import { displacementTiles } from './displacement-tiles.helpers';
import { clamp255, encodePng } from './optical-png.helpers';
import { cornerSample } from './refraction-geometry.helpers';

/**
 * White with an alpha channel, for CSS masks (which only read alpha).
 *
 * @param w - Mask image width in pixels.
 * @param h - Mask image height in pixels.
 * @param alpha - Callback returning normalized 0–1 opacity for each integer pixel coordinate.
 */
export const maskPng = (w: number, h: number, alpha: (x: number, y: number) => number) => {
  const px = new Uint8Array(w * h * 2);

  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      px[(y * w + x) * 2] = 255;
      px[(y * w + x) * 2 + 1] = clamp255(alpha(x, y) * 255);
    }

  return encodePng(w, h, 2, px);
};

/**
 * Build a corner-keyed image record by evaluating the supplied tile factory for each corner.
 *
 * @param tile - Factory returning an image data URL for a corner key.
 */
export const perCorner = (tile: (key: Corner) => string) => ({ tl: tile('tl'), tr: tile('tr'), br: tile('br'), bl: tile('bl') });

/**
 * Where a tile sits in a `w` x `h` box, offset by `ox`/`oy`. The radius is
 * clamped to the box, so a map baked for a larger shape can be laid into any
 * smaller one. Degenerate tiles get 0.01px: a filter primitive with a zero
 * subregion is disabled, and engines disagree on what it then outputs.
 *
 * @param slot - Edge or corner slot whose filter rectangle is requested.
 * @param w - Target surface width in CSS pixels.
 * @param h - Target surface height in CSS pixels.
 * @param r - Corner radius in CSS pixels, clamped to fit the target.
 * @param reach - Desired inward reach of edge tiles in CSS pixels.
 * @param ox - Horizontal CSS-pixel offset of the tile set. Defaults to `0`.
 * @param oy - Vertical CSS-pixel offset of the tile set. Defaults to `0`.
 * @param independentAxes - Fit optical depth independently on each axis; defaults to false for physical corner geometry.
 */
export function sliceRect(slot: Slot, w: number, h: number, r: number, reach: number, ox = 0, oy = 0, independentAxes = false): SliceRect {
  const rx = Math.max(0.01, Math.min(r, w / 2, independentAxes ? Infinity : h / 2));
  const ry = Math.max(0.01, Math.min(r, h / 2, independentAxes ? Infinity : w / 2));

  const mid = Math.max(0.01, w - 2 * rx);
  const col = Math.max(0.01, h - 2 * ry);
  const dx = Math.max(0.01, Math.min(reach, w / 2, independentAxes ? Infinity : h / 2));
  const dy = Math.max(0.01, Math.min(reach, h / 2, independentAxes ? Infinity : w / 2));
  const rect = (x: number, y: number, sw: number, sh: number) => ({
    x: x + ox,
    y: y + oy,
    w: Math.max(0.01, sw),
    h: Math.max(0.01, sh)
  });

  switch (slot) {
    case 'tl':
      return rect(0, 0, rx, ry);
    case 'tr':
      return rect(w - rx, 0, rx, ry);
    case 'br':
      return rect(w - rx, h - ry, rx, ry);
    case 'bl':
      return rect(0, h - ry, rx, ry);
    case 'top':
      return rect(rx, 0, mid, dy);
    case 'bottom':
      return rect(rx, h - dy, mid, dy);
    case 'left':
      return rect(0, ry, dx, col);
    case 'right':
      return rect(w - dx, ry, dx, col);
  }
}

/**
 * Compute the inward sample displacement through a flat pane with a curved rim.
 *
 * @param q - Normalized radial coordinate: zero at the inner center and one at the outer rim.
 * @param band - Fraction of the optical depth covered by the curved profile. Defaults to the shared rim profile.
 */
export const refrProfile = (q: number, band = REFR_BAND) => {
  const t = Math.max(0, Math.min(1, (q - (1 - band)) / band));
  const normalAngle = REFR_RIM_ANGLE * smootherstep(t);
  const rayAngle = Math.asin(Math.sin(normalAngle) / IOR);

  return REFR_DEPTH * Math.tan(normalAngle - rayAngle);
};

/**
 * `k3` for adding the tilt in this box. Zero on a circle (no straight run).
 *
 * @param radius - Reference corner patch radius in CSS pixels.
 * @param w - Current surface width in CSS pixels.
 * @param h - Current surface height in CSS pixels.
 */
export const tiltGain = (radius: number, w: number, h: number) => {
  const r = Math.max(0.01, Math.min(radius, w / 2, h / 2));
  const straight = Math.max(0, Math.min(1, (w / 2 - r) / r));

  return (REFR_TILT * straight) / REFR_HEAD;
};

/**
 * feDisplacementMap `scale` in CSS px for the box the map is laid into.
 *
 * @param map - Refraction map with reference radius and gain.
 * @param w - Current surface width in CSS pixels.
 * @param h - Current surface height in CSS pixels.
 */
export const refractionScale = (map: RefractionMap, w: number, h: number) => 2 * map.gain * Math.max(0.01, Math.min(map.slice.r, w / 2, h / 2));

/**
 * Build refraction, tilt, and corner-displacement tiles for a rounded surface.
 *
 * @param short - Shorter surface dimension in CSS pixels.
 * @param radius - Optical depth in CSS pixels.
 * @param band - Fraction of the optical depth covered by the curved profile.
 * @param corners - Physical radius of each corner.
 * @param tilt - Geometry-dependent horizontal tilt gain.
 */
export function buildRefraction(short: number, radius: number, band: number, corners: Record<Corner, number>, tilt: number): RefractionMap {
  const depth = Math.max(0.01, Math.min(radius, short / 2));
  const patchRadius = Math.max(depth, ...Object.values(corners));
  const slice = displacementTiles(patchRadius, corners, tilt > 0, (distance, nx, ny, direction) => {
    const magnitude = refrProfile(1 - Math.max(0, distance) / depth, band) / REFR_PEAK;

    return [magnitude * (tilt * direction - nx / REFR_HEAD), (-magnitude * ny) / REFR_HEAD];
  });

  return { slice, gain: (REFR_PEAK * REFR_HEAD * depth) / patchRadius };
}

/**
 * Return the scalar dot product of two three-dimensional vectors.
 *
 * @param a - First three-component vector.
 * @param b - Second three-component vector.
 */
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/**
 * Return a normalized three-dimensional vector, preserving the zero vector without division by zero.
 *
 * @param a - Three-component vector to normalize.
 */
export const norm3 = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;

  return [a[0] / l, a[1] / l, a[2] / l];
};

/**
 * Snell's law; null means total internal reflection.
 *
 * @param i - Incident unit direction vector.
 * @param n - Unit normal vector at the refracting surface.
 * @param eta - Ratio of refractive indices used by Snell's law.
 */
export const refract3 = (i: V3, n: V3, eta: number): V3 | null => {
  const cosi = -dot3(i, n);
  const k = 1 - eta * eta * (1 - cosi * cosi);

  if (k < 0) return null;

  const f = eta * cosi - Math.sqrt(k);

  return [eta * i[0] + f * n[0], eta * i[1] + f * n[1], eta * i[2] + f * n[2]];
};

/**
 * Apply clamped quintic interpolation with zero first/second derivatives at its endpoints.
 *
 * @param t - Input interpolation progress, clamped to the 0–1 interval.
 */
export const smootherstep = (t: number) => {
  const c = Math.min(1, Math.max(0, t));

  return c * c * c * (c * (c * 6 - 15) + 10);
};

/**
 * Map a corner-gradient sample index to its eased normalized radial coordinate.
 *
 * @param i - Corner-gradient sample index on the configured CSTOPS scale.
 */
export const cornerAt = (i: number) => 1 - Math.pow(1 - i / CSTOPS, 1.7);

/**
 * Calculate SVG reflection displacement strength for a map fitted to a surface.
 *
 * @param map - Reflection map containing its reference radius and displacement scale.
 * @param w - Current surface width in CSS pixels.
 * @param h - Current surface height in CSS pixels.
 */
export const reflectionScale = (map: ReflectionMap, w: number, h: number) => (map.scale / map.slice.r) * Math.max(0.01, Math.min(map.slice.r, w / 2, h / 2));

/**
 * Overhang per side for a given free space: the reach, but never past the
 * viewport. Two spaces with the same overhang give the same map.
 *
 * @param short - Shorter surface dimension in CSS pixels.
 * @param avail - Available top, right, bottom, and left overhang in CSS pixels.
 */
export const reflectionPad = (short: number, avail: ReflectAvail): ReflectAvail => {
  const L = Math.min(REFL_REACH * short, REFL_REACH_MAX);
  const cap = (a: number) => Math.max(0, Math.floor(Math.min(L, a)));

  return [cap(avail[0]), cap(avail[1]), cap(avail[2]), cap(avail[3])];
};

/**
 * Build reflected-rim displacement and mask tiles, returning null when available overhang is insufficient.
 *
 * @param width - Surface width in CSS pixels.
 * @param height - Surface height in CSS pixels.
 * @param radius - Surface corner radius in CSS pixels.
 * @param rim - Rim thickness used to derive reflection bands, in CSS pixels.
 * @param strength - Requested reflection displacement strength.
 * @param avail - Available top, right, bottom, and left reflection overhang in CSS pixels.
 * @param depth - Optical depth independent of physical radius; defaults to the radius.
 * @param corners - Optional individual physical corner radii; omission uses the radius for all corners.
 */
export function buildReflection(
  width: number,
  height: number,
  radius: number,
  rim: number,
  strength: number,
  avail: ReflectAvail,
  depth = radius,
  corners?: Record<Corner, number>
): ReflectionMap | null {
  const w = Math.max(1, Math.round(width));
  const h = Math.max(1, Math.round(height));
  const long = Math.max(w, h);
  const short = Math.min(w, h);
  const R = Math.max(0.01, Math.min(Math.max(radius, depth), w / 2, h / 2));
  const radii = corners ?? { tl: radius, tr: radius, br: radius, bl: radius };

  // Overhang: as far as the edge reaches, but never past the viewport --
  // there is no backdrop out there. Short on room, that side is compressed.
  const L = Math.min(REFL_REACH * short, REFL_REACH_MAX);
  const pad = reflectionPad(short, avail);

  if (Math.max(...pad) < 2) return null;

  const [kT, kR, kB, kL] = pad.map((p) => Math.max(0, Math.min(1, p / L)));

  const band = Math.min(Math.max(13 * rim, short * 0.22), short * 0.45);
  const ring = Math.min(band * RIM_SPAN, short / 2 - 1);
  // The reflection field becomes neutral beyond R. Fade to zero before that
  // boundary so the mask never exposes its discontinuity as an inner rail.
  const fadeEnd = Math.min(ring, short * REFL_FADE, R);
  const eyeZ = EYE_DIST * long;

  const tanT = Math.tan(REFL_CURVE);
  const reachAt = (D: number) => {
    const u = Math.min(1, Math.max(0, D / ring));

    return REFL_CURVE > 1e-4 ? Math.atan(u * tanT) / REFL_CURVE : u;
  };

  const peak = Math.max(1e-6, L / R);

  /** Fresnel + total internal reflection at a point; `D` is depth inwards. */
  const weight = (ex: number, ey: number, gx: number, gy: number, D: number) => {
    const sN = Math.min(1, D / band);
    const c = 1 - sN;
    const slope = sN >= 1 ? 0 : c / Math.max(0.025, Math.sqrt(1 - c * c));
    const n = norm3([gx * slope, gy * slope, 1]);
    const v = norm3([w / 2 - ex, h / 2 - ey, eyeZ]);
    const cosT = Math.min(1, Math.max(0, dot3(n, v)));
    const fres = R0 + (1 - R0) * Math.pow(1 - cosT, 5);

    let tir = 1;

    const into = refract3([-v[0], -v[1], -v[2]], n, 1 / IOR);

    if (into) tir = Math.min(1, Math.max(0, (Math.hypot(into[0], into[1]) - SIN_CRIT * 0.94) / (SIN_CRIT * 0.12)));

    // Continuous falloff avoids a hard inner rail at the old rim cutoff.
    const inner = REFL_INNER * (1 - smootherstep(Math.max(0, D) / Math.max(0.01, fadeEnd)));

    return Math.min(1, Math.max(REFL_FLOOR, fres + (1 - fres) * tir) * strength * inner);
  };

  // Mask tiles must cover the entire optical band, not just the painted corner
  // radius; otherwise perpendicular edge strips overlap inside square seams.
  const maskReach = Math.max(2, Math.ceil(fadeEnd));
  const maskRadius = Math.max(R, maskReach);

  const edgeDefs = {
    top: { gx: 0, gy: -1, at: (D: number) => [w / 2, D] as const },
    bottom: { gx: 0, gy: 1, at: (D: number) => [w / 2, h - D] as const },
    left: { gx: -1, gy: 0, at: (D: number) => [D, h / 2] as const },
    right: { gx: 1, gy: 0, at: (D: number) => [w - D, h / 2] as const }
  };

  // Raster alpha belongs inside the optical filter, so reflection and refraction
  // sample the same backdrop instead of compositing two independent captures.
  const maskEdge = (key: Edge) => {
    const def = edgeDefs[key];
    const flip = key === 'bottom' || key === 'right';
    const vertical = key === 'top' || key === 'bottom';
    const n = Math.max(8, Math.min(128, Math.ceil(maskReach * 2)));

    return maskPng(vertical ? 1 : n, vertical ? n : 1, (x, y) => {
      const f = ((flip ? n - 1 - (vertical ? y : x) : vertical ? y : x) + 0.5) / n;
      const depth = f * maskReach;
      const [ex, ey] = def.at(depth);

      return weight(ex, ey, def.gx, def.gy, depth);
    });
  };

  const maskCorner = (key: Corner) => {
    const flipX = key === 'tr' || key === 'br';
    const flipY = key === 'bl' || key === 'br';
    const n = Math.max(8, Math.min(128, Math.ceil(maskRadius * 2)));

    return maskPng(n, n, (px, py) => {
      const x = (((flipX ? n - 1 - px : px) + 0.5) / n) * maskRadius;
      const y = (((flipY ? n - 1 - py : py) + 0.5) / n) * maskRadius;
      const [depth, gx, gy] = cornerSample(x, y, radii[key]);

      if (depth < 0) return 0;

      return weight(flipX ? w - x : x, flipY ? h - y : y, flipX ? -gx : gx, flipY ? -gy : gy, depth);
    });
  };

  const slice = displacementTiles(R, radii, false, (distance, nx, ny) => {
    const reach = reachAt(Math.max(0, distance));

    return [nx * (nx < 0 ? kL : kR) * reach, ny * (ny < 0 ? kT : kB) * reach];
  });

  return {
    slice,
    mask: {
      r: maskRadius,
      reach: maskReach,
      img: {
        ...perCorner(maskCorner),
        top: maskEdge('top'),
        right: maskEdge('right'),
        bottom: maskEdge('bottom'),
        left: maskEdge('left')
      }
    },
    pad,
    scale: 2 * peak * R,
    blur: Math.max(REFL_BLUR, ((2 * peak * R) / 255) * REFL_BLUR_PER_STEP)
  };
}
