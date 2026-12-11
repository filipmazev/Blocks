# Tabs

Switch between related panels with themed segmented or underline tabs.

## Import

```ts
import { Tabs, Tab, TabContentDirective } from '@filip.mazev/blocks/primitives';
```

Add these standalone declarations to the consuming component's `imports`.

## Usage

```html
<bx-tabs ariaLabel="Project information" [(selectedValue)]="selectedTab">
    <bx-tab label="Documentation" value="documentation">
        <ng-template bxTabContent>
            <app-documentation />
        </ng-template>
    </bx-tab>
    <bx-tab label="Code Examples" value="code" color="accent">
        <ng-template bxTabContent>
            <app-examples />
        </ng-template>
    </bx-tab>
    <bx-tab label="Unavailable" value="unavailable" [disabled]="true" />
</bx-tabs>
```

Initialize `selectedTab` to a tab's value or `null` to select the first enabled tab. Values must be unique within a group. Omitted values receive generated
identifiers.

Use `variant="underline"` for file tabs or a full-width navigation strip. The default `segmented` variant groups the controls in a compact material.

## API

| Declaration           | Input or method                 | Behavior                                                                                                                |
| --------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Tabs`                | `ariaLabel: ResolvableText`     | Accessible group name; defaults to `Tabs`.                                                                              |
| `Tabs`                | `variant: TabsVariant`          | `segmented` or `underline`.                                                                                             |
| `Tabs`                | `selectedValue: string \| null` | Two-way selection model with `selectedValueChange`.                                                                     |
| `Tabs`                | `select(value: string)`         | Selects an enabled tab by value.                                                                                        |
| `Tabs`                | `dragSelection: boolean`        | Defaults to true. Drag with a pointer or hold then drag with touch; release selects using position and recent velocity. |
| `Tabs`                | `retainContent: boolean`        | Defaults to false. Keeps visited lazy panels mounted and preserves their local state.                                   |
| `Tab`                 | `label: ResolvableText`         | Required visible and accessible label.                                                                                  |
| `Tab`                 | `value: string`                 | Unique selection value.                                                                                                 |
| `Tab`                 | `disabled: boolean`             | Removes the tab from selection and keyboard navigation.                                                                 |
| `Tab`                 | `color: TabColor`               | `primary` (default), `accent`, `success`, `danger`, `info`, `warn`, or `grayscale`.                                     |
| `Tab`                 | `textColor: Color`              | Optional ink color revealed on the label and icons inside the selection lens.                                           |
| `Tab`                 | `highlightColor: Color`         | Overrides focus and emitted light, and supplies the revealed color if `textColor` is absent.                            |
| `Tab`                 | `contentColor: Color`           | Optional inherited text color for the panel's content.                                                                  |
| `Tab`                 | `icon: IconName`                | Optional leading Blocks icon.                                                                                           |
| `Tab`                 | `endIcon: IconName`             | Optional trailing Blocks icon.                                                                                          |
| `TabContentDirective` | `ng-template[bxTabContent]`     | Defers construction until selection and destroys the view when deselected by default.                                   |

Labels accept strings or `{ key: 'translation.key' }` using `BX_I18N`. Removing or disabling the selected tab selects the first enabled tab. An empty or fully
disabled group has no selected panel and a `null` model.

## Per-tab colors and icons

```html
<bx-tabs ariaLabel="Workspace">
    <bx-tab label="Overview" icon="house" color="primary">Overview content.</bx-tab>
    <bx-tab label="Checks" icon="badge-check" endIcon="chevron-right" color="success"> All checks passed. </bx-tab>
    <bx-tab label="Activity" icon="activity" color="info" textColor="text-warn" highlightColor="text-warn" contentColor="text-info"> Recent activity. </bx-tab>
</bx-tabs>
```

Color overrides use the existing Blocks `Color` tokens, including semantic tokens such as `text-success` and palette tokens such as `purple-500`. Tokens follow
the active theme. `textColor` supplies the revealed label and icon color; `contentColor` supplies an inherited panel color without overriding projected
components' own semantic styles. Icons are decorative and inherit the header's text color. Their leading/trailing placement follows the text direction.

## Content lifecycle

Direct content is supported for simple panels:

```html
<bx-tabs ariaLabel="Project details">
    <bx-tab label="Overview"><p>Project overview.</p></bx-tab>
    <bx-tab label="Activity"><p>Recent updates.</p></bx-tab>
