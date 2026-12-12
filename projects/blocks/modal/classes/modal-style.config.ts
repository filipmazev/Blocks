import type { IBorderConfig } from '@filip.mazev/blocks/core';
import type { GlassinessMode } from '@filip.mazev/blocks/effects/runtime';

import { BreakpointKey } from '@filip.mazev/blocks/core';

import { IBottomSheetModalConfig } from '@modal/interfaces/ibottom-sheet-modal-config.interface';
import { IModalStyleConfig } from '@modal/interfaces/imodal-style-config.interface';
import { ModalLayout } from '@modal/types/modal.types';

export class ModalStyleConfig implements IModalStyleConfig {
  /** Surface material; defaults to 'off' (opaque). Glass modes respect application and accessibility settings. */
  public glassiness: GlassinessMode;
  public layout: ModalLayout;
  public breakpoints?: Partial<Record<BreakpointKey, ModalLayout>>;
  public animate: boolean;
  public hasBackdrop: boolean;
  public closeDelay?: number;
  public showCloseButton?: boolean;
  public mobileConfig: IBottomSheetModalConfig;
  public contentWrapper: boolean;
  public wrapperClasses: string;
  public wrapperStyles: string;
  public overrideFullHeight: boolean;
  /** Optional shared token-based border overrides; omission preserves the active layout defaults. */
  public border?: IBorderConfig;

  constructor(config?: IModalStyleConfig) {
    this.glassiness = config?.glassiness ?? 'off';
    this.layout = config?.layout ?? 'center';
    this.breakpoints = config?.breakpoints;

    this.animate = config?.animate ?? true;
    this.hasBackdrop = config?.hasBackdrop ?? true;
    this.closeDelay = config?.closeDelay;
    this.showCloseButton = config?.showCloseButton ?? true;

    this.mobileConfig = config?.mobileConfig ?? {};

    this.contentWrapper = config?.contentWrapper ?? true;

    this.wrapperClasses = config?.wrapperClasses ?? '';
    this.wrapperStyles = config?.wrapperStyles ?? '';

    this.overrideFullHeight = config?.overrideFullHeight ?? false;

    this.border = config?.border ? { ...config.border } : undefined;
  }
}
