# Interactive chip

A compact native action, toggle or removable token using Blocks semantic palettes.

## Public import

```typescript
import { Chip } from '@filip.mazev/blocks/primitives';
```

## Usage

```html
<bx-chip label="Design" [(selected)]="designSelected" />
<bx-chip label="Angular" [selectable]="false" [removable]="true" (removed)="removeAngular()" />
<bx-chip label="Fixed selection" [selected]="true" [readOnly]="true" />
```

## API

| API                   | Default  | Behavior                                              |
| --------------------- | -------- | ----------------------------------------------------- |
| `label`               | required | `ResolvableText`                                      |
| `selected`            | false    | Two-way selection model                               |
| `selectable`          | true     | Toggles selection and exposes aria-pressed            |
| `deselectable`        | true     | Allows an active selectable chip to be deselected     |
| `removable`           | false    | Separate accessible remove action                     |
| `disabled`            | false    | Removes both actions from normal focus                |
| `readonly / readOnly` | false    | Prevents activation and removal while retaining focus |
| `config`              | {}       | `IChipConfig` appearance and remove label             |
| `activated`           | —        | Main action, after selection changes                  |
| `removed`             | —        | Removal request; application owns the array           |
| `focus(options?)`     | —        | Focuses the main action                               |

`deselectable` defaults to true. Set it to false for an application-coordinated single-choice group: activating an unselected chip selects it, while activating
an already selected chip leaves it selected. The owner clears selection on the other chips. `activated` still emits for each enabled activation.

`IChipConfig` supports `color` (primary), `variant` (tonal), `size` (medium), optional `icon`, and translatable `removeLabel` (Remove {label}). Provide
`BX_CHIP_DEFAULTS` for shared values; instance configuration wins.

## Appearance and customization

Chips use the shared automatic glass renderer, with a softly tinted tonal backing, a restrained semantic border, directional rim highlights and received
lighting. Enabled, editable chips emit their semantic color during interaction; non-neutral chips use tinted light blending like tonal buttons. Disabled and
readonly chips suppress interaction feedback. Application and system accessibility preferences retain authority over translucency and motion.

`--bx-chip-background`, `--bx-chip-color`, `--bx-chip-border`, `--bx-chip-radius`, `--bx-chip-min-height`, `--bx-chip-hover-background` and
`--bx-chip-remove-background` override the shared palette and spacing defaults. Main-action hover tints the whole tonal/outlined chip behind the separate
circular remove action. Filled chips preserve their semantic fill and paired on-fill foreground, defaulting to `--bx-chip-fill-opacity: 1`.

Selection strengthens the semantic border and tonal backing without an additional inset stroke. Customize these states with `--bx-chip-selected-border` and
`--bx-chip-selected-background`. `--bx-chip-shadow` controls resting depth; `--bx-chip-min-opacity`, `--bx-chip-light-opacity` and `--bx-chip-rim-opacity`
control the material's minimum backing opacity, decorative lighting and rim visibility respectively. Each defaults to 0, 1 and 1.

The main action's focus contour subtracts the shared border width from the chip radius, clamped at zero. The separate remove action stays circular and blends
into the chip material at rest. Forced colors preserve a distinct selected boundary.

## Behavior and accessibility

Enter and Space activate native buttons. Delete or Backspace on the main action requests removal when enabled. Selection has a check mark and stronger border.
The label wraps. The application should move focus to an adjacent chip or another action after removing the focused item; the playground demonstrates this. This
primitive is not a form field; use selectedChange to coordinate application or form state.

## Playground

`/components/chip` includes live examples and shared appearance controls.

Project a noninteractive `bxIconStart` visual to replace the configured leading icon. The selected checkmark remains authoritative. See the
[custom icon slot guide](../../directives/icon-content/README.md).

## Token-based borders

Use `borderConfig` to customize the painted surface with the shared `IBorderConfig` contract from `@filip.mazev/blocks/core`:

```html
<bx-chip [borderConfig]="{ visible: true, width: '2', style: 'solid', radius: 'lg', sides: 'all' }" />
```

Widths and line styles come from the generated border token scales; radii use the existing radius scale. Color accepts semantic and palette color tokens. Use
`sides: ['left', 'bottom']` or any other subset for selected edges; omission selects all edges when visible is true. Omitted members preserve this component's
default presentation. See the [shared border API](../../../core/README.md#token-based-borders) for precedence, live updates and plain HTML usage.
