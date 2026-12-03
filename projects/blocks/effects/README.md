# Appearance effects

Blocks components use glass through the existing theme system. The `BxSurfaceDirective` applies the same material to custom containers. Labels, inputs and icon
paths retain their native rendering; decorative lighting and blur sit behind content.

## Global configuration

```ts
import { inject } from '@angular/core';
import { ThemingService } from '@filip.mazev/blocks/core';

private readonly themingService = inject(ThemingService);

this.themingService.setAppearance({
  translucency: 0.5,    // 0–1; the midpoint balances clarity and tint
  quality: 'auto',    // auto | baseline | enhanced
  glassiness: 'auto', // auto | off | on
  reducedTransparency: false
});

// Read the current configuration or return to defaults.
const current = this.themingService.appearance();
this.themingService.resetAppearance();
```

Global settings apply throughout the application, including mounted controls and overlays. Color comes from the active Blocks palette and semantic tokens;
changing the palette does not require configuring a separate glass color scheme.

## Custom surfaces

```ts
import { BxSurfaceDirective } from '@filip.mazev/blocks/effects';
```

```html
<section bxSurface class="custom-panel">
    <h2>Project settings</h2>
    <p>This surface inherits the global material.</p>
</section>
```

Provide layout and padding using the existing Blocks styling helpers. The directive supplies the material and token-based default border and radius. Controls
and actionable surfaces get automatic hover/focus lighting; decorative containers receive nearby light without responding to hover themselves. Containing one
input does not turn a panel into an interactive surface. Wrappers inside `bx-form-field` retain field interaction; custom control wrappers outside a field can
opt in with `bxSurfaceInteractive`. Components can override the default border and radius with their existing tokens.

| Input                       | Default                                                      | Local override                                                                              |
| --------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `bxSurfaceTranslucency`     | Global translucency                                          | 0–1                                                                                         |
| `bxSurfaceGlassiness`       | Off unless selected                                          | `auto`, `off`, or `on`; baseline and accessibility settings take precedence                 |
| `bxSurfaceInteractive`      | Automatic control/action detection                           | Boolean; explicitly enables or disables interaction lighting and press deformation          |
| `bxSurfaceEmission`         | Theme accent (error color in invalid fields)                 | CSS color override, or `false` to disable automatic emission while retaining press feedback |
| `bxSurfaceEmissionSpill`    | `neutral`                                                    | `none`, `neutral`, `tinted`, or `color` for nearby interaction reflections                  |
| `bxSurfaceEmissionOrigin`   | Entire surface                                               | Descendant CSS selector for the visible light source; no match falls back to the host       |
| `bxSurfaceEmissionStrength` | `1`                                                          | Local 0–2 emission multiplier; leaves reception and pressure feedback unchanged             |
| `bxSurfaceFocusEmission`    | Fields: surface emission color; actions: keyboard focus only | Explicitly illuminate for any focus using this color                                        |
| `bxReducedTransparency`     | Global setting                                               | Boolean                                                                                     |

Omit local inputs to keep the surface connected to application settings. A deliberate local override continues to take precedence until removed.

Noninteractive surfaces retain received lighting but do not apply pointer pressure or the refractive active tint.

Disable automatic emission independently of press feedback and received lighting with `[bxSurfaceEmission]="false"`. This also suppresses the default keyboard
focus emission. An explicit `bxSurfaceFocusEmission` can opt the surface back into focus-only emission. Hiding decoration with CSS opacity does not disable a
source in the lighting runtime.

```html
<button bx-button bxSurface [surfaceEffects]="false" [bxSurfaceEmission]="false" variant="tonal">Local interaction feedback</button>
```

Here `[surfaceEffects]="false"` lets the directive own the button's material without mounting a second surface. The `/components/surface` playground includes a
Blocks checkbox that switches between the neutral default and colored spill.

## Glassiness and translucency

Translucency controls tint and blur from 0 to 1, with a default of 0.5. Its material strength is `0.85 × (1.08 × value − 0.08 × value²)`. The slider retains its
50% default, with a lighter backing of about 45.6% tint and 8.7px blur at that midpoint. The endpoints remain 6% and about 72.5% tint. Active refraction uses
the stronger readability floor described below. The midpoint exposes about 35% more backdrop than the previous curve. Reduce transparency remains the explicit
opaque presentation.

Navigation, SidePanel and modal surfaces follow the global material with 45 percentage points of extra opacity, bounded by a 52% readability minimum. Their
default backing is about 90.6% opaque, retaining visible translucency. `--bx-side-nav-material-opacity`, `--bx-top-nav-material-opacity` and
`--bx-panel-material-opacity` override those component floors. Modal nesting can require an even stronger backing.

Dropdowns keep the classic blur-and-tint material. Their backing adds 18 percentage points to the shared material opacity, reaching about 63.6% at the default
translucency. `--bx-dropdown-opacity` overrides that default and `--bx-dropdown-min-opacity` optionally sets a floor. Dropdowns, dialogs, drawers and side
panels do not opt into SVG refraction; their existing disclosure animations are unchanged.

