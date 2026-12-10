import type { ResolvableText } from '@filip.mazev/blocks/core';

import type { IButtonActionConfig } from './ibutton-action-config.interface';

/** Complete confirmation button configuration, including optional hold-to-confirm interaction. */
export interface IConfirmButtonConfig extends IButtonActionConfig {
  /** Confirm automatically when the hold fill completes. Defaults to false. Click-only assistive technology can activate twice instead. */
  holdToConfirm?: boolean;
  /** Required hold duration in milliseconds. Defaults to 1000; zero confirms on the next animation frame. Negative values act as zero; nonfinite values use the default. */
  holdDurationMs?: number;
  /** Optional translated visible label while holding. Omitted values keep projected content. Width and height reserve the largest configured label. */
  holdingText?: ResolvableText;
  /** Translated instructions associated with the button. Defaults to Hold to confirm. */
  holdLabel?: ResolvableText;
  /** Translated instruction after the first click-only activation. Defaults to Activate again to confirm. */
  armedLabel?: ResolvableText;
}
