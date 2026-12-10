import { Color } from '@filip.mazev/blocks/core';

import { TabColor, TabsVariant } from '@primitives/types/tabs.types';

export const DEFAULT_TABS_VARIANT: TabsVariant = 'segmented';
export const DEFAULT_TABS_LABEL = 'Tabs';
export const TAB_NAVIGATION_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'Home', 'End']);
export const DEFAULT_TAB_COLOR: TabColor = 'primary';
export const TAB_EMISSION_OPACITY = 0.15;
export const TAB_COLOR_TOKENS: Readonly<Record<TabColor, Color>> = {
  primary: 'primary',
  accent: 'accent',
  success: 'text-success',
  danger: 'text-danger',
  info: 'text-info',
  warn: 'text-warn',
  grayscale: 'text-primary'
};

/** Remaining spring travel in CSS pixels over which the optical layer fades. */
export const TAB_LENS_FADE_DISTANCE = 18;
/** Maximum press expansion as a fraction of the tab's height. */
export const TAB_LENS_EXPANSION = 0.58;
/** Normalized pressure or travel at which the lens hands off to the resting surface. */
export const TAB_LENS_SETTLE_THRESHOLD = 0.025;

/** Internal gesture tuning; distances are CSS pixels and velocity is pixels per second. */
export const TAB_DRAG = {
  threshold: 6,
  holdDelay: 200,
  releaseSlop: 44,
  edgeSize: 32,
  scrollSpeed: 480
} as const;
