# Button

An action control with Blocks intent colors, familiar variants and visible focus.

## Import

```ts
import { Button } from '@filip.mazev/blocks/forms';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<button bx-button variant="filled" (click)="save()">Save changes</button>
```

## API

`variant`: text, filled, tonal, icon, fab, mini-fab, extended-fab. `color`: primary, accent, success, danger, info, warn, grayscale. `outlined`, `elevated`,
`disabled`, and `interactive` control presentation and availability.

`shape` defaults to `default`. Use `shape="capsule"` with a filled semantic variant for a horizontal pill icon action. Give an icon-only action an accessible
name. For a label inside the capsule, use `--bx-button-capsule-width: fit-content`, `--bx-button-capsule-height: auto` and give the button padding. The
Playground uses these settings for its text-bearing capsule.

```html
<button bx-button variant="filled" shape="capsule" color="danger" aria-label="Delete"><bx-icon name="trash-2" /></button>
```

`--bx-button-capsule-height` defaults to `spacing(10)` and width to `spacing(10) × 2.5`. Both can be overridden without affecting other shapes;
`--bx-button-capsule-min-width` defaults to `spacing(10)` and `--bx-button-capsule-min-height` to `spacing(8)`. Icons remain centered.
`--bx-button-capsule-radius` defaults to the shared pill radius locally, preventing an ancestor row radius from flattening its material.
[Shared swipe actions](../../directives/swipe-actions/README.md) uses this shape with captions underneath.

`glassiness` defaults to `'auto'`; use `'off'` for an opaque button. Set `glassiness="auto"` for supported browsers, or `"on"` to test other engines.
Application-wide Off, baseline quality and accessibility still take precedence. Filled actions retain their opaque semantic fill and paired foreground contrast.
The shared optical filter composes tinted backdrop reflections over that fill, so dark surroundings do not darken the entire action. Other glass button variants
use the common legibility tint. Refraction and sampled reflections share one backdrop capture, including under Enhanced. Text and icons retain their theme
colors.

```html
<button bx-button variant="icon" glassiness="auto" aria-label="Bookmark">
    <bx-icon name="bookmark" />
</button>
```

Use the active palette's second tone for supporting actions:

```html
<button bx-button variant="tonal" color="accent">Explore</button>
```

Loading crossfades through the shared visual presence resource. Standard and custom `bxButtonIcon` visuals retain their layout slot; the spinner remains
centered over that slot, including SVG icons and RTL layouts. Text-only labels fade without scaling and retain their accessible name. Button dimensions and
neighboring action wrapping stay stable; live reduced motion snaps immediately.

## Appearance

Appearance uses Blocks semantic colors, spacing, radius and motion tokens. Glass surfaces inherit the application configuration from `ThemingService`; adjusting
translucency updates existing components and overlays. Icon, tonal and outlined glass buttons follow the full translucency range without a minimum
button-specific tint. Content-only parts share their containing surface instead of adding another backdrop filter.

Interactive button variants illuminate their own material on hover, press and keyboard focus. Colored buttons use a tone-matched hover fill and lend a little of
their hue to faint reflections on adjacent glass. Tonal buttons carry their hue into the hover contour and nearby reflections. Filled success, danger and
warning actions cast mostly neutral reflections. Text buttons use their underline hover and focus outline. The same local light remains active for
`aria-pressed="true"`, `aria-selected="true"`, a current `aria-current` value, or an expanded popup trigger (`aria-expanded="true"` with `aria-haspopup`). Plain
expansion controls, such as a rail collapse action, do not acquire selected styling solely from `aria-expanded`. If an application used expansion as a toggle
selection, use `aria-pressed` for that toggle instead. Primary and grayscale buttons use the primary palette role; accent buttons use the second tone; success,
danger, info and warning buttons use their semantic color. Disabled and noninteractive buttons do not emit. Pointer focus alone does not keep an action
illuminated after the pointer leaves; focus stays on the native control and keyboard focus remains visible. Touch does not latch hover illumination. No
additional effects directive or lighting configuration is needed.

