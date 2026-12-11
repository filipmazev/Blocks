import type { InputSignal } from '@angular/core';

import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { IBorderConfig } from '@filip.mazev/blocks/core';

import { BxBorderDirective } from '@filip.mazev/blocks/core';
import { BxSurfaceDirective } from '@filip.mazev/blocks/effects';

@Component({
  selector: 'bx-popover',
  imports: [BxBorderDirective, BxSurfaceDirective],
  template:
    '<div class="bx-popover-surface" bxSurface bxSurfaceGlassiness="auto" [bxBorder]="borderConfig()" [bxSurfaceInteractive]="false" [bxReducedTransparency]="opaque()"><div class="bx-popover-content"><ng-content /></div></div>',
  styleUrl: './popover.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Popover {
  /** Optional token-based border and corner overrides for the rendered surface. Omission preserves component defaults. */
  public readonly borderConfig: InputSignal<IBorderConfig | undefined> = input<IBorderConfig | undefined>(undefined);
  /** Optional opaque presentation; absent follows the application appearance. */
  public readonly opaque: InputSignal<boolean | undefined> = input<boolean | undefined>(undefined);
}
