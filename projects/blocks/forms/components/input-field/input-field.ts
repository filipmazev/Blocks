import type { InputSignal, InputSignalWithTransform, OutputEmitterRef, Signal, WritableSignal } from '@angular/core';
import type { TransformedValueSignal, ValidationError } from '@angular/forms/signals';

import { CdkAutofill, CdkTextareaAutosize } from '@angular/cdk/text-field';
import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild
} from '@angular/core';
import { transformedValue } from '@angular/forms/signals';

import type { IBorderConfig } from '@filip.mazev/blocks/core';

import { BX_I18N, BxBorderDirective, ResolvableText, resolveText } from '@filip.mazev/blocks/core';
import { BxSurfaceDirective } from '@filip.mazev/blocks/effects';
import { Icon } from '@filip.mazev/blocks/icons';
import { TooltipDirective, TruncateDirective, TruncatedTextPipe } from '@filip.mazev/blocks/primitives';

import { BxValueControl } from '@forms/classes/bx-value-control';
import { FormField } from '@forms/components/form-field/form-field';
import { FieldActionDirective } from '@forms/directives/field-action/field-action.directive';
import { inputConstraint } from '@forms/helpers/input-constraint.helpers';
import { inputValidationErrors } from '@forms/helpers/input-validation.helpers';
import { resolveValidationMessage } from '@forms/helpers/validation.helpers';
import { InputFieldTypes } from '@forms/types/form.types';
import { InputAutocapitalize, InputCopyResult, InputEnterKeyHint, InputMode } from '@forms/types/input-field.types';

@Component({
  selector: 'bx-input-field',
  host: { '[attr.id]': 'null' },
  imports: [
    BxBorderDirective,
    FieldActionDirective,
    BxSurfaceDirective,
    FormField,
    Icon,
    CdkAutofill,
    CdkTextareaAutosize,
    TooltipDirective,
    TruncateDirective,
    TruncatedTextPipe
  ],
  templateUrl: './input-field.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './input-field.scss'
})
export class InputField extends BxValueControl<string | number> {
  private readonly i18n = inject(BX_I18N, { optional: true });

  private readonly editingRaw: WritableSignal<string | undefined> = signal<string | undefined>(undefined);
  private readonly nativeErrors: WritableSignal<readonly ValidationError[]> = signal<readonly ValidationError[]>([]);

  private readonly badInput: WritableSignal<boolean> = signal(false);

  private readonly editor: Signal<ElementRef<HTMLInputElement | HTMLTextAreaElement> | undefined> = viewChild('editor');
  private readonly labelText: Signal<TruncateDirective | undefined> = viewChild(TruncateDirective);

  protected readonly labelTruncated: Signal<boolean> = computed(() => this.labelText()?.truncated() ?? false);

  protected readonly passwordVisible: WritableSignal<boolean> = signal(false);
  protected readonly copying: WritableSignal<boolean> = signal(false);

  protected readonly copyStatus: WritableSignal<'success' | 'error' | undefined> = signal(undefined);

  protected readonly isFocused: WritableSignal<boolean> = signal(false);
  protected readonly autofilled: WritableSignal<boolean> = signal(false);

  protected readonly rawValue: TransformedValueSignal<string> = transformedValue(this.value, {
    parse: (raw: string) => {
      if (this.multiline() || this.type() !== 'number') return { value: raw };

      const parsed = raw === '' ? null : Number(raw);

      return this.badInput() || (parsed !== null && !Number.isFinite(parsed)) ? { error: { kind: 'parse' } } : { value: parsed };
    },
    format: (value) => value?.toString() ?? ''
  });

