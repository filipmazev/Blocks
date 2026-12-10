# Appearance effects

Blocks components use glass through the existing theme system. The `BxSurfaceDirective` applies the same material to custom containers. Labels, inputs and icon
paths retain their native rendering; decorative lighting and blur sit behind content.

Surfaces use an opaque semantic backing by default. Opt into the shared refraction material with `bxSurfaceGlassiness="auto"` on `bxSurface`, or
`{ glassiness: 'auto' }` with `mountSurface()`. Card and SidePanel expose `glassiness="auto"` for selected floating/showcase surfaces; both default to `'off'`.
Buttons default to `'auto'`; `glassiness="off"` restores an opaque action. Application glass quality, reduced transparency, contrast and browser support remain
authoritative. Opaque parents allow child controls to refract local content; nested glass avoids redundant optical passes unless explicitly requested.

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
| `bxSurfaceGlassiness`       | Opaque unless selected                                       | `auto`, `off`, or `on`; baseline and accessibility settings take precedence                 |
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

Translucency controls the shared glass tint and blur from 0 to 1, with a default of 0.5. Material strength is `m = 0.85 × (1.08 × value − 0.08 × value²)`.
Opted-in glass defaults to `0.72 + 0.2m` tint: 72% at the clearest setting, about 80.8% at the midpoint, and 89% at maximum. The tint preserves legibility,
including on colored surfaces. Reduced transparency supplies fully opaque presentation.

Navigation and SidePanel surfaces are opaque by default. Card and SidePanel expose `glassiness` for explicit optical presentation. Modal surfaces, drawers,
buttons, tab headers and dropdown panels use the shared refraction renderer. Field and select triggers default to opaque backgrounds and can opt into glass;
their floating popups remain independent. Component-specific opacity properties remain available as explicit overrides, including `--bx-toast-min-opacity`.

TimeWheel, held slider thumbs and the traveling circular Stepper selection use bounded local glass lenses. They reuse the shared renderer and honor global
baseline, Off and accessibility preferences.

Custom surfaces are opaque by default. Explicit glass uses the same refraction renderer as the built-in floating controls:

```html
<button bx-button variant="icon" glassiness="auto" aria-label="Bookmark">…</button>
<section bxSurface bxSurfaceGlassiness="auto">…</section>
```

`themingService.setAppearance({ glassiness: 'auto' })` sets the browser policy for selected elements; it never enables every surface. Automatic works on
Chromium browsers and uses frosted, tinted material with rim lighting elsewhere. `off` is an application-wide switch. `on` bypasses automatic device hints and
allows testing SVG backdrop support on another browser. Enhanced returns to Automatic when Glassiness is Off, and the Playground disables that option until
glassiness is enabled. Baseline, nested-glass guards and accessibility preferences still win. Asymmetric or elliptical corners use the CSS material.

Automatic rendering uses one backdrop capture for curved-rim refraction, bounded color separation and sampled Fresnel reflections. Enhanced uses the same
material, subject to global baseline, device and accessibility policies. The SVG filter tints both optical branches with the semantic color, so colored glass
retains its color around the rim. Filled actions preserve their opaque semantic base and compose sampled reflections over it. Geometry stays in local
coordinates when the surface rotates; no independent reflection layer or periodic repaint timer is needed. Hidden receivers suspend filter work, and geometry
maps are shared and decoded before replacement.

Text, placeholders and icons retain theme-owned foregrounds. The shared readability tint is preserved at the clearest setting. Glass blur ranges from 0.5px
through about 2.8px at the midpoint to 9.2px at maximum. Interaction changes semantic tint and lighting without introducing a separate opacity floor.

Customize `--bx-glass-opacity` to replace the shared tint response, or `--bx-refraction-min-opacity` (default `0`) to impose an additional floor.
`--bx-refraction-min-blur` (0.5px) and `--bx-refraction-blur` customize blur. Background and foreground overrides should preserve readability.

Additional variables include `--bx-refraction-saturation` (1.15), `--bx-refraction-contrast` (1), `--bx-refraction-dispersion` (0–0.4, default 0.26) and
`--bx-refraction-reflection-opacity` (0–1, default 1). Color separation is capped at four CSS pixels of displacement-scale difference per channel so deeper
surfaces do not produce exaggerated rainbow bands. Zero dispersion bypasses the extra color samples. The shared lighting engine continues to supply scene,
authored and interaction highlights. CSS supplies the live backdrop; cached grayscale PNG maps drive SVG displacement. The Nordify MIT notice is retained.

Local optical surfaces can tune `--bx-refraction-strength` from `0` to `1` (default `1`) and `--bx-refraction-magnification` from `1` to `2` (default `1`).
Strength adjusts edge displacement; magnification enlarges the actual backdrop around the surface center, affecting only content covered by the lens. The
Stepper uses this to magnify icons and connecting lines during travel without scaling the source content. The default magnification bypasses the additional
sampling stages. These settings do not opt a surface into refraction or override global appearance/accessibility policy. `--bx-refraction-depth-scale`
independently multiplies the optical region's depth relative to the corner radius (default `1.5`, clamped to `0.25`–`4`). The shared minimum depth is the
greater of `16px` and 8% of the shorter surface dimension, capped at `64px`. An explicit `--bx-refraction-min-depth` replaces that automatic minimum. The
optical region fits within half of each axis without changing the silhouette.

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

Shared optical depth uses `--bx-geometry-refraction-min-depth` (16px), `--bx-geometry-refraction-depth-scale` (1.5), and `--bx-geometry-refraction-band` (0.85).
These keep the distortion visible inward from the contour even on surfaces with small corner radii. Per-surface `--bx-refraction-min-depth`,
`--bx-refraction-depth-scale`, and `--bx-refraction-band` overrides take precedence. The runtime fits the resulting depth independently to each surface axis.
