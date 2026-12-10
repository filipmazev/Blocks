import type { IConfirmButtonConfig } from './iconfirm-button-config.interface';
import type { ICopyButtonConfig } from './icopy-button-config.interface';

/** Application defaults for button behaviors; per-button configuration takes precedence. */
export interface IButtonDefaults {
  /** Optional shared clipboard appearance, timing and notification settings. */
  copy?: ICopyButtonConfig;
  /** Optional shared confirmation appearance, timing and notification settings. */
  confirm?: IConfirmButtonConfig;
}
