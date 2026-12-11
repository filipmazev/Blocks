# Menu

A shared surface for related menu actions.

## Import

```ts
import { Menu, MenuItem } from '@filip.mazev/blocks/primitives';
```

Add the standalone component or directive to your component's `imports`.

## Usage

```html
<bx-menu>
    <bx-menu-item label="Duplicate" icon="copy" (action)="duplicate()" />
    <bx-menu-item label="Archive" icon="archive" (action)="archive()" />
</bx-menu>
```

## API

`Menu` projects its children and provides the menu surface. Use `MenuItem` for consistent action styling. Place it in `bxDropdown` for positioned dismissal and
keyboard behavior.

## Keyboard shortcuts

Use `[shortcut]="['mod', 'shift', 'v']"` on a `MenuItem` to display a platform-aware hint: Command on Apple devices, Ctrl elsewhere. Explicit `mac`, `windows`,
`linux`, `ios` and `android` overrides are also supported with a required `default` fallback. Hints do not register actions.

Use `BxShortcutService.matches(event, definition)` in an application-owned keyboard handler, then call `MenuTriggerDirective.open(true)` to open a positioned
menu with focus. Use the same definition for the hint and handler, and apply the same disabled guards as pointer activation. The service also formats
aliases/symbols and supplies `aria-keyshortcuts` names.

Command/Ctrl+K followed by V is a sequence of two combinations, requiring application-owned state and cancellation. An array such as `['mod', 'k', 'v']` is only
a hint with three tokens. See the [menu item README](../menu-item/README.md) for complete aliases, fallback rules, the service API and a working handler
example. Both menu playground routes demonstrate a combination and a timed sequence opening an overlay.

## Appearance

Dropdown backing adds 18 percentage points of tint to the base surface. `--bx-dropdown-opacity` overrides the backing. On eligible browsers the curved rim bends
the backdrop, and `--bx-dropdown-refraction-opacity` sets the base optical tint (default `0.72`). The same tint floor applies to the frosted fallback.

Menus share the translucent Blocks surface used by date/time pickers, Select, MultiSelect, Autocomplete and Popover. Theme changes update mounted overlays. Rows
retain their immediate semantic hover/pressed fills and visible keyboard focus. Reduced transparency, opaque appearance and forced colors retain their shared
accessible fallbacks.

`--bx-dropdown-opacity` overrides the shared material opacity; `--bx-dropdown-min-opacity` sets its minimum (default `0`). Omit both to follow the active Blocks
material. Supported browsers add backdrop refraction. Use `--bx-dropdown-refraction-strength` (default `0.9`) and `--bx-dropdown-refraction-dispersion` (default
`0.28`) to tune rim bending and color separation consistently across menus, selects, popovers and date/time picker containers.

`BxA11yService` controls reduced motion. Forced colors preserve native contrast and focus states.

`--bx-menu-radius` defaults to shared radius `lg`; `--bx-menu-padding` accepts one length and defaults to shared spacing `1`. Row corners automatically subtract
that padding and `--bx-border-width` from the outer radius, clamped at zero. Use `--bx-menu-padding-inline` and `--bx-menu-padding-block` for different insets
along the two axes. Each accepts one length. `--bx-menu-item-radius` explicitly overrides row corners. The shared hover/focus surface copies all four computed
row radii and their corner shapes, including for native route links in breadcrumb overflow menus.

Rounded surfaces also use the shared `continuous-corners()` enhancement: `corner-shape: superellipse()` follows the same `border-radius` and is applied only
where the browser supports it, so the fallback stays the exact circular corner. Override `--bx-corner-smoothing` on one surface to change its argument;
capsules, circles and markers keep their silhouette.

Rows use the restrained `smoothing-item` argument and derive their radius from the owning container, so a customized `--bx-menu-radius` or `--bx-menu-padding`
keeps inner corners concentric without an explicit `--bx-menu-inner-radius`.

## Behavior and accessibility

Keep menu labels action-oriented. The container provides one shared surface for its items. Avoid nested interactive controls inside one item.

### Motion and material response

Pointer hover paints the existing hover color immediately, including a clearly semantic danger hover. Keyboard focus may use the shared surface with bounded
settling. It does not change application selection or focus, enter the accessibility tree, or intercept pointer input. Danger items use their semantic surface.
The surface remains inside the menu's scrolling coordinate space and reacts to dynamic rows. The shared overlay spring opens dropdown menus and submenus from
the edge nearest their trigger. Context menus use the pointer or touch position, or the focused trigger for keyboard invocation. Live reduced motion snaps
movement; focus outlines remain available in forced colors. Inspect `/components/menu`, `/components/dropdown`, and `/components/context-menu`.

## Playground

Open `/components/menu` for a working example and its current value or action result.

## Shared swipe actions

Import `SwipeActionsDirective` from `@filip.mazev/blocks/forms` and apply `bxSwipeActions` to a MenuItem to share touch, trackpad and pointer gestures with
native list-row integrations. Configure `leftSwipeActions`/`rightSwipeActions`; right-click and keyboard context invocation use the same command definitions.
Compact menus show horizontal capsules with delayed hover/focus names; taller rows show captions underneath, with immediate tooltips only when truncated.

The rounded row material moves with its primary control, action controls preserve their semantic hover/active fills, and overflow uses circular gutter controls
with spring paging and directional fades. Promise handlers keep their action visible and busy until success; failure permits explicit retry. See
[Swipe actions](../../../forms/directives/swipe-actions/README.md). Both `/components/menu` and `/components/menu-item` include the complete Examples section.

Shared swipe actions have a dedicated `/components/swipe-actions` Playground page. It demonstrates ordered appearance motion, immediate collapse interruption,
cancelable full pointer/touch swipes, trackpad reveal, reduced motion, and asynchronous failure/retry. Content translates without being resized.

Shared swipe rows move their existing rounded content hover material intact while a content gap separates it from transparent action gutters. Full-swipe promise
handlers keep the stretched capsule visible for loading and retry; successful commands can collapse or dismiss the row. See the
[shared Swipe actions lifecycle](../../../forms/directives/swipe-actions/README.md#asynchronous-lifecycle) and the Archive/Delete examples for application-owned
removal after the exit.

## Token-based borders

Use `borderConfig` to customize the painted surface with the shared `IBorderConfig` contract from `@filip.mazev/blocks/core`:

```html
<bx-menu [borderConfig]="{ visible: true, width: '2', style: 'solid', radius: 'lg', sides: 'all' }" />
```

Widths and line styles come from the generated border token scales; radii use the existing radius scale. Color accepts semantic and palette color tokens. Use
`sides: ['left', 'bottom']` or any other subset for selected edges; omission selects all edges when visible is true. Omitted members preserve this component's
default presentation. See the [shared border API](../../../core/README.md#token-based-borders) for precedence, live updates and plain HTML usage.
