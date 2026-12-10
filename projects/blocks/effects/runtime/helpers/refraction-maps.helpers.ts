// Adapted from Nordify refraction (MIT). See effects/THIRD_PARTY_NOTICES.md.
import type { Axis, Corner, Edge, ReflectAvail, ReflectionMap, RefractionMap, SliceRect, Slot, V3 } from '@effects/runtime/types/refraction-maps.types';

import {
  CORNER_TEX,
  CRC_TABLE,
  CSTOPS,
  EYE_DIST,
  IOR,
  LINE_TEX,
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

import { cornerSample } from './refraction-geometry.helpers';

/**
 * Round and clamp a sample to the unsigned 8-bit channel range.
 *
 * @param v - Channel sample to round and clamp between zero and 255.
 */
export const clamp255 = (v: number) => Math.max(0, Math.min(255, Math.round(v)));

/**
 * Compute the unsigned CRC-32 checksum used by PNG chunks.
 *
 * @param bytes - Bytes included in the checksum.
 */
export const crc32 = (bytes: Uint8Array) => {
  let c = ~0;

  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8);

  return ~c >>> 0;
};

/**
 * Encode a PNG chunk with its payload length, four-character type, data, and checksum.
 *
 * @param type - Four-character PNG chunk type.
 * @param data - Raw chunk payload bytes.
 */
export const chunk = (type: string, data: Uint8Array) => {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);

  view.setUint32(0, data.length);

  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);

  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));

  return out;
};

/**
 * `channels` 1 = grey, 2 = grey + alpha. A single stored block holds up to
 * 65535 bytes, which covers every tile built here.
 *
 * @param w - Image width in pixels.
 * @param h - Image height in pixels.
 * @param channels - One for grayscale or two for grayscale with alpha.
 * @param pixels - Row-major channel samples to encode.
 */
