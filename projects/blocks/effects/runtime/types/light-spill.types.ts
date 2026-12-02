/** Controls whether and how an interactive surface illuminates nearby glass. */
export type GlassLightSpill = 'none' | 'neutral' | 'tinted' | 'color';

/** When an interaction light can reach another surface. */
export type InteractionLightSpill = 'hover' | 'press' | 'tintedHover' | 'tintedPress' | 'container' | 'color';
