# Catalog browser modal

Browse token or icon references without leaving the current Playground, losing edits or changing the route.

## Import

Internal Playground host. Call the shared service; do not statically import either browser into reference components.

```typescript
import { CatalogBrowserService } from '@playground/services/catalog-browser.service';
```

## Usage

`CatalogBrowserService.open(reference, trigger)` opens a named Blocks modal. `openLink()` accepts a validated documentation URL. The service loads this small
host only on demand; the host then dynamically imports only TokenBrowser or IconBrowser. Both remain shared with their standalone catalog routes.

## API

`ICatalogBrowserRequest` selects `tokens` or `icons` and optional typed token filters. Filters inside the modal are local and never update the underlying URL.
The host uses Angular resource lifecycle handling to ignore late browser loads after destruction. Loading failures retain the task surface and offer Retry. An
indeterminate Blocks spinner is centered in the reserved browser viewport while loading. Successful content appears directly within a contained rendering
region. The same bounded viewport and persistent footer remain in place throughout loading, failure and success.

## Appearance and customization

A persistent Close catalog footer action remains reachable in desktop dialogs and mobile sheets. The modal follows Blocks theme inheritance and responsive modal
layouts through `style: { layout: 'center', breakpoints: { md: 'bottom-sheet' } }`. The `md` breakpoint selects the bottom drawer; larger screens use a centered
dialog. Its browser viewport is bounded and scrolls independently. Embedded browsers suppress route-derived page headings and breadcrumbs; the Modal service
owns the task name and close action.

Centered catalog dialogs use the browser viewport as their sole scroll container. The heading and Close catalog action stay outside the scroll area.

## Behavior and accessibility

Shared Modal focus isolation, owned popups, Escape handling and trigger restoration remain authoritative. Duplicate initial requests are guarded. Triggers
removed or hidden during host loading cancel opening. Browser control IDs are instance-specific. Icon details consume Escape before the owning modal. Native
modified clicks on reference links continue to open the standalone pages in a new tab.

## Playground

Open `/components/button` and browse an icon from copyConfig's JSON reference, or browse border colors from `/components/side-panel`. Repeat from Documentation.
The standalone `/tokens` and `/icons` pages use the same browser implementations and remain lazy routes.
