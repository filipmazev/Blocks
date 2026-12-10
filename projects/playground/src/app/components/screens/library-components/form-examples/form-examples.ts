import type { InputSignal, Signal, WritableSignal } from '@angular/core';
import type { FieldTree } from '@angular/forms/signals';

import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, resource, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  debounce,
  disabled,
  email,
  form,
  FormField as SignalFormField,
  FormRoot,
  max,
  min,
  minLength,
  readonly as readonlyRule,
  required,
  validate,
  validateAsync
} from '@angular/forms/signals';

import type { IBxSelectOption, ValidationMessage } from '@filip.mazev/blocks/forms';

import { BX_I18N, isDateRangeValue, ResolvableText } from '@filip.mazev/blocks/core';
import {
  Button,
  ButtonIconDirective,
  BxError,
  BxHint,
  Checkbox,
  DatePicker,
  ErrorDisplayPolicy,
  FormField,
  InputField,
  ISelectAllChange,
  ISelectionChange,
  LoadMoreDirective,
  MultiSelect,
  NativeControlDirective,
  PrefixDirective,
  Radio,
  RadioGroup,
  RangeSlider,
  Select,
  SliderDirective,
  SlideToggle,
  SuffixDirective,
  TimePicker
} from '@filip.mazev/blocks/forms';
import { Icon } from '@filip.mazev/blocks/icons';
import { IconContentDirective, LoadingIndicator, LoadingSpinner, Menu, MenuItem, ProgressBar, Tag } from '@filip.mazev/blocks/primitives';

import {
  DEMO_ALL_SELECTED_TOOLTIP_OPTIONS,
  DEMO_DESTINATIONS,
  DEMO_PAGE_SIZES,
  DEMO_PROJECT_MESSAGES,
  INITIAL_REGISTRATION
} from '@playground/components/screens/library-components/form-examples/constants/form-examples.constants';
import { IRegistrationData } from '@playground/components/screens/library-components/form-examples/interfaces/iregistration-data.interface';
import { DemoI18nService } from '@playground/components/screens/library-components/form-examples/services/demo-i18n.service';
import { MockFormsApi } from '@playground/components/screens/library-components/form-examples/services/mock-forms-api.service';
import { MockOptionsStore } from '@playground/components/screens/library-components/form-examples/services/mock-options-store.service';
import { CodeHighlightDirective } from '@playground/directives/code-highlight/code-highlight.directive';

