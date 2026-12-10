# Time wheel

One inertial, accessible time wheel column used by the time picker.

## Import

```ts
import { TimeWheel } from '@filip.mazev/blocks/forms';
```

## Usage

```html
<bx-time-wheel [options]="minuteOptions" label="Minute" type="minute" [(value)]="minute" />
```

## API

Inputs: `options` (`ITimeColumnOption[]`), `value` (string), `label` (`ResolvableText`), `type` (`'hour' | 'minute' | 'second' | 'millisecond' | 'period'`),
`loop` (default `true`), `disabled`, `itemHeight` (default `40`), `visibleItems` (default `5`). Outputs: `valueChange`, `activated`. Public `step(direction)`
moves selection programmatically.

## Appearance and customization

Uses the shared soft spring and recent-velocity projection, edge fading and semantic text tokens. The selected band is a magnifying glass lens over the moving
numbers. A clipped, accessibility-hidden rendering follows the same wheel position and enlarges only the content under the lens; the original listbox remains
the sole interaction and accessibility target. The shared renderer bends the magnified digits near the band edges as they move through it. Customize
magnification through `--bx-wheel-magnification` (default `1.3`), tint through `--bx-wheel-band-background` (default `--bx-bg-element`), and opacity through
`--bx-wheel-band-opacity` (default `0.12`). The rim uses `--bx-wheel-refraction-strength` (default `0.46`), `--bx-wheel-refraction-dispersion` (default `0.22`),
and `--bx-wheel-refraction-depth-scale` (default `1.5`). This keeps a broad, readable center for hours, minutes, and AM/PM labels. Displacement is capped at
shared spacing 8 before strength is applied, keeping the moving digits bent with a narrow color fringe. `--bx-wheel-band-border` overrides the resting outline,
which defaults to the primary foreground at 14% opacity. Rim highlights follow nearby light. Application glassiness, quality and accessibility preferences
govern refraction. Reduced motion removes decorative travel; reduced transparency retains an opaque band with readable enlarged numbers.

## Behavior and accessibility

The viewport is a focusable listbox; options expose `aria-selected` and `aria-disabled`. Pointer drag captures recent velocity, projects a bounded target and
retargets the spring when interrupted. Native wheel/trackpad deltas move the track continuously; increasing input speed carries more release momentum, then the
shared spring decelerates into an enabled option. Pixel, line and page deltas are normalized. Keyboard arrows and paging work identically, and disabled options
are skipped rather than committed. A pause removes release momentum; reversing direction updates intent immediately. Pointer cancellation and Escape during a
drag or wheel gesture restore the current selection without committing. Release projection is bounded to twelve extra rows; a single mouse notch does not
fabricate velocity. Looping keeps its coordinate origin continuous while wrapping and during interruption. Repeated visual copies are hidden from accessibility
APIs.

## Playground

See `/components/time-picker`.