TimeWheel, held slider thumbs and the traveling circular Stepper selection use bounded local glass lenses. They reuse the shared renderer and honor global
baseline, Off and accessibility preferences.

Glassiness is an opt-in enhancement. Ordinary components keep the existing material. Select individual buttons or custom surfaces:

```html
<button bx-button variant="icon" glassiness="auto" aria-label="Bookmark">…</button>
<section bxSurface bxSurfaceGlassiness="auto">…</section>
```

`themingService.setAppearance({ glassiness: 'auto' })` sets the browser policy for selected elements; it never enables every surface. Automatic works on
Chromium browsers and uses frosted, tinted material with rim lighting elsewhere. `off` is an application-wide switch. `on` bypasses automatic device hints and
allows testing SVG backdrop support on another browser. Enhanced returns to Automatic when Glassiness is Off, and the Playground disables that option until
glassiness is enabled. Baseline, opaque intent fills, nested-surface guards and accessibility preferences still win. Asymmetric or elliptical corners use the
CSS material.

Automatic rendering uses a cached displacement field with a flat face and curved rim. The rim bends the live backdrop inward using the material's refractive
index, with optional bounded color separation. Enhanced also reflects surrounding pixels. Both qualities use the shared lighting engine for rim highlights from
nearby content, authored lights, and interaction. The global baseline and device policy still apply to `bxSurfaceQuality="enhanced"`. The overview's three
feature cards and the toast wrappers opt into Enhanced. Toasts default to four open notifications. Applications can choose `glassQuality: 'auto'` or
`glassiness: 'off'` in toast settings. Hidden receivers suspend filter work, maps are shared by effective geometry, reflections reach at most 64 CSS pixels
beyond a surface, and reflection invalidation is rate limited.

Text, placeholders and icons retain their theme or component foreground colors as content moves underneath. Refraction uses a fixed readability backing instead
of sampling the backdrop to change text color. At the clearest slider setting its default tint is at least 72%, with 0.5px blur. Blur follows the slider from
0.5px through about 2.8px at the midpoint to 9.2px at maximum, preserving a sharper refractive appearance at low settings. Increasing translucency adds tint and
blur; the default midpoint is about 80.8% tint and the maximum about 89%. Active, selected and open-popup controls use at least 90% tint for their semantic
foregrounds. Component opacity constraints can request a stronger backing. Reduced transparency still supplies the fully opaque presentation.

Customize `--bx-refraction-min-opacity` (0.72), `--bx-refraction-min-blur` (0.5px), or `--bx-refraction-blur` for application-specific materials. Custom
backgrounds and foreground colors should preserve readability. Ambient edge lighting continues to sample the scene without changing text or icon colors.

Additional surface variables include `--bx-refraction-blur`, `--bx-refraction-saturation` (1.15), `--bx-refraction-contrast` (0.94),
`--bx-refraction-dispersion` (0–0.4, defaults to 0.26) and `--bx-refraction-reflection-opacity` (1). Dispersion makes high-contrast backdrop edges split into
color at the curved rim. Set it to zero to use a single displacement pass. Existing `--bx-glass-blur`, `--bx-glass-surface`, `--bx-glass-opacity` and radius
tokens still apply. CSS supplies the live backdrop; TypeScript assembles cached grayscale PNG displacement maps in SVG. The Nordify MIT notice is retained.
Standard and WebKit declarations are supplied, with standard CSS for other engines.

Local optical surfaces can tune `--bx-refraction-strength` from `0` to `1` (default `1`) and `--bx-refraction-magnification` from `1` to `2` (default `1`).
Strength adjusts edge displacement; magnification enlarges the actual backdrop around the surface center, affecting only content covered by the lens. The
Stepper uses this to magnify icons and connecting lines during travel without scaling the source content. The default magnification bypasses the additional
sampling stages. These settings do not opt a surface into refraction or override global appearance/accessibility policy. `--bx-refraction-depth-scale`
independently multiplies the optical region's depth relative to the corner radius (default `1`, clamped to `0.25`–`4`). The region cannot exceed half the
shorter surface dimension. This changes refraction coverage without changing the silhouette or reflection geometry.

The distributed `effects/effects.css` path is unchanged. Its source is `effects/effects.scss`; `npm run tools:build-effects` regenerates it, and normal build
scripts run this automatically. Explore the selected controls and slider at `/appearance`.

### Migration

The former numeric `glassiness` setting is now `translucency`. Rename `bxSurfaceGlassiness` (numeric) to `bxSurfaceTranslucency`. The scalar CSS property is now
`--bx-translucency`. Persisted older preferences migrate automatically; normalized values use the new curve.

## Composition and motion