@Component({
  selector: 'app-form-examples',
  imports: [
    CodeHighlightDirective,
    JsonPipe,
    FormsModule,
    ReactiveFormsModule,
    SignalFormField,
    FormRoot,
    Button,
    ButtonIconDirective,
    IconContentDirective,
    Menu,
    MenuItem,
    Tag,
    BxError,
    BxHint,
    Checkbox,
    FormField,
    InputField,
    DatePicker,
    TimePicker,
    LoadMoreDirective,
    MultiSelect,
    NativeControlDirective,
    PrefixDirective,
    Radio,
    RadioGroup,
    RangeSlider,
    Select,
    SliderDirective,
    SlideToggle,
    SuffixDirective,
    LoadingIndicator,
    LoadingSpinner,
    ProgressBar,
    Icon
  ],
  providers: [MockOptionsStore, DemoI18nService, { provide: BX_I18N, useExisting: DemoI18nService }],
  templateUrl: './form-examples.html',
  styleUrl: './form-examples.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormExamples {
  private readonly mockFormsApi = inject(MockFormsApi);
  private readonly demoI18nService = inject(DemoI18nService);

  protected readonly mockOptionsStore = inject(MockOptionsStore);

  protected readonly model: WritableSignal<IRegistrationData> = signal<IRegistrationData>({ ...INITIAL_REGISTRATION, categories: [] });

  protected readonly locked: WritableSignal<boolean> = signal(false);
  protected readonly readOnly: WritableSignal<boolean> = signal(false);

  protected readonly policy: WritableSignal<ErrorDisplayPolicy> = signal<ErrorDisplayPolicy>('touched');
  protected readonly status: WritableSignal<string> = signal('Complete the form to submit.');

  protected readonly events: WritableSignal<readonly string[]> = signal<readonly string[]>([]);
  protected readonly selected: WritableSignal<string[] | null> = signal<string[] | null>([]);

  protected readonly destination: WritableSignal<string | null> = signal<string | null>(null);

  protected readonly useTags: WritableSignal<boolean> = signal(false);
  protected readonly allowClearing: WritableSignal<boolean> = signal(true);

  protected readonly allSelectedTooltipMode: WritableSignal<string | null> = signal<string | null>('total');
  protected readonly allSelectedTooltipText: WritableSignal<string> = signal('All matching locations');

  protected readonly allSelectedTooltipOptions: readonly IBxSelectOption<string>[] = DEMO_ALL_SELECTED_TOOLTIP_OPTIONS;

  protected readonly allSelectedTooltip: Signal<false | ResolvableText | undefined> = computed<ResolvableText | false | undefined>(() => {
    const mode = this.allSelectedTooltipMode();

    if (mode === 'custom') return this.allSelectedTooltipText();

    if (mode === 'loaded') return undefined;

    if (mode === 'disabled' || this.mockOptionsStore.selectableTotal() === undefined) return false;

    this.demoI18nService.version();

    return this.demoI18nService.translate('allLocationsTooltip', { total: this.mockOptionsStore.selectableTotal() });
  });

  protected readonly visibleTagLimit: WritableSignal<number> = signal(1);

  protected readonly searchLoadingText: WritableSignal<boolean> = signal(false);

  protected readonly summaryLimit: WritableSignal<number> = signal(2);

  protected readonly range: WritableSignal<[number, number] | null> = signal<[number, number] | null>([20, 80]);

  protected readonly loadingAction: WritableSignal<boolean> = signal(false);

  protected readonly progress: WritableSignal<number> = signal(45);

  protected readonly uploadFailed: WritableSignal<boolean> = signal(false);

  protected readonly blurControl: FormControl<string> = new FormControl('', { nonNullable: true, updateOn: 'blur' });
  protected readonly submitForm: FormGroup<{ name: FormControl<string> }> = new FormGroup({
    name: new FormControl('', { nonNullable: true, updateOn: 'submit' })
  });

  protected readonly submitSnapshot: WritableSignal<string> = signal('');
  protected readonly templateValue: WritableSignal<string> = signal('');

  protected readonly pageSizes: readonly IBxSelectOption<number>[] = DEMO_PAGE_SIZES;
  protected readonly options: readonly IBxSelectOption<string>[] = DEMO_DESTINATIONS;
  protected readonly projectMessages: Readonly<Record<string, ValidationMessage | undefined>> = DEMO_PROJECT_MESSAGES;

  protected readonly registration: FieldTree<IRegistrationData, string | number, 'writable'> = form(
    this.model,
    (p) => {
      required(p.project, { message: 'Enter a project name.' });
      minLength(p.project, 3);
      validateAsync(p.project, {
        params: ({ value }) => value(),
        debounce: 300,
        factory: (params) => resource({ params, loader: ({ params, abortSignal }) => this.mockFormsApi.available(params, abortSignal) }),
        onSuccess: (available) => (available ? null : { kind: 'taken', message: 'That project name is already used. Try another.' }),
        onError: () => ({ kind: 'availability', message: 'Availability could not be checked.' })
      });
      required(p.email, { message: 'Email is required.' });
      email(p.email, { message: 'Enter a valid email address.' });
      required(p.password);
      minLength(p.password, 8, { message: 'Use at least eight characters.' });
      required(p.confirmation);
      validate(p.confirmation, ({ value, valueOf }) => (value() === valueOf(p.password) ? null : { kind: 'mismatch', message: 'Passwords must match.' }));
      required(p.teamSize);
      min(p.teamSize, 1);
      max(p.teamSize, 20);
      required(p.destination);
      required(p.categories);
      required(p.dateRange, { message: 'Choose a project date range.' });
      validate(p.dateRange, ({ value }) => {
        const range = value();

        if (!range) return null;

        if (!isDateRangeValue(range) || !range.start || !range.end) return { kind: 'dateIncomplete', message: 'Choose both project dates.' };

        return range.start > range.end ? { kind: 'dateOrder', message: 'The project end date cannot precede its start date.' } : null;
      });
      required(p.meetingTime, { message: 'Choose a meeting time.' });
      readonlyRule(p.dateRange, () => this.readOnly());
      readonlyRule(p.meetingTime, () => this.readOnly());
      required(p.plan);
      required(p.terms, { message: 'Accept the terms to continue.' });
      required(p.note, { when: ({ valueOf }) => valueOf(p.notifications), message: 'Add a notification note.' });
      debounce(p.note, 'blur');
      disabled(p, () => this.locked());
      readonlyRule(p.email, () => this.readOnly());
    },
    {
      submission: {
        ignoreValidators: 'none',
        action: async (field) => {
          const saved = await this.mockFormsApi.save(field().value());

          if (!saved) return { kind: 'server', message: 'The server rejected this email. Edit it and retry.', fieldTree: field.email };

          this.status.set('Saved successfully.');

          return null;
        },
        onInvalid: (field) => {
          this.status.set('Review the validation messages.');
          field().errorSummary()[0]?.fieldTree().focusBoundControl();
        }
      }
    }
  );

  protected readonly canSubmit: Signal<boolean> = computed(() => this.registration().valid() && !this.registration().submitting() && !this.locked());
  protected readonly validationStatus: Signal<'Checking availability' | 'Ready to submit' | 'Needs attention'> = computed(() =>
    this.registration().pending() ? 'Checking availability' : this.registration().valid() ? 'Ready to submit' : 'Needs attention'
  );

  public readonly example: InputSignal<string> = input('signal-forms');

  constructor() {
    effect(() => {
      this.status.set(this.validationStatus());
    });
  }

  protected validateAll(): void {
    this.registration().markAsTouched();
    this.registration().errorSummary()[0]?.fieldTree().focusBoundControl();
  }

  protected resetForm(): void {
    this.registration().reset({ ...INITIAL_REGISTRATION, categories: [] });
  }

  protected populate(): void {
    this.model.set({
      project: 'My workspace',
      email: 'person@example.com',
      password: 'long-password',
      confirmation: 'long-password',
      teamSize: 3,
      destination: 'skopje',
      categories: ['ohrid'],
      dateRange: { start: '2026-11-12', end: '2026-11-16' },
      meetingTime: '09:30',
      plan: 'team',
      terms: true,
      notifications: false,
      note: '',
      budget: 50
    });
  }

  protected recordIntent(event: ISelectAllChange<string>): void {
    this.events.update((events) =>
      [`select-all: ${event.selected}, ${event.reason}, scope=${event.scope || 'all'}, loaded=${event.values.length}`, ...events].slice(0, 8)
    );
  }

  protected recordSelection(event: ISelectionChange<string[]>): void {
    this.events.update((events) => [`selection: ${event.source}, ${event.value.length} values`, ...events].slice(0, 8));
  }

  protected changeVisibleTags(value: string | number | null): void {
    this.visibleTagLimit.set(Math.max(1, Number(value) || 1));
  }

  protected changeSummaryLimit(value: string | number | null): void {
    this.summaryLimit.set(Math.max(2, Number(value) || 2));
  }

  protected captureSubmit(): void {
    this.submitSnapshot.set(this.submitForm.getRawValue().name);
  }

  protected changePageSize(value: number | null): void {
    this.mockOptionsStore.pageSize.set(value ?? 3);
    this.mockOptionsStore.search(this.mockOptionsStore.query());
  }

  protected toggleUploadFailure(): void {
    this.uploadFailed.update((failed) => !failed);
  }

  protected async runAction(): Promise<void> {
    if (this.loadingAction()) return;

    this.uploadFailed.set(false);
    this.loadingAction.set(true);
    this.progress.set(15);

    try {
      await this.mockFormsApi.available('demo', new AbortController().signal);

      if (this.uploadFailed()) return;

      this.progress.set(70);
      await this.mockFormsApi.save(this.model());

      if (!this.uploadFailed()) this.progress.set(100);
    } finally {
      this.loadingAction.set(false);
    }
  }
}
