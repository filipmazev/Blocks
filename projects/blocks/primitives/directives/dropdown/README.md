# Dropdown

A positioned menu with trigger-anchored motion and a stable layout.

## Import

```ts
import { BxOverlayContextDirective, DropdownDirective, Menu, MenuItem } from '@filip.mazev/blocks/primitives';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<button bx-button [bxDropdown]="actions" bxTransition="fade">Actions</button>
<ng-template #actions>
    <bx-menu><bx-menu-item label="Save" (action)="save()" /></bx-menu>
</ng-template>
```

## API

`bxDropdown`: required TemplateRef. `placement`: overlay placement. `bxTransition`: fade (default) or none; emerge remains a compatibility alias for fade.
Export as `bxDropdown`; call `open()`, `close()`, or `toggle()`. Read `isOpen()` and `state()` for lifecycle.

## Overlay placement

Menus use the normal application overlay layer by default. To let a menu escape a sticky header or another stacking context, provide a top-layer context on a
wrapper or directly on the trigger:

```html
<header [bxOverlayContext]="{ useTopLayer: true }">
    <button [bxDropdown]="actions">Actions</button>
</header>
```

Import `BxOverlayContextDirective` alongside the menu directive. The context applies only to nested menu triggers; menus elsewhere keep their normal stacking
order. Angular components can also provide `BX_OVERLAY_CONTEXT` with `{ useTopLayer: true }` to scope the behavior to their view.

Where supported, native CSS anchors keep ordinary menus attached to their triggers during document and nested scrolling. Top-layer popovers and other browsers
use synchronous measured CDK positioning, including when the trigger is inside a nested scroller.

## Appearance

The standard `bx-menu` container uses shared Blocks refraction or its frosted CSS material, depending on the browser and appearance settings. Rows use local
themed hover and pressed fills and focus outlines. Press feedback and trigger effects follow application appearance settings.

The opening and closing spring pivots at the panel edge nearest the trigger, including when placement flips. Glass keeps its live backdrop during movement.
Custom panels without backdrop effects also fade.

`BxA11yService` controls reduced motion. Enabling it skips the opening and closing transition.

## Behavior and accessibility

Use a real button trigger. The menu supports trigger arrow keys, menu arrows, Home, End and Escape. Focus returns on dismissal. The overlay keeps its full
layout dimensions and animates the scale of its material. While presented, the dropdown holds its own `ScrollLockService` lock, so page scrolling is frozen
while it is presented and released as soon as it closes, without releasing another overlay's lock.

## Playground

Open `/components/dropdown` for a working example and its current value or action result.

### Swipe commands inside dropdowns

A `bx-menu-item` enhanced with `SwipeActionsDirective` can reveal commands directly inside the dropdown. Those commands consume their own activation and retain
the parent dropdown while a promise is pending. Successful completion collapses the action presentation; rejection keeps it available for explicit retry.
Right-click context panes retain parent ownership through the shared overlay helpers. See [Swipe actions](../../../forms/directives/swipe-actions/README.md) and
the Menu/MenuItem Examples tabs for working overlay and nested demonstrations.
