import type { Signal } from '@angular/core';

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import type { IButtonFeedbackConfig } from '@forms/interfaces/ibutton-feedback-config.interface';

import { BX_I18N, resolveText } from '@filip.mazev/blocks/core';
import { Icon } from '@filip.mazev/blocks/icons';
import { Toast } from '@filip.mazev/blocks/toastr';

@Component({
  selector: 'bx-button-feedback-toast',
  imports: [Icon],
  templateUrl: './button-feedback-toast.html',
  styleUrl: './button-feedback-toast.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ButtonFeedbackToast extends Toast<IButtonFeedbackConfig, undefined> {
  private readonly i18n = inject(BX_I18N, { optional: true });

  protected readonly message: Signal<string> = computed(() => resolveText(this.data()?.content, this.i18n));
}
