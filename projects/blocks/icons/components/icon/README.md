# Icon

An asynchronously loaded SVG icon using semantic foreground and background tokens.

## Import

```ts
import { Icon } from '@filip.mazev/blocks/icons';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<bx-icon name="sparkles" size="32" color="text-primary" [decorative]="false" ariaLabel="Highlights" />
```

## API

`name` selects a built-in glyph and may be omitted when projecting custom artwork or providing `contentTemplate`. `size`, `strokeWidth`, `color`, `bgColor`,
`decorative`, `ariaLabel` configure rendering. Color accepts a semantic token or themed color; `bgColor="auto"` derives a complementary token.

`size` accepts positive finite numbers or numeric strings in CSS pixels, including `[size]="64"`, `size="18"`, and the existing presets. The default is `'24'`;
invalid dimensions fall back to 24. `strokeWidth` accepts positive finite numbers, including fractional values; omission or invalid values use 1.5. Icon
requests completing after an input change or destruction are ignored.

Generated `LUCIDE_CATEGORIES`, `LUCIDE_ICON_CATEGORIES`, and `LucideCategoryId` are available from the same public entry point. Categories come from a pinned
official upstream snapshot and include multiple assignments, resolved inheritance, aliases, and an uncategorized fallback. See the
[generator guide](../../../../../tools/icons/README.md) for synchronization. The mapping contains only icons generated into Blocks.

Changes to a mounted icon retain the previous SVG until the new request resolves, then crossfade through the shared effects transition. `animated` defaults to
true; set it to false to snap changes. Live reduced motion always snaps. Initial icons appear immediately.

## Appearance and customization

Appearance uses Blocks semantic colors, spacing, radius and motion tokens. Glass surfaces inherit the application configuration from `ThemingService`; adjusting
translucency updates existing components and overlays. Content-only parts share their containing surface instead of adding another backdrop filter.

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

## Behavior and accessibility

Leave decorative icons hidden from assistive technology; meaningful standalone icons need `decorative=false` and `ariaLabel`. Label icon buttons on the button
itself. The catalog virtualizes its complete filtered name list, mounting previews only near the viewport and loading their SVG definitions on demand.

## Playground

Open `/components/icon` for a working example, or `/icons` for categories, persistent catalog preferences, and a live customization inspector.

## Custom visuals

Use `[contentTemplate]` or project noninteractive content inside `bx-icon` to render a logo or other visual in its sized, themed, accessible frame. A template
takes precedence over `name`; direct projection takes precedence over both. No built-in glyph is loaded when `contentTemplate` is provided. Supply image
dimensions and meaningful external text labels; decorative visuals remain hidden from assistive technology by default.

`IIconData.template` forwards this capability through navigation icons and end icons, modal header icons and SidePanel headers. `name` is optional for these
custom visuals. Components with direct icon positions also expose [custom icon content](../../../primitives/directives/icon-content/README.md). Existing Lucide
names and icon definitions remain supported.

`--bx-icon-size` optionally overrides the rendered square size without changing the `size` input. Field-action containers set this variable from shared geometry
to keep clear, reveal, copy and picker glyphs consistent. The `size` input remains the fallback when no CSS override is present.
