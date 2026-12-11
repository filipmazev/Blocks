import type { IBorderConfig } from '@filip.mazev/blocks/core';
import type { GlassinessMode, GlassQuality } from '@filip.mazev/blocks/effects/runtime';
import type { IModalRef } from '@filip.mazev/blocks/modal';

import { ResolvableText, ThemedColor } from '@filip.mazev/blocks/core';

import { ToastPosition } from '@toastr/types/toastr.types';

/** Toast presentation and lifetime. D is the application-owned data passed to the mounted toast component. */
export interface IToastConfig<D = unknown> {
  /** Optional shared border configuration. Omission preserves notification defaults. */
  border?: IBorderConfig;
  /** Optional glassiness policy; defaults to the global toast setting ('auto'). Respects application browser and accessibility policies. */
  glassiness?: GlassinessMode;
  /** Optional material quality; defaults to the global toast setting ('enhanced'). Application baseline still wins. */
  glassQuality?: GlassQuality;
  /** Optional initial component data; omitted when no payload is needed. Live content reads ToastRef.data(); patches shallow-merge plain objects. */
  data?: D;
  /** Optional screen placement; defaults to global settings (top-right). */
  position?: ToastPosition;
  /** Optional owning Blocks modal. The toast renders inside its dialog and closes with it. Omit for document-level notifications. */
  modal?: Pick<IModalRef<unknown, unknown>, 'modalContainerElement' | 'afterClosed'>;
  /** Optional wrapper class override; uses the default wrapper when absent. */
  wrapperClass?: string;
  /** Optional default backing; defaults to true. False suppresses the added glassiness enhancement. */
  hasDefaultBackground?: boolean;
  /** Optional lifetime in milliseconds; defaults to global settings (5000). */
  durationInMs?: number;
  /** Optional swipe dismissal; defaults to global settings (true). */
  swipeToDismiss?: boolean;
  /** Optional animation preference; defaults to true and never overrides reduced motion. */
  animate?: boolean;

  /** Optional translatable close-action name; defaults to 'Close toast'. */
  closeLabel?: ResolvableText;
  /** Optional close action visibility; defaults to global settings (true). */
  showCloseButton?: boolean;
  /** Optional semantic close color; defaults to the global setting (text-primary). */
  closeButtonColor?: ThemedColor;

  /** Optional progress visibility; defaults to global settings (true). */
  showProgressBar?: boolean;
  /** Optional progress color; defaults to global settings (text-primary). */
  progressBarColor?: ThemedColor;
}