  protected readonly displayedValue: Signal<string> = computed(() => this.editingRaw() ?? this.rawValue());
  protected readonly isSpinDownDisabled: Signal<boolean> = computed(
    () => this.effectiveDisabled() || this.isReadonly() || Number(this.displayedValue() || 0) <= Number(this.min() ?? -Infinity)
  );
  protected readonly isSpinUpDisabled: Signal<boolean> = computed(
    () => this.effectiveDisabled() || this.isReadonly() || Number(this.displayedValue() || 0) >= Number(this.max() ?? Infinity)
  );
  protected readonly isFloating: Signal<boolean> = computed(
    () =>
      this.resolvedFloatLabel() === 'always' ||
      this.isFocused() ||
      this.autofilled() ||
      !!this.displayedValue() ||
      this.multiline() ||
      ['date', 'time', 'datetime-local', 'color'].includes(this.type())
  );
  protected readonly resolvedDecreaseLabel: Signal<string> = computed(() => resolveText(this.decreaseLabel(), this.i18n));
  protected readonly resolvedIncreaseLabel: Signal<string> = computed(() => resolveText(this.increaseLabel(), this.i18n));
  protected readonly nativeType: Signal<InputFieldTypes> = computed(() => (this.type() === 'password' && this.passwordVisible() ? 'text' : this.type()));
  protected readonly resolvedInputmode: Signal<string | undefined> = computed(
    () =>
      this.inputmode() ??
      (this.multiline() ? undefined : ({ email: 'email', tel: 'tel', url: 'url', search: 'search' } as Partial<Record<InputFieldTypes, string>>)[this.type()])
  );
  protected readonly resolvedSpellcheck: Signal<boolean> = computed(() => this.spellcheck() ?? (this.multiline() || ['text', 'search'].includes(this.type())));
  protected readonly resolvedAutocapitalize: Signal<InputAutocapitalize> = computed(
    () => this.autocapitalize() ?? (this.multiline() || ['text', 'search'].includes(this.type()) ? 'sentences' : 'none')
  );
  protected readonly resolvedAutocorrect: Signal<'on' | 'off'> = computed(
    () => this.autocorrect() ?? (this.multiline() || ['text', 'search'].includes(this.type()) ? 'on' : 'off')
  );
  protected readonly resolvedVisibilityLabel: Signal<string> = computed(() =>
    resolveText(this.passwordVisible() ? this.hidePasswordLabel() : this.showPasswordLabel(), this.i18n)
  );
  protected readonly resolvedCopyLabel: Signal<string> = computed(() => resolveText(this.copyLabel(), this.i18n));
  protected readonly resolvedCopyStatus: Signal<string> = computed(() =>
    resolveText(this.copyStatus() === 'success' ? this.copiedLabel() : this.copyStatus() === 'error' ? this.copyErrorLabel() : undefined, this.i18n)
  );
  protected readonly nativePattern: Signal<string | undefined> = computed(() =>
    this.pattern().length === 1 && !this.pattern()[0].flags && this.pattern()[0].source.startsWith('^') && this.pattern()[0].source.endsWith('$')
      ? this.pattern()[0].source
      : undefined
  );

