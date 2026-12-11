# Card

A themed content surface with optional whole-card activation and controlled selection, using Blocks' shared lighting and accessibility preferences.

Cards default to an opaque semantic backing. Set `glassiness="auto"` on selected showcase cards to use the shared glass renderer, or `"on"` to request
refraction outside the automatic browser policy. Application glass quality and accessibility preferences remain authoritative.

## Public import

```typescript
import { Card } from '@filip.mazev/blocks/primitives';
```

## Usage

```html
<bx-card title="Project" subtitle="Updated recently" variant="outlined">
    <p>Project content.</p>
    <div bxCardFooter>Last updated today</div>
</bx-card>

<button bx-card title="Open project" ariaLabel="Open project" (activated)="openProject()">
    <p>A single native button action across the entire card.</p>
</button>
```

For a selectable card, the consumer owns its selection:

```ts
import { signal } from '@angular/core';

readonly selected = signal(false);
```

```html
<bx-card title="Workspace" [clickable]="true" [(selected)]="selected" highlightColor="accent">
    <p>Press anywhere to choose this workspace.</p>
</bx-card>
```

For an exclusive choice, bind `[selected]` from the chosen value and update that value on `(activated)`. Activating an already selected choice keeps it
selected. Use `[(selected)]` when each activation should toggle selection.

## API

| API                                 | Default     | Behavior                                                                                            |
| ----------------------------------- | ----------- | --------------------------------------------------------------------------------------------------- |
| `title`, `subtitle`                 | absent      | Translated `ResolvableText` content                                                                 |
| `headingLevel`                      | 3           | Title heading level, clamped to 1–6                                                                 |
| `variant: CardVariant`              | outlined    | Outlined, elevated or filled                                                                        |
| `surfaceEffects`                    | true        | Mount shared decorative surface effects; false keeps static themed styling for dense collections    |
| `opaque`                            | inherited   | Optional opaque presentation                                                                        |
| `clickable`                         | false       | Whole-card action; native `button[bx-card]` is always clickable                                     |
| `selected`                          | absent      | Controlled boolean selection; absence creates a plain action                                        |
| `selectedChange`                    | —           | Requested next boolean selection, emitted only when `selected` is supplied; supports `[(selected)]` |
| `activated`                         | —           | Enabled pointer, Enter or Space activation, and guarded `activate()` calls                          |
| `highlightColor: Color`             | CSS/primary | Semantic or palette token for hover, focus and selected emission                                    |
| `disabled`                          | false       | Suppresses activation and excludes a clickable card from keyboard navigation                        |
| `readonly`, `readOnly`              | false       | Prevents activation while preserving focus and selected appearance                                  |
| `ariaLabel`                         | content     | Optional translated accessible name                                                                 |
| `ariaLabelledBy`, `ariaDescribedBy` | absent      | Optional labeling/description IDs                                                                   |
| `activate()`                        | —           | Requests activation after checking current interactive state                                        |
| `focus(options?)`                   | —           | Focuses an enabled clickable card                                                                   |

Set `[surfaceEffects]="false"` for dense static collections such as the token catalog. Theme variables, focus styling, content slots and actions remain
available, including the ordinary border without lighting observers or backdrop effects.

Slots: `bxCardMedia`, `bxCardHeader`, default body and `bxCardFooter`. Header content follows the optional generated title/subtitle. Empty sections take no
space.

## Appearance and customization

Opaque and static cards use an ordinary semantic border without a resting sheen. Cards explicitly using glass materials use the shared fading contour instead of
a uniform border. Dynamic environmental and selection lighting remain available for mounted surfaces in both materials. Set `--bx-card-border` to customize the
border, including `transparent` to remove it. Selected cards retain their semantic selected contour.

Existing variables: `--bx-card-background`, `--bx-card-color`, `--bx-card-border`, `--bx-card-radius`, `--bx-card-shadow`, `--bx-card-padding` and
`--bx-card-title-size`.

Media's top corners follow the card radius minus the shared border width, clamped at zero, so custom borders and radii stay concentric.

Rounded surfaces also use the shared `continuous-corners()` enhancement: `corner-shape: superellipse()` follows the same `border-radius` and is applied only
where the browser supports it, so the fallback stays the exact circular corner. Override `--bx-corner-smoothing` on one surface to change its argument;
capsules, circles and markers keep their silhouette.

Interactive variables: `--bx-card-highlight` (defaults to `--bx-primary`), `--bx-card-selected-background` (8% highlight mixed into the card background),
`--bx-card-selected-border` (custom card border or highlight), `--bx-card-hover-background` (element hover), `--bx-card-pressed-background` (element active),
`--bx-card-focus-color` (highlight), and `--bx-card-disabled-opacity` (0.6).

Set `--bx-card-selected-background: var(--bx-bg-element-active)` to retain the previous neutral selected fill.

`highlightColor` overrides `--bx-card-highlight` with a typed Blocks token. Selected cards resolve their highlight in their own theme scope and emit the same
persistent border light as selected Blocks controls, without adding a second selection outline. Keyboard focus retains its own visible ring. Colors follow the
active palette, and mounted surfaces react to theme and appearance changes.

## Behavior and accessibility

Ordinary cards remain containers whose links and buttons provide interaction. Prefer `button[bx-card]` for a native whole-card action; it uses `type="button"`.
`bx-card[clickable]` adds button semantics and Enter/Space operation. Enter activates on keydown without repeats; Space activates on keyup and does not scroll
the page. `selected` supplies `aria-pressed`; selection is accompanied by material and emitted-light feedback. Add a visible check or other content indicator
when useful.

Use `activated` for guarded actions. Read-only cards remain focusable and announce that activation is unavailable. Disabled cards are removed from tab order and
retain a readable disabled presentation. Application-driven selection updates remain possible in either state.

A whole-card action should contain descriptive, noninteractive content. Use an ordinary card for multiple independent actions; nested controls do not activate
the card. Long content wraps. Combine with Grid and Container for responsive pages, and give images meaningful alternative text.

The surface engine respects reduced motion and transparency; forced colors uses a static selected border and visible keyboard focus. No decorative motion is
needed to identify selection.

Setting `opaque` to false follows the application material only when neither the application nor the OS requests reduced transparency. An active accessibility
preference takes precedence; selected cards retain their semantic contour in opaque presentation.

## Playground

`/components/card` demonstrates native actions, controlled/two-way selection, configurable highlight tokens, disabled and read-only states, and ordinary content
cards. `/appearance` uses clickable cards for Light, Dark and Auto.

## Token-based borders

Use `borderConfig` to customize the painted surface with the shared `IBorderConfig` contract from `@filip.mazev/blocks/core`:

```html
<bx-card [borderConfig]="{ visible: true, width: '2', style: 'solid', radius: 'lg', sides: 'all' }" />
```

Widths and line styles come from the generated border token scales; radii use the existing radius scale. Color accepts semantic and palette color tokens. Use
`sides: ['left', 'bottom']` or any other subset for selected edges; omission selects all edges when visible is true. Omitted members preserve this component's
default presentation. See the [shared border API](../../../core/README.md#token-based-borders) for precedence, live updates and plain HTML usage.
