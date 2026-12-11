# Lucide icon catalog

Browse generated Lucide icons with search, official category filters, virtualized rendering, and a nonmodal customization inspector. Filters and per-icon
inspector customizations remain local to the current visit.

## Import

Internal reusable Playground component; route wrappers and the catalog modal load it through their lazy entry points.

```typescript
import { IconBrowser } from '@playground/components/shared/icon-browser/icon-browser';
```

The browser uses these library APIs:

```typescript
import { Icon, LUCIDE_CATEGORIES, LUCIDE_ICON_CATEGORIES } from '@filip.mazev/blocks/icons';
import { SidePanel, SidePanelLayout, VirtualCollection, VirtualItemDirective } from '@filip.mazev/blocks/primitives';
```

## Usage

```html
<app-icon-browser [embedded]="true" />
```

Open `/icons`. Search by icon identifier and select **Filters** for catalog size, stroke width, and the collapsible **Category** section. Existing Blocks chips
list all categories side by side, with a checkmark and opaque accent fill for the selected choice. Only one category is selected at a time. Activating the
selected chip retains that choice; selecting another replaces it. Reset all restores appearance and the unrestricted category default while keeping the search.
The Filters button has a plain label without an active-filter count.

Filters resizes from its right edge using the shared resize directive. Its initial width is 360px; the default maximum is 50% of the main-content container.
Shrinking below the original rendered width is disabled by default. Its width persists while the panel is closed/reopened during this visit. Details remains
non-resizable. Keyboard users can focus the separator and use arrows, Home/End, and Escape.

Select any icon for its right-side Details panel. The preview, semantic color picker, size/stroke sliders, background toggle, and Angular example update
reactively. Copy uses the exact displayed example and announces success or failure. Selecting another tile updates the current panel in place. The active tile
highlight and pressed state clear when Details closes or another panel opens. Inspector settings are retained independently per selected icon during the visit;
a new inspector starts at at least 64 pixels using the current catalog stroke width and the accent color, listed first in the color selector. Reset
customization restores those starting values.

## API

`IconBrowser` is shared by the lazy `/icons` route and catalog modal. The `embedded` input suppresses route-derived titles and breadcrumbs. Search, categories,
virtualized icon rendering, per-icon customization and copy actions use one implementation. Every instance scopes its control and inspector IDs, so a catalog
page and modal can coexist. In a modal, Escape closes an open icon inspector before dismissing the owning catalog task.

The catalog uses public [Icon](../../../../../../blocks/icons/components/icon/README.md),
[SidePanel](../../../../../../blocks/primitives/components/side-panel/README.md), and
[VirtualCollection](../../../../../../blocks/primitives/components/virtual-collection/README.md) APIs.

Generated category maps are imported directly. Runtime filtering performs lookups without name-based classification or network requests. Metadata comes from
[official Lucide source](https://github.com/lucide-icons/lucide) through a pinned local build snapshot; the
[generator guide](../../../../../../../tools/icons/README.md) documents synchronization.

Filters are local to the current visit. Each navigation back to the catalog or page reload starts with all categories, 24 px icons, a 1.5 stroke width and an
empty search. Changes remain while opening and closing panels during the same visit. The catalog does not read or write saved filter preferences; legacy
`blocks.icon-catalog.v1` records are ignored. Reset all restores the default size, stroke width and category selection immediately.

## Appearance and customization

Filters and Details use the shared side-panel/modal-banner heading styles, themed leading icons through `headerIcon`, and the same compact close action.

All controls use Blocks components/directives and semantic spacing, color, border, radius, and responsive grid styling. Colors remain theme tokens rather than
fixed RGB values. Background customization uses the supported `bgColor="auto"` icon API. Code omits default size/stroke properties and background when turned
off.

The catalogs use a constrained main-content viewport below the toolbar's natural-height row. SidePanelLayout contains both panels, excluding global navigation
and the toolbar without offsets or document-scroll tracking. Filters uses `{ '2xl': 'push' }`: larger screens reserve panel space and resize the virtual grid;
smaller screens use overlay mode. Details keeps its default overlay presentation. Each panel's breakpoint policy is independently configurable. Mode changes
retain the panel and its projected controls. The body scrolls independently from reachable fixed header/footer actions, including at narrow viewport widths. The
Filters panel uses a shared glass backdrop, with lightweight material on category chips. Opening or closing Filters in push mode gives the grid its new width in
one step while the panel slides.

## Behavior and accessibility

The full filtered name list goes directly to VirtualCollection, so the scrollbar represents the complete result set without repeatedly extending it during
scrolling. Only measured rows near the viewport are mounted, with a small 240-pixel overscan buffer; distant rows unmount in either direction and restore on
return. SVG definitions still load on demand for mounted icons. Size changes invalidate row geometry while preserving the visible anchor, and stroke-width
changes update mounted SVGs. The scroll viewport contains its layout and paint work. Search/category changes return to the beginning of the results; result
counts cover the complete filtered catalog. Empty results use a status announcement. Keyboard focus retains its row while it is outside the ordinary window.

Search matches case-insensitive partial words in any order, treating spaces, hyphens, and underscores as separators. For example, `arrow down`, `down arrow`,
and `arrow-down` find `arrow-down`; this follows the Tokens catalog's word-matching behavior.

A single active-panel signal coordinates Filters and Details. Opening either panel closes the global Theme Studio; opening Theme Studio closes the catalog
panel, preserving the current visit's filter and inspector settings. Closing preserves filter and inspector settings; tile highlighting is shown only while
Details is open. Panels use complementary region semantics, optional focus restoration, a close control, and Escape dismissal; the page remains interactive
without focus trapping, scroll locking, or modal semantics. Existing Blocks controls provide labeled keyboard-accessible sliders and selections. Setting
information tooltips support focus, hover, and touch tap.

Scroll to catalog top appears after scrolling 400 pixels past the start of the results in the actual scroll viewport, staying hidden while reading the
documentation above the catalog. Its threshold follows documentation expansion and viewport changes. It uses a Blocks tooltip without touch long-press and
respects shared reduced-motion preferences. It is aligned to the grid's actual horizontal bounds inside its positioned viewport. It remains visible beside push
panels and is hidden while an overlay panel is open to keep actions clear. Activation returns to the start of the results, leaving documentation above the
viewport. The Tokens catalog uses the same action; Utilities no longer renders it.

## Playground

Open `/icons` from the main navigation. Related interactive infrastructure demos are `/components/side-panel`, `/components/infinite-scroll`, and `/utilities`.

Configuration references for `IconName` and `LucideName` link to this catalog from both Playground Properties and Documentation. These references show the named
type and a few valid examples; the catalog remains the place to search the complete generated inventory as new icons are added.