  /** Optional token-based border and corner overrides for the rendered surface. Omission preserves component defaults. */
  public readonly borderConfig: InputSignal<IBorderConfig | undefined> = input<IBorderConfig | undefined>(undefined);
  /** Native input type used by the text field. Defaults to `'text'`. */
  public readonly type: InputSignal<InputFieldTypes> = input<InputFieldTypes>('text');
  /** Native numeric or temporal lower bound. Date/time strings are preserved; absent or non-finite numeric values are omitted. */
  public readonly min: InputSignalWithTransform<string | number | undefined, string | number | undefined> = input(undefined, { transform: inputConstraint });
  /** Native numeric or temporal upper bound. Date/time strings are preserved; absent or non-finite numeric values are omitted. */
  public readonly max: InputSignalWithTransform<string | number | undefined, string | number | undefined> = input(undefined, { transform: inputConstraint });
  /** Minimum permitted text length for native validation. Optional; omission leaves the value undefined. */
  public readonly minLength: InputSignal<number | undefined> = input<number | undefined>(undefined);
  /** Maximum permitted text length for native validation. Optional; omission leaves the value undefined. */
  public readonly maxLength: InputSignal<number | undefined> = input<number | undefined>(undefined);
  /** Native validation pattern applied to the input. Defaults to an empty array. */
  public readonly pattern: InputSignal<readonly RegExp[]> = input<readonly RegExp[]>([]);
  /** Native step: numbers use value units, temporal types use browser-defined units (seconds for time). Omission uses the browser default. */
  public readonly step: InputSignal<number | 'any' | undefined> = input<number | 'any' | undefined>(undefined);
  /** Native browser autocomplete hint forwarded to the underlying text input. Optional; omission leaves the value undefined. */
  public readonly autocomplete: InputSignal<string | undefined> = input<string | undefined>(undefined);
  /** Native virtual-keyboard hint forwarded to the input. Optional; omission leaves the value undefined. */
  public readonly inputmode: InputSignal<InputMode | undefined> = input<InputMode | undefined>(undefined);
  /** Override native spell checking; defaults to true for text/textarea/search and false for structured or sensitive values. */
  public readonly spellcheck: InputSignal<boolean | undefined> = input<boolean | undefined>(undefined);
  /** Native capitalization override; defaults to sentences for text/textarea/search and none for structured values. */
  public readonly autocapitalize: InputSignal<InputAutocapitalize | undefined> = input<InputAutocapitalize | undefined>(undefined);
  /** Native correction override; defaults to on for text/textarea/search and off for structured values. */
  public readonly autocorrect: InputSignal<'on' | 'off' | undefined> = input<'on' | 'off' | undefined>(undefined);
  /** Optional hint for the virtual keyboard's action key; does not submit or change values itself. */
  public readonly enterkeyhint: InputSignal<InputEnterKeyHint | undefined> = input<InputEnterKeyHint | undefined>(undefined);
  /** Allow comma-separated email addresses when type is email. Defaults to false; ignored by other types. */
  public readonly multiple: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Show a visibility action for single-line password fields. Defaults to true; readonly fields may reveal their value. */
  public readonly passwordToggle: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Accessible show-password action text; supports translation keys. Defaults to 'Show password'. */
  public readonly showPasswordLabel: InputSignal<ResolvableText> = input<ResolvableText>('Show password');
  /** Accessible hide-password action text; supports translation keys. Defaults to 'Hide password'. */
  public readonly hidePasswordLabel: InputSignal<ResolvableText> = input<ResolvableText>('Hide password');
  /** Opt into an explicit clipboard-copy action, including passwords. Defaults to false. Native paste is always available. */
  public readonly copyable: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Accessible copy action text; supports translation keys. Defaults to 'Copy value'. */
  public readonly copyLabel: InputSignal<ResolvableText> = input<ResolvableText>('Copy value');
  /** Polite success feedback after an explicit copy; supports translation keys. Defaults to 'Value copied'. */
  public readonly copiedLabel: InputSignal<ResolvableText> = input<ResolvableText>('Value copied');
  /** Polite failure feedback when clipboard access is unavailable or denied; supports translation keys. Defaults to 'Could not copy value'. */
  public readonly copyErrorLabel: InputSignal<ResolvableText> = input<ResolvableText>('Could not copy value');
  /** Whether the control renders a textarea instead of a single-line input. Defaults to `false`. */
  public readonly multiline: InputSignal<boolean> = input(false);
  /** Initial visible textarea row count. Defaults to `3`. */
  public readonly rows: InputSignal<number> = input(3);
  /** Whether textarea height follows its content within the configured row limits. Defaults to `true`. */
  public readonly autosize: InputSignal<boolean> = input(true);
  /** Minimum visible row count when textarea autosizing is enabled. Defaults to `2`. */
  public readonly minRows: InputSignal<number> = input(2);
  /** Maximum visible row count when textarea autosizing is enabled. Defaults to `8`. */
  public readonly maxRows: InputSignal<number> = input(8);
  /** Accessible name of the numeric decrement action; supports shared translation keys. Defaults to `'Decrease value'`. */
  public readonly decreaseLabel: InputSignal<ResolvableText> = input<ResolvableText>('Decrease value');
  /** Accessible name of the numeric increment action; supports shared translation keys. Defaults to `'Increase value'`. */
  public readonly increaseLabel: InputSignal<ResolvableText> = input<ResolvableText>('Increase value');

