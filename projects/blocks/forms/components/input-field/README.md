# Input field

A text, date or numeric input with a floating label and validation feedback.

## Import

```ts
import { InputField } from '@filip.mazev/blocks/forms';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<bx-input-field label="Project name" [formControl]="name" />
```

## API

The control uses Angular 22 native signal control contracts. Use `[formField]`, `[formControl]`, `formControlName`, `[(ngModel)]`, or standalone `[(value)]`.
Shared presentation includes labels, hints, tooltips, required/readonly/disabled state, error policies and typed message resolvers. See the
[forms guide](../../README.md) for validation, submission, translations and compatibility.

`type`: text, password, email, number, date, time, datetime-local, tel, url, search and color. Native constraints and specialized-control guidance are detailed
below.

## Appearance

Appearance uses Blocks semantic colors, spacing, radius and motion tokens. Glass surfaces inherit the application configuration from `ThemingService`; adjusting
translucency updates existing components and overlays. Content-only parts share their containing surface instead of adding another backdrop filter.

Numeric spinner groups follow their field's inner corners, subtracting the shared border width from the glass or outlined field radius and clamping at zero.
Outlined fields retain the `--bx-field-radius` override and apply the shared continuous-corner enhancement; set `--bx-corner-smoothing` on the field to change
its argument. Adornment and spinner groups derive their nested radius from the effective field radius, so a customized `--bx-field-radius` stays concentric.

```ts
import { inject } from '@angular/core';
import { ThemingService } from '@filip.mazev/blocks/core';

private readonly themingService = inject(ThemingService);

// Application-wide, including open overlays.
this.themingService.setAppearance({ translucency: 0.5 });
// Opaque presentation retains the same layout and component API.
this.themingService.setAppearance({ reducedTransparency: true });
```

`BxA11yService` controls reduced motion; reduced transparency and forced colors receive opaque presentation. Glass is decorative and does not replace labels,
focus states, or semantic control states.

## Behavior and accessibility

Use a label and an appropriate input type. Number input emits a number or null when empty. Validators should enforce application constraints, including minimum
and maximum values.

Labels stay on one line and truncate with an ellipsis when space is limited, without overlapping the value or trailing actions. A truncated label shows its full
text through the Blocks tooltip on hover, keyboard focus within the input, or a long press on the label. Resizing and language changes update truncation
automatically. The full label remains the input's accessible name, and required markers remain visible. Suffixes and numeric steppers share a trailing action
container aligned to the inline end.

Label ellipsis and measurement reuse the shared [TruncateDirective](../../../primitives/directives/truncate/README.md), including content, font, and viewport
updates. Set `[tooltipOnTruncate]="false"` to disable the automatic label tooltip without disabling ellipsis. Its default inherits
`FormSettingsService.settings().tooltipOnTruncate`, then true.

## Playground

Open `/components/input-field` for a working example and its current value or action result.

## Extended input API

`autocomplete`, `inputmode`, `spellcheck`, `name`, length and pattern constraints, `ariaLabelledBy`, `ariaDescribedBy` and explicit `id` reach the native
element. Supported text types include `tel`, `url` and `search`. `multiline` enables a textarea; `rows`, `autosize`, `minRows`, and `maxRows` configure it.
Composition input and autofill maintain floating-label behavior.

Number input preserves parse errors through Angular's `transformedValue`, keeps empty values as null, and supports keyboard-accessible steppers. `decreaseLabel`
and `increaseLabel` are translatable. `appearance` (`fill` or `outline`), `floatLabel`, `hideRequiredMarker`, `subscriptSizing`, `hint` and `hintEnd` customize
the frame. Prefix/suffix and rich errors can be projected directly into the convenience component.

Prefix/suffix content uses `--bx-field-adornment-padding` and `--bx-field-adornment-gap`, so text such as # and ID remains inset from the field edges.
Supporting text uses `--bx-field-support-padding`.

`bxIconStart` and `bxIconEnd` also project custom noninteractive visuals into the leading and trailing positions. Existing `bxPrefix` and `bxSuffix` remain
supported. See the [custom icon slot guide](../../../primitives/directives/icon-content/README.md).

## Choosing the appropriate control

`type` selects a native editor; it never substitutes a different Blocks component or changes to a picker model automatically.

| Entry               | Native InputField                            | Recommended Blocks control when richer interaction is needed           |
| ------------------- | -------------------------------------------- | ---------------------------------------------------------------------- |
| Ordinary text       | `text`, or `multiline` for a textarea        | InputField; Autocomplete for suggestions                               |
| Password            | `password`                                   | InputField with its visibility action                                  |
| Email               | `email`                                      | InputField; add schema/application email validation                    |
| Telephone           | `tel`, preserving entered text               | PhoneInput for canonical numbers and adapter-based national formats    |
| Numeric quantity    | `number`, emitting number or null            | InputField; RangeSlider for bounded range selection                    |
| Date                | `date`, emitting a native date string        | DatePicker for calendars, periods, ranges, formatting and availability |
| Time                | `time`, emitting a native time string        | TimePicker for lists, wheels, precision and availability               |
| Local date and time | `datetime-local`, without timezone semantics | Separate DatePicker and TimePicker; compose values in the application  |
| Search              | `search`, with native search entry           | SearchInput for clear, loading, retry and search events                |
| URL                 | `url`                                        | InputField with application URL rules                                  |
| Color               | `color`, using the browser color control     | Native color entry; Blocks does not provide a custom ColorPicker       |

