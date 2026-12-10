import { diffuseReach, diffuseSamplesPerEdge } from '@effects/runtime/constants/ambient.constants';

/**
 * Integrate a source's visible rectangular footprint through the panel's diffuse distance kernel.
 * @param receiver - Receiving panel bounds in viewport CSS pixels.
 * @param source - Candidate source bounds in the same coordinate system.
 * @param edge - Receiving edge, clockwise from top (0) through left (3).
 * @param fraction - Sample position along the edge, from zero to one.
 * @returns Bounded coverage weighted by distance; zero outside the reception range.
 */
export function diffuseReceptionWeight(receiver: DOMRect, source: DOMRect, edge: number, fraction: number): number {
  const horizontal = edge % 2 === 0;
  const length = horizontal ? receiver.width : receiver.height;
  const center = (horizontal ? receiver.left : receiver.top) + length * fraction;
  const halfSegment = length / diffuseSamplesPerEdge / 2;
  const coverage =
    Math.max(
      0,
      Math.min(center + halfSegment, horizontal ? source.right : source.bottom) - Math.max(center - halfSegment, horizontal ? source.left : source.top)
    ) / Math.max(1, halfSegment * 2);
  const near = [receiver.top - source.bottom, source.left - receiver.right, source.top - receiver.bottom, receiver.left - source.right][edge];
  const far = [receiver.top - source.top, source.right - receiver.right, source.bottom - receiver.bottom, receiver.left - source.left][edge];
  const remaining = (distance: number) => Math.pow(1 - Math.max(0, Math.min(diffuseReach, distance)) / diffuseReach, 3);

  return coverage * Math.max(0, remaining(near) - remaining(far));
}