  /** Reports the result of an explicit copy action without exposing the copied value. */
  public readonly copyResult: OutputEmitterRef<InputCopyResult> = output<InputCopyResult>();

  private composing: boolean = false;
  private copyRevision: number = 0;
  private spinTimeout?: ReturnType<typeof setTimeout>;
  private spinInterval?: ReturnType<typeof setInterval>;

  constructor() {
    super();
    this.destroyRef.onDestroy(() => this.stopSpin());
    effect(() => {
      if (this.type() !== 'password' || this.multiline() || !this.passwordToggle() || this.effectiveDisabled()) this.passwordVisible.set(false);

      if (this.effectiveDisabled() || this.isReadonly()) {
        this.stopSpin();
        this.editingRaw.set(undefined);
      }
    });
    afterRenderEffect(() => {
      const editor = this.editor()?.nativeElement;
      const patterns = this.pattern();

      this.displayedValue();
      this.type();
      this.multiline();
      this.min();
      this.max();
      this.step();
      this.minLength();
      this.maxLength();
      this.effectiveRequired();
      this.effectiveDisabled();
      this.isReadonly();
      this.multiple();

      if (!editor) return;

      const errors = inputValidationErrors(editor, patterns);
      const patternError = errors.find((error) => error.kind === 'pattern');

      editor.setCustomValidity(
        patternError ? resolveValidationMessage(patternError, this.errorMessages(), this.formSettingsService.settings().errorMessages, this.i18n) : ''
      );

      if (JSON.stringify(errors) !== JSON.stringify(this.nativeErrors())) this.nativeErrors.set(errors);
    });
  }

  /** Reset interaction and temporary numeric input state and stop any held spinner action. */
  public override reset(): void {
    super.reset();
    this.editingRaw.set(undefined);
    this.badInput.set(false);
    this.nativeErrors.set([]);
    this.stopSpin();
    this.passwordVisible.set(false);
    this.copyStatus.set(undefined);
    this.copying.set(false);
    this.copyRevision++;
  }

  /**
   * Apply a numeric step and begin held-button repetition when editing is allowed.
   *
   * @param direction - Step direction: positive increments and negative decrements.
   * @param event - Pointer event used to capture the held spinner action.
   */
  public startSpin(direction: number, event: Event): void {
    event.preventDefault();
    this.stopSpin();

    if (this.effectiveDisabled() || this.isReadonly() || this.type() !== 'number' || this.multiline()) return;

    this.applyStep(direction);
    this.spinTimeout = setTimeout(() => {
      this.spinInterval = setInterval(() => this.applyStep(direction), 80);
    }, 400);
  }

  /** Stop any held numeric-spinner repetition and clear its pending timers. */
  public stopSpin(): void {
    clearTimeout(this.spinTimeout);
    clearInterval(this.spinInterval);
    this.spinTimeout = undefined;
    this.spinInterval = undefined;
  }

  /**
   * Focus the value editor, skipping projected prefix/suffix buttons.
   *
   * @param options - Optional native focus options, including preventScroll.
   */
  public override focus(options?: FocusOptions): void {
    if (!this.effectiveDisabled()) this.editor()?.nativeElement.focus(options);
  }

  /** Toggle a password's visibility without replacing its editor or committing a pending edit. Disabled fields ignore the action. */
  public togglePassword(): void {
    if (this.effectiveDisabled() || this.type() !== 'password' || this.multiline() || !this.passwordToggle()) return;

    const editor = this.editor()?.nativeElement;
    const start = editor?.selectionStart;
    const end = editor?.selectionEnd;
    const direction = editor?.selectionDirection;

    this.passwordVisible.update((visible) => !visible);

    if (editor?.tagName === 'INPUT') {
      (editor as HTMLInputElement).type = this.passwordVisible() ? 'text' : 'password';

      if (start != null && end != null) editor.setSelectionRange(start, end, direction ?? undefined);
    }
  }

