/**
 * Map normalized hold time to progress with a broad bell-shaped velocity, keeping both endpoints at rest without a long initial pause.
 * @param fraction - Elapsed fraction, clamped to zero through one; nonfinite values behave as zero.
 * @returns Continuous progress from zero to one.
 */
export function buttonHoldProgress(fraction: number): number {
  const time = Number.isFinite(fraction) ? Math.max(0, Math.min(1, fraction)) : 0;
  const position = 2 * time - 1;

  return (Math.asin(position) + position * Math.sqrt(Math.max(0, 1 - position * position)) + Math.PI / 2) / Math.PI;
}

/**
 * Resolve the matching broad bell velocity so cancellation can hand its current momentum to the shared spring.
 * @param fraction - Elapsed fraction, clamped to zero through one; nonfinite values behave as zero.
 * @returns Progress per unit normalized time, with zero speed at either endpoint.
 */
export function buttonHoldVelocity(fraction: number): number {
  const time = Number.isFinite(fraction) ? Math.max(0, Math.min(1, fraction)) : 0;

  return (8 * Math.sqrt(time * (1 - time))) / Math.PI;
}
