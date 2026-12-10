# Forms

Blocks fields use Angular 22 native signal control contracts and support Signal Forms, Reactive Forms, Template-driven Forms and standalone models. The library
supplies presentation, interaction and accessible feedback; Angular owns validation and submission.

## Field materials

InputField (including multiline), SearchInput, PhoneInput, Autocomplete, Select, MultiSelect, DatePicker and TimePicker keep opaque field/trigger surfaces by
default. Set `glassiness="auto"` on an individual control to use the shared refractive material, sheen and lighting. `'on'` explicitly requests supported
refraction; `'off'` restores the opaque material. Popup menus keep their independent glass treatment. Accessibility and application rendering policy always
remain authoritative.

Field and select-trigger surfaces use the shared control shadow for separation from similar light backgrounds. Override `--bx-field-shadow` (including `none`)
to customize their resting shadow; focus and invalid-state treatments remain authoritative.

Use `inject(FormSettingsService).update({ glassiness: 'auto' })` for application defaults; explicit inputs take precedence, including `'off'`. Updates affect
mounted controls. For custom native controls inside `bx-form-field`, apply `bxSurface bxSurfaceGlassiness="auto"` to the control's material wrapper.

## Import and basic usage

```ts
import { signal } from '@angular/core';
import { form, FormField as SignalFormField, FormRoot, required, email } from '@angular/forms/signals';
import { Button, InputField } from '@filip.mazev/blocks/forms';

readonly accountModel = signal({ email: '' });
readonly account = form(this.accountModel, (p) => {
  required(p.email, { message: 'Email is required.' });
  email(p.email, { message: 'Enter a valid email address.' });
}, {
  submission: {
    ignoreValidators: 'none',
    action: async (field) => { await this.api.save(field().value()); }
  }
});
```

Import `SignalFormField`, `FormRoot`, and the used Blocks controls into the standalone component. Alias Angular's directive because Blocks also exports its
frame component as `FormField`.

```html
<form [formRoot]="account">
    <bx-input-field label="Email" type="email" [formField]="account.email" />
    <button bx-button type="submit" [disabled]="!account().valid()" [loading]="account().submitting()">Save</button>
</form>
```

The `/components/signal-forms` registration demo includes a required date range (`DatePickerValue`) and meeting time (`IsoTime | null`) bound directly through
`[formField]`. They participate in touched/dirty state, required errors, readonly/disabled rules, form submission, Fill valid data and Reset form alongside the
other controls. Date range constraints normalize composite Signal Forms metadata to calendar date boundaries.

## Validation and state

Schema validation supplies `required`, numeric and length limits, pattern metadata, errors, pending, disabled and readonly state to compatible controls.
`valid()` is false while asynchronous validation is pending; `!invalid()` alone does not guarantee readiness.

Use `ignoreValidators: 'none'` to gate the submission handler as well as the visible button while async validation is pending. Submission marks interactive
fields touched, prevents duplicate submissions, and applies returned server errors to their target fields.

Read field state through the Angular field tree. Derive UI with `computed()` and use `effect()` for side effects when validity or pending state changes.
Cross-field validators belong in the schema and can read related values. Blocks does not implement a second validation engine.

## Custom messages and visibility

Shared inputs include `errorMessages`, `errorPriority`, `errorMode` (`first` or `all`), and `errorPolicy` (`touched`, `dirty`, `submitted`, `always`, or a
function receiving `IErrorState`). The default reveals invalid fields after touch or submission. A function can include custom group or application state. The
submitted policy tracks native form submission; when invoking submission programmatically outside the form element, pass the shared `submitted` input from
application state.

Message resolution prefers projected `bx-error` content, then field message overrides, schema messages, and configured defaults. `minlength`/`maxlength`
Reactive Forms keys and `minLength`/`maxLength` Signal Forms kinds are recognized. Resolvers receive the original error plus its parameter payload.

```ts
readonly messages: ValidationMessages = {
  minLength: ({ params }) => `Use at least ${params['minLength'] ?? params['requiredLength']} characters.`,
  required: { key: 'validation.required' }
};
```

Put this declaration in the appropriate constants or types-supporting module according to the house rules. Translation-key overrides receive error parameters
through the existing adapter. Default messages can be replaced application-wide using `FormSettingsService.update()`; instance inputs take precedence. No
error-message map is mandatory when the schema supplies messages.

Projected `bx-error` supports rich content. `bx-hint`, `hint`, `hintEnd`, `bxPrefix`, and `bxSuffix` provide composable support and adornments. Supporting text
and errors are associated automatically through `aria-describedby`. Custom error regions announce changes politely.

## Compatibility and migration

Existing `[formControl]`, `formControlName`, and `[(ngModel)]` component bindings remain supported. Text edits honor Reactive Forms blur and submit update
strategies. `reset()` on the owning field/form clears component interaction and parse state. Standalone value controls expose `[(value)]`; checkbox-style
controls expose `[(checked)]`.

`BxBaseControl` remains available for existing external CVA subclasses; repeated touch reporting and schema error-message handling are corrected. New Blocks
controls use native signal contracts, without implementing CVA on the same component. The legacy individually bound radio remains available, while new forms
should bind a `RadioGroup` once around its options.

