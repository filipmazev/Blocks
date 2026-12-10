import type { WritableSignal } from '@angular/core';
import type { FieldTree } from '@angular/forms/signals';

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField as SignalFormField } from '@angular/forms/signals';

import { PhoneInput } from '@forms/components/phone-input/phone-input';
import { IPhoneNumberValue } from '@forms/interfaces/iphone-number-value.interface';

@Component({
  imports: [PhoneInput, ReactiveFormsModule, SignalFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form (submit)="$event.preventDefault()">
      <bx-phone-input id="phone-blur" label="Phone" [formControl]="phone" />
      <bx-phone-input id="phone-signal" label="Signal phone" [formField]="account.phone" />
    </form>
  `
})
export class PhoneInputTestHost {
  /** Canonical model used by the signal-form fixture. */
  public readonly accountModel: WritableSignal<{ phone: IPhoneNumberValue | null }> = signal<{ phone: IPhoneNumberValue | null }>({ phone: null });

  /** Signal schema used to verify phone parse-error integration. */
  public readonly account: FieldTree<{ phone: IPhoneNumberValue | null }> = form(this.accountModel);

  /** Phone control that commits edits on blur. */
  public readonly phone: FormControl<IPhoneNumberValue | null> = new FormControl<IPhoneNumberValue | null>(null, { updateOn: 'blur' });
}
