import type { InputSignal, ModelSignal, Signal, WritableSignal } from '@angular/core';
import type { TransformedValueSignal, ValidationError } from '@angular/forms/signals';

import { ChangeDetectionStrategy, Component, computed, inject, input, model, signal, viewChild } from '@angular/core';
import { transformedValue } from '@angular/forms/signals';

import { BX_I18N, ResolvableText, resolveText } from '@filip.mazev/blocks/core';

import { BxValueControl } from '@forms/classes/bx-value-control';
import { InputField } from '@forms/components/input-field/input-field';
import { INTERNATIONAL_PHONE_ADAPTER } from '@forms/constants/phone-number.constants';
import { NativeControlDirective } from '@forms/directives/native-control/native-control.directive';
import { PrefixDirective } from '@forms/directives/prefix/prefix.directive';
import { IPhoneCountryOption } from '@forms/interfaces/iphone-country-option.interface';
import { IPhoneNumberAdapter } from '@forms/interfaces/iphone-number-adapter.interface';
import { IPhoneNumberValue } from '@forms/interfaces/iphone-number-value.interface';
import { BX_PHONE_NUMBER_ADAPTER } from '@forms/tokens/phone-number-adapter.token';

/** Telephone editor with explicit canonical values and an optional metadata adapter for national numbering rules. */
@Component({
  selector: 'bx-phone-input',
  host: { '[attr.id]': 'null' },
  imports: [InputField, NativeControlDirective, PrefixDirective],
  templateUrl: './phone-input.html',
  styleUrl: './phone-input.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PhoneInput extends BxValueControl<IPhoneNumberValue> {
  private readonly i18n = inject(BX_I18N, { optional: true });
  private readonly sharedAdapter = inject(BX_PHONE_NUMBER_ADAPTER, { optional: true });

  private readonly draft: WritableSignal<string | undefined> = signal<string | undefined>(undefined);

  private readonly inputField: Signal<InputField | undefined> = viewChild(InputField);

  protected readonly effectiveAdapter: Signal<IPhoneNumberAdapter> = computed(() => this.adapter() ?? this.sharedAdapter ?? INTERNATIONAL_PHONE_ADAPTER);

  protected readonly rawValue: TransformedValueSignal<string> = transformedValue(this.value, {
    parse: (text: string) => {
      if (!text) return { value: null };

      const value = this.effectiveAdapter().parse(text, this.country());

      const current = this.value();

      return value ? { value: current?.e164 === value.e164 && current.extension === value.extension ? current : value } : { error: { kind: 'phone' } };
    },
    format: (value) => (value ? this.effectiveAdapter().format(value, this.country()) : '')
  });

  protected readonly displayValue: Signal<string> = computed(() => this.draft() ?? this.rawValue());
  protected readonly resolvedCountryLabel: Signal<string> = computed(() => resolveText(this.countryLabel(), this.i18n));

  /** Whether the visible text is incomplete or invalid under the current adapter; use to guard custom submission flows. */
  public readonly invalidDraft: Signal<boolean> = computed(() => !!this.displayValue() && !this.effectiveAdapter().parse(this.displayValue(), this.country()));

  /** Optional instance adapter; inherits BX_PHONE_NUMBER_ADAPTER, then the international-only default. National input requires a metadata adapter. */
  public readonly adapter: InputSignal<IPhoneNumberAdapter | undefined> = input<IPhoneNumberAdapter | undefined>(undefined);

  /** Optional region used for parsing and display; changing it does not rewrite the committed number until a valid edit is made. */
  public readonly country: ModelSignal<string | undefined> = model<string | undefined>(undefined);

  /** Allowed country choices; defaults to an empty array, which hides the country selector. Calling codes and names are application-owned. */
  public readonly countries: InputSignal<readonly IPhoneCountryOption[]> = input<readonly IPhoneCountryOption[]>([]);
  /** Accessible country-selector name; supports translation keys. Defaults to 'Phone country'. */
  public readonly countryLabel: InputSignal<ResolvableText> = input<ResolvableText>('Phone country');
  /** Native telephone autocomplete hint. Defaults to 'tel'; supply a section-qualified hint for multiple numbers. */
  public readonly autocomplete: InputSignal<string> = input('tel');

  /** Reset the local text draft; the owning form retains its canonical model value. */
  public override reset(): void {
    super.reset();
    this.draft.set(undefined);

    const value = this.value();

    this.rawValue.set(value ? this.effectiveAdapter().format(value, this.country()) : '');
    this.inputField()?.reset();
  }

  /**
   * Focus the telephone editor, skipping the country selector.
   *
   * @param options - Optional native focus options, including preventScroll.
   */
  public override focus(options?: FocusOptions): void {
    this.inputField()?.focus(options);
  }

  protected override controlValidationErrors(): readonly ValidationError[] {
    if (!this.displayValue() && this.effectiveRequired()) return [{ kind: 'required' }];

    return this.invalidDraft() ? [{ kind: 'phone' }] : [];
  }

  protected override clearPendingEdit(): void {
    super.clearPendingEdit();
    this.draft.set(undefined);
  }

  protected onPhoneInput(value: string | number | null): void {
    if (this.effectiveDisabled() || this.isReadonly()) return;

    const text = String(value ?? '');
    const updateOn = this.ngControl?.control?.updateOn;

    if (updateOn === 'blur' || updateOn === 'submit') this.draft.set(text);
    else this.rawValue.set(text);
  }

  protected override commitPendingValue(trigger?: 'blur'): void {
    const text = this.draft();

    if (text === undefined || (trigger === 'blur' && this.ngControl?.control?.updateOn === 'submit')) return;

    if (this.effectiveDisabled() || this.isReadonly()) return;

    this.rawValue.set(text);
    this.draft.set(undefined);
  }

  protected onPhoneBlur(): void {
    this.markAsTouched();

    if (!this.invalidDraft() && this.ngControl?.control?.updateOn !== 'submit') {
      const value = this.value();

      this.rawValue.set(value ? this.effectiveAdapter().format(value, this.country()) : '');
      this.draft.set(undefined);
    }
  }

  protected onCountryChange(event: Event): void {
    const select = event.target as HTMLSelectElement;

    if (this.effectiveDisabled() || this.isReadonly()) {
      select.value = this.country() ?? '';

      return;
    }

    this.country.set(select.value || undefined);
  }

  protected countryText(option: IPhoneCountryOption): string {
    return resolveText(option.label, this.i18n);
  }
}
