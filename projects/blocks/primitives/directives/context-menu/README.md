# Context menu

A menu positioned at a context action’s coordinates.

## Import

```ts
import { BxOverlayContextDirective, ContextMenuDirective, Menu, MenuItem } from '@filip.mazev/blocks/primitives';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<div [bxContextMenu]="actions" tabindex="0">Right-click or touch and hold here</div>
<ng-template #actions
    ><bx-menu><bx-menu-item label="Copy" (action)="copy()" /></bx-menu
></ng-template>
```

## API

`bxContextMenu` requires a TemplateRef. `open(event: MouseEvent)` positions the menu at the event coordinates.

`bxContextMenuLongPress` defaults to `true`. Set it to `false` on targets where native touch selection or another hold gesture should take precedence. Mouse and
keyboard activation remain available.

## Overlay placement

Menus use the normal application overlay layer by default. To let a menu escape a sticky header or another stacking context, provide a top-layer context on a
wrapper or directly on the trigger:

```html
<header [bxOverlayContext]="{ useTopLayer: true }">
    <button [bxDropdown]="actions">Actions</button>
    <div [bxContextMenu]="actions">More actions</div>
</header>
```

Import `BxOverlayContextDirective` alongside the menu directive. The context applies only to nested menu triggers; menus elsewhere keep their normal stacking
order. Angular components can also provide `BX_OVERLAY_CONTEXT` with `{ useTopLayer: true }` to scope the behavior to their view.

## Appearance

The standard `bx-menu` container uses shared Blocks refraction or its frosted CSS material, depending on the browser and appearance settings. Rows use local
themed hover and pressed fills and keyboard focus outlines. Press feedback follows application motion preferences. Custom emitting controls inside the overlay
retain its physical lighting boundary even though the panel inherits incoming lighting from its trigger.

The transparent dismissal backdrop blocks outside interaction without changing the surrounding surfaces' lighting. The visible menu still occludes the content
under its panel; opaque backdrops retain their normal lighting behavior.

The spring pivots toward the original pointer or touch position after viewport placement. Keyboard invocation pivots toward the focused control and restores
focus to that control on Escape.

`BxA11yService` controls reduced motion. Enabling it skips the opening and closing transition.

## Behavior and accessibility

Touch and hold for 500 ms to open the menu. Moving more than 10 CSS pixels, scrolling, adding another finger, releasing early, or cancelling the pointer cancels
the pending hold. Normal scrolling and pinch gestures are preserved. The release after a successful hold does not activate the target or a menu action, and a
browser-generated context menu does not reopen the menu.

Long press follows touch input on devices with both touch and mouse support. Inputs, text areas, selects, editable content, disabled controls, and existing text
selections keep their native touch behavior. Text selection is not disabled by the directive; dedicated non-selectable action targets can use
`user-select: none` and `-webkit-touch-callout: none` in their own styles.

Always offer the same actions through a visible button or menu; a hold gesture is not easily discoverable. A focusable trigger also supports Shift + F10 and the
Context Menu key. The playground includes a visible Open actions button and keyboard equivalent. While presented, the menu holds its own `ScrollLockService`
lock, which freezes page scrolling without releasing a surrounding dialog, drawer or navigation lock.

## Playground

Open `/components/context-menu` and right-click anywhere inside the live preview to open the menu. Focus the preview and press Shift + F10 to try the keyboard
path. The Examples tab also provides an Open actions button.

### Composed trigger origins

`openFrom(origin, event)` opens the template on behalf of a visible, focusable `HTMLElement`. A click or keyboard request anchors to that element and focuses
the first enabled command. A context-menu event opens at the pointer. The origin supplies theme inheritance and receives focus on keyboard dismissal. Use the
read-only `isOpen` signal for the opening control's expanded state. It becomes false as soon as the menu begins closing.

MenuItem uses this method for its shared action list. An explicit context template on the row retains native invocation priority.

The context backdrop belongs to its invoking surface. Dismissing that backdrop dismisses the context surface before its parent dropdown. Secondary-button
release events after opening a context menu do not dismiss the parent Select or Dropdown, including a physical right-click on a Mac trackpad; ordinary outside
clicks and context-menu requests still follow normal dismissal rules.
