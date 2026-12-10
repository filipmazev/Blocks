import type { Tiles } from '@effects/runtime/types/refraction-maps.types';

import { REGION } from '@effects/runtime/constants/refraction.constants';
import { SLOTS } from '@effects/runtime/constants/refraction-maps.constants';

import { sliceRect } from './refraction-maps.helpers';

/**
 * Assemble immutable grayscale tiles into a single image at the surface's local geometry.
 * @param tiles - Cached optical radii and edge reach used to fit the nine-slice.
 * @param width - Local border-box width in CSS pixels.
 * @param height - Local border-box height in CSS pixels.
 * @param displacement - Fill uncovered pixels with neutral displacement. Reflection masks leave these pixels transparent.
 * @returns A self-contained image URL suitable for SVG feImage.
 */
export function opticalFieldImage(tiles: Tiles, width: number, height: number, displacement: boolean): string {
  const parts: string[] = [];

  if (displacement) {
    // Packed tiles carry meaningful alpha. Paint neutral gray only in the gutter and untiled center.
    const radius = Math.min(tiles.r, width / 2, height / 2);

    parts.push(
      `<g fill="#808080" fill-opacity="${192 / 255}"><path fill-rule="evenodd" d="M0 0h${width + 2 * REGION}v${height + 2 * REGION}H0z M${REGION} ${REGION}h${width}v${height}h-${width}z"/>`,
      `<rect x="${REGION + radius}" y="${REGION + radius}" width="${width - 2 * radius}" height="${height - 2 * radius}"/></g>`
    );
  }

  for (const slot of SLOTS) {
    const source = tiles.img[slot];

    if (!source) continue;

    const rect = sliceRect(slot, width, height, tiles.r, tiles.reach, REGION, REGION);

    if (tiles.interpolateTilt && (slot === 'top' || slot === 'bottom')) {
      // Map the centers of the two endpoint texels to the ends of the edge. Their alpha is constant along each row.
      parts.push(
        `<svg x="${rect.x}" y="${rect.y}" width="${rect.w}" height="${rect.h}" viewBox=".5 0 1 1" preserveAspectRatio="none"><image width="2" height="1" preserveAspectRatio="none" xlink:href="${source}"/></svg>`
      );

      continue;
    }

    parts.push(`<image x="${rect.x}" y="${rect.y}" width="${rect.w}" height="${rect.h}" preserveAspectRatio="none" xlink:href="${source}"/>`);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width + REGION * 2}" height="${height + REGION * 2}">${parts.join('')}</svg>`;

  return 'data:image/svg+xml;base64,' + btoa(svg);
}
