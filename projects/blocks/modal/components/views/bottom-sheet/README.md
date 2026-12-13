# Bottom drawer

A bottom-aligned drawer surface suitable for compact actions and mobile layouts.

## Import

```ts
import { ModalBottomSheet } from '@filip.mazev/blocks/modal';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<!-- Open from an action in your template -->
<button bx-button (click)="openModal()">Open bottom drawer</button>
```

## API

`ModalService.open(ContentComponent, config)` accepts data, header, style, close behavior and guards. Style `layout` selects center, left, right or
bottom-sheet; `animate`, `hasBackdrop`, and `showCloseButton` customize presentation. Observe `afterClosed()` for the close result.

```ts
this.modalService.open(DialogContent, {
    header: { text: 'Bottom drawer' },
    style: { layout: 'bottom-sheet', hasBackdrop: true }
});
```

## Appearance

The library keeps the dialog surface opaque and uses semantic colors and diffuse lighting. Glass controls inside it retain their own appearance. `BxA11yService`
controls reduced motion. High contrast and forced colors take precedence over decorative effects.

## Behavior and accessibility

Open through `ModalService` so focus management, close guards, backdrop behavior, lifecycle and cleanup remain coordinated. `Modal` content receives its typed
data and `ModalRef`; call `modal.close(mode, result)` to return a result. Do not instantiate service-owned view wrappers as general page containers.

## Playground

Open `/components/modal-bottom-sheet` for a working example and its current value or action result.

## Shared drawer behavior

The shared `BottomDrawer` owns bidirectional handle dragging, fractional detents, velocity-aware settling and cancellation. Configure these through
`style.mobileConfig`: `size`, `detents`, `initialDetent`, `minDetent`, `expandable` and `gestureConfig`. See the
[drawer guide](../../../../primitives/components/bottom-drawer/README.md) for defaults and keyboard alternatives. `customHeight` is a maximum in CSS pixels;
`downSwipeLimit` remains a reciprocal dismissal fraction. Modal guards remain authoritative. The drawer retains its surface through the exit transition.
