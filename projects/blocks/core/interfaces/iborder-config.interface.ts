import type { BorderSides } from '@core/types/border.types';
import type { BorderStyleKey, BorderWidthKey, Color, RadiusKey } from '@core/types/tokens.types';

/**
 * Shared token-based overrides for a component's painted border and corners. Omitted members preserve its existing presentation.
 * @example
 * { "visible": true, "width": "2", "style": "solid", "color": "border-brand", "radius": "lg", "sides": "all" }
 */
export interface IBorderConfig {
  /** Optional unique physical edges to paint, in any order. Omission or 'all' selects all edges when visible is true; an empty array removes every edge. */
  sides?: BorderSides;
  /** Optional border visibility. False removes its width; true uses the shared border defaults unless overridden below. */
  visible?: boolean;
  /** Optional thickness from the generated border-width scale. Zero removes the border. */
  width?: BorderWidthKey;
  /** Optional line style from the generated border-style catalog. */
  style?: BorderStyleKey;
  /** Optional semantic or palette color token. Omission preserves component state colors, or uses border-default when visible is true. */
  color?: Color;
  /** Optional corner radius from the generated radius scale. None and pill keep exact, unsmoothed corners. */
  radius?: RadiusKey;
}
