# Popover

A general content surface and trigger for interactive help, compact forms and contextual details. Uses the existing CDK overlay, theme inheritance and surface
engine.

## Public import

```typescript
import { Popover, PopoverDirective } from '@filip.mazev/blocks/primitives';
```

## Usage

```html
<button [bxPopover]="details" #popover="bxPopover" [popoverConfig]="{ ariaLabel: 'Project details', placement: 'bottom' }">Details</button>
<ng-template #details>
    <bx-popover>
        <p>Interactive content belongs here.</p>
        <button (click)="popover.close()">Done</button>
    </bx-popover>
</ng-template>
```

## API

| API                           | Default  | Behavior                                  |
| ----------------------------- | -------- | ----------------------------------------- |
| `[bxPopover]`                 | required | Content `TemplateRef<unknown>`            |
| `popoverConfig`               | `{}`     | `IPopoverConfig` overrides                |
| `popoverDisabled`             | `false`  | Prevents opening and closes an open panel |
| `isOpen()`                    | `false`  | Read-only trigger state                   |
| `openedChange`                | —        | Emits a boolean after opening or closing  |
| `open() / close() / toggle()` | —        | Programmatic trigger methods              |
| `close(false)`                | —        | Dismiss without restoring trigger focus   |
| `opaque` on `bx-popover`      | absent   | Local reduced-transparency override       |

`IPopoverConfig`: `placement` (bottom), `offset` (8px), `ariaLabel` (Details), `autoFocus` (true), `closeOnOutside` (true), `closeOnEscape` (true),
`closeOnFocusOutside` (true). Labels accept `ResolvableText`.

Provide `{ provide: BX_POPOVER_DEFAULTS, useValue: { placement: 'top' } }` for application defaults. Instance properties win, followed by shared defaults and
library defaults.

## Appearance and customization

The dropdown uses shared curved-rim refraction. Browsers without SVG backdrop support retain frost, tint, and rim lighting. `--bx-dropdown-opacity` overrides
the backing, and shared opaque and accessibility preferences remain authoritative.

`--bx-popover-width`, `--bx-popover-max-width`, `--bx-popover-padding`, `--bx-popover-background`, `--bx-popover-color`, `--bx-popover-border`,
`--bx-popover-radius` and `--bx-popover-shadow`. Use Blocks buttons and fields for controls inside the content. The material wrapper clips decorative layers; a
separate content region scrolls vertically only when its content exceeds the available viewport.

Rounded surfaces also use the shared `continuous-corners()` enhancement: `corner-shape: superellipse()` follows the same `border-radius` and is applied only
where the browser supports it, so the fallback stays the exact circular corner. Override `--bx-corner-smoothing` on one surface to change its argument;
capsules, circles and markers keep their silhouette.

## Behavior and accessibility

Use a native button trigger. The directive owns nonmodal dialog semantics and its translated accessible name. Focus moves to the first tabbable control or the
panel; Escape restores trigger focus. Tab exits at the panel boundary. Inside clicks stay open. Surface motion follows BxA11yService. Panels scroll within the
viewport and inherit live theme changes, including modal/top-layer contexts. While presented, the popover holds its own `ScrollLockService` lock, so page
scrolling is frozen while it is presented and released as soon as it closes, without releasing a surrounding overlay's lock. For a modal interaction use the
modal package.

## Playground

`/components/popover` includes live examples and shared appearance controls.

## Token-based borders

Use `borderConfig` to customize the painted surface with the shared `IBorderConfig` contract from `@filip.mazev/blocks/core`:

```html
<bx-popover [borderConfig]="{ visible: true, width: '2', style: 'solid', radius: 'lg', sides: 'all' }" />
```

Widths and line styles come from the generated border token scales; radii use the existing radius scale. Color accepts semantic and palette color tokens. Use
`sides: ['left', 'bottom']` or any other subset for selected edges; omission selects all edges when visible is true. Omitted members preserve this component's
default presentation. See the [shared border API](../../../core/README.md#token-based-borders) for precedence, live updates and plain HTML usage.