Selected actions also retain an inset contour independently of lighting or transparency. Selected text buttons underline their label. These cues track the same
ARIA selection states and do not change the hit target or label dimensions.

Filled buttons retain their semantic background and paired foreground color across translucency settings and reduced transparency, including hover and press.
Filled actions use an opaque palette fill and a foreground matched to each interaction state. Surface lighting remains active; tonal and outlined actions retain
translucency. Text buttons have no background, border, shadow or backdrop blur; hover underlines the label and keyboard focus retains a visible outline. Tonal
and outlined buttons keep their glass backing.

Disabled actions use an opaque `--bx-bg-element` backing, `--bx-text-secondary` ink and `--bx-border-default` contour without whole-control opacity. Customize
these with `--bx-button-disabled-background`, `--bx-button-disabled-color` and `--bx-button-disabled-border`. Loading retains the normal action's material and
accessible name. Solid semantic backings stay painted even when an inert catalog or nested compositor provides empty backdrop pixels.

### Geometry and optical padding

Filled and tonal actions share `--bx-geometry-control-md` as their minimum block size, so height no longer depends on the ambient line height. Multiline and
translated labels still grow past that minimum.

A filled, tonal or extended floating action with one leading or trailing icon reduces only that side's padding by a bounded share of the icon size. Both sides
honor the curvature minimum. Text-only actions and actions with multiple projected visuals use symmetric padding. Icon-only circles and fixed capsules center
the visual within their dimensions. Set `--bx-button-optical-correction: 0px` on buttons in an aligned column to keep their padding symmetric.

```text
opticalCorrection = clamp(0px, iconSize × 0.15, 3px)
iconSidePadding   = max(curvatureClearance, padding − opticalCorrection)
textSidePadding   = max(curvatureClearance, padding)
```

| CSS variable                     | Default / behavior                                                                                                |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `--bx-button-radius`             | Rounded rectangle defaults to `radius(md)`; icon, floating and capsule shapes use `pill`                          |
| `--bx-button-padding-inline`     | Inline padding for the text side; `spacing(4)`, `spacing(6)` for the extended floating action                     |
| `--bx-button-min-block-size`     | `--bx-geometry-control-md` for filled and tonal actions, `--bx-geometry-control-xl` for extended floating actions |
| `--bx-button-padding-block`      | `spacing(2)`; block padding of filled and tonal actions                                                           |
| `--bx-button-content-block-size` | The larger of one line box and the button icon token. Override for a taller projected content envelope.           |
| `--bx-button-icon-size`          | `var(--bx-geometry-icon-md)`; drives the optical correction                                                       |
| `--bx-button-optical-correction` | Resolved clamp() correction; set it to `0px` to keep symmetric padding                                            |
| `--bx-corner-smoothing`          | `var(--bx-geometry-smoothing-control)`; superellipse argument for rounded rectangles                              |
| `--bx-curvature-inset`           | Resolved geometric clearance from the surface boundary                                                            |

