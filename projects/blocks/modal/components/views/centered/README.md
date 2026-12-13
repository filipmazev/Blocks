# Centered modal

A focused dialog centered in the available viewport.

## Import

```ts
import { ModalCentered } from '@filip.mazev/blocks/modal';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<!-- Open from an action in your template -->
<button bx-button (click)="openModal()">Open centered modal</button>
```

## API

`ModalService.open(ContentComponent, config)` accepts data, header, style, close behavior and guards. Style `layout` selects center, left, right or
bottom-sheet; `animate`, `hasBackdrop`, and `showCloseButton` customize presentation. Observe `afterClosed()` for the close result.

```ts
this.modalService.open(DialogContent, {
    header: { text: 'Centered modal' },
    style: { layout: 'center', hasBackdrop: true }
});
```

## Appearance

The library keeps the dialog surface opaque and uses semantic colors and diffuse lighting. Glass controls inside it retain their own appearance. `BxA11yService`
controls reduced motion. High contrast and forced colors take precedence over decorative effects.

## Behavior and accessibility

Open through `ModalService` so focus management, close guards, backdrop behavior, lifecycle and cleanup remain coordinated. `Modal` content receives its typed
data and `ModalRef`; call `modal.close(mode, result)` to return a result. Do not instantiate service-owned view wrappers as general page containers.

The centered entrance and exit retain the centered zoom and content fade. Transform and opacity animate on their owning layers rather than propagating an
inherited custom property through every filtered descendant. Opaque dialogs fade as a single frame with separate viewport dimming. Teardown waits for the
rendered exit transitions to finish, including an interrupted entrance, rather than counting from the close request. Live reduced motion removes the
transitions.

## Playground

Open `/components/modal-centered` for a working example and its current value or action result.

Service-created dialogs do not pre-blur the whole page by default; `--bx-modal-backdrop-blur` remains an explicit override.
