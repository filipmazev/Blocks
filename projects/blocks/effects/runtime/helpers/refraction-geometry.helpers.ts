import type { Corner } from '@effects/runtime/types/refraction-maps.types';

/**
 * Sample signed inward distance and outward normal in a corner's local square.
 * @param x - Horizontal distance from the square's outer edge in CSS pixels.
 * @param y - Vertical distance from the square's outer edge in CSS pixels.
 * @param radius - Physical circular corner radius, independently of optical depth.
 * @returns Inward distance followed by outward x/y normal components.
 */
export function cornerSample(x: number, y: number, radius: number): readonly [number, number, number] {
  const dx = Math.max(0, radius - x);
  const dy = Math.max(0, radius - y);
  const length = Math.hypot(dx, dy);

  if (dx > 0 && dy > 0) return [radius - length, -dx / length, -dy / length];

  return x < y ? [x, -1, 0] : [y, 0, -1];
}

/**
 * Read all circular corner radii in local CSS pixels, preserving square drawer corners.
 * @param host - Surface whose computed corner geometry is needed.
 * @returns A radius for each corner, clamped to the local shorter half-dimension.
 */
export function readCornerRadii(host: HTMLElement): Record<Corner, number> {
  const style = host.ownerDocument.defaultView?.getComputedStyle(host);
  const short = Math.min(host.offsetWidth, host.offsetHeight);
  const read = (property: string): number => {
    const raw = style?.getPropertyValue(property).split(' ')[0] ?? '0';
    const value = parseFloat(raw) || 0;

    return Math.max(0, Math.min(short / 2, raw.endsWith('%') ? (short * value) / 100 : value));
  };

  return {
    tl: read('border-top-left-radius'),
    tr: read('border-top-right-radius'),
    br: read('border-bottom-right-radius'),
    bl: read('border-bottom-left-radius')
  };
}
