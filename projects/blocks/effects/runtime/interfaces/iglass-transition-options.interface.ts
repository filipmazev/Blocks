/**
 * Describes the glass transition options contract.
 */
export interface IGlassTransitionOptions {
  /** Whether motion should be reduced; omission follows the owning accessibility policy. Optional. */
  reducedMotion?: boolean;
  /** Closed material scale, clamped to 0.9–1. Defaults to 0.985, or a size-based scale for anchored glass. A value of 1 removes scale. */
  scale?: number;
  /** Pivot at the trigger or a viewport point in CSS pixels. Omission uses the center of the overlay's top or bottom edge. */
  anchor?: 'trigger' | readonly [clientX: number, clientY: number];
  /** Called on each motion paint; avoid synchronous layout writes here. */
  onUpdate?: () => void;
}
