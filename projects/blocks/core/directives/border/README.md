# Border

Apply the shared token-based border contract to a native surface. Components expose the same contract through `borderConfig`; modals and toasts integrate it
through their configuration APIs.

## Import

```typescript
import type { IBorderConfig } from '@filip.mazev/blocks/core';
import { BxBorderDirective } from '@filip.mazev/blocks/core';
```

Include the standalone directive in the owning component's `imports`.

## Usage

```html
<div [bxBorder]="{ visible: true, width: '2', style: 'solid', radius: 'lg', sides: ['left', 'bottom'] }">Content</div>
```

## API

`bxBorder` accepts an optional `IBorderConfig`. Width, style, radius and color use shared token types. `sides` accepts `'all'` or a tuple of unique physical
edges in any order. TypeScript rejects duplicate and unknown edges. A visible border defaults to all edges when sides are omitted; an empty tuple paints none.

## Appearance and customization

Token values follow the active theme. Omitted members preserve stylesheet defaults; clearing the configuration restores them. False visibility removes border
width regardless of other settings. Explicit colors replace semantic state colors. See the [core border guide](../../README.md#token-based-borders) for the
complete configuration contract.

## Behavior and accessibility

Configuration updates affect the mounted surface and preserve focus outlines. The directive adds no roles or keyboard behavior and does not alter descendant
controls. Borders alone must not convey essential state.

## Playground

Open `/utilities#utility-border-heading` for native-surface presets and live configuration output. Component Playgrounds expose the same border controls,
including unique-edge validation in their JSON editor.
