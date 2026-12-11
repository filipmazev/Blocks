import type { InputSignal, Signal } from '@angular/core';

import { computed, Directive, input } from '@angular/core';

import type { IBorderConfig } from '@core/interfaces/iborder-config.interface';
import type { BorderSide } from '@core/types/border.types';

import { BORDER_STYLE_VALUES, BORDER_WIDTH_VALUES, RADIUS_VALUES } from '@core/constants/tokens.constants';
import { resolveTokenToCssVar } from '@core/helpers/token-functions.helpers';

/** Applies token-based borders to a native surface, preserving unconfigured styles and focus outlines. */
@Directive({
  selector: '[bxBorder]',
  host: {
    '[style.border-top-width]': 'sideWidths().top',
    '[style.border-right-width]': 'sideWidths().right',
    '[style.border-bottom-width]': 'sideWidths().bottom',
    '[style.border-left-width]': 'sideWidths().left',
    '[style.border-style]': 'lineStyle()',
    '[style.border-color]': 'color()',
    '[style.border-radius]': 'radius()',
    '[style.--bx-glass-radius]': 'radius()',
    '[style.--bx-surface-border-top-width]': 'sideWidths().top',
    '[style.--bx-surface-border-right-width]': 'sideWidths().right',
    '[style.--bx-surface-border-bottom-width]': 'sideWidths().bottom',
    '[style.--bx-surface-border-left-width]': 'sideWidths().left',
    '[style.--bx-surface-border-width]': 'width() ?? "var(--bx-border-width, 1px)"',
    '[style.corner-shape]': 'cornerShape()'
  }
})
export class BxBorderDirective {
  protected readonly width: Signal<string | null> = computed(() => {
    const config = this.bxBorder();

    if (config?.visible === false) return '0px';

    if (config?.width !== undefined) return `var(--bx-border-width-${config.width}, ${BORDER_WIDTH_VALUES[config.width]})`;

    return config?.visible === true || config?.sides !== undefined ? 'var(--bx-border-width, 1px)' : null;
  });
  protected readonly sideWidths: Signal<Record<BorderSide, string | null>> = computed(() => {
    const sides = this.bxBorder()?.sides;
    const width = this.width();
    const selected = (side: BorderSide): string | null =>
      sides === undefined || sides === 'all' || (sides as readonly BorderSide[]).includes(side) ? width : '0px';

    return { top: selected('top'), right: selected('right'), bottom: selected('bottom'), left: selected('left') };
  });
  protected readonly lineStyle: Signal<string | null> = computed(() => {
    const config = this.bxBorder();

    return config?.style !== undefined
      ? `var(--bx-border-style-${config.style}, ${BORDER_STYLE_VALUES[config.style]})`
      : config?.visible === true || config?.sides !== undefined
        ? 'var(--bx-border-style, solid)'
        : null;
  });
  protected readonly color: Signal<string | null> = computed(() => {
    const config = this.bxBorder();

    return config?.color !== undefined ? resolveTokenToCssVar(config.color) : config?.visible === true ? 'var(--bx-border-default)' : null;
  });
  protected readonly radius: Signal<string | null> = computed(() => {
    const radius = this.bxBorder()?.radius;

    return radius !== undefined ? `var(--bx-rounded-${radius}, ${RADIUS_VALUES[radius]})` : null;
  });
  protected readonly cornerShape: Signal<string | null> = computed(() => {
    const radius = this.bxBorder()?.radius;

    return radius === 'none' || radius === 'pill' ? 'round' : null;
  });

  /** Optional border overrides. Replacing or clearing the config updates the mounted surface; omitted values retain component styling. */
  public readonly bxBorder: InputSignal<IBorderConfig | undefined> = input<IBorderConfig | undefined>(undefined);
}