export function encodePng(w: number, h: number, channels: 1 | 2, pixels: Uint8Array) {
  const row = w * channels;
  const raw = new Uint8Array((row + 1) * h);

  for (let y = 0; y < h; y++) raw.set(pixels.subarray(y * row, (y + 1) * row), y * (row + 1) + 1);

  const len = raw.length;
  const z = new Uint8Array(len + 11);

  z.set([0x78, 0x01, 1, len & 255, len >>> 8, ~len & 255, (~len >>> 8) & 255]);
  z.set(raw, 7);

  let a = 1;
  let b = 0;

  for (let i = 0; i < len; i++) {
    a = (a + raw[i]) % 65521;
    b = (b + a) % 65521;
  }

  new DataView(z.buffer).setUint32(len + 7, ((b << 16) | a) >>> 0);

  const ihdr = new Uint8Array(13);
  const hv = new DataView(ihdr.buffer);

  hv.setUint32(0, w);
  hv.setUint32(4, h);
  ihdr[8] = 8;
  ihdr[9] = channels === 1 ? 0 : 4;

  let bin = '';

  for (const part of [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', z), chunk('IEND', new Uint8Array(0))])
    for (let i = 0; i < part.length; i++) bin += String.fromCharCode(part[i]);

  return 'data:image/png;base64,' + btoa(bin);
}

/**
 * Generate an 8-bit grayscale PNG data URL from a per-pixel sample callback.
 *
 * @param w - Image width in pixels.
 * @param h - Image height in pixels.
 * @param value - Callback returning the grayscale sample at each integer pixel coordinate.
 */
export const grayPng = (w: number, h: number, value: (x: number, y: number) => number) => {
  const px = new Uint8Array(w * h);

  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px[y * w + x] = clamp255(value(x, y));

  return encodePng(w, h, 1, px);
};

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

/* --- Tile helpers --------------------------------------------------------- */

/**
 * Generate a one-pixel-wide grayscale strip from a normalized displacement profile.
 *
 * @param vertical - Whether the profile varies vertically rather than horizontally.
 * @param value - Profile callback receiving a normalized 0–1 sample position and returning an 8-bit grayscale sample.
 */
export const lineTile = (vertical: boolean, value: (f: number) => number) =>
  vertical ? grayPng(1, LINE_TEX, (_, y) => value((y + 0.5) / LINE_TEX)) : grayPng(LINE_TEX, 1, (x) => value((x + 0.5) / LINE_TEX));

/**
 * Edge tiles reach as deep as the corners (R), so they shrink in step with
 * them when `sliceRect` clamps a tile into a smaller box.
 *
 * @param R - Reference radius of the cached corner tile in CSS pixels.
 * @param short - Shorter target surface dimension in CSS pixels.
 */
export const tileReach = (R: number, short: number) => Math.max(2, Math.min(Math.floor(short / 2), Math.ceil(R)));

/**
 * Arc centre of each corner, in tile coordinates.
 *
 * @param R - Reference corner radius in CSS pixels.
 */
export const cornerCenters = (R: number): Record<Corner, [number, number]> => ({
  tl: [R, R],
  tr: [0, R],
  br: [0, 0],
  bl: [R, 0]
});

/**
 * `value(q)`: q = 1 at the edge, 0 at depth R. Constant along the edge, so
 * the tile is one texel wide and stretched.
 *
 * @param dir - Surface edge whose inward orientation selects the profile direction.
 * @param reach - Depth of the edge tile in CSS pixels.
 * @param R - Reference corner radius in CSS pixels.
 * @param value - Profile callback receiving normalized rim depth and returning a grayscale sample.
 */
export const edgeTile = (dir: Edge, reach: number, R: number, value: (q: number) => number) => {
  const edgeAtZero = dir === 'top' || dir === 'left';

  return lineTile(dir === 'top' || dir === 'bottom', (f) => value(1 - ((edgeAtZero ? f : 1 - f) * reach) / R));
};

/**
 * Radial around the arc centre, `value(q)` with q = distance / R.
 *
 * @param key - Corner key selecting the radial arc center.
 * @param value - Profile callback receiving normalized radial distance and returning an 8-bit grayscale sample.
 */
export const cornerTile = (key: Corner, value: (q: number) => number) => {
  const [cx, cy] = cornerCenters(1)[key];

  return grayPng(CORNER_TEX, CORNER_TEX, (x, y) => value(Math.min(1, Math.hypot((x + 0.5) / CORNER_TEX - cx, (y + 0.5) / CORNER_TEX - cy))));
};

/**
 * Magnitude times direction for one axis of a corner, baked into one tile.
 * Doing this multiply inside the filter costs a feComposite plus two extra
 * feImage per corner and axis.
 *
 * @param key - Corner key whose displacement tile is built.
 * @param magnitude - Callback returning displacement magnitude on the normalized radial coordinate.
 * @param axis - Displacement axis, x or y.
 * @param direction - Callback returning the encoded displacement direction for an axis coordinate.
 * @param R - Reference corner radius in CSS pixels.
 */
export const productTile = (key: Corner, magnitude: (q: number) => number, axis: Axis, direction: (p: number) => number, R: number) => {
  const [cx, cy] = cornerCenters(1)[key];
  const v0 = direction(0);
  const v1 = direction(R);

  return grayPng(CORNER_TEX, CORNER_TEX, (x, y) => {
    const q = Math.min(1, Math.hypot((x + 0.5) / CORNER_TEX - cx, (y + 0.5) / CORNER_TEX - cy));
    const A = Math.max(0, Math.min(255, magnitude(q))) / 255;
    const f = ((axis === 'x' ? x : y) + 0.5) / CORNER_TEX;
    const D = Math.max(0, Math.min(255, v0 + (v1 - v0) * f)) / 255;

    return (0.5 + A * (D - 0.5)) * 255;
  });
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
 * @param map - Refraction map containing the reference radius.
 * @param w - Current surface width in CSS pixels.
 * @param h - Current surface height in CSS pixels.
 */
export const tiltGain = (map: RefractionMap, w: number, h: number) => {
  const r = Math.max(0.01, Math.min(map.slice.r, w / 2, h / 2));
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
 * @param radius - Requested surface corner radius in CSS pixels.
 * @param band - Optional fraction of the optical depth covered by the curved profile. Defaults to the shared rim profile.
 * @param corners - Optional physical radii for individual corners; omission uses the optical radius for every corner.
 */
export function buildRefraction(short: number, radius: number, band = REFR_BAND, corners?: Record<Corner, number>): RefractionMap {
  const depth = Math.max(0.01, Math.min(radius, short / 2));
  const radii = corners ?? { tl: depth, tr: depth, br: depth, bl: depth };
  const R = Math.max(depth, ...Object.values(radii));
  const reach = tileReach(R, short);
  const n = Math.max(CORNER_TEX, Math.min(128, Math.ceil(R * 2)));
  const profile = (distance: number) => refrProfile(1 - Math.max(0, distance) / depth, band);
  const edge = (dir: Edge) => {
    const normal = dir === 'left' || dir === 'top' ? -1 : 1;

    return edgeTile(dir, reach, R, (q) => 128 - ((normal * profile(R * (1 - q))) / (REFR_PEAK * REFR_HEAD)) * 127.5);
  };

  const corner = (key: Corner, value: (distance: number, nx: number, ny: number) => number) => {
    const flipX = key === 'tr' || key === 'br';
    const flipY = key === 'bl' || key === 'br';

    return grayPng(n, n, (px, py) => {
      const x = (((flipX ? n - 1 - px : px) + 0.5) / n) * R;
      const y = (((flipY ? n - 1 - py : py) + 0.5) / n) * R;
      const [distance, nx, ny] = cornerSample(x, y, radii[key]);

      return value(distance, flipX ? -nx : nx, flipY ? -ny : ny);
    });
  };

  const dir = (axis: Axis) => (key: Corner) =>
    corner(key, (distance, nx, ny) => 128 - (((axis === 'x' ? nx : ny) * profile(distance)) / (REFR_PEAK * REFR_HEAD)) * 127.5);
  const tilt = (sign: number) => (q: number) => 128 + (sign * profile(R * (1 - q)) * 127.5) / REFR_PEAK;

  return {
    slice: { r: R, reach, img: { top: edge('top'), right: edge('right'), bottom: edge('bottom'), left: edge('left') } },
    prod: { x: perCorner(dir('x')), y: perCorner(dir('y')) },
    tilt: {
      r: R,
      reach,
      img: {
        ...perCorner((key) => corner(key, (distance) => 128 + ((key === 'tl' || key === 'bl' ? 1 : -1) * profile(distance) * 127.5) / REFR_PEAK)),
        top: edgeTile('top', reach, R, tilt(1)),
        bottom: edgeTile('bottom', reach, R, tilt(1)),
        left: edgeTile('left', reach, R, tilt(1)),
        right: edgeTile('right', reach, R, tilt(-1))
      }
    },
    tiltRamp: lineTile(false, (f) => 255 * (1 - f)),
    gain: (REFR_PEAK * REFR_HEAD * depth) / R
  };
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

  const reflProfile = (q: number) => (L / R) * reachAt(R * (1 - q));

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

  // Same decomposition as the refraction, but pointing OUTWARDS, with each
  // side's compression baked into its tiles.
  const reach = tileReach(R, short);
  const kEdge = { top: kT, right: kR, bottom: kB, left: kL };
  const offEdge = (key: Edge) => {
    const sign = key === 'top' || key === 'left' ? -1 : 1;

    return edgeTile(key, reach, R, (q) => 128 + sign * ((kEdge[key] * reflProfile(q)) / peak) * 127.5);
  };

  const offDir = (axis: Axis) => (key: Corner) => {
    const flipX = key === 'tr' || key === 'br';
    const flipY = key === 'bl' || key === 'br';
    const k = axis === 'x' ? (flipX ? kR : kL) : flipY ? kB : kT;
    const n = Math.max(CORNER_TEX, Math.min(128, Math.ceil(R * 2)));

    return grayPng(n, n, (px, py) => {
      const x = (((flipX ? n - 1 - px : px) + 0.5) / n) * R;
      const y = (((flipY ? n - 1 - py : py) + 0.5) / n) * R;
      const [distance, nx, ny] = cornerSample(x, y, radii[key]);
      const normal = axis === 'x' ? nx * (flipX ? -1 : 1) : ny * (flipY ? -1 : 1);

      return 128 + normal * k * reachAt(Math.max(0, distance)) * 127.5;
    });
  };

  return {
    slice: { r: R, reach, img: { top: offEdge('top'), right: offEdge('right'), bottom: offEdge('bottom'), left: offEdge('left') } },
    prod: { x: perCorner(offDir('x')), y: perCorner(offDir('y')) },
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
