import { InjectionToken } from '@angular/core';

import type { BottomDrawerMotionObserver } from '@primitives/types/bottom-drawer.types';

/** Optional owner paint hook for coordinating a shared drawer with an independently hosted backdrop. */
export const BX_BOTTOM_DRAWER_MOTION: InjectionToken<BottomDrawerMotionObserver> = new InjectionToken<BottomDrawerMotionObserver>('BX_BOTTOM_DRAWER_MOTION');
