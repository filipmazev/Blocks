# Modal banner

The shared modal heading, semantic icon and close action.

## Import

```ts
import { ModalBanner } from '@filip.mazev/blocks/modal';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<bx-modal-banner [header]="{ text: 'Project settings' }" [showCloseButton]="true" (close)="handleClose($event)" />
```

## API

Required inputs: `header` (header config or undefined), `showCloseButton` (boolean). `close` emits a modal close mode or undefined. Header supports text and an
optional icon configuration, `loading` (false by default), and translatable `loadingLabel` (defaults to `Loading`). Loading replaces only the icon area with the
shared spinner, preserving the normal icon for restoration and respecting reduced motion. Header updates flow from `ModalRef.patch()`; see the
[modal patch contract](../../../../README.md#live-configuration-patching).

## Appearance

Title/icon alignment, wrapping, divider spacing, and the compact close action use shared panel-banner Sass presentation. Declarative SidePanel headings reuse
the same styling and expose a matching `headerIcon: IIconData` contract.

The library keeps the dialog surface opaque and uses semantic colors and diffuse lighting. Glass controls inside it retain their own appearance. `BxA11yService`
controls reduced motion. High contrast and forced colors take precedence over decorative effects.

## Behavior and accessibility

Prefer configuring `header` on ModalService for a normal dialog. Direct use is available for custom composition; ensure the surrounding dialog has an accessible
name and handle close output.

## Playground

Open `/components/modal-banner` for a working example and its current value or action result.
