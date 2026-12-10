# Phone input

Telephone entry with a canonical international number, optional extension, and an adapter for national numbering rules. For permissive text entry with a phone
keyboard, use `InputField type="tel"` instead.

## Import and usage

```ts
import { signal } from '@angular/core';
import type { IPhoneNumberValue } from '@filip.mazev/blocks/forms';
import { PhoneInput } from '@filip.mazev/blocks/forms';

readonly phone = signal<IPhoneNumberValue | null>(null);
```

```html
<bx-phone-input label="Phone number" hint="Include the international calling code, for example +389." [(value)]="phone" />
```

Supports `[formField]`, `[formControl]`, `formControlName`, `[(ngModel)]`, and standalone `[(value)]`, plus shared labels, hints, error policies, disabled and
readonly state, translations, and appearance. Both `readonly` and `readOnly` prevent edits while preserving inspection and focus.

## Values and editing

The value is `IPhoneNumberValue | null`: `e164` contains the international number without display punctuation, and optional `extension` contains extension
digits separately. Empty input commits null. Invalid or incomplete text stays visible and preserves the last valid model. Valid edits respect Reactive Forms
blur and submit update strategies. Blur formats valid text; reset discards the draft while the owning form controls its model.

The default `INTERNATIONAL_PHONE_ADAPTER` accepts a leading + and 2–15 digits, removes spaces, parentheses, dots and hyphens, and recognizes extensions
introduced by `ext`, `ext.`, `x`, or `#`. It checks international syntax only. It does not verify calling codes, country-specific length, allocation, or
reachability.

## National numbers and country choices

Supply `adapter: IPhoneNumberAdapter` to parse national input and format values using your application's chosen telephone metadata package. Alternatively
provide `BX_PHONE_NUMBER_ADAPTER` application-wide. Resolution is instance adapter, application provider, then international-only default. The ordinary
InputField does not import telephone metadata.

An adapter implements `parse(text, country?)`, returning a canonical value or null, and `format(value, country?)`, returning editable text. Keep these methods
synchronous and pure; perform server checks through application validators. Preserve extensions explicitly. Metadata-dependent allocation checks belong in the
adapter, not in a hand-maintained regular expression.

Bind `[(country)]` to the region understood by the adapter. Optional `countries: readonly IPhoneCountryOption[]` renders a native country selector; each option
has `code` and a `ResolvableText` label. Include the name and calling code in labels rather than relying on flags. An empty list hides the selector. Country
changes update parsing and display context without silently rewriting the committed number.

`countryLabel` names the selector and defaults to “Phone country”. `autocomplete` defaults to `tel`; use section-qualified hints when a form contains several
numbers. `--bx-phone-country-max-inline-size` limits country selection width (default 40%).

## Validation and accessibility

Malformed telephone drafts register a `phone` parse error through Angular's transformed-value integration and use the shared message resolver. Signal Forms
receive this error alongside schema validation; custom submission flows can also inspect the public `invalidDraft()` signal. Instance `errorMessages` and shared
application defaults customize feedback. Application schemas and validators still own required, business and server rules; use the same adapter for any rules
that validate numbers supplied programmatically. The built-in parser validates user edits and preserves the last valid model while an invalid draft is visible.

Labels and descriptions reach the actual telephone editor. Programmatic focus skips the country selector. Country selection remains keyboard accessible and
readonly guards preserve the current selection. Rich `bx-error`, `bx-hint`, and trailing adornments can be projected. Text and choices resolve through optional
`BX_I18N`, including language changes while mounted.

## Playground

Open `/components/phone-input` for international entry, extensions, and readonly examples. Its Examples tab has a dedicated interactive phone demonstration with
canonical value feedback, reset/focus actions, readonly and disabled switches, and a comparison with permissive telephone text. Configure an application adapter
to accept national formats.
