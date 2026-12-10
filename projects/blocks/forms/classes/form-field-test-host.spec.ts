import type { WritableSignal } from '@angular/core';

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { FormField } from '@forms/components/form-field/form-field';
import { NativeControlDirective } from '@forms/directives/native-control/native-control.directive';
import { PrefixDirective } from '@forms/directives/prefix/prefix.directive';
import { TextPrefixDirective } from '@forms/directives/text-prefix/text-prefix.directive';
import { TextSuffixDirective } from '@forms/directives/text-suffix/text-suffix.directive';

@Component({
  imports: [FormField, NativeControlDirective, PrefixDirective, TextPrefixDirective, TextSuffixDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bx-form-field label="Amount in dollars" [error]="error()">
      <button bxPrefix type="button">Help</button>
      <span bxTextPrefix aria-hidden="true">$</span>
      <input bxInput id="amount" ariaDescribedBy="consumer-help" />
      <span bxTextSuffix aria-hidden="true">USD</span>
    </bx-form-field>
    <p id="consumer-help">Enter the amount.</p>
    <bx-form-field label="Target" forId="raw-target" error="Raw error">
      <input id="raw-other" aria-label="Other" />
      <input id="raw-target" />
    </bx-form-field>
  `
})
export class FormFieldTestHost {
  /** Optional shell-owned request error for registration tests. */
  public readonly error: WritableSignal<string | undefined> = signal<string | undefined>(undefined);
}
