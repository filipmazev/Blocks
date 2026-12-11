# Toast core

The toast lifecycle host with progress, dismissal and content composition.

Toast wrappers opt into enhanced glassiness on supported browsers. The default maximum of four open notifications bounds the extra surfaces. The
application-wide baseline, automatic device budget, reduced transparency and high contrast still take precedence. Reflections have a bounded capture area and
throttled invalidation; hidden receivers suspend work.

Per-toast `IToastConfig` supports `glassiness` (`auto`, `off`, `on`), `glassQuality` (`auto`, `baseline`, `enhanced`). The same defaults can be set through
`ToastrGlobalSettingsService.update()`. Simple toast content keeps its semantic foreground colors while its material provides the backing. An explicit
`hasDefaultBackground: false` suppresses the added glassiness enhancement.

Animated notifications slide in with their live backdrop. Dismissal collapses the stack space around the existing material. The reflection samples a fixed area
around each toast, using the same spacing token as the distance from the viewport edge. This keeps the rim stable while the stack closes its gap. The wrapper's
optical defaults are `0.88` for `--bx-toast-refraction-strength` and `0.3` for `--bx-toast-refraction-dispersion`.

`--bx-toast-min-opacity` defaults to `0`, adding no extra floor above the shared glass tint. Increase it to explicitly request denser material. Reduced
transparency and high contrast still use an opaque backing; `glassiness: 'off'` also selects an opaque surface while retaining shared lighting.

```ts
const toastrGlobalSettingsService = inject(ToastrGlobalSettingsService);
toastrGlobalSettingsService.update({ glassQuality: 'auto' }); // One refraction pass for selected toasts.
toastrGlobalSettingsService.update({ glassiness: 'off' }); // Opaque material with shared lighting.
```

## Import

```ts
import { ToastCore, ToastrService } from '@filip.mazev/blocks/toastr';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<button bx-button (click)="notify()">Show notification</button>
```

## API

Use `ToastrService.queueToast(ContentComponent, config)` for custom content, or queueInfo, queueSuccess, queueWarning and queueDanger for common messages.
Config controls position, durationInMs, progress and close actions. `config()` and `toastRef` share the reference's reactive configuration. Use
`ToastRef.patch()` to update data, lifetime, close/progress presentation, and the existing surface policy without replacing content. Duration patches reset time
and progress, preserve pause state, and apply to queued toasts before display. See the
[patch contract and migration](../../README.md#live-configuration-patching).

## Appearance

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

Create notifications through the service; the wrapper owns timers, pause/resume and cleanup. Keep important information available outside transient messages.
The playground’s toast page can show all four semantic intents.

## Playground

Open `/components/toast-core` for a working example and its current value or action result.

## Token-based borders

Toast configuration accepts `border: IBorderConfig` from `@filip.mazev/blocks/core`, including token-based width, style, color, radius and any subset of
physical edges through `sides`. For example, `{ visible: true, width: '2', sides: ['left', 'bottom'] }`. Omitted sides select all edges for a visible border.
`ToastRef.patch({ border: { width: '3' } })` merges members; `border: null` clears overrides. This applies to queued and mounted notifications. The Toast
Playground exposes the same configuration and includes it in copied code.
