# Nested menu trigger

`MenuTriggerDirective` opens a `bx-menu` template using Blocks' overlay positioning and theme inheritance. Use it for arbitrary-depth translucent submenus; each
descendant receives the containing trigger through `menuParent`.

```ts
import { Menu, MenuItem, MenuTriggerDirective } from '@filip.mazev/blocks/primitives';
```

```html
<button [bxMenuTrigger]="menu" menuLabel="Projects" #projects="bxMenuTrigger">Projects</button>
<ng-template #menu>
    <bx-menu>
        <bx-menu-item label="Overview" />
        <button role="menuitem" [bxMenuTrigger]="children" [menuParent]="projects" menuLabel="Design">Design</button>
    </bx-menu>
</ng-template>
<ng-template #children
    ><bx-menu><bx-menu-item label="Tokens" /></bx-menu
></ng-template>
```

`bxMenuTrigger` is required. Optional inputs are `menuOrigin` (the full row when the trigger is a separate disclosure), `menuParent`, physical `menuSide`
(`right` by default), `menuHover` (true), `menuManual` (false), `menuLabel` (trigger label fallback), and `menuPinned` (false; keeps a search-revealed path open
during pointer movement). `menuOpened`/`menuClosed` report transitions. `isOpen()`, `open(focus?, origin?)`, `close(restoreFocus?)` and `toggle(event)` expose
explicit controls. Selection owners call `MenuCascadeService.closeAll()` after activating an action; this preserves parent disclosure clicks in recursive menus.

Native trigger semantics supply Enter/Space. Arrow towards the menu and Up/Down open it with focus. Up/Down/Home/End navigate within an open menu. Escape and
the opposite arrow dismiss one layer and return focus to its opening control. Tab is trapped inside the open surface. Click outside dismisses the entire path,
including search-pinned menus. Hover close has a short pointer-crossing delay and retains focused descendants. Each open branch holds its own
`ScrollLockService` lock while presented, so page scrolling is frozen until the cascade closes without releasing a surrounding dialog, drawer or navigation
lock. Cascades reuse the shared origin tracker's native CSS anchoring, refreshing dependent descendants on geometry changes and using measured positions only as
a fallback. Clipped or offscreen origins close their branch. Overlays, traps, listeners, subscriptions, and timers are cleaned up on destruction. The trigger
honors `bxOverlayContext` for top-layer positioning, as dropdowns and context menus do; origins inside dialogs and existing top-layer overlays retain that
context. Opening another branch closes siblings, and nested menus inherit live theme state and incoming lighting from the branch origin. Each `bx-menu` opens
with a short spring from the edge nearest its trigger after placement. Reduced motion opens it immediately, and branch dismissal releases focus and overlay
resources immediately.

The [top-navigation demo](../../../navigation/components/top-nav/README.md) at `/components/top-nav` demonstrates owner-coordinated navigation panels. Menu
width and scroll constraints belong to the owner. Side navigation browses nested lists inside its own panel.

`bx-menu` accepts `--bx-menu-min-width` (default `12rem`). Constrained submenu owners set it to `0`, use border-box sizing, and reserve their vertical scrollbar
gutter.

`menuManual: true` lets an owner coordinate one overlay for several disclosure controls. Automatic click, pointer, and trigger-key handling and the directive's
host ARIA attributes are omitted; the owner supplies its visible controls and accessible semantics and calls `open()`/`close()`. `open(focus?, origin?)`
optionally supplies the actual positioning origin for that opening, defaulting to `menuOrigin` and then the host. Overlay keyboard dismissal, focus trapping,
outside-click handling, theme inheritance, and origin tracking remain shared. Top navigation uses this mode for its shared submenu panel.

`menuPlacement` optionally selects the existing dropdown placement strategy (`top`, `bottom`, `left`, or `right`). Omitting it retains physical side-aligned
submenu positioning. `TopNav` uses `bottom` for its shared panel. The shared tracker, top-layer context, focus handling, outside-click dismissal, and clipping
behavior are unchanged.

`navigateMenuKey(event, menu, options?)` also accepts `IMenuKeyboardOptions`: vertical Up/Down navigation remains the default; horizontal orientation uses
Left/Right with optional RTL direction and a roving tab stop. This supports the top navigation menubar without introducing a separate keyboard implementation.

`menuClosing` fires before DOM detachment (after the overlay enters its closing path), allowing owners to retain current scroll/focus context. `menuClosed`
still fires after cleanup.

## Nested swipe and context actions

Bind a nested trigger's `menuParent` to its opening trigger; this retains the parent path while the pointer crosses into the child. Shared overlay containment
also retains context menus opened by an item inside the path. Closed/inert action lanes are excluded from keyboard navigation. The Menu/MenuItem Examples
section demonstrates parent-linked submenus with shared SwipeActionsDirective commands and pending/error/retry feedback.
