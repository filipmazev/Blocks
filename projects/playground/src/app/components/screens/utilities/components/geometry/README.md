# Geometry and optical alignment

Shape, corner smoothing, concentric radii, content clearance, and icon-aware padding are shared Core concerns. Use the same helpers and tokens instead of
restating radii and paddings locally.

## Import

```scss
@use '@filip.mazev/blocks/core/styles/helpers' as *;
```

```typescript
import { GEOMETRY_VALUES, RADIUS_VALUES } from '@filip.mazev/blocks/core';
```

## Usage

```scss
.nested-panel {
    --bx-outer-radius: var(--bx-card-radius, #{radius(lg)});

    border-radius: var(--bx-outer-radius);

    @include continuous-corners(geometry(smoothing-surface, true));
}

.nested-panel__inset {
    /* Border width + padding + gap between the two border boxes. */
    border-radius: concentric-radius(var(--bx-outer-radius), calc(var(--bx-border-width, 1px) + #{spacing(2)}));
}

.action-with-icon {
    @include curvature-clearance(var(--bx-action-height, #{geometry(control-md, true)}), 1.5em, auto, #{spacing(1)});

    min-block-size: var(--bx-action-height, #{geometry(control-md, true)});
    padding-inline-start: optical-padding(#{spacing(4)}, var(--bx-action-icon-size, #{geometry(icon-md, true)}), var(--bx-curvature-inset-clearance));
    padding-inline-end: max(#{spacing(4)}, var(--bx-curvature-inset-clearance));

    @include continuous-corners(geometry(smoothing-control, true));
}
```

## API

### Functions

| Function                                                | Result                                                                                       |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `geometry($key, $static: false)`                        | `--bx-geometry-<key>` with its authored fallback, or the compiled value                      |
| `concentric-radius($outer, $inset)` / `nested-radius()` | `max(0px, outer - inset)`; the inner radius of a surface inset from a concentric outer edge  |
| `corner-depth($radius, $exponent)`                      | Diagonal depth a corner removes from its bounding square at that superellipse exponent       |
| `smoothing-exponent($smoothing)`                        | Exponent described by a CSS `superellipse()` argument: `2^smoothing`                         |
| `radius-compensation($smoothing)`                       | Radius multiplier that matches a circular corner's diagonal depth (`1` at `superellipse(1)`) |
| `compensated-radius($radius, $smoothing)`               | Live `calc()` expression applying that multiplier                                            |
| `curvature-inset($container, $content, $radius: auto)`  | Static curvature inset in the container's unit. Use compatible length units.                 |
| `capsule-inset($container, $content, $clearance)`       | Live `calc()` minimum inline inset including an additional clearance                         |
| `optical-correction($icon, $coefficient, $maximum)`     | `clamp()` correction for one icon side, never negative                                       |
| `optical-padding($padding, $icon, $minimum, …)`         | Icon-side padding reduced by the correction and never below the geometric minimum            |

### Mixins

| Mixin                                                                       | Result                                                                  |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `curvature-clearance($container, $content, $radius, $clearance, $property)` | Emits `--bx-curvature-inset` and `--bx-curvature-inset-clearance`       |
| `continuous-corners($smoothing, $radius: null, $compensate: false)`         | Emits `corner-shape: superellipse()` behind `@supports` with a fallback |
| `optical-text-box($edge: trim-both)`                                        | Opt-in glyph-box trimming where `text-box` is supported                 |

## Shape types

| Shape                | Geometry                                                                    | Do not smooth     |
| -------------------- | --------------------------------------------------------------------------- | ----------------- |
| Rounded rectangle    | `border-radius` token, optionally `corner-shape: superellipse()`            | No                |
| Continuous rectangle | Same semantic radius, superellipse corner region                            | No                |
| Capsule              | `border-radius: radius(pill)`; the browser clamps to `min(width, height)/2` | Yes — stays pill  |
| Circle               | `border-radius: 50%`                                                        | Yes — stays round |

`corner-shape` changes only the curve inside the existing corner region: the surface still becomes straight at the radius distance along each edge, so token
radii keep their meaning. Capsules, circles, switch thumbs, avatars, and loading indicators keep their circular silhouette.

Semantic and rendered radii stay separate. `compensated-radius()` exists for silhouettes that must match a circular corner's diagonal depth; Blocks surfaces do
not apply it by default, so a radius token never doubles as a compensation factor. Never compensate a Figma-style smoothed path a second time.