Native `date`, `time`, and `datetime-local` accept string `min` and `max` in their corresponding HTML formats. Number bounds accept numbers or numeric strings.
`step` is optional: omission uses the browser's default (1 for numbers, 60 seconds for time). Explicit temporal steps use native units, not minutes. Numeric
steppers use the browser's step grid anchored to `min`, preserve bounds, and respect deferred blur/submit commits. `step="any"` permits arbitrary numeric
typing; the explicit stepper adjusts by one. Number input is for quantities, not telephone numbers, postal codes, or identifiers with leading zeros.

`multiline` always renders a textarea and uses string editing, regardless of `type`; password actions, email multiple mode, numeric steppers and temporal bounds
apply only to single-line controls. Native color input uses the browser's opaque color value and picker; appearance and keyboard details vary by browser.

## Passwords and clipboard

```html
<bx-input-field label="Password" type="password" autocomplete="current-password" [formControl]="password" />
<bx-input-field label="New password" type="password" autocomplete="new-password" [formControl]="newPassword" />
```

`passwordToggle` defaults to true for single-line passwords. Its native button toggles the same input between concealed and visible text, preserving its value,
selection and accessible name without committing pending edits. `showPasswordLabel` and `hidePasswordLabel` accept `ResolvableText` and update with the active
language. Reset conceals the password. Setting `passwordToggle` false, disabling the control, or leaving password mode conceals it too. Readonly values can
still be revealed; disabled controls cannot activate the action. Explicit autocomplete hints preserve application intent; Blocks does not guess whether a
password is new or current.

Native paste, selection, undo and browser clipboard commands remain available. No automatic clipboard read occurs. `copyable` optionally adds an explicit copy
action and defaults to false, including for passwords. It copies displayed editing text and reports `copyResult` as `success` or `error`, without including the
value. `copyLabel`, `copiedLabel`, and `copyErrorLabel` are translatable. Failures, including missing clipboard support or permission denial, are announced in a
polite status region and do not change form state. Readonly controls can copy; disabled controls cannot. Clipboard writes require browser support and usually a
secure context and explicit user activation.

## Structured text and native validation

Email, telephone, URL and password fields default to spellcheck off, autocorrection off and capitalization none; text/search/textarea retain ordinary text
assistance. `spellcheck`, `autocorrect` and `autocapitalize` explicitly override those defaults. `inputmode` supplies a typed keyboard hint;
email/tel/url/search receive corresponding defaults. `enterkeyhint` optionally names the virtual keyboard action without adding submission behavior.
`autocomplete` is forwarded unchanged. Telephone values remain strings without formatting or country assumptions. Email and URL values are not lowercased,
prefixed, or rewritten by Blocks; the browser may still apply its native sanitization rules.

`multiple` enables the browser's comma-separated email mode. Native format, required, range, step and length failures use shared field feedback. All `pattern`
expressions are checked, including on textarea values, without mutating regular-expression state. Pattern arrays require every expression to match; expressions
retain JavaScript RegExp matching semantics and flags. Only a single unflagged expression anchored with `^` and `$` is also reflected as the native pattern
attribute.

Angular schemas and validators remain responsible for Angular form validity and submission. Input attributes alone are not an Angular validation schema. Use
`email`, `required`, length and pattern rules in Signal Forms, or corresponding Angular validators in Reactive/Template-driven Forms. For multiple email
addresses, use an application validator that checks each address; the single-address email validator does not implement list semantics. Custom validators can
impose stricter business rules. Native feedback is merged with supplied errors, with supplied errors taking precedence for the same key.

## Text adornments

```html
<bx-input-field label="Amount in US dollars" type="number" [(value)]="amount">
    <span bxTextPrefix aria-hidden="true">$</span>
    <span bxTextSuffix aria-hidden="true">USD</span>
</bx-input-field>
```

Import `TextPrefixDirective` and `TextSuffixDirective` alongside InputField. Text adornments align to the editing line; use existing `bxPrefix`/`bxSuffix` for
icons and buttons and `bxIconStart`/`bxIconEnd` for noninteractive custom visuals. Trailing order is consumer suffixes, password visibility, optional copy, then
numeric steppers. Adornments do not change model values. Include meaningful units in the label or description; hide adornments from assistive technology only
when they repeat that context. Prefix buttons do not intercept the control's programmatic focus target.

`--bx-input-min-block-size` overrides the native editor's minimum block size; its default derives from shared geometry and spacing. Actions also use shared
geometry. `--bx-input-padding-inline` sets the shared value/label inset and trailing action-icon inset (default spacing 3), matching SearchInput’s clear-icon
inset. Adornment spacing retains its existing variables.

Explicit `id` values are assigned to the native editor, not duplicated on the InputField host. Target host styling with a class and editor labels with the ID.

## Shared field actions

Clear, reveal, copy and picker actions share `field-action` geometry and interaction styling. Icons are centered in the hover backing, and the action row
supplies the outside margin and inter-action gap. Use `FieldActionDirective` (`button[bxFieldAction]`) for custom actions instead of adding local padding or
translating an icon. See the [field action guide](../../directives/field-action/README.md) for supported CSS variables and custom layouts.

## Token-based borders

Use `borderConfig` to customize the painted surface with the shared `IBorderConfig` contract from `@filip.mazev/blocks/core`:

```html
<bx-input-field [borderConfig]="{ visible: true, width: '2', style: 'solid', radius: 'lg', sides: 'all' }" />
```

Widths and line styles come from the generated border token scales; radii use the existing radius scale. Color accepts semantic and palette color tokens. Use
`sides: ['left', 'bottom']` or any other subset for selected edges; omission selects all edges when visible is true. Omitted members preserve this component's
default presentation. See the [shared border API](../../../core/README.md#token-based-borders) for precedence, live updates and plain HTML usage.
