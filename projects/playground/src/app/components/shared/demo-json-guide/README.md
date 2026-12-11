# JSON configuration reference

The shared Playground reference explains every JSON editor using its declaration-derived validation schema. It shows nested field paths, required fields,
allowed values, unique-array constraints, JSDoc descriptions, documented defaults and a copyable structure example.

## Import

Internal Playground component; consumers use the documented Blocks configuration types.

```typescript
import { DemoJsonGuide } from '@playground/components/shared/demo-json-guide/demo-json-guide';
```

## Usage

```html
<app-demo-json-guide [property]="property" [editable]="true" (useExample)="setValue(property, $event)" />
```

## API

`property` supplies an `IDemoProperty` with its schema. `editable` defaults to false. `useExample` emits validated JSON only after an explicit action; opening a
reference does not change the live configuration. Copy JSON uses the shared Blocks copy action.

## Appearance and customization

The reference uses Blocks Collapsible, InputField and Button with semantic spacing and colors. Field tables and examples scroll within their bounds; all values
remain accessible at narrow widths. Search filters nested field paths, types, descriptions and allowed values. Content is built only when expanded.

## Behavior and accessibility

Native table headings describe each column, and scroll areas have accessible names. The reference preserves the editor's existing value and validation state.
Illustrative samples are validated before Copy/Use actions appear. They demonstrate structure and do not claim to be a complete defaults object. Required
Angular-only values are identified rather than serialized as misleading JSON. JSON does not support comments, trailing commas or undefined; an empty optional
editor omits the value.

## Playground

Open any component with JSON controls, such as `/components/side-panel`, `/components/select` or `/components/modal-centered`. Every JSON control has a JSON
reference in Properties and API. The owning Documentation tab receives a static reference generated from the same schemas during `npm run tools:build-docs`.

JSON feedback distinguishes accepted settings, omitted values and rejected edits. Rejected edits preserve the last valid preview settings and copied source.
Field tables keep identifiers and headers readable and scroll horizontally when needed. Non-token option lists show their complete content without a separate
clipped scrolling box. Authoritative JSON `@example` annotations on configuration interfaces supply deliberate demonstrations instead of inferred samples.

Token-backed fields show their named type and a filtered Tokens browser link instead of expanding generated inventories. This covers colors, spacing, radii,
border widths/styles, shadows, stacking, breakpoints, CSS variables and utility classes. Validation and examples still use the complete generated value sets.
References are shared between the inspector and generated Documentation tab, and catalog links explicitly select the inventory mode required by that family.

`IconName` and its underlying `LucideName` contract use the same catalog-reference mechanism, opening the icon browser rather than printing the icon inventory.
Only a few valid examples are shown. Schema validation retains every generated icon name, so adding icons updates validation and the catalog without expanding
the reference tables.

### Browsing references in place

Token and icon reference links open the shared browsers in a named Blocks modal, preserving the current route and configuration edits. Token references start
with the relevant family and inventory mode; modal filter changes remain local. The modal host and requested browser are dynamically imported on demand. Loading
failures offer retry. Closing restores the invoking link; icon details consume Escape before the catalog modal closes. Modified clicks retain the native
`/tokens` or `/icons` destination. Standalone catalog pages use the same browser components through their existing lazy routes.