Native `input`, `textarea` and `select` elements can use `bxInput` inside `bx-form-field`. Consumer components can provide `BX_FORM_FIELD_CONTROL` with
`IFormFieldControl` to integrate their own state and focus behavior.

## Date and time controls

Use [Date Picker](components/date-picker/README.md) and [Time Picker](components/time-picker/README.md) as separate controls, so applications own their layout,
cross-field validation, and date/time composition. The combined `DateTimePicker` and its `DateTimePickerValue` alias have been removed. Replace that branch API
with separately bound date and time values; the independent Core date/time conversion helpers remain available for API integration.

```html
<bx-date-picker label="Date" [(value)]="date" /> <bx-time-picker label="Time" [(value)]="time" />
```

## Asynchronous options

Single select and multiselect support application-owned requests, comparison, templates, incremental loading and error/retry behavior. Their scroll wrappers use
`LoadMoreDirective`, which can also be used by future paginated components. See the [load-more guide](directives/load-more/README.md) and
[multiselect guide](components/multi-select/README.md).

## File uploads

Use [File Upload](components/file-upload/README.md) for an inline drop zone with application-owned requests, progress and retry. An upload session can be shared
across routes to keep a batch available for background progress and retry.

## Appearance and accessibility

Controls follow Blocks semantic tokens, global theme/appearance configuration, reduced motion through `BxA11yService`, and reactive text resolution through
`BX_I18N`. Configuration supports filled/outlined appearance, label placement, required markers, floating-label behavior and supporting-text sizing. Readonly
and disabled states remain distinct in form state. All applicable controls accept `readOnly` as well as Angular Signal Forms' lowercase `readonly` contract.
Either true value prevents edits while retaining focusability. Readonly controls use the default cursor and suppress pointer hover/click highlights and
interactive glass lighting while preserving their static appearance and keyboard focus styling. Focus origin uses the shared Angular CDK focus monitor. Changes
to readonly state update mounted surfaces, including projected native controls and grouped radios. Native select integration prevents interaction without
binding a nonexistent native readOnly property.

All existing form ellipsis and full-selection fit measurement use the public `TruncateDirective` from `@filip.mazev/blocks/primitives`. Set
`[tooltipOnTruncate]="false"` on an input, search, select, or multiselect to retain truncation while supplying your own tooltip.
`FormSettingsService.update({ tooltipOnTruncate: false })` changes the application default; instance inputs take precedence. Tag and menu controls expose the
same opt-out. The public `TruncatedTextPipe` (`bxTruncatedText`) and `truncatedText()` helper support custom feedback. See the
[shared truncation guide](../primitives/directives/truncate/README.md).

### Motion and direct input

Shared surfaces provide immediate pressure feedback with a stronger touch response and a subtler precise-pointer response. Press interruption preserves spring
velocity, while text and icons retain their shape. Sliders and range sliders retain native precise value tracking; release prediction is reserved for discrete
navigation and dismissal. Option surfaces are clipped independently from scrollable results, and pointer hover remains immediate. Field feedback uses brief
shared curves. See the [library motion contract](../effects/runtime/README.md#fluid-interaction-across-blocks).

## Playground

Open `/components/signal-forms` for multiple controls, sync/async/cross-field rules, pending state, custom messages, server errors, disabled submission, dynamic
disabled/readonly, reset and reactive validation status. Use Fill valid data to exercise submission, or an email containing `server-error` to see a server
rejection.

The load-more and selection pages include fake APIs, failed requests, retry and small pages without scrollbars.

## Shared row swipe actions

[SwipeActionsDirective](directives/swipe-actions/README.md) works with list rows and Primitives MenuItem, sharing Forms Button capsules and one gesture
controller. Import it alongside MenuItem and apply `bxSwipeActions`; optional `leftSwipeActions` and `rightSwipeActions` share handlers, translations and state
across touch, trackpad and pointer gestures, plus right-click and keyboard context menus. `Button.shape="capsule"` is also available independently.
`/components/menu-item` demonstrates gestures, overflow and asynchronous commands.

Shared swipe actions have a dedicated `/components/swipe-actions` Playground page. It demonstrates ordered appearance motion, immediate collapse interruption,
cancelable full pointer/touch swipes, trackpad reveal, reduced motion, and asynchronous failure/retry. Content translates without being resized.

Full-swipe handlers keep their capsule stretched while pending or failed, with a spinner and explicit retry. Set action `completion` or row `swipeCompletion` to
`dismiss` to animate the row away, then remove application data on `swipeDismissed`; the default `collapse` retains the row. See the shared guide for translated
retry/status text, focus and restoration.

## Input types and specialized controls

InputField preserves native editor contracts, including date/time strings. Use DatePicker, TimePicker and SearchInput explicitly for their richer Blocks
interactions; setting `type` never substitutes those components. Text adornments use `bxTextPrefix`/`bxTextSuffix`; generic and icon slots remain compatible.
Password fields have an optional visibility action and opt-in explicit copying. See the [InputField guide](components/input-field/README.md) for native bounds,
keyboard assistance, clipboard behavior and validation ownership.

[PhoneInput](components/phone-input/README.md) stores an international number and optional extension separately. Its lightweight default checks international
syntax; applications can supply a typed adapter and country choices for metadata-based national parsing. Basic `type="tel"` remains a permissive string editor.
