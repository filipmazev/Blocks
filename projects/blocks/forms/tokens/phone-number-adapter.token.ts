import { InjectionToken } from '@angular/core';

import { IPhoneNumberAdapter } from '@forms/interfaces/iphone-number-adapter.interface';

/** Optional application-wide telephone adapter; instance adapters take precedence over this token and the international-only default. */
export const BX_PHONE_NUMBER_ADAPTER: InjectionToken<IPhoneNumberAdapter> = new InjectionToken<IPhoneNumberAdapter>('BX_PHONE_NUMBER_ADAPTER');
