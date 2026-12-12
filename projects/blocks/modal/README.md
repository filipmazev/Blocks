# Modal

Service-driven dialogs with typed content and results, centered and side layouts, responsive bottom sheets, close guards, and shared Blocks appearance.

## Import

```ts
import { Modal, ModalService, ModalHeaderDirective, ModalFooterDirective } from '@filip.mazev/blocks/modal';
```

Install `@filip.mazev/blocks` and follow the [package setup](../README.md). Modal is a secondary entry point of that package.

## Usage

Create standalone content in `message-dialog.ts`:

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button } from '@filip.mazev/blocks/forms';
import { Modal } from '@filip.mazev/blocks/modal';

@Component({
    selector: 'app-message-dialog',
    imports: [Button],
    template: '<p>{{ data }}</p><button bx-button (click)="confirm()">Confirm</button>',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MessageDialog extends Modal<string, boolean> {
    protected confirm(): void {
        this.modal.close('confirm', true);
    }
}
```

Open it from an application action:

```ts
import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Button } from '@filip.mazev/blocks/forms';
import { ModalService } from '@filip.mazev/blocks/modal';
import { MessageDialog } from './message-dialog';

@Component({
    selector: 'app-example',
    imports: [Button],
    template: '<button bx-button (click)="open()">Open dialog</button>',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class Example {
    private readonly modalService = inject(ModalService);
    private readonly destroyRef = inject(DestroyRef);

    protected open(): void {
        const ref = this.modalService.open<string, boolean>(MessageDialog, {
            data: 'Save these changes?',
            header: { text: 'Confirm changes' },
            style: { layout: 'center', breakpoints: { sm: 'bottom-sheet' } }
        });

        ref.afterClosed()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((result) => {
                console.log(result.state, result.data);
            });
    }
}
```

For custom header/footer content, add `ModalHeaderDirective` and `ModalFooterDirective` to the content component's imports and use `*appModalHeader` and
`*appModalFooter`. These existing selectors remain supported.

## API

### Content and references

`Modal<D, R>` supplies typed `data`, the active `modal: ModalRef<D, R>`, `onModalInit()`, and `close(result?)` (cancel mode).
`ModalService.open<D, R>(ContentComponent, config?)` returns that reference.

| Member                                | Behavior                                                                                |
| ------------------------------------- | --------------------------------------------------------------------------------------- |
| `close(state?, result?, forceClose?)` | Close with `confirm` or `cancel` mode; force closing bypasses guards.                   |
| `modalState$()`                       | Observe `OPENING`, `OPEN`, `CLOSING`, and `CLOSED`.                                     |
| `backdropClick()`                     | Observe backdrop pointer events.                                                        |
| `afterClosed()`                       | Observe the final `IModalCloseResult<R \| undefined>` with `state` and optional `data`. |
| `config()`                            | Read the authoritative reactive configuration.                                          |

`modalsCount()` is reactive when read in an Angular template or computed. It includes dialogs while opening and closing, until unregister completes. A nonmodal
owner can bind its `closeOnEscape` to `modalService.modalsCount() === 0` so a dialog handles Escape independently.

Use supported configuration and slots to customize the dialog. Applications do not need to inspect its component references or DOM.

### Configuration

`IModalConfig<D, R>` accepts:

| Property                          | Default and purpose                                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------------------- |
| `data`                            | Optional typed content payload.                                                                |
| `header`                          | Optional heading text, icon, icon loading, and loading label.                                  |
| `style`                           | Optional `IModalStyleConfig` described below.                                                  |
| `open`                            | `true`; initial open state.                                                                    |
| `disableClose`                    | `false`; prevent ordinary dismissal.                                                           |
| `disableCloseOnBackdropClick`     | `false`; restrict backdrop dismissal only.                                                     |
| `disableCloseOnNavigation`        | `false`; retain the dialog during navigation when enabled.                                     |
| `closeGuard`                      | Optional `ModalCloseGuard`.                                                                    |
| `closeGuardOnlyOnCancel`          | `true`; run the guard for cancellation only.                                                   |
| `id`                              | Generated unique identifier when omitted.                                                      |
| `contentClasses`, `contentStyles` | Optional content presentation overrides.                                                       |
| `afterClose`                      | Optional observable callback contract. Prefer `afterClosed()` for application result handling. |

Instance options override `ModalGlobalSettingsService` defaults. Its `update()` currently applies `closeLabel`, `glassiness`, `animate`, `hasBackdrop`, and
`disableCloseOnBackdropClick`; other exposed default signals can be configured directly before opening.

### Live configuration patching

`ModalRef.patch(patch: IModalPatch): void` updates the existing dialog synchronously. Use the reference returned by `open()` or `this.modal` inside a component
extending `Modal<D, R>`. Both paths share the same configuration signal; `config()` reads the current resolved value. The reference is also injectable as
`inject<ModalRef<D, R>>(ModalRef)` inside service-created content.

```ts
const ref = this.modalService.open(WizardDialog, {
    header: { text: 'Step 1: Details', icon: { name: 'pencil' } }
});

ref.patch({ header: { text: 'Step 2: Review' } });
ref.patch({ header: { loading: true }, disableClose: true });
ref.patch({
    header: { text: 'Changes saved', icon: { name: 'check' }, loading: false },
    disableClose: false
});
```

Inside `WizardDialog`, the same update is `this.modal.patch({ header: { text: 'Step 2: Review' } })`. Draft values, the mounted component, scroll position,
focus on retained elements, and the entrance animation remain intact.

| Patch property                                                                      | Behavior                                                                                                             |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `header.text`                                                                       | Replace `ResolvableText`; null clears only the text.                                                                 |
| `header.icon`                                                                       | Merge supplied `IIconData` members; null removes the icon. A new partial icon without a name uses `info`.            |
| `header.loading`                                                                    | Replace only the icon area with the shared spinner, retaining the configured icon. Defaults to false.                |
| `header.loadingLabel`                                                               | Accessible spinner label as `ResolvableText`; defaults to the shared spinner's `Loading` label.                      |
| `header: null`                                                                      | Remove the configured heading and icon; custom header slots remain mounted.                                          |
| `disableClose`                                                                      | Prevent user dismissal through Escape, close actions, backdrop, and swipe. Programmatic `close()` remains available. |
| `disableCloseOnBackdropClick`, `disableCloseOnNavigation`, `closeGuardOnlyOnCancel` | Update the existing dismissal policies.                                                                              |
| `style.glassiness`                                                                  | Change the existing surface between opaque (`'off'`) and glass (`'auto'` or `'on'`).                                 |
| `style.showCloseButton`                                                             | Toggle the close action, subject to `disableClose`.                                                                  |
| `style.wrapperClasses`, `style.wrapperStyles`                                       | Replace presentation overrides; null clears the override.                                                            |
| `contentClasses`, `contentStyles`                                                   | Replace classes or inline styles on the content wrapper; null clears them.                                           |

Omitted and `undefined` properties retain their current values. Header, icon, and supported style updates merge instead of resetting siblings. No consumer-owned
configuration object is mutated. Patches are applied in call order, including during `onModalInit()`. Closing and destroyed modals ignore late updates.

Layout, responsive breakpoints, animation, backdrop mounting, identity, component type, initialization data, and lifecycle callbacks remain opening-time
options. They are absent from `IModalPatch`. Application form and wizard data stays application-owned.

When loading switches off, the configured icon returns. A hidden normal icon preserves its dimensions, including its backing. When there is no configured icon,
explicit loading state reserves a default 24px slot so switching between true and false does not shift the heading. Spinner size follows `icon.size` and reduced
motion uses the shared static presentation. This loading flag affects the icon only; it does not disable the dialog or prevent dismissal automatically.

### Migration for reactive references

Replace `ref.modalConfig` with `ref.config()` and direct configuration assignments with `ref.patch(...)`. `ModalCore.config` is now a signal as well.
Configuration snapshots must be treated as read-only. The old unused `modalContainer` and `parentElement` properties are removed; service-owned mounting is not
configurable through the reference. Mounted component/container getters become undefined after destruction. References are created and attached by
`ModalService`; use its `open()` API rather than constructing references yourself. `Modal<D, R>.data` and `MODAL_DATA` remain initialization data.

### Close guards

Extend `ModalCloseGuard` and implement `canClose(modalService)` returning a boolean, Promise, or Observable. A false result retains the dialog.
`ModalConfirmCloseGuard<D, R>(ConfirmationComponent, config)` opens a typed confirmation dialog and waits for its result. Keep application-owned unsaved state
in the application; provide the guard when opening its content. `forceClose: true` deliberately bypasses the guard.

Only the top registered modal handles Escape, including when other dialogs remain mounted behind it. A disabled top dialog does not pass Escape to its parent.
Repeated close requests share the pending guard decision instead of opening duplicate confirmation dialogs; force closing remains available. Each dialog retains
its own patch configuration, guard, and close timer. Parents are registered before constructing application content, so a synchronously opened child retains the
correct stack order and nesting depth. Bottom-sheet presentation stays mounted throughout dismissal.

### Declarative nonmodal panels

For page-owned inspectors and filters, use [SidePanel](../primitives/components/side-panel/README.md) from the primitives entry point with its boolean `open`
model. It shares square panel corners, surface material, layout, and close-control presentation with Modal Side while keeping nonmodal behavior separate. Modal
continues to own its guarded service lifecycle, modal semantics, nested stacking, backdrops, focus trapping/restoration, and scroll locks.

## Appearance and customization

`IModalStyleConfig` supports `layout: 'center' | 'left' | 'right' | 'bottom-sheet'`, responsive `breakpoints`, `animate` (true), `hasBackdrop` (true),
`glassiness` (`'off'`, opaque), `showCloseButton` (true), `closeDelay` (175 ms), `contentWrapper` (true), `overrideFullHeight` (false), and optional
`wrapperClasses`/`wrapperStyles`. `mobileConfig` accepts `downSwipeLimit` (3) and optional `customHeight` for bottom sheets.

Breakpoints use a max-width strategy: sort overrides from smallest to largest and apply the first matching threshold. Above all thresholds, use `layout`. Keys
match the [core breakpoint tokens](../core/README.md): `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, and `4xl`.

The dialog inherits palette, semantic tokens, and appearance from `ThemingService`. See the
[appearance guide](../../playground/src/app/components/screens/appearance/README.md) for application-wide configuration.

All modal layouts, BottomDrawer and SidePanel share side-navigation's surface material, diffuse environmental lighting and semantic background tokens.
`--bx-modal-bg` and `--bx-modal-text` remain modal-specific overrides, falling back to `--bx-panel-bg` / `--bx-panel-text` and then `--bx-bg-surface` /
`--bx-text-primary`. Root dialogs use the shared panel readability backing when glass is enabled: 45 opacity points above the global material, with a 52%
minimum and about 90.6% opacity at the 50% slider default. `--bx-panel-material-opacity` overrides this floor; nesting can require a stronger backing.
Left/right modal panels have four square corners; centered dialogs and bottom sheets retain their shapes. Centered frames and bottom sheets use the shared
`continuous-corners()` enhancement on top of their `radius(lg)` / `3xl` corners, including the dimming cutout, which follows the painted contour. Set
`--bx-corner-smoothing` on a frame to change its argument; square panels are unaffected because smoothing never applies to a zero radius.

The first dialog paints dimming outside its surface, while the shared backdrop retains blur and pointer dismissal. This prevents the root surface from blending
with its own black scrim. Its centered animation keeps the dimming cutout aligned with the zooming frame; the oversized dimming shadow continues to cover the
viewport.

### Opaque and glass backgrounds

Modals default to opaque, including responsive bottom sheets. Set `style.glassiness: 'auto'` for tinted frosted glass, or `'on'` to request glass outside the
shared automatic browser policy. Global glass settings, reduced transparency and contrast preferences remain authoritative. To restore opaque presentation, use
`'off'`. Existing applications that relied on automatic glass should explicitly set `'auto'`.

```ts
const ref = this.modalService.open(SettingsDialog, { style: { glassiness: 'auto' } });
ref.patch({ style: { glassiness: 'off' } });
this.modalGlobalSettingsService.update({ glassiness: 'auto' });
```

Instance configuration overrides shared defaults for newly opened dialogs. Live patches change the existing surface without replacing content and carry through
responsive layout changes. `--bx-panel-environment-gain` (4) and `--bx-panel-environment-spread` (1.5) tune the same diffuse reception as side-navigation. Set
`--bx-panel-refraction-treatment: auto` to request full-shell refraction for a glass surface.

### Nested dialogs

Each nested dialog restores an independent fixed backdrop and dims the parent normally. Opening or closing a child never changes the parent's material or turns
its backdrop off. The first nested dialog requests at least 0.9 material opacity, in addition to the shared readability floor; the next nested dialog and deeper
levels use 1. More opaque application or accessibility settings still take precedence. This policy applies to centered, side, and bottom-sheet layouts,
including responsive layout changes and close guards. Depth follows the mounted modal stack and updates when an intervening dialog is removed; a dialog remains
mounted through its close animation.

Customize the floors through the shared settings service. Index zero is the first nested dialog; the last entry repeats for deeper levels. An empty array
retains ordinary material at every depth. Values clamp to 0.52–1; nonfinite entries use the defaults for their depth. Replace the array when updating it;
mounted modals respond reactively.

```typescript
import { inject } from '@angular/core';
import { ModalGlobalSettingsService } from '@filip.mazev/blocks/modal';

private readonly modalGlobalSettingsService = inject(ModalGlobalSettingsService);

// First nested dialog: at least 90% opaque; further nesting: fully opaque.
this.modalGlobalSettingsService.nestedOpacityFloors.set([0.9, 1]);
```

`hasBackdrop: false` keeps that dialog's backdrop off. Reduced-transparency and forced-color modes retain the opaque fallback.

## Behavior and accessibility

Centered entrance and exit retain the centered zoom and content fade. Transform and opacity animate directly on their owning layers, without propagating an
animated custom property through filtered descendants. Starting styles apply before the first paint, and the dimming cutout follows the frame. On close,
content, dimming and the blur backdrop fade together over 175ms; teardown waits for the rendered transitions to finish rather than using a timer started before
rendering. Closing during entrance continues from the current visual state. Reduced motion removes the transitions.

Modal hosts use the Angular CDK focus trap across the banner, custom header, scrolling content and footer. Opening captures keyboard focus; closing restores the
previously focused element when it remains connected, including when dismissing a responsive bottom sheet or nested dialog. Runtime header patches retain the
mounted focus trap.

Open content through `ModalService` so focus handling, Escape/backdrop dismissal, close guards, scroll locks, layout, and cleanup stay coordinated.
`ScrollLockService` keeps separate locks for concurrent overlays. Closing one overlay does not unlock another. Reduced motion takes precedence over requested
animation; reduced transparency and forced colors receive opaque backdrop presentation.

Centered dialogs constrain their content to the available viewport, including when nested on small screens. Their content region scrolls independently while the
header and footer remain reachable.

Header text accepts `ResolvableText` and updates through the optional `BX_I18N` adapter. Content components own the translation and accessible naming of their
custom actions, descriptions, errors, and form controls. Keep actions reachable in constrained viewports and preserve focus when completing asynchronous work.

### Motion and material response

Centered, side, and bottom-sheet modals use tinted frosted glass on the shell. Set `--bx-panel-refraction-treatment: auto` to request full-shell refraction.
Controls that need to bend nearby content can opt into local refraction through `--bx-refraction-treatment: local` while respecting the current rendering and
accessibility settings.

Centered dialogs combine opacity with a restrained 0.975–1 material scale instead of growing content from zero. Their existing viewport dimming layer remains
independent. Side dialogs and bottom sheets use the shared smooth curve for large surfaces; side entrance frames are cancelled on close or destruction.
Bottom-sheet handles support mouse, pen and touch dragging with direct tracking. Release uses recent velocity and a bounded projected destination, so a short
flick can request dismissal without traversing the whole threshold. A pause removes momentum. Cancellation, lost capture, Escape during a gesture, blur and
hidden documents restore the sheet without requesting dismissal. Tapping or keyboard-activating the handle remains an alternative to dragging. Failed gestures
return using the shared spring; successful gestures still pass through the existing close guard before the lifecycle host starts the exit. Live reduced motion
removes decorative movement. Close guards, focus/stacking and reactive patches retain their existing lifecycle. Inspect `/modal` in centered, side and mobile
sheet layouts.

### Dialog semantics and translated dismissal

`ModalService` owns one persistent `dialog` with `aria-modal="true"` across centered, side and embedded sheet layouts. Its configured heading names the task.
For a custom heading, provide `ariaLabelledBy` with the visible heading's ID. For headerless content, provide `ariaLabel` as plain text or `ResolvableText`.
`ariaDescribedBy` optionally references concise task instructions. The fallback task name is `Dialog`; applications should supply a specific task name.

```typescript
this.modalService.open(EditorContent, {
    ariaLabel: { key: 'editor.title' },
    ariaDescribedBy: 'editor-instructions',
    closeLabel: { key: 'editor.close' }
});
```

The active task isolates background content with `inert` and `aria-hidden`. Nested dialogs restore the parent's accessibility state before returning focus;
closing the final dialog restores the application's original attributes. Popup surfaces opened from the active task retain their shared overlay ownership.
Denied close guards leave the task active. Embedded BottomDrawer presentation does not introduce another dialog role.

`closeLabel` is optional and defaults to `ModalGlobalSettingsService.closeLabel()` (`Close dialog`). It names banner/custom-header close buttons and the sheet
handle. `ModalRef.patch({ closeLabel })` updates an open task without changing guards or visibility. An optional `BX_I18N` adapter resolves keys reactively,
including mounted overlays when `version` changes; plain strings work without an adapter. Task naming/description options are opening-time configuration. The
`/modal` configurator demonstrates headerless naming, nested tasks, guarded closure, popup ownership and live close-label language changes.

## Playground

The live dialog includes **Open nested dialog**, which can be used recursively to compare the root, 90% nested, and fully opaque deeper surfaces. Closing a
child returns to its parent. The confirm-close guard exercises the same independent backdrop and depth policy.

Open `/modal` for initial configuration, live heading/icon/dismissal controls inside the dialog, and a three-step save wizard. Visit `/components/modal-core`
for the lifecycle host, or the centered, side, bottom-sheet, header, footer, and backdrop entries in the component catalog. The examples demonstrate typed
results and guarded dismissal.

The `/modal` dialog includes an editable draft note, live presentation controls, and a review/save flow. Patches retain that note and the wizard step. The page
also exposes an action to patch heading and dismissal settings on its last open reference.

Header icon data accepts `template` for a custom noninteractive logo or visual. It uses the existing icon frame and remains consistent across centered and
responsive presentations; header loading feedback retains priority.

Service-created modals place their persistent task boundary in the browser top layer when supported, above already-open popovers. Existing stack isolation,
focus trapping, nested dialogs and responsive sheets keep the same task boundary. The invoking element is registered through Core's overlay ownership so actions
opened from a select keep that select open underneath; the ownership registration is released on teardown. Browsers without native popovers retain the
established positioned modal layer.

## Token-based borders

Set `style.border` to the shared `IBorderConfig` from `@filip.mazev/blocks/core`, for example `{ visible: true, width: '2', style: 'solid', radius: 'xl' }`. It
styles the visible centered, side or bottom-sheet surface. `ref.patch({ style: { border: { width: '3' } } })` merges changed members into the open modal;
`border: null` restores defaults. See the [shared border API](../core/README.md#token-based-borders) for generated token types, visibility and semantic color
precedence.
