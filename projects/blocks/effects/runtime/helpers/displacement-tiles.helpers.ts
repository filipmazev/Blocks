import type { Corner, Edge, Tiles } from '@effects/runtime/types/refraction-maps.types';

import { CORNER_TEX, LINE_TEX } from '@effects/runtime/constants/refraction-maps.constants';

import { clamp255, encodePng } from './optical-png.helpers';
import { cornerSample } from './refraction-geometry.helpers';

/**
 * Bake a surface's displacement vectors into eight reusable grayscale and alpha tiles.
 * @param radius - Size of the square corner patches in local CSS pixels.
 * @param corners - Physical radii at each corner, including square corners.
 * @param tilt - Whether horizontal edges also vary along their straight run.
 * @param sample - Resolve signed x/y displacement from inward distance, outward normal and the horizontal tilt direction.
 * @returns A field with horizontal displacement in grayscale and vertical displacement in the upper half of the alpha range.
 */
export function displacementTiles(
  radius: number,
  corners: Record<Corner, number>,
  tilt: boolean,
  sample: (distance: number, nx: number, ny: number, direction: number) => readonly [number, number]
): Tiles {
  const size = Math.max(CORNER_TEX, Math.min(128, Math.ceil(radius * 2)));
  const tile = (width: number, height: number, vector: (u: number, v: number) => readonly [number, number], endpoints = false) => {
    const pixels = new Uint8Array(width * height * 2);

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const [dx, dy] = vector(endpoints ? x : (x + 0.5) / width, (y + 0.5) / height);
        const index = (y * width + x) * 2;

        pixels[index] = clamp255(128 + dx * 127.5);
        pixels[index + 1] = clamp255((255 + clamp255(128 + dy * 127.5)) / 2);
      }
    }

    return encodePng(width, height, 2, pixels);
  };

  const corner = (key: Corner) => {
    const right = key === 'tr' || key === 'br';
    const bottom = key === 'bl' || key === 'br';

    return tile(size, size, (u, v) => {
      const [distance, nx, ny] = cornerSample((right ? 1 - u : u) * radius, (bottom ? 1 - v : v) * radius, corners[key]);

      return sample(distance, right ? -nx : nx, bottom ? -ny : ny, right ? -1 : 1);
    });
  };

  const edge = (key: Edge) => {
    const horizontal = key === 'top' || key === 'bottom';
    const normal = key === 'top' || key === 'left' ? -1 : 1;
    const endpoints = horizontal && tilt;
    const along = endpoints ? 2 : 1;

    return tile(
      horizontal ? along : LINE_TEX,
      horizontal ? LINE_TEX : 1,
      (u, v) => {
        const across = horizontal ? v : u;
        const distance = (normal < 0 ? across : 1 - across) * radius;

        return sample(distance, horizontal ? 0 : normal, horizontal ? normal : 0, horizontal ? 1 - 2 * u : -normal);
      },
      endpoints
    );
  };

  return {
    r: radius,
    reach: radius,
    interpolateTilt: tilt,
    img: {
      tl: corner('tl'),
      tr: corner('tr'),
      br: corner('br'),
      bl: corner('bl'),
      top: edge('top'),
      right: edge('right'),
      bottom: edge('bottom'),
      left: edge('left')
    }
  };
}
