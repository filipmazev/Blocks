import type { IBottomDrawerGestureConfig } from '@primitives/interfaces/ibottom-drawer-gesture-config.interface';

import { BOTTOM_DRAWER_DISMISS_DISTANCE, BOTTOM_DRAWER_DISMISS_VELOCITY } from '@primitives/constants/bottom-drawer.constants';

/**
 * Resolve a discrete resting height from recent signed velocity and bounded projection. Dismissal remains the owner's guarded decision.
 * @param heights - Sorted positive resting heights in CSS pixels.
 * @param origin - Committed resting height at gesture start.
 * @param height - Current visible height in CSS pixels; may fall below the first detent during dismissal.
 * @param velocity - Recent upward velocity in CSS pixels/second; a stationary pause supplies zero.
 * @param config - Optional normalized gesture thresholds; omitted members use library defaults.
 * @param canDismiss - Whether this gesture may request dismissal. Defaults to true.
 * @param acceleration - Recent downward acceleration in CSS pixels per second squared, default zero.
 * @returns Target height, or zero to request guarded dismissal.
 */
export function resolveDrawerRelease(
  heights: readonly number[],
  origin: number,
  height: number,
  velocity: number,
  config: IBottomDrawerGestureConfig = {},
  canDismiss: boolean = true,
  acceleration: number = 0
): number {
  const lowest = heights[0] ?? origin;
  const highest = heights.at(-1) ?? origin;
  const projected = Math.max(0, Math.min(highest, height + Math.max(-origin, Math.min(origin, velocity * 0.18))));
  const distance =
    config.dismissalThreshold === undefined
      ? Math.min(BOTTOM_DRAWER_DISMISS_DISTANCE, lowest * 0.5, Math.max(24, lowest * 0.18))
      : lowest * config.dismissalThreshold;
  const downward = Math.max(0, -velocity);
  // Extrapolate only the next 40ms of a speeding-up flick. A pause or reversal clears the boost.
  const fling = downward + Math.min(downward * 0.35, Math.max(0, acceleration) * 0.04);
  const passedLowest = height < lowest && lowest - projected >= distance;

  if (canDismiss && velocity <= 0 && (passedLowest || (downward > 0 && fling >= (config.dismissalVelocity ?? BOTTOM_DRAWER_DISMISS_VELOCITY)))) return 0;

  const direction = velocity === 0 ? Math.sign(height - origin) : Math.sign(velocity);
  const next = direction > 0 ? heights.find((value) => value > origin + 1) : [...heights].reverse().find((value) => value < origin - 1);

  if (next === undefined) return origin;

  const threshold = direction > 0 ? (config.expansionThreshold ?? 0.3) : (config.collapseThreshold ?? 0.3);
  const traveled = direction * (projected - origin);

  return traveled >= Math.abs(next - origin) * threshold || direction * velocity >= (config.expansionVelocity ?? 480) ? next : origin;
}