Capsules, circles, and floating actions keep their circular silhouette. Continuous corners are a progressive enhancement over the same `border-radius`; see
[Core geometry](../../../core/README.md#geometry-and-shape).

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

Press feedback keeps button labels and icons undistorted. Translucent glass buttons deepen their existing inset reflection and gather a soft theme-colored
sheen; solid filled and floating actions use their semantic pressed color. The shared pressure spring returns the material to rest, including quick taps. The
hit area, text geometry, layout, and overlay origin stay fixed. Release, cancellation, blur, and removal clear pressure. Text buttons and surface opt-outs
retain native press feedback.

| CSS variable               | Default / behavior                                                                      |
| -------------------------- | --------------------------------------------------------------------------------------- |
| `--bx-button-press-shadow` | Semantic inset shadow for translucent buttons; `none` for solid filled/floating actions |
| `--bx-glass-press-opacity` | `0.6` for translucent buttons; `0` for solid filled/floating actions                    |

The former `--bx-button-press-compression` and `--bx-button-press-offset` content effects have been removed deliberately; remove those overrides when migrating.
Customize the supported material variables instead. Reduced motion keeps static color/inset/underline feedback. Reduced transparency retains the opaque pressed
appearance. Forced colors preserve a visible pressed outline; disabled and noninteractive controls do not illuminate.

## Behavior and accessibility

Use the native `button[bx-button]` selector for actions and `a[bx-button]` with a real `href` for navigation. Give icon-only actions an accessible label.
Disabled actions do not emit an action through a click listener.

`surfaceEffects` defaults to `true`. Set `[surfaceEffects]="false"` for dense collections such as the icon catalog to retain Blocks button styling, theme
updates, focus, loading and disabled behavior without mounting per-button runtime glass lighting or deformation. It can be changed while mounted. An explicitly
applied `bxSurface` directive continues to own its surface independently.

### Motion and material response

Surface-backed buttons reuse the existing pressure spring on their material, with fixed text and icon geometry. Repeated presses remain responsive, and reduced
motion retains static press feedback. Inspect `/components/button`.

Filled/floating intent emits more strongly than outlined, tonal, icon, or grayscale intent. Danger and warning receive modest semantic emphasis. This local
calibration uses the existing surface engine and leaves environmental reception independent; original fills, colors, and public appearance inputs remain intact.

### Stable busy geometry

Loading preserves the button's outer dimensions and accessible name. A projected Blocks icon or `[bxButtonIcon]` is replaced by a spinner with its measured
size. A text-only action keeps its label in layout and the accessibility tree while a centered spinner temporarily covers its visual label. Native disabled and
busy guards reject repeated activation. `/components/button-loading` demonstrates text-only, standard icon, custom icon and icon-only paths together.

The `/components/button` status-action row compares filled and tonal info, success, warning and danger text on their actual shared materials.

Small status copy uses the shared `text-<status>-readable` foreground, while expressive icons and lighting retain the original `text-<status>` color. Filled
status surfaces use their paired `on-<status>` ink, with separate hover/active roles where applicable. These additive roles preserve the original fills and only
adjust foregrounds that need contrast. See [Core's readable status roles](../../../core/README.md#readable-status-roles).

## Playground

Open `/components/button` for filled, tonal, text, icon, outlined, floating, disabled, and runtime-effects-disabled examples with observable action results.
Press and release with mouse, touch, Enter, or Space, then move the pointer away while leaving focus on the button to inspect its resting state. The global
Appearance controls also exercise theme, translucency, and reduced-motion changes.

## Asynchronous actions

`loading` enables a spinner, exposes `aria-busy`, and disables activation independently from the `disabled` input. When loading ends, the original disabled
state is retained. The spinner appears before the text and replaces a projected Blocks icon at its original size, including under page zoom or surface
transforms. An icon-only button retains its accessible name and dimensions.

```html
<button bx-button type="button" variant="filled" [loading]="saving()" (click)="save()"><bx-icon name="save" size="20" />Save changes</button>
```

For another icon implementation, import `ButtonIconDirective` and mark its element `bxButtonIcon`. Plain text buttons get an icon-sized spinner only during
loading. Spinner colors inherit the button foreground; `BxA11yService` removes rotation in reduced-motion mode.

Open `/components/button-loading` for fake asynchronous actions with and without icons. Application code owns the promise and loading state.

## Custom icon positions

Project noninteractive elements marked `bxIconStart` or `bxIconEnd` to place logos or custom visuals beside the label. Import `IconContentDirective` from
`@filip.mazev/blocks/primitives`. These slots take precedence over the built-in icons in the same positions. Keep the identifying label visible and mark
decorative content appropriately. See the [shared slot guide](../../../primitives/directives/icon-content/README.md).

## Copy and confirm types

`buttonType` selects `default`, `copy` or `confirm` independently of `variant` and the native HTML `type`. Keep `type="button"` on action buttons inside forms.
Copy and confirm own activation and prevent native navigation/submission and ordinary click handlers; bind `copied`, `copyFailed` or `confirmed` for application
work. A default button retains its existing click and submit behavior.

```html
<button
    bx-button
    type="button"
    buttonType="copy"
    variant="tonal"
    [copyConfig]="{ text: source(), resetAfterMs: 2000, iconPlacement: 'end', toast: { position: 'top-center', content: { key: 'clipboard.copied' } } }">
    Copy code
</button>
<button
    bx-button
    type="button"
    buttonType="confirm"
    variant="tonal"
    glassiness="auto"
    [confirmConfig]="{ holdToConfirm: true, holdDurationMs: 1250, icon: 'save', holdingText: 'Keep holding to save', successText: 'Saved changes' }"
    (confirmed)="save()">
    Save theme
</button>
```

All clipboard settings live in `ICopyButtonConfig`; confirmation uses `IConfirmButtonConfig`. Optional application defaults use
`{ provide: BX_BUTTON_DEFAULTS, useValue: { copy: { toast: true }, confirm: { resetAfterMs: 2000 } } }`. Instance properties override shared settings, then
library defaults apply. Partial toast objects retain unrelated shared toast properties. Explicit `false`, zero and empty text remain meaningful.

| Property                   | Default                             | Behavior                                                                                                        |
| -------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `text` (copy)              | `''`                                | Literal clipboard text, or a synchronous function called on activation. Never translated or included in events. |
| `resetAfterMs`             | `1600`                              | Completion checkmark and disabled duration in milliseconds; zero allows reuse on the next turn.                 |
| `icon`                     | `copy` / `shield-check`             | Idle Lucide glyph.                                                                                              |
| `successIcon`              | `check`                             | Completion glyph in the same stable slot.                                                                       |
| `showIcon`                 | `true`                              | Show the built-in glyph in both states; false removes the slot.                                                 |
| `iconPlacement`            | `start`                             | Logical `start` or `end`; start is left in LTR.                                                                 |
| `successLabel`             | `Copied to clipboard` / `Confirmed` | `ResolvableText` announcement that preserves the visible label and accessible name.                             |
| `errorLabel` (copy)        | `Copy failed`                       | `ResolvableText` announcement after a failed write; no cooldown or success toast starts.                        |
| `toast`                    | `false`                             | Enable the success toast with true or configure it with the object below.                                       |
| `holdToConfirm` (confirm)  | `false`                             | Confirm automatically when a hold completes instead of on a click.                                              |
| `holdDurationMs` (confirm) | `1000`                              | Required hold time in milliseconds; zero completes on the next animation frame.                                 |
| `holdLabel` (confirm)      | `Hold to confirm`                   | Translated accessible hold instruction. Keep a visible hold instruction near important actions.                 |
| `armedLabel` (confirm)     | `Activate again to confirm`         | Translated instruction for click-only assistive technology.                                                     |

The optional `IButtonFeedbackConfig` toast accepts `position` (all six Toastr screen positions, default `bottom-right`), `content` (`ResolvableText`, defaulting
to the completion label), `durationInMs` (default `2400`; zero persists with a close action), `icon` (default `check`), `showIcon` (default `true`) and
`iconPlacement` (`start` by default). It uses the existing neutral glass toast, inherits live theme and translation changes, and belongs to the nearest modal.

The glass stays hidden until a hold starts. Its moving front uses the Tabs local refraction renderer and lens rim, with a shallow optical band, restrained
dispersion, and slight magnification, above the native ink while its material stays behind it. Global glassiness, quality, reduced transparency and reduced
motion remain authoritative. `--bx-button-hold-refraction-strength`, `--bx-button-hold-refraction-dispersion`, `--bx-button-hold-refraction-depth` and
`--bx-button-hold-refraction-magnification` customize the existing optical renderer (defaults `0.5`, `0.26`, `5px` and `1.08`, respectively). Chromatic
separation follows the actual backdrop detail at the advancing rim. Browsers using the same CSS fallback as Tabs, including Safari in automatic glassiness,
retain the material and rim lighting without SVG backdrop distortion or RGB separation.

Filled variants use a distinct hold material resolved against the actual label and backing colors, retaining contrast headroom for received light.

Hold confirmation fills an inset surface using the existing Blocks lighting renderer and a coordinated light at the advancing fill edge without scaling text,
changing dimensions or adding scroll overflow. `--bx-button-hold-emission` customizes its light color and `--bx-button-hold-fill` overrides its semantic fill
and `--bx-button-hold-inset` controls the inner gap (defaulting to the border width). Pointer/touch and Space/Enter holds share the same clock. The fluid and
elastic runtime presets carry fill retraction and material squash/stretch; labels and hit targets remain stable. The fill accelerates and decelerates through
the broad bell-shaped velocity curve while pressure and release use the shared springs. Confirmation fires immediately when `holdDurationMs` elapses. Before
completion, release, leaving the button, pointer cancellation, lost capture, Escape, focus loss, hidden documents, disabled/loading changes and configuration
changes cancel without emitting `confirmed`. Native touch scrolling and zoom remain available. Under reduced motion the direct hold progress remains visible,
without an added decorative animation. Click-only assistive technology can activate twice within five seconds instead of holding. An ordinary pointer click
never bypasses the hold.

Completion indicates a clipboard write or committed confirmation intent. It does not imply a successful asynchronous save: the application owns `loading`,
errors and completion of that work. Clipboard writes use Angular CDK Clipboard and require a browser user action. Use a native button for built-in keyboard
semantics. Give icon-only actions an accessible name and avoid projecting a second copy/confirm icon unless intentional.

Optional `holdingText` (confirm) and `successText` (copy or confirm) accept `ResolvableText`. The visible text changes only when supplied, and all configured
labels share one reserved grid cell so the button keeps its maximum width and height across states. Inactive labels stay out of the accessibility tree.
`activeText()` returns the resolved state text or undefined when projected content is active; keep an explicit `aria-label` in sync, or let visible text name a
native button. Use the built-in `icon` or named `bxIconStart`/`bxIconEnd` slots alongside state labels.

The hold glass grows from a small rounded volume with the fill. Its own shape deforms through the existing elastic spring; it does not enter from outside the
button. Optical magnification bends content separately from chromatic dispersion, keeping the shallow rim readable. The configured hold duration remains the
confirmation deadline regardless of the velocity curve. Explicit dimensions preserve the growing shape in WebKit without letting its height cap constrain the
fill width. Completion text describes committed confirmation intent; applications still own asynchronous work.

Completion cooldown uses `aria-disabled` and the same activation guards while retaining keyboard focus and a valid modal return target. Explicit `disabled` or
`loading` still applies native disabling. Key auto-repeat cannot restart a copy/confirm action after its cooldown without a fresh press.

## Token-based borders

Use `borderConfig` to customize the painted surface with the shared `IBorderConfig` contract from `@filip.mazev/blocks/core`:

```html
<bx-button [borderConfig]="{ visible: true, width: '2', style: 'solid', radius: 'lg', sides: 'all' }" />
```

Widths and line styles come from the generated border token scales; radii use the existing radius scale. Color accepts semantic and palette color tokens. Use
`sides: ['left', 'bottom']` or any other subset for selected edges; omission selects all edges when visible is true. Omitted members preserve this component's
default presentation. See the [shared border API](../../../core/README.md#token-based-borders) for precedence, live updates and plain HTML usage.
