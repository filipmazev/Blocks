/** Thresholds shared by standalone and service-presented bottom drawers. All properties are optional. */
export interface IBottomDrawerGestureConfig {
  /** Movement in CSS pixels before claiming a handle drag. Defaults to 4. */
  activationDistance?: number;
  /** Vertical/horizontal movement ratio needed to claim the gesture. Defaults to 1.2. */
  axisRatio?: number;
  /** Fraction of the distance to the next higher detent needed to expand. Defaults to 0.3. */
  expansionThreshold?: number;
  /** Fraction of the distance to the next lower detent needed to collapse. Defaults to 0.3. */
  collapseThreshold?: number;
  /** Fraction of the lowest detent height needed to dismiss. Defaults to 18% clamped to 24–96px and at most half the height. Explicit fractions override these bounds. */
  dismissalThreshold?: number;
  /** Projected downward fling speed in CSS pixels/second for dismissal from any detent. Defaults to 720. */
  dismissalVelocity?: number;
  /** Minimum release speed in CSS pixels/second for changing detents. Defaults to 480. */
  expansionVelocity?: number;
}
