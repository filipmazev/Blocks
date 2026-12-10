/** Bounded deformation of the hold material; labels and hit areas retain their original geometry. */
export const BUTTON_HOLD_MOTION = {
  inlineStretch: 0.025,
  blockCompression: 0.08,
  peakPressure: 1.1,
  maxFillVelocity: 4,
  lensOpacity: 1,
  lensVisibilityThreshold: 0.025
} as const;