## Geometry tokens

| Token                               | Default   | Role                                                     |
| ----------------------------------- | --------- | -------------------------------------------------------- |
| `--bx-geometry-control-sm`          | `2rem`    | Compact control block size                               |
| `--bx-geometry-control-md`          | `2.5rem`  | Standard control block size                              |
| `--bx-geometry-control-lg`          | `3rem`    | Prominent control block size                             |
| `--bx-geometry-control-xl`          | `3.5rem`  | Floating action block size                               |
| `--bx-geometry-icon-sm`             | `1rem`    | Compact visual size                                      |
| `--bx-geometry-icon-md`             | `1.25rem` | Standard visual size                                     |
| `--bx-geometry-icon-lg`             | `1.5rem`  | Prominent visual size                                    |
| `--bx-geometry-clearance`           | `2px`     | Default horizontal clearance beyond a curvature inset    |
| `--bx-geometry-optical-coefficient` | `0.15`    | Share of an icon size corrected on one side              |
| `--bx-geometry-optical-max`         | `3px`     | Upper bound of one optical correction                    |
| `--bx-geometry-smoothing-item`      | `1.15`    | Restrained smoothing argument for dense rows             |
| `--bx-geometry-smoothing-control`   | `1.35`    | Smoothing argument for buttons, fields, and tabs         |
| `--bx-geometry-smoothing-surface`   | `1.8`     | Smoothing argument for cards, menus, dialogs, and panels |

Geometry tokens are global foundation values; they are not theme colors and are not exposed as Theme Studio controls. Components set `--bx-corner-smoothing`
when a surface must deviate from its family default, and consumers can override that variable per component.

## Calculations

Capsule content clearance assumes a centered rectangular content envelope:

```text
radius          = containerHeight / 2
curvatureInset  = radius - sqrt(radius² - (contentHeight / 2)²)
minimumInset    = curvatureInset + additionalClearance
```

For a rounded rectangle, the vertical distance from the center is reduced by the straight section first:

```text
cornerDistance  = clamp(0, contentHeight / 2 - (containerHeight / 2 - radius), radius)
curvatureInset  = radius - sqrt(radius² - cornerDistance²)
```

A 40 px capsule with 20 px content resolves to `2.68 px`; adding 8 px clearance gives `10.68 px`. `curvature-clearance()` resolves the same expression with CSS
`sqrt()`, `pow()` and typed division so later token, density, or theme changes need no measurement. Browsers without that combination use a zero geometric
inset, and the component keeps its token padding and clearance floor.

Optical inline padding is a bounded heuristic, not a geometric derivation:

```text
opticalCorrection = clamp(0px, iconSize × 0.15, 3px)
iconSidePadding   = max(geometricMinimum, basePadding - opticalCorrection)
textSidePadding   = max(geometricMinimum, basePadding)
```

The correction applies to a standalone control with one leading or trailing icon. Alignment groups such as menus, tables, form fields, and navigation columns
keep their shared padding so labels stay aligned across rows.

## Appearance and customization

- Every helper accepts live tokens, so rem-based density and theme changes resolve without re-measuring.
- `--bx-curvature-inset` and `--bx-curvature-inset-clearance` expose the resolved geometry for a component that combines it with its own padding.
- `--bx-corner-smoothing` overrides the smoothing argument of one surface without changing the shared family default.
- Radius compensation, diagonal depth, and exponents are available as functions for consumers building silhouettes that must match a circular corner.

## Behavior and accessibility

- Continuous corners are progressive: `border-radius` is always declared first, so unsupported browsers render the exact fallback.
- Light, refraction, and rim layers inherit the painted shape through `corner-shape: inherit`; borders, outlines, and shadows follow the same contour.
- Focus rings, hit regions, and interactive targets are unchanged. Decorative overlays draw inside their owning surface.
- Optical padding uses logical properties, so leading and trailing corrections follow the writing direction.
- Capsules and circles never receive smoothing, and smoothing never applies to a zero radius.
- Reduced motion, reduced transparency, and forced colors are unaffected: geometry is static and carries no information by itself.

## Playground

`/utilities/geometry` compares geometric and optical centering, circular and continuous corners, matched diagonal depth, concentric and non-concentric nesting,
and capsule clearance with live calculations and optional diagnostic guides.
