# Progress bar

Loading feedback with a glass channel and continuous illuminated fill, integrated with Blocks themes and accessibility preferences.

## Import

```ts
import { ProgressBar } from '@filip.mazev/blocks/primitives';
```

## Usage

```html
<bx-progress-bar label="Upload progress" [value]="progress()" [failed]="uploadFailed()" failureText="Upload failed. Retry the upload." />
```

The owning component controls `progress` and `uploadFailed` signals. Update `uploadFailed` at any time; failure holds the current determinate progress value
even if the owner continues updating `value`. Reset it to false when retrying. Show a visible error message and retry action alongside the bar so failure is
conveyed through text as well as color.

## API

| Input               | Default       | Behavior                                                                                                                      |
| ------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `mode`              | `determinate` | `determinate`, `indeterminate`, `buffer`, or `query`.                                                                         |
| `value`             | `0`           | Completed percentage, clamped to 0–100; nonfinite values become 0.                                                            |
| `bufferValue`       | `100`         | Buffered percentage, clamped to 0–100 and never below completed progress.                                                     |
| `label`             | `Progress`    | Accessible name; supports `ResolvableText`.                                                                                   |
| `failed`            | `false`       | Signal input controlled by the owner. Applies danger color, holds determinate progress, and expands unknown progress to full. |
| `failureText`       | `Failed`      | Translatable failure status exposed through `aria-valuetext`.                                                                 |
| `emissive`          | `true`        | Enables steady light received by nearby components in the same lighting scope.                                                |
| `emissionIntensity` | `0.22`        | Neighboring light strength, clamped by the shared engine to 0–4.                                                              |
| `emissionRadius`    | `160`         | Neighboring light falloff in CSS pixels.                                                                                      |

Unknown progress omits `aria-valuenow`. A failed indeterminate/query bar transitions from the current moving segment to a full-width bar using the shared
spring. It exposes 100 with its failure status, which identifies the full indication as failed rather than completed. Reduced motion fills it immediately. The
failure status is exposed through `aria-valuetext`, without changing the accessible name or inventing an editable-control invalid state.

## Appearance and accessibility

The default channel is 8px high with a rounded glass contour and an inset luminous core. The center is brighter than the edges. The completed length emits one
continuous, restrained strip of light through the existing lighting engine. Receiving surfaces clip that illumination to their own contours, so the effect
cannot introduce horizontal overflow. Empty progress emits no light; buffer segments remain visually secondary.

Changing `failed` transitions the fill between the normal accent and danger colors over 180ms; a failed indeterminate/query segment also expands from its live
position to the full channel. Rapid toggles retarget the current color. Live application reduced-motion settings and the system preference remove the color
transition and continuous indeterminate travel while preserving state feedback. Reduced transparency and forced colors retain readable materials and a visible
progress indication. Theme changes update mounted bars.

| CSS variable                                                                                 | Purpose                                                                                    |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `--bx-progress-color`                                                                        | Normal fill and emitted color; defaults to the semantic accent.                            |
| `--bx-progress-failed-color`                                                                 | Failure fill and emitted color; defaults to semantic danger text color.                    |
| `--bx-progress-track`, `--bx-progress-border`                                                | Channel background and border.                                                             |
| `--bx-progress-height`, `--bx-progress-radius`                                               | Channel height and contour.                                                                |
| `--bx-progress-core-inset`                                                                   | Vertical clearance between the channel and luminous core.                                  |
| `--bx-progress-fill-opacity`, `--bx-progress-track-opacity`                                  | Minimum material backing opacity for fill and track.                                       |
| `--bx-progress-light-opacity`, `--bx-progress-rim-opacity`, `--bx-progress-core-rim-opacity` | Decorative lighting and rim visibility.                                                    |
| `--bx-progress-color-duration`                                                               | Failure/recovery color transition duration; defaults to 180ms and respects reduced motion. |

Text inputs accept plain strings or translation keys such as `{ key: 'upload.failed' }`. With `BX_I18N`, labels and failure status resolve reactively when the
adapter's `version` signal changes. Plain text works without an adapter. Emitters clean up their shared lighting registration on destruction.

## Playground

Open `/components/progress-bar`. The Playground exposes live `failed`, `failureText` and emission controls plus a **Failed upload** preset. The Examples tab
includes a **Simulate upload failure** button in the action row. It toggles both determinate and indeterminate bars live, retaining known progress and filling
unknown progress. Accessible failure text and the save/retry action remain available without inserting layout-shifting status copy. Reduced-motion preferences
remove animation while preserving the current status.
