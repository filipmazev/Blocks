import type { WritableSignal } from '@angular/core';
import type { FieldTree } from '@angular/forms/signals';

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { email, form, FormField as SignalFormField } from '@angular/forms/signals';

import { InputField } from '@forms/components/input-field/input-field';
import { PrefixDirective } from '@forms/directives/prefix/prefix.directive';
import { TextPrefixDirective } from '@forms/directives/text-prefix/text-prefix.directive';
import { TextSuffixDirective } from '@forms/directives/text-suffix/text-suffix.directive';

@Component({
  imports: [InputField, FormsModule, ReactiveFormsModule, SignalFormField, PrefixDirective, TextPrefixDirective, TextSuffixDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form (submit)="$event.preventDefault()">
      <bx-input-field id="blur-number" type="number" [min]="0.2" [step]="0.5" [formControl]="blurNumber" />
      <bx-input-field id="submit-number" type="number" [formControl]="submitNumber" />
      <bx-input-field id="reactive-email" type="email" [formControl]="reactiveEmail" />
      <bx-input-field id="template-value" name="templateValue" [(ngModel)]="templateValue" />
      <bx-input-field id="signal-email" type="email" [formField]="account.email" />
      <bx-input-field id="projected" label="Amount" value="10">
        <button bxPrefix type="button">Help</button>
        <span bxTextPrefix>$</span><span bxTextSuffix>USD</span>
      </bx-input-field>
    </form>
  `
})
export class InputFieldTestHost {
  /** Model used by the signal-form integration fixture. */
  public readonly accountModel: WritableSignal<{ email: string }> = signal({ email: '' });

  /** Email schema used to verify signal-form propagation. */
  public readonly account: FieldTree<{ email: string }> = form(this.accountModel, (schema) => email(schema.email));

  /** Numeric edits committed on blur. */
  public readonly blurNumber: FormControl<number | null> = new FormControl<number | null>(0.3, { updateOn: 'blur' });
  /** Numeric edits committed on submit. */
  public readonly submitNumber: FormControl<number | null> = new FormControl<number | null>(1, { updateOn: 'submit' });
  /** Ordinary reactive-form text binding. */
  public readonly reactiveEmail: FormControl<string | null> = new FormControl('');

  /** Template-driven text binding. */
  public templateValue: string = '';
}