</bx-tabs>
```

Angular constructs directly projected components eagerly. Use `ng-template bxTabContent` to defer documentation, syntax highlighting or other work until a panel
is first selected. Lazy panels are recreated on each visit by default.

Set `retainContent` on `bx-tabs` to keep visited lazy panels mounted and preserve their local state. Inactive panels are hidden from the page, keyboard
navigation and assistive technology. Their components remain alive until the tab or group is removed, or retention is disabled.

## Appearance

The header uses the shared refractive glass material, including its tint, reflection and accessibility fallbacks, without a separate blur layer over the optical
backing.

The tab container uses the shared control shadow for subtle separation; set `--bx-tabs-header-shadow` to customize it or `none` to remove it.

Tabs use Blocks semantic colors, spacing, radius, focus and surface effects. The moving lens reveals each tab's semantic color where it crosses the label and
icons. As it lands, the refraction fades into a tinted backing and the selected tab renders its text and icons in their native form above it. Use
`color="accent"` or `textColor` to customize that ink. Appearance settings and reduced motion follow `ThemingService` and `BxA11yService`. Forced colors use a
visible selected outline.

On supported browsers, the traveling lens bends the backdrop across a broad curved region at native scale. Its center stays clear, and backdrop colors separate
near the rim. The lens expands within the reserved paint area while pressed or dragged. Use `--bx-tabs-refraction-strength` (default `0.5`) and
`--bx-tabs-refraction-dispersion` (default `0.16`) to tune the effect. Adjust its reach with `--bx-tabs-refraction-min-depth` (default `16px`) and
`--bx-tabs-refraction-depth-scale` (default `1.2`). Browsers using the CSS fallback retain the tinted backing and rim lighting.

The tab rail paints above the header's decorative rim so its moving lens can sample that contour without a straight rim being redrawn over the result.

Tabs resolve their own minimum material opacity inside panels and dialogs. Inactive triggers stay transparent so a containing surface cannot cover the moving
selection with its opacity floor.

Segmented headers default to the shared pill radius. Override it with `--bx-tabs-radius`. `--bx-tabs-header-padding` accepts one length (shared spacing `1` by
default). Trigger and selection corners subtract the header padding, shared border width and the list's 1px inset from the header radius, clamped at zero. Set
`--bx-tabs-header-padding-inline` and `--bx-tabs-header-padding-block` to configure the axes independently. Each accepts one length. Set `--bx-tabs-item-radius`
for an explicit override. Underline tabs retain their edge-corner treatment.

Reduced transparency gives the header and selection opaque neutral fills. Foreground tab triggers leave that selection visible; hover uses a separate neutral
fill. The selected shape and underline remain visible independently of text color, and live preference changes preserve selection, scrolling, and dragging.

`--bx-tabs-panel-gap` customizes the space below the headers. Panels follow the page's natural scroll flow by default. For a bounded viewer, set
`--bx-tabs-panel-overflow: auto` together with `--bx-tabs-max-panel-height` or a constrained group height to keep headers visible while content scrolls. Let the
panel own scrolling instead of also adding scroll containers to nested code blocks. Header labels scroll horizontally only when the actual tab row exceeds the
available width. The decorative layer has a bounded paint margin outside the scroller so stretching and overshoot can extend past the header without adding
scrollbars.

Tabs reserve shared spacing `2` around the header so the lens can expand inside clipped and scrollable layouts. Use `--bx-tabs-header-inset` and
`--bx-tabs-header-block-inset` to adjust the inline and block clearance. The panel retains its full width. Use `--bx-tabs-panel-overflow` to contain panel
content.

## Keyboard and accessibility

Mouse and pen can press a header and drag immediately. Touch swipes retain native horizontal header scrolling and vertical page scrolling. Hold a tab for 200 ms
before dragging to select instead. Pinch zoom and ordinary taps remain available. Set `[dragSelection]="false"` to disable selection dragging for every input
without changing scrolling, clicks, or keyboard navigation.

During selection dragging, the surface tracks the actual gesture and interpolates its width between enabled headers. Panels, `selectedValue`, and ARIA selection
remain committed until release. Releasing over another enabled header selects it, including near its edge. In a gap, the pointer's projected release position
snaps to the nearest enabled edge. If the pointer still points to the starting tab, the lens can carry the selection onto a neighbor after an off-center grab.
Releases past the ends of the row favor the first or last enabled tab. Escape, pointer cancellation, lost capture, window blur, vertical scrolling, or release
beyond the header's vertical tolerance restores the committed selection. External selection, changed geometry and removed/disabled targets cancel stale
gestures. Holding near an overflowing header's edges scrolls continuously using the shared frame clock. Release, cancellation and scroll boundaries stop that
work.

Programmatic changes and clicks use the same retargetable spring. Rapid changes preserve position and velocity, and variable-width headers resize the surface
continuously. There is no entrance movement. Live reduced motion snaps selection and removes pressure/stretch while retaining direct manipulation and selected
state. Reduced transparency uses the engine's opaque fallback independently. The moving surface remains a receiver in the existing lighting engine. Panels
switch immediately to preserve dynamic content height; no panel-position animation is introduced. Programmatic replacement of a focused panel returns focus to
the newly selected header.

Tab enters the selected header; another Tab moves into its panel. Left and Right select and focus the next enabled header, wrapping at the ends and respecting
right-to-left layout. Home and End select the first and last enabled tabs. Native Enter and Space activation also work.

Each header has `role="tab"`, roving `tabindex`, `aria-selected` and a matching `aria-controls`. Panels use `role="tabpanel"`, a matching `aria-labelledby`, and
unique generated IDs. Nested groups maintain independent selection and keyboard handling.

## Playground

Open `/components/tabs` for enabled and disabled tabs, dynamic selection, lazy content and both appearances. The modal and toast configurators also use Tabs for
Documentation, Code Examples and source files.

The pilot controls include unequal-width labels, programmatic selection, dynamic insertion/removal and an overflow list. Compare quick touch swipes with
hold-and-drag, slow placement with short flicks, and stationary edge scrolling. Use `/appearance` for light/dark/custom palettes and independent reduced-motion
and opaque-surface settings.
