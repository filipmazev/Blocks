/**
 * Describes the light contribution contract.
 */
export interface ILightContribution {
  /** Stable key used to match this contribution across updates. */
  key: string;
  /** Horizontal position of the face reflection as a percentage of the surface width. */
  x: number;
  /** Vertical position of the face reflection as a percentage of the surface height. */
  y: number;
  /** Horizontal position of the highlight on the rounded rim. Omission uses the face position. */
  rimX?: number;
  /** Vertical position of the highlight on the rounded rim. Omission uses the face position. */
  rimY?: number;
  /** CSS color or supported semantic color token used for this item. */
  color: string;
  /** Strength of the light contribution. */
  strength: number;
  /** Strength of the light contribution along the surface edge. */
  edgeStrength: number;
  /** Whether this contribution represents sampled environmental light. Optional. */
  ambient?: boolean;
  /** Spread of the illumination beyond its origin. Optional. */
  spread?: number;
  /** Falloff radius of the source in CSS pixels, used to size the soft body glow. Optional. */
  radius?: number;
}