  /** Copy the currently displayed value on explicit activation; failures are announced and emitted without changing form state. */
  public async copyValue(): Promise<void> {
    if (!this.copyable() || this.effectiveDisabled() || this.copying() || !this.displayedValue()) return;

    const clipboard = this.editor()?.nativeElement.ownerDocument.defaultView?.navigator.clipboard;
    const revision = ++this.copyRevision;
    const text = this.displayedValue();

    this.copying.set(true);
    this.copyStatus.set(undefined);

    try {
      if (!clipboard) throw new Error('Clipboard unavailable');

      await clipboard.writeText(text);

      if (!this.destroyRef.destroyed && revision === this.copyRevision && text === this.displayedValue() && this.copyable() && !this.effectiveDisabled()) {
        this.copyStatus.set('success');
        this.copyResult.emit('success');
      }
    } catch {
      if (!this.destroyRef.destroyed && revision === this.copyRevision && text === this.displayedValue() && this.copyable() && !this.effectiveDisabled()) {
        this.copyStatus.set('error');
        this.copyResult.emit('error');
      }
    } finally {
      if (!this.destroyRef.destroyed && revision === this.copyRevision) this.copying.set(false);
    }
  }

  protected override controlValidationErrors(): readonly ValidationError[] {
    return this.nativeErrors();
  }

  protected override clearPendingEdit(): void {
    super.clearPendingEdit();
    this.editingRaw.set(undefined);
    this.badInput.set(false);
  }

  protected onInput(event: Event): void {
    const target = event.target as HTMLInputElement;

    if (this.effectiveDisabled() || this.isReadonly()) {
      target.value = this.displayedValue();

      return;
    }

    if (this.composing) return;

    this.copyStatus.set(undefined);

    this.badInput.set(target.validity.badInput);

    this.setRawValue(target.value);
  }

  protected onNativeInteraction(event: Event): void {
    if (this.isReadonly() && this.type() === 'color' && !this.multiline() && !(event instanceof KeyboardEvent && event.key === 'Tab')) event.preventDefault();
  }

  protected onCompositionStart(): void {
    this.composing = true;
  }

  protected onCompositionEnd(event: Event): void {
    this.composing = false;
    this.onInput(event);
  }

  protected onFocus(): void {
    this.isFocused.set(true);
  }

  protected onBlur(): void {
    this.isFocused.set(false);
    this.stopSpin();
    this.markAsTouched();
  }

  protected override commitPendingValue(trigger?: 'blur'): void {
    const raw = this.editingRaw();

    if (this.effectiveDisabled() || this.isReadonly() || raw === undefined || (trigger === 'blur' && this.ngControl?.control?.updateOn === 'submit')) return;

    this.rawValue.set(raw);
    this.editingRaw.set(undefined);
  }

  //#region Helpers

  private applyStep(direction: number): void {
    const editor = this.editor()?.nativeElement;

    if (editor?.tagName !== 'INPUT' || this.effectiveDisabled() || this.isReadonly() || this.type() !== 'number') return;

    const numericEditor = editor as HTMLInputElement;

    const step = numericEditor.step;

    if (step === 'any') numericEditor.step = '1';

    try {
      if (direction > 0) numericEditor.stepUp();
      else numericEditor.stepDown();

      this.badInput.set(false);
      this.setRawValue(numericEditor.value);
    } finally {
      numericEditor.step = step;
      numericEditor.value = this.displayedValue();
    }
  }

  private setRawValue(raw: string): void {
    const updateOn = this.ngControl?.control?.updateOn;

    if (updateOn === 'blur' || updateOn === 'submit') this.editingRaw.set(raw);
    else this.rawValue.set(raw);
  }

  //#endregion
}
