import type { InputSignal, Signal } from '@angular/core';

import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import type { IBorderConfig } from '@filip.mazev/blocks/core';

import { BX_I18N, BxBorderDirective, ResolvableText, resolveText } from '@filip.mazev/blocks/core';

import { ContainerSize } from '@primitives/types/layout.types';

@Component({
  hostDirectives: [{ directive: BxBorderDirective, inputs: ['bxBorder: borderConfig'] }],
  selector: 'bx-container',
  template: '<ng-content />',
  styleUrl: './container.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-size]': 'size()',
    '[attr.role]': 'landmark() ?? null',
    '[attr.aria-label]': 'landmark() ? resolvedLabel() || null : null'
  }
})
export class Container {
  private readonly bxBorderDirective = inject(BxBorderDirective);
  private readonly i18n = inject(BX_I18N, { optional: true });

  protected readonly resolvedLabel: Signal<string> = computed(() => resolveText(this.ariaLabel(), this.i18n));

  /** Shared border overrides exposed by the host surface directive. Omission preserves the component presentation. */
  public readonly borderConfig: InputSignal<IBorderConfig | undefined> = this.bxBorderDirective.bxBorder;
  /** Maximum-width preset for the centered content container. Defaults to `'lg'`. */
  public readonly size: InputSignal<ContainerSize> = input<ContainerSize>('lg');
  /** Optional semantic landmark. Use main once per page, region for named sections. */
  public readonly landmark: InputSignal<'main' | 'region' | 'complementary' | undefined> = input<'main' | 'region' | 'complementary' | undefined>(undefined);
  /** Optional accessible name when visible text does not provide an appropriate control name. Optional; omission leaves the value undefined. */
  public readonly ariaLabel: InputSignal<ResolvableText | undefined> = input<ResolvableText | undefined>(undefined);
}
