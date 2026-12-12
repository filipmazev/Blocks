import type { IBorderConfig } from '@filip.mazev/blocks/core';
import type { GlassinessMode } from '@filip.mazev/blocks/effects/runtime';

/** Presentation updates that preserve the mounted modal layout and its content. */
export interface IModalStylePatch {
  /** Change the mounted surface material without replacing content. Undefined retains the current mode; 'off' restores opaque presentation. */
  glassiness?: GlassinessMode;
  /** Merge token-based border overrides into the mounted surface. Undefined retains the current config; null clears all overrides. */
  border?: IBorderConfig | null;
  /** Show the built-in close action when dismissal is allowed. */
  showCloseButton?: boolean;
  /** Replace wrapper classes; null clears them. */
  wrapperClasses?: string | null;
  /** Replace inline wrapper styles; null clears them. */
  wrapperStyles?: string | null;
}
