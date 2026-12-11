# Simple toast

A notification with a semantic type, optional icon and title, and a required message.

The toast wrapper uses enhanced glassiness on supported browsers, with shared translucency and accessibility preferences. Text retains its semantic foreground
as the background scrolls; the material keeps a minimum tint and blur for readability. Progress and border lighting retain the notification type. Use toast
configuration or global toast settings to select automatic detail, or disable glassiness.

## Import

```ts
import { SimpleToast, ToastrService } from '@filip.mazev/blocks/toastr';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<button bx-button (click)="notify()">Show success</button>
```

## API

Use `toastrService.queueSuccess({ title: "Saved", message: "Your settings are up to date." })`. Equivalent methods queueInfo, queueWarning and queueDanger set
the semantic intent. Request fields include position, durationInMs, animate, showCloseButton and showProgessBar (existing API spelling), plus optional icon,
loading, and loadingLabel.

The returned `ToastRef` supports `patch({ data: { message, type, icon, loading } })`. Data is reactive through `data()`; title and icon accept null to clear
them. Icon loading preserves the configured icon and its dimensions and does not extend the lifetime. Use `durationInMs: 0` for a persistent operation
notification, then patch the completion text and a timed duration. See [live patching and lifetime behavior](../../../README.md#live-configuration-patching).

## Appearance

Appearance uses Blocks semantic colors, spacing, radius and motion tokens. Glass surfaces inherit the application configuration from `ThemingService`; adjusting
translucency updates existing components and overlays. Content-only parts share their containing surface instead of adding another backdrop filter.

Rounded surfaces also use the shared `continuous-corners()` enhancement: `corner-shape: superellipse()` follows the same `border-radius` and is applied only
where the browser supports it, so the fallback stays the exact circular corner. Override `--bx-corner-smoothing` on one surface to change its argument;
capsules, circles and markers keep their silhouette.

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

Write a concise message with a clear outcome. Use a modal or an inline message when acknowledgement or a long interaction is required. Simple toast content
shares the parent toast glass surface.

## Playground

Open `/components/simple-toast` for a working example and its current value or action result.

## Token-based borders

Toast configuration accepts `border: IBorderConfig` from `@filip.mazev/blocks/core`, including token-based width, style, color, radius and any subset of
physical edges through `sides`. For example, `{ visible: true, width: '2', sides: ['left', 'bottom'] }`. Omitted sides select all edges for a visible border.
`ToastRef.patch({ border: { width: '3' } })` merges members; `border: null` clears overrides. This applies to queued and mounted notifications. The Toast
Playground exposes the same configuration and includes it in copied code.