Use a single backing per physical surface. For example, a menu owns the backing while menu-item content shares it; a form-field label does not need an extra
blurred card. Apply `bxTransition="fade"` on a dropdown to fade its menu without resizing its contents. The fade runs on the material itself, preserving the
configured translucency and blur throughout the animation.

Buttons, links, native field surfaces and elements with actionable ARIA roles illuminate their own material on hover, press, or keyboard focus. Hover and press
can cast a faint neutral reflection onto adjacent glass. Editable fields also illuminate for pointer focus. Checked, pressed, selected, current and expanded
popup states retain the local light. Plain disclosure controls use their ordinary interaction states.

Panels, sections and other decorative containers can pick up subtle color from foreground and background content. The runtime samples CSS backgrounds and local
pixels from visible images, video and canvas. Use `bxSurfaceInteractive` for custom interaction and `bxSurfaceEmission` to override the local semantic color.
Set `bxSurfaceEmissionSpill="color"` for a deliberately colored light source, or `"none"` to confine interaction reflections to the source. The light follows
the surface geometry, or the descendant selected by `bxSurfaceEmissionOrigin`, rather than mouse coordinates. For example,
`bxSurfaceEmissionOrigin=".status-dot"` confines the emitted light to a status marker while hover, selection and keyboard focus remain on the whole control.
When that descendant also owns a registered surface, its existing renderer paints the emitted rim too. Source teardown or an origin change clears the delegated
rim. Unregistered descendants continue to supply bounds while the host paints its own rim.

Presses use the shared pressure spring for a soft inset sheen. Blocks buttons keep labels and icons undistorted inside a fixed hit area; quick taps still
receive visible material feedback. Pointer release/cancellation, keyboard release, focus loss, hidden documents, and teardown clear press state. Touch hover
does not latch. Reduced motion uses static press feedback.

The surface renderer does not reposition application content; controls own selection and pointer gestures. Spatial highlights are a lightweight lighting
approximation, while backdrop blur uses browser compositing. These effects do not ray-trace arbitrary DOM content. Rendering quality can add supported
enhancements, and baseline/solid modes remain available for constrained devices.

## Accessibility and lifecycle

`BxA11yService` controls reduced motion. Reduced transparency, unsupported backdrop filters and forced colors use opaque surfaces. Give controls visible or
accessible labels independently of the glass decoration.

The directive initializes only in the browser, runs decorative updates outside Angular and tears down its resources when the host is destroyed. Do not directly
mount a second engine surface on a host already owned by the directive or a Blocks component.

## Framework independent engine

The stepper and tabs pilot shares `createSpringMotion`, `ISpringMotion`, `MOTION_PRESETS`, and `paintMotionStyles` from the runtime entry point. These extend
the existing exact spring and lazy frame scheduler; they introduce no additional lighting renderer or theme token collection. See the
[runtime motion contract](runtime/README.md#retargetable-selection-motion). The validated patterns also support slider/toggle feedback, moving menu/option
highlights, and restrained overlay motion.

The `@filip.mazev/blocks/effects/runtime` entry point included in Blocks exports the native DOM surface and transition APIs. Refer to its README for non-Angular
use. The native runtime does not import Angular.

## Playground

Use `/appearance` to configure the entire application and `/components/surface` to inspect a custom surface.

Inputs, searches, selects, checkboxes, radio buttons and switches inherit automatic interaction lighting. Visible errors cast a soft, short-range danger
reflection onto nearby glass in the same form. The invalid field keeps its own danger contour, error message and focus treatment. Projected native controls
wrapped in `bxSurface` inside `bx-form-field` share the field material.

## Visual state transitions

Use [VisualTransition](components/visual-transition/README.md) for keyed icon/spinner changes and
[BxVisualPresenceDirective](directives/visual-presence/README.md) for persistent visual layers. Both reuse the shared spring and live reduced-motion policy.

For passive or inert visuals covered by a containing hit area, `bxSurfaceLightingTarget` (runtime `lightingTarget`) optionally supplies that containing element
for lighting visibility checks. Surface dimensions, lighting geometry and interaction ownership stay on the original visual; omission uses the surface itself.

## Swipe rows and semantic action materials

[SwipeActionsDirective](../forms/directives/swipe-actions/README.md) moves the primary control at its original dimensions, carrying its rounded material and
lighting with it. The host clips overflow and leaves the action gutter transparent. Generic rows put optional material on their primary control and
`bxSwipeContent` on its inner content; MenuItem adapts automatically. `--bx-swipe-content-gap` separates content from capsules. Capsule and circular paging
contours stay independent of the row radius, including live zero-radius overrides.

Filled controls inside a shared selection menu use `data-bx-selection-exclude` to keep their own semantic hover/active backgrounds and paired foregrounds. The
existing row selection mechanism ignores those controls instead of painting another backing. Overflow uses a directional mask over the same material; forced
colors omit that mask. Paging reuses the exact shared spring and yields to native touch/trackpad scrolling.
