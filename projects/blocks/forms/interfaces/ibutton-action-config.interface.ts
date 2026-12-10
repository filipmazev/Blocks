import type { ResolvableText } from '@filip.mazev/blocks/core';
import type { IconName } from '@filip.mazev/blocks/icons';
import type { ButtonIconPlacement } from '@forms/types/button-action.types';

import type { IButtonFeedbackConfig } from './ibutton-feedback-config.interface';

/** Shared completion appearance for copy and confirm actions; all properties are optional. */
export interface IButtonActionConfig {
  /** Time in milliseconds to show the checkmark and block another activation. Defaults to 1600; zero permits immediate reuse. */
  resetAfterMs?: number;
  /** Idle Lucide glyph. Defaults to copy for copy buttons and shield-check for confirm buttons. */
  icon?: IconName;
  /** Completion glyph. Defaults to check. */
  successIcon?: IconName;
  /** Whether to reserve and display the action glyph in either state. Defaults to true. */
  showIcon?: boolean;
  /** Logical action glyph placement. Defaults to start (left in LTR). */
  iconPlacement?: ButtonIconPlacement;
  /** Optional translated visible label during completion/cooldown. Omitted values keep projected content; all configured labels reserve their maximum size. */
  successText?: ResolvableText;
  /** Translated completion announcement. Defaults to successText when supplied, otherwise Copied to clipboard or Confirmed. */
  successLabel?: ResolvableText;
  /** Optional toast. Defaults to false; true enables defaults, and an object customizes content, location and icon. */
  toast?: boolean | IButtonFeedbackConfig;
}
