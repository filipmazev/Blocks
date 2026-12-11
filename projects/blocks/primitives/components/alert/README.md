# Inline alert / banner

Inline feedback and general banners for default, info, danger, warning and success states.

## Public import

```typescript
import { Alert } from '@filip.mazev/blocks/primitives';
```

## Usage

```html
<bx-alert tone="success" title="Saved" message="Your changes are ready." />
<bx-banner tone="warning" title="Review needed" [dismissible]="true" [(visible)]="visible" dismissFocusTarget="restore-banner">
    Some settings need your attention.
</bx-banner>
@if (!visible) { <button id="restore-banner" (click)="visible = true">Restore banner</button> }
```

## API

| API                  | Default              | Behavior                                                                               |
| -------------------- | -------------------- | -------------------------------------------------------------------------------------- |
| `glassiness`         | auto                 | Shared glass policy: `auto`, `on`, or `off`; accessibility preferences take precedence |
| `tone`               | default              | `AlertTone`                                                                            |
| `title / message`    | absent               | `ResolvableText`; projected content is also supported                                  |
| `dismissible`        | false                | Shows a named native close action                                                      |
| `dismissLabel`       | Dismiss notification | Translatable action name                                                               |
| `emissive`           | true                 | Steady illumination of the banner and neighboring Blocks surfaces                      |
| `emissionColor`      | tone text color      | Optional semantic light-color override                                                 |
| `emissionIntensity`  | 0.6                  | Neighboring light strength, clamped to 0–4                                             |
| `emissionRadius`     | 320                  | Neighboring light falloff in CSS pixels                                                |
| `visible`            | true                 | Two-way visibility model                                                               |
| `announcement`       | off                  | `AlertAnnouncement`: off, polite or assertive                                          |
| `dismissFocusTarget` | absent               | Optional element or element ID to focus after keyboard dismissal                       |
| `dismissed`          | —                    | Emitted on dismissal                                                                   |
| `dismiss()`          | —                    | Respects dismissible and visible                                                       |

`bx-banner` is an alternate selector for `Alert`. Project optional actions with `bxAlertActions`.

## Appearance and customization

`--bx-alert-background`, `--bx-alert-color`, `--bx-alert-border`, `--bx-alert-radius`, `--bx-alert-padding`, `--bx-alert-gap`, `--bx-alert-shadow`,
`--bx-alert-min-opacity`, `--bx-alert-light-opacity` and `--bx-alert-rim-opacity`. Borders use the tone color at 44.8% opacity by default; increased contrast
restores the full tone color, and `--bx-alert-border` always accepts an explicit override. Interior light opacity defaults to 0.32 and rim light opacity to 0.8
to keep illumination gentle while preserving the glass material. The shared refractive glass surface follows application translucency and reduced transparency.
Set `glassiness="off"` for an opaque banner. Borders have a uniform width; the old `--bx-alert-accent-width` is no longer used. The severity palette, icon, soft
glow and steady light follow the same material and emissive mechanisms as toasts, without entrance, exit or progress animations. Optional `data-bx-light-scope`
on an owning container limits neighboring illumination to that scene.

Rounded surfaces also use the shared `continuous-corners()` enhancement: `corner-shape: superellipse()` follows the same `border-radius` and is applied only
where the browser supports it, so the fallback stays the exact circular corner. Override `--bx-corner-smoothing` on one surface to change its argument;
capsules, circles and markers keep their silhouette.

## Behavior and accessibility

Static content is silent by default. Use polite for changing status and assertive for urgent errors; the live text excludes the action slot. Supply descriptive
text as well as a tone. Content and actions wrap at narrow widths. If dismissal removes the focused control, provide dismissFocusTarget or manage focus through
dismissed. Focus restoration waits for rendering, so the destination may be created conditionally after dismissal.

Small status copy uses the shared `text-<status>-readable` foreground, while expressive icons and lighting retain the original `text-<status>` color. Filled
status surfaces use their paired `on-<status>` ink, with separate hover/active roles where applicable. These additive roles preserve the original fills and only
adjust foregrounds that need contrast. See [Core's readable status roles](../../../core/README.md#readable-status-roles).

## Playground

`/components/alert` includes live examples and shared appearance controls.

Project a noninteractive `bxIconStart` visual to replace the leading status icon while preserving the alert title, message and announcements. See the
[custom icon slot guide](../../directives/icon-content/README.md).

## Token-based borders

Use `borderConfig` to customize the painted surface with the shared `IBorderConfig` contract from `@filip.mazev/blocks/core`:

```html
<bx-alert [borderConfig]="{ visible: true, width: '2', style: 'solid', radius: 'lg', sides: 'all' }" />
```

Widths and line styles come from the generated border token scales; radii use the existing radius scale. Color accepts semantic and palette color tokens. Use
`sides: ['left', 'bottom']` or any other subset for selected edges; omission selects all edges when visible is true. Omitted members preserve this component's
default presentation. See the [shared border API](../../../core/README.md#token-based-borders) for precedence, live updates and plain HTML usage.
