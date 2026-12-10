import { InjectionToken } from '@angular/core';

import type { IButtonDefaults } from '@forms/interfaces/ibutton-defaults.interface';

/** Optional application button defaults; explicit instance configuration wins. */
export const BX_BUTTON_DEFAULTS = new InjectionToken<IButtonDefaults>('BX_BUTTON_DEFAULTS', { providedIn: 'root', factory: () => ({}) });
