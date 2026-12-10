import type { Signal } from '@angular/core';

import type { ButtonType } from '@forms/types/button-action.types';

import type { IConfirmButtonConfig } from './iconfirm-button-config.interface';
import type { ICopyButtonConfig } from './icopy-button-config.interface';

/** Internal reactive inputs supplied by Button to its action controller. */
export interface IButtonActionSource {
  /** Live behavior choice. */
  type: Signal<ButtonType>;
  /** Live instance clipboard configuration. */
  copy: Signal<ICopyButtonConfig | undefined>;
  /** Live instance confirmation configuration. */
  confirm: Signal<IConfirmButtonConfig | undefined>;
  /** Existing disabled or loading state, excluding action cooldown. */
  blocked: Signal<boolean>;
  /** Notifies the owner after a successful clipboard write. */
  copied(): void;
  /** Notifies the owner after a failed clipboard write. */
  copyFailed(): void;
  /** Notifies the owner when confirmation commits. */
  confirmed(): void;
}
