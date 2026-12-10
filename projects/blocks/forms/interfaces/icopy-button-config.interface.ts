import type { ResolvableText } from '@filip.mazev/blocks/core';

import type { IButtonActionConfig } from './ibutton-action-config.interface';

/** Complete clipboard button configuration; the text is written only on explicit activation. */
export interface ICopyButtonConfig extends IButtonActionConfig {
  /** Clipboard text or a synchronous value provider evaluated on activation. Defaults to an empty string. Values are never translated or included in events. */
  text?: string | (() => string);
  /** Translated failure announcement. Defaults to Copy failed. The action remains available for retry. */
  errorLabel?: ResolvableText;
}
