import type { ResolvableText } from '@filip.mazev/blocks/core';
import type { IconName } from '@filip.mazev/blocks/icons';
import type { ToastPosition } from '@filip.mazev/blocks/toastr';
import type { ButtonIconPlacement } from '@forms/types/button-action.types';

/** Optional success notification shared by copy and confirm button configurations. */
export interface IButtonFeedbackConfig {
  /** Translated notification content. Defaults to Copied to clipboard or Confirmed for the active type. */
  content?: ResolvableText;
  /** Viewport location. Defaults to bottom-right. */
  position?: ToastPosition;
  /** Visible lifetime in milliseconds; defaults to 2400. Zero keeps the toast open until dismissed. */
  durationInMs?: number;
  /** Decorative Lucide glyph. Defaults to check. */
  icon?: IconName;
  /** Whether to display the glyph. Defaults to true. */
  showIcon?: boolean;
  /** Logical glyph placement. Defaults to start (left in LTR). */
  iconPlacement?: ButtonIconPlacement;
}
