# Blocks 1.5.4-alpha draft change notes

Draft for the next Alpha publication of `@filip.mazev/blocks`. This version has not been published; these notes may change before release.

## Modal and panel presentation

- Side modals now compose the standalone SidePanel in embedded mode, sharing surface rendering, slots, layout and edge motion while the modal host retains task
  semantics, focus isolation, stacking, scroll locking and close guards.
- BottomDrawer and modal sheets share bidirectional grabber dragging, fractional detents, configurable distance/velocity thresholds and keyboard/tap height
  cycling. Slow drags collapse one step. Accelerating downward flings can dismiss from any height. The projected dismissal distance below the lowest detent
  defaults to 18% of its height, clamped to 24–96px and at most half its height. Cancellation rolls back. Native body scrolling retains ownership.
- Side modals paint the configured backdrop again. Opaque centered dialogs keep viewport dimming separate from the animated frame.
- Centered dialogs clip their content once inside the border to prevent flashes when reopening forms with glass controls. The outer shadow remains visible.
- Drawer previews and exact spring settling use frame-batched surface painting outside Angular; displacement models remain available for existing consumers.
  Settling no longer runs through a competing CSS transition. Reduced motion snaps settling, and visual viewport resizing constrains resting heights.
- Embedded drawers retain their surface until the exit spring carries it entirely off screen. All modal layouts wait for their owned exit animations before
  teardown. Shared drawer entrance/exit defaults now use 175ms, matching the modal lifecycle. Drawers omit the bottom border and lighting rim, including
  explicit border overrides.
- Sheet `style.mobileConfig` adds `size`, `detents`, `initialDetent`, `minDetent`, `expandable` and `gestureConfig`; existing `customHeight` is resolved as CSS
  pixels and `downSwipeLimit` maps to its reciprocal dismissal fraction. Omitted sizing follows the standalone content height instead of a 60dvh minimum; set
  `initialDetent` or `--bx-drawer-min-height` to request a taller initial sheet.
- Centered and side modals share a neutral edge, opaque fill and diffuse lighting. Short drawers adapt default entrance/exit timing down to 110ms. Grabber
  activation preserves close behavior; grabber arrow/Home/End keys resize without dragging, and `handleAction='resize'` makes activation cycle heights. The top
  drawer rim uses the existing dynamic lighting renderer, while opaque panels share navigation's diffuse environmental lighting policy.

### Full-height drawer defaults

`BottomDrawer.maxHeight` defaults to an empty automatic value: full-size drawers use 100dvh, while other presets retain the effective 92dvh cap. Existing
nonempty maximum heights still constrain every size. Modal full-size sheets share this behavior. The grabber remains the single resize affordance;
ArrowUp/ArrowDown/Home/End resize it without dragging, and `handleAction='resize'` enables activation-based detent cycling.

## Shared border configuration

- Added generated border-width and border-style token scales alongside the existing radius scale, with `BorderWidthKey`, `BorderStyleKey` and `RadiusKey`
  constraining the shared `IBorderConfig` API. Arbitrary CSS strings are not accepted.
- Added `borderConfig` to Buttons, InputField, SearchInput, Select/MultiSelect, Container/PageContainer, SidePanel, BottomDrawer, Alert, Card, Chip, Tag, Menu,
  MenuItem and Popover. Native elements support the same contract through `BxBorderDirective` and `[bxBorder]`.
- Border configurations accept any physical edge combination through `sides`, defaulting to all four edges for a visible border. Duplicate edges are rejected by
  the typed tuple contract and Playground validation.
- Toasts accept the shared configuration through `border`, including queued and mounted patches.
- Modal supports the same configuration through `style.border`, including live merged patches and `null` to restore defaults across responsive presentations.
  Omitted properties retain component defaults; explicit color overrides replace semantic border colors. Focus outlines remain independent.
- The unpublished SidePanel styling prototype is replaced by `borderConfig`; use `{ radius: 'lg', visible: true }` for a rounded, outlined panel.

## Scrollbars

- Select menus use native scrollbars with the theme's thumb and track colors. Overflowing swipe-action lanes expose their native scrollbar. Visibility follows
  the browser and operating system in both controls.

## Effects performance

- Light paths use a frontmost-hit fast path for their own source/receiver and stop at that painted layer. Background layers behind the receiver no longer
  incorrectly attenuate its light; unrelated foreground occluders retain their transmission checks.
- New lighting contributions fade from their known zero-opacity state without forcing an initial computed-style read. Interrupted fades retain their rendered
  opacity.
- Modal teardown waits only for owned surface/backdrop transitions and the drawer exit, so application-owned content animations cannot retain a closing task.

- Centered modals bound the dimming shadow to the viewport. Scrolling receivers resolve lighting boundaries only when comparing light sources.
- Lighting skips paint-order probes for receivers isolated behind a modal when the browser exposes their effective inert state.
- Service-created modal backdrops omit the viewport-sized blur filter when using their default zero blur. Custom blur and reduced-transparency settings still
  apply.
- Stepper builds magnified marker and connector artwork together after measuring the source, reducing layout work during selection changes.
- Slider and Range Slider skip redundant label and tick updates. Thumb position and native input events still update immediately.
- Replacing content inside a backdrop-covered modal avoids resampling the inert page when the change stays within that task.
- Virtual Collection reuses retained row contexts and observes newly mounted rows. Measurements include trailing padding when appending items.
- Icon reuses previously loaded Lucide definitions on remount. Icons with animation turned off render their SVG directly.

- Backdrop-covered modals and bottom drawers let the browser scroll their contents directly. Background scroll positions stay locked. Custom full-viewport
  overlays that contain scroll chaining on their surface and backdrop can opt in with `IScrollLockConfig.containedOverlay`.

- Bottom drawers ease into view with a softer start and no entrance overshoot.

- The SlideToggle thumb paints directly with the rail at rest and reveals its prepared lens when pressed or dragged.

- `--bx-glass-environment-sampling: none` lets dense collections skip ambient backdrop sampling while keeping their tinted material and interaction lighting.

- Push side panels reserve their final width in one layout update. Their surface slides independently of the adjacent content.

- Glass surfaces support `--bx-refraction-treatment: frost` for a tinted blur without SVG displacement, and `local` for controls that need to refract nearby
  content within another glass surface.

- Scrolling inside a modal refreshes its own lighting receivers and owned popups, avoiding repeated sampling of the frozen page behind the dialog.

- Optical preparation now looks ahead inside nested scroll containers where the browser supports intersection scroll margins. Glass can reach the visible edge
  with its refraction ready, including controls inside scrolling panels.
- Optical map generation yields between surfaces when several lenses initialize together. Material changes refresh affected surfaces and their descendants.
  Surfaces that attach together inside an overlay share a geometry refresh.
- Tabs accept an opt-in `retainContent` input. Lazy panels still mount on first selection, and visited panels preserve their state when hidden.

- Fixed the held Slider and RangeSlider lenses so the first hold can initialize live backdrop refraction. The held glass bends more visibly and retains a subtle
  contour. The CSS magnifier keeps the selection’s pill ends rounded.
- TimeWheel selection bands retain magnification, bounded refraction and subtle color separation with `--bx-wheel-refraction-dispersion` defaulting to `0.22`.
  Slider and RangeSlider use restrained rim dispersion by default (`--bx-slider-refraction-dispersion: 0.12`). Relative-unit displacement limits follow their
  resolved pixel size.
- Initialized glass surfaces retain their tint, reflection and displacement as they leave and re-enter view. Scrolling updates viewport lighting positions
  without remeasuring local lens geometry. Resize, style and explicit geometry changes still refresh the lens.
- Glass surfaces build their optical filter when they first approach the viewport. The shared visibility observer keeps the tinted fallback available during
  initialization. The renderer precomputes both displacement axes and the rim tilt into reusable grayscale and alpha images for each lens geometry. Scrolling
  glass samples the live backdrop through these images, including color separation, magnification, reflections and semantic tint.
- Scene lighting uses frontmost-element occlusion checks instead of collecting every overlapping element. Open shadow roots, transparent overlay backdrops,
  directional lighting and environmental color sampling retain their existing behavior.
- Light-only scene updates with `reuseGeometry: true` now reuse refraction geometry as well as receiver bounds. Optical geometry refreshes before lighting paint
  after layout/style invalidation, resizing or an explicit refresh, avoiding repeated size and style reads for animated lights. No consumer migration is
  required.

## Breaking change: Cobalt / Azure default palette

- Replaced Carbon / Cobalt with **Cobalt / Azure**, using exact dark-mode action colors `#57aeff` primary and `#78b0de` accent. It is the default for
  ThemingService, the installer and the Playground. Light mode uses `#2678c2` / `#407ba8` anchors with shared contrast resolution for readable foregrounds and
  supporting text.
- Migration: replace `carbon-cobalt` with `cobalt-azure` in `ThemingService.setPalette()`, saved palette settings and `ng add --theme`. Replace
  `theme-carbon-cobalt` with `theme-cobalt-azure`, and Sass exports `$carbon-cobalt-light-theme` / `$carbon-cobalt-dark-theme` with `$cobalt-azure-light-theme`
  / `$cobalt-azure-dark-theme`. Direct Sass imports use `themes/cobalt-azure-theme`. The old identifier and exports are removed; unrecognized saved selections
  fall back to the new default.
- The raw `cobalt` shade family now uses `#2678c2` at 500 and `#57aeff` at 300. The new `azure-accent` family uses `#407ba8` at 500 and `#78b0de` at 300; Azure
  / Ember's existing `azure` family retains its colors. Standalone `carbon` shades remain available for neutral customization.

## Progress bar material and failure state

- ProgressBar uses an 8px glass channel with an inset luminous core and restrained continuous illumination along its filled length. The shared renderer paints
  horizontal sources as a continuous strip rather than separate circular samples, and clips received light to each surface contour to prevent overflow.
- Added external signal input `failed` (default false) and translated `failureText` (default `Failed`). Failure holds current determinate progress, applies
  danger color, expands unknown-progress segments from their current position to the full channel, and exposes the status through `aria-valuetext`. Reset
  `failed` to false for recovery. Color changes transition over 180ms and switch immediately under reduced motion. The full failed indication remains distinct
  from success through its danger color and failure status.
- Added `emissive` (default true), `emissionIntensity` (default `0.22`) and `emissionRadius` (default `160` CSS pixels). Existing color, track, height and
  radius overrides remain supported; `--bx-progress-failed-color` and `--bx-progress-color-duration` customize failure color and transition duration.

## Popup scroll locking

- Select, MultiSelect, autocomplete, date/time picker surfaces, dropdowns, menu triggers, context menus and popovers freeze their trigger's scrollable
  ancestors, including nested page and dialog containers. Popup lists remain scrollable. Closing one popup releases only its own ancestor locks and preserves
  any parent overlay lock. Custom popup owners can pass the trigger through `IScrollLockConfig.origin`; existing calls retain their behavior.

## Shared opaque and glass materials

- Modal shells, side panels and bottom drawers stay opaque regardless of the application glass policy. Nested controls retain their own material.
- Migration: remove `glassiness` from drawer and panel inputs, modal styles, patches and global settings. Remove `nestedOpacityFloors` settings. All dialog
  depths use the same opaque material. Existing color and border tokens still apply.
- Compact centered dialogs (up to 640px wide and 360px tall) use the button sheen on their borders. Larger centered dialogs keep a neutral edge.
- Small and medium drawers have a light-responsive top rim. Large and full drawers have no outer border or rim. Auto-sized and expanded drawers also drop the
  border above 68% of the available viewport.

- Tags and interactive chips now use the shared automatic glass renderer, softly tinted tonal backings, restrained semantic borders, directional rim highlights
  and environmental light blending. Editable chips use semantic interaction lighting with tinted spill for non-neutral colors. Selection uses a check mark,
  stronger border and backing without a doubled inset stroke; remove actions blend into the chip material at rest. Filled variants retain opaque semantic
  backings and paired foregrounds. Existing palette, size, disabled, readonly and accessibility behavior is preserved.
- Added chip CSS overrides `--bx-chip-selected-border`, `--bx-chip-selected-background` and `--bx-chip-shadow`. Tags and chips support their respective
  `--bx-<component>-min-opacity`, `--bx-<component>-light-opacity` and `--bx-<component>-rim-opacity` overrides. Existing border/background overrides remain
  authoritative; filled tags now default to full opacity (`--bx-tag-fill-opacity: 1`, previously `0.85`).

- Filled buttons retain their semantic backing when backdrop sampling is empty, including inert catalog stills. Disabled buttons use readable muted ink over an
  opaque neutral backing without fading the entire control; loading keeps its original material. Customize disabled presentation through
  `--bx-button-disabled-background`, `--bx-button-disabled-color` and `--bx-button-disabled-border`.
- Field/select triggers and tab headers use the shared control shadow for separation on similar surfaces. Override it with `--bx-field-shadow` and
  `--bx-tabs-header-shadow` respectively, including `none`.
- Tabs paint their selection lens above the header's decorative rim, allowing the container contour to refract without an undistorted rim over the result.
- Added typed `itemIconColor` navigation configuration. SideNav leading item and section icons default to `primary`; instance configuration overrides shared
  settings, while explicit icon colors take precedence. TopNav retains inherited text color unless configured.

- Opaque and static cards retain ordinary semantic borders without resting sheen; glass cards use the shared fading contour. Explicit card/surface borders and
  semantic selection/focus states remain customizable. Side navigation restores its content-facing separator and top navigation its bottom separator, through
  `--bx-side-nav-border` and `--bx-top-nav-border` respectively (both default to `--bx-border-default`). Mounted environmental lighting remains active.
- Selected cards use an 8% highlight tint over their own background and a matching highlight border instead of the strong neutral active fill. Explicit
  background/border overrides remain supported. Set `--bx-card-selected-background: var(--bx-bg-element-active)` to retain the previous fill.
- Side-navigation links and disclosure arrows use the same neutral `--bx-bg-neutral` with primary text. Active routes use `--bx-bg-neutral-hover` with no
  border, keyboard focus remains visible, and horizontal top-navigation links retain their configured hover feedback.
- Light-mode glass contours add a faint side reflection beneath dynamic lighting, configurable through `--bx-glass-contour-side-color` and
  `--bx-glass-contour-side-opacity` (default `0.1`; dark `0`).
- Structural panels receive visible image colors from adjacent nested preview scopes while retaining dialog, popover and overlay isolation.
- Shared surface rims add a white top/bottom contour that fades toward corners and sides beneath dynamic lighting. Light themes use stronger white highlights
  over off-white surface backings. Customize color and pole opacity through the shared `--bx-glass-contour-*` variables. Customize overall strength with
  `--bx-glass-contour-highlight` (default `1`; `0` disables it). Fields and collapsible sections soften default uniform borders; explicit overrides and semantic
  focus/error borders remain supported.
- Corrected dark SlideToggle thumb contours and duplicate optical-pane borders. Slider thumbs retain their rounded poles at rest and while pressed, with a
  smoother elliptical refraction profile. Stepper lenses use a narrower, smoothly fading optical rim and blended icon passes without changing their semantic
  color backing. `--bx-stepper-lens-rim-width` now defaults to `0.3`; set `0.65` explicitly to retain the previous wider rim. Shared optical tint preserves
  transparent vector artwork instead of filling its empty regions.

- Side navigation, top navigation and side panels now receive softly dispersed colors from nearby visible content on their readable backing. They reuse the
  shared environmental sampler without additional blur/refraction passes. `--bx-panel-environment-gain` (default `4`) and `--bx-panel-environment-spread`
  customize reception. Opaque panels exclude the hidden canvas from their light budget. Overlapping colors use screen blending, and disappearing samples fade
  out with stable geometry instead of being removed abruptly.

- Structural panels distribute reception evenly along each edge, interpolating four samples with consistent inward falloff instead of concentrating color around
  the midpoint. The existing sixteen-sample budget is retained.
- Opaque panel lighting weights nearby content by its footprint and distance, gradually increasing and decreasing along the same curve as content approaches and
  recedes. Faint distant contributions remain visible instead of switching on at a proximity threshold; increased shared reception makes the soft matte glow
  more visible without changing its distance falloff or light budget.
- Scrolling refreshes adjacent panel lighting in the frame-paced queue. Geometry-driven samples paint immediately and retain their previous lighting while
  awaiting a fresh sample, preventing the fade-out/catch-up effect after scrolling.
- Slider thumbs remove the dark resting border and held-lens base rim while retaining directional lighting, focus indicators and forced-color visibility.
- Alert/banner surfaces now use shared refractive glass by default, with a `glassiness` input for opaque presentation and accessibility fallbacks.
- Tabs remove a redundant blur layer so their header uses the shared optical material.
- Standalone bottom drawers match modal sheets: dimming stays outside the surface, page blur defaults to zero, and footers share the material unless overridden.
- Refractive surfaces keep semantic borders above optical sampling, preventing distorted hover contours on tinted buttons and other rounded controls.
- Refraction and sampled Fresnel reflections now share one backdrop capture. This removes the separate masked reflection layer, periodic repaint toggles and
  screen-space overhang measurement that destabilized overlapping and rotated glass. Masks fade within their displacement region; replacement maps decode before
  use. Colored materials tint both refraction and reflected light within the shared filter.
- Cards, unfilled buttons, fields, popup panels and toasts share one legibility tint response: 72% at the clearest setting, about 80.8% at the default midpoint
  and 89% at maximum. Filled actions preserve their opaque semantic base and paired foreground contrast, with sampled reflections composed over it. Resting
  switch thumbs retain their opaque backing independently of their clear press lens. Explicit opacity overrides remain supported. The per-channel
  dispersion-scale difference is capped at four CSS pixels to restrain rainbowing.
- Service-created modal backdrops no longer pre-blur the page by default; `--bx-modal-backdrop-blur` remains available. Large surfaces scale their minimum
  optical depth with 8% of the shorter dimension, bounded between 16px and 64px; an explicit `--bx-refraction-min-depth` overrides that automatic minimum.
  Displacement is independently capped at 96px.
- InputField, SearchInput, PhoneInput, Autocomplete, Select, MultiSelect, DatePicker and TimePicker expose `glassiness` for their field/trigger surface.
  Defaults stay opaque. Set an instance to `'auto'`/`'on'`, or use `FormSettingsService.update({ glassiness: 'auto' })`; instance values take precedence and
  mounted controls update live. Popup materials remain independent.

- Glass surfaces now share optical-depth geometry independent of corner radius: a `16px` minimum depth, `1.5` depth scale and `0.85` curved band. Existing
  surface-specific depth overrides remain authoritative. The shared renderer prevents a second host blur from flattening the refraction.

- Shared surfaces now default to an opaque semantic backing. Content cards, form-field and select triggers, navigation bars and side panels no longer expose the
  page through ordinary blur. Floating menus and picker panels retain their glass opt-in; buttons and tab headers now opt into the existing refraction renderer
  by default. Text buttons keep their unpainted treatment. Filled actions tint the complete glass material with their semantic intent.
- Refraction nesting now distinguishes opaque content from optical parents and respects top-layer popup boundaries. A dropdown inside a field or opaque panel
  can refract its backdrop; ordinary nested glass still avoids redundant passes. Accessibility and browser capability fallbacks remain authoritative.
- Added `glassiness` to Card, defaulting to `'off'`. Set it to `'auto'` for the shared glass renderer or `'on'` to explicitly request supported refraction
  outside the automatic browser policy. Existing `bxSurfaceGlassiness` and runtime `glassiness` overrides remain available.
- Toasts use the shared legibility backing, customizable through `--bx-toast-min-opacity`, while retaining semantic foregrounds and reduced-transparency
  behavior.
- Migration: custom `bxSurface` and `mountSurface()` usages that relied on implicit translucency should explicitly set `bxSurfaceGlassiness="auto"` or
  `{ glassiness: 'auto' }`. Use `glassiness="off"` on buttons to request opaque presentation. Dense content should keep the opaque default and disable
  `surfaceEffects` where no dynamic lighting is needed.

## Side navigation active route scope

- SideNav now reveals the active item's containing level on initial load, refresh, and active-item changes, including browser history and delayed navigation
  groups. It scrolls the active row into view without moving focus, preserves compact-rail preferences and existing mobile drawer behavior, and leaves search
  restoration intact. Manual Back and ancestor browsing remain stable until the active item or its ancestry changes.
- The requested URL resolves the initial branch before the first render, including while initial routing is pending. There is no root-list flash, loading
  placeholder or automatic browsing slide, and the footer keeps its normal position. Explicit Back, ancestor and disclosure actions retain their normal motion.
- Added `ISideNavConfig.autoRevealActiveItem`, defaulting to `true`, with shared `sideNav` defaults and per-instance overrides. Set it to `false` to retain
  root-level initialization and manual browsing; re-enabling it reveals the current active item. No stored browsing path is required.

## Copy and confirm buttons

- Added independent `buttonType="copy"` and `buttonType="confirm"` behaviors to Button. `ICopyButtonConfig` and `IConfirmButtonConfig` consolidate clipboard
  values, completion cooldown, icon visibility/placement and optional neutral toast settings, including screen position, `ResolvableText` content and icon
  controls. `BX_BUTTON_DEFAULTS` supplies application defaults; visual variants and native HTML types remain independent.
- Copy changes its built-in copy icon to a checkmark only after a successful write, temporarily blocks activation while retaining focus, and emits value-free
  `copied`/`copyFailed` events. Confirm emits `confirmed`. Action types own clicks; use their completion outputs for application work. Existing default buttons
  retain normal clicks.
- Optional hold confirmation fills the inner material and commits automatically at its configurable deadline. Progress follows a broad bell-shaped velocity
  curve while shared fluid and elastic springs handle material pressure and rollback. Early release, cancellation, Escape, focus loss and stale/disabled state
  do not confirm. Keyboard holds and a two-activation alternative for click-only assistive technology share the same guards.
- The hold lens stays hidden at rest. Its moving edge uses the Tabs refraction renderer with shallow depth, restrained dispersion and content magnification;
  filled buttons use a distinct contrast-limited material beneath the ink. Shared lighting, reduced motion, transparency and glass-quality policies remain
  authoritative. A narrow `5px` optical depth and `0.26` dispersion retain visible RGB separation where the advancing rim crosses backdrop detail. Safari keeps
  the same material/lighting fallback as Tabs; its automatic mode does not use SVG backdrop refraction.
- Optional translated `holdingText` and `successText` change the visible label while reserving the largest label's dimensions. Inactive text stays out of the
  accessibility tree; `activeText()` supports custom accessible-name bindings. The hold glass grows and morphs with the material instead of sliding in.
- Fixed WebKit clamping the growing hold fill to an icon-sized square: explicit dimensions let the fill reach the full inner width while preserving its liquid
  entrance and height cap. Confirmation still fires at the configured deadline without requiring release.

## Shared regional and time-zone conventions

- Unified reactive date/time configuration through `BxDateTimeConfigService`: `defaults()` and `resolve()` now agree after locale changes. Optional
  `IBxI18nAdapter.locale` supplies a reactive regional default; explicit application and component settings still win. Locale and IANA time zone are
  independent.
- Added service methods `formatDate`, `formatTime`, `formatDateTime`, `formatInstant`, `toInstant` and `fromInstant`, plus optional `today` overrides. Shared
  displays follow changes when called inside a computation. Civil dates/times retain their values; instant formatting converts to the effective zone.
- Fixed TimePicker retaining an inherited zone after opening. Local zone choices persist until the configured zone changes. Omitted precision, step and
  zone-label inputs now inherit shared defaults; DatePicker's omitted `allowNaturalLanguage` does likewise. These input signals now read as optional values;
  consumers inspecting them should handle `undefined` or use `BxDateTimeConfigService.resolve()`. Explicit input bindings remain supported.
- Regional formats now preserve separators, spacing, month/year order and day-period placement. Calendar cells, wheels and formatted values use localized digits
  while canonical models stay ASCII. Week bounds and accessible date labels follow regional ordering. Typed period input and formatted zone suffixes round-trip
  through the existing controls. Explicit patterns preserve legacy presentation where desired.
- Corrected DST fold detection and chronological gap resolution, including non-hour transitions. `dateTimeToInstant` accepts an optional disambiguation policy;
  service conversions use configured `localTimeDisambiguation`. `compatible` picks the earlier fold instant and moves forward across gaps; `reject` returns null
  for both. Applications that relied on the previous incorrect resolution should review affected ambiguous/skipped timestamps.
- Added `formatIsoDateTimePattern`, `formatDateTimeNumber`, `localeTimePattern` and `localeDateTimePattern`; `localeDatePattern` accepts optional Intl
  date-field options.

- Whole-hour serialization now clears minutes consistently in zoned conversions. Natural-language times with single-digit hours or minutes serialize canonically
  instead of failing validation.

## Input types and composable fields

- Unified clear, reveal, copy and picker action geometry and hover/pressed/focus/disabled states through shared `field-action` styling. Backings now have an
  outside inset instead of touching the field edge; glyphs stay centered. `FieldActionDirective` (`button[bxFieldAction]`) supports custom actions, with shared
  `--bx-field-action-size`, `--bx-field-action-icon-size`, `--bx-field-action-gap` and `--bx-field-content-inset` overrides. The existing `field-clear-action`
  Sass mixin remains a compatibility alias. Icon accepts `--bx-icon-size` with its `size` input as fallback.

- Password visibility and copy glyphs use the same trailing inset as the label/content inset and SearchInput clear action, preserving touch target sizes.

- InputField password controls have a configurable, translated show/hide action that preserves the editor, selection and model; reset and disabling conceal the
  value. Readonly values remain inspectable. Visibility/copy icons share the label/content inline inset, including larger touch targets. Native paste and
  password-manager autocomplete remain available. Optional `copyable` adds explicit clipboard writes, translated status feedback and value-free `copyResult`
  events; it defaults to false, including for passwords.
- Added typed keyboard/capitalization/action-key hints, type-sensitive spellcheck and correction defaults, and multiple-email entry. Explicit overrides win.
  Native constraints contribute shared validation feedback; application Angular schemas/validators still own form validity and submission. Pattern arrays check
  every expression, including textarea values, without changing RegExp state.
- Native temporal `min`/`max` strings are preserved. `InputField.min` and `max` now read as `string | number | undefined`; consumers reading them as numbers
  must narrow or convert. `step` is now optional and omission follows browser defaults, including 60 seconds for native time; set `step` explicitly to preserve
  a particular temporal precision. Numeric steppers use the browser grid and honor blur/submit update strategies. Multiline controls always edit strings.
- Added `TextPrefixDirective`/`TextSuffixDirective` (`bxTextPrefix`/`bxTextSuffix`) for text-line adornments. Existing generic and icon slots remain supported.
  Programmatic InputField focus skips projected action buttons. Explicit IDs belong to native editors instead of being duplicated on component hosts. Registered
  controls can own shell ARIA state through `IFormFieldAriaState` and `setFieldAriaState`; raw-control fallback respects explicit IDs.
- Added `PhoneInput`, canonical `IPhoneNumberValue`, optional country choices and `IPhoneNumberAdapter`, with `BX_PHONE_NUMBER_ADAPTER` application defaults.
  The bundled adapter checks international syntax and extensions; metadata-dependent national validation remains opt-in and adds no dependency to InputField.
- InputField retains native date/time/search/color editors. Documentation recommends DatePicker, TimePicker and SearchInput explicitly when their richer Blocks
  behavior is needed; changing `type` never swaps components or value formats.

## Floating fields and picker focus

- TimePicker now matches editable DatePicker activation: clicking the text input focuses it for typing; the picker icon or ArrowDown opens the panel. Popover
  opening preserves current focus, avoiding an extra transfer from the icon to the input and wheel construction during the label's focus transition.
  Applications that need programmatic opening can continue calling `open()`.

- Empty labeled inputs reveal placeholders after the floating label clears the text line, preventing overlap in InputField, Autocomplete, Select, MultiSelect,
  DatePicker and TimePicker. Reduced motion reveals guidance immediately.
- DatePicker and TimePicker popovers preserve focus on an outside click target. Closing restores focus immediately only when the popover owns it, so an outgoing
  animation cannot refocus the field after the user moves elsewhere.

## Geometry and optical alignment

- Added a shared geometry foundation to `@filip.mazev/blocks/core`: the `$geometry` Sass map, the emitted `--bx-geometry-*` foundation variables, the generated
  `GEOMETRY_VALUES` constant, and a `geometry` token-catalog category. Geometry is now a first-class design-system concern alongside spacing, radius, color and
  elevation instead of a set of local calculations.
- Added `concentric-radius()` for related surfaces; `nested-radius()` remains as its backwards-compatible alias and now clamps through the same function.
  Exports include `corner-depth()`, `smoothing-exponent()`, `radius-compensation()`, `compensated-radius()`, `curvature-inset()`, `capsule-inset()`,
  `optical-correction()` and `optical-padding()`.
- Added the `curvature-clearance()` mixin, which resolves `--bx-curvature-inset` and `--bx-curvature-inset-clearance` with CSS `sqrt()`/`pow()`, so the
  clearance between content and a capsule or rounded-rectangle boundary follows live tokens, density and theme changes without runtime measurement. Browsers
  without CSS math functions keep the zero inset and the component's ordinary padding.
- Added the `continuous-corners()` mixin, which applies `corner-shape: superellipse()` behind `@supports` after the ordinary `border-radius` declaration.
  `--bx-corner-smoothing` overrides the argument for one surface, and `--bx-geometry-smoothing-item`, `-control` and `-surface` hold the shared family defaults.
  `optical-text-box()` is available for opted-in glyph-box trimming.
- Cards, menus, popovers, alerts, collapsible surfaces, tab headers and their moving selection highlight, modal frames, toasts and outline form fields use
  continuous corners. Capsules, circles, switch thumbs, avatars, slide-toggle thumbs and loading indicators keep their circular silhouette; smoothing never
  applies to a zero radius.
- Surfaces keep their semantic radius when smoothing is applied, so `border-radius` tokens keep their reach along each edge and are not multiplied.
  Diagonal-depth matching is available as `compensated-radius()` for silhouettes that must read like a circular corner, and is deliberately not applied to
  shipped surfaces to avoid double compensation against a semantic radius.
- The shared surface renderer gives glass rims, decorations, ambient layers and modal dimming `corner-shape: inherit`, so lighting, borders, outlines and
  shadows follow the painted contour instead of revealing a circular arc beneath a smoothed surface.
- Filled and tonal buttons use `--bx-geometry-control-md` as their minimum block size so taller labels and icons can grow naturally. Floating and extended
  floating action sizes use the new `--bx-geometry-control-xl` token. A single leading or trailing icon reduces its side's padding by a bounded share of the
  icon size. Multiple visuals retain symmetric padding, and both sides of text-bearing rounded and extended floating actions respect the curvature minimum.
  Fixed capsules and icon circles keep their circular ends.
- Menu and tab headers support independent inline and block padding while deriving both axes of their inner radii from the same layout values. Menu and option
  highlights copy their target's corner shape. Inset card media and collapsible triggers follow their parent contours.
- Button radius now flows through `--bx-button-radius`. Its rendered value is unchanged: rounded rectangles stay `radius(md)`, while icon, floating, extended
  and capsule shapes stay pill. New local customization points are `--bx-button-padding-inline`, `--bx-button-min-block-size`, `--bx-button-content-block-size`,
  `--bx-button-icon-size` and `--bx-button-optical-correction`; set the correction to `0px` to keep symmetric padding.
- `InputField` action adornments now derive their nested radius from the field radius instead of the `lg` token, fixing a mismatch on outlined fields and on
  configurations that override `--bx-field-radius`.

### Migration notes

- Override `--bx-button-radius` to change a button's corner radius. The component now derives `--bx-glass-radius` from it, so a `--bx-glass-radius` value
  inherited from a wrapper no longer reaches the button surface.
- `nested-radius()` keeps working. New code can use `concentric-radius()`, which documents the same border-box inset contract.
- Continuous corners, CSS `sqrt()` and `superellipse()` are progressive enhancements. No application change is required; browsers without support render the
  existing circular corners and token padding.

## Glass lighting

- Refraction uses the shared rim lighting from nearby surfaces, images, and interaction. Enhanced quality reflects actual surrounding pixels.
- Replace fixed refractive glint and caustic CSS overrides with a scene light when supplying custom illumination. The shared `--bx-glass-rim-visibility` control
  still adjusts rim visibility.
- Time wheels refract the moving digits near the selection band edges. The Stepper's clear, unblurred lens reveals the colored ink and backing of each marker
  where it overlaps. It magnifies the backdrop and icons by `1.22`, with gentle icon distortion and a defined rim. Live spinners and custom HTML marker artwork
  use backdrop magnification.
- Menus, popovers, select and autocomplete panels, and floating date and time pickers opt into Blocks refraction. A curved rim bends the live backdrop while the
  face stays flat. Browser fallbacks retain frost, tint, and directional rim lighting. Opaque and accessibility preferences still apply.
- Toasts move into view and collapse their stack space without fading the glass surface. Stacked toasts keep a stable reflection area as they slide into place,
  so the top rim no longer changes after they settle. Timed toast progress animates without measuring or resizing the bar on each frame.
- Enhanced glass reuses reflection maps for matching surfaces. The browser updates the single backdrop capture during scrolling without periodic repaint
  toggles.
- Floating menus and pickers animate their material scale, keeping the backdrop available through opening, interruption, and dismissal. Reduced motion still
  opens and closes immediately.
- Glass menus and other floating panels now detach after the visible closing motion, removing the pause while the spring settles.
- Dropdown menus and cascading submenus open from the edge nearest their trigger. Context menus pivot toward the pointer, the touch position, or the focused
  keyboard trigger after viewport placement. The shared spring keeps the live backdrop and respects reduced motion. `createGlassTransition()` accepts
  `anchor: 'trigger'` or an `[x, y]` viewport point for custom overlays.
- Menu entrances stay inside their positioned bounds, preventing transient horizontal scrolling and placement jumps as they settle. Keyboard dismissal of a
  nested menu restores focus to the row that opened it.
- Anchored glass menus start from their final overlay position and settle with a shorter, smaller spring.
- Floating glass containers retain their transform compositing layer after opening and settle without scale overshoot, preventing a stronger chromatic rim from
  flashing as picker and menu entrances settle. DatePicker, TimePicker, Select, MultiSelect, Autocomplete, Popover, dropdowns and context menus share the
  dropdown material, including its `0.26` color-separation default and `--bx-dropdown-refraction-dispersion` override. Responsive picker drawers retain a single
  material supplied by the drawer.
- Slide-toggle thumbs lift into larger circular magnifiers for the full press. Clicks settle sooner, and drags favor the opposite endpoint after crossing the
  track. Held Slider and RangeSlider thumbs magnify the actual rail with a shallow bend, smooth texture, and a soft rim that responds to local glass lighting.
  Native value tracking stays precise.
- SlideToggle's frosted fallback shares one thumb finish and neutral rim across both states. The frosted Slider and RangeSlider fallback uses a soft neutral
  highlight and a continuous rail inside the thumb.
- Segmented tabs default to a pill shape. Their moving selection lens bends the backdrop farther inward at native scale, with color separation near the rim. The
  lens expands on press within the existing header clearance and fades into a tinted backing on landing so selected labels and icons remain sharp. Adjust its
  refraction strength, color separation, and depth with the Tabs CSS properties.
- Tab drops in gaps snap to the nearest enabled edge using the pointer's release position and recent velocity. An off-center grab can also carry selection into
  the next tab when the lens reaches it before the pointer. Drops past the row select its first or last enabled tab.
- Tabs reserve clearance around every header so the lifted lens fits inside clipped and scrollable panes. Adjust it with `--bx-tabs-header-inset` and
  `--bx-tabs-header-block-inset`. The lifted lens now uses that space in Safari, too. Panels retain their full width.
- Refractive surfaces can separate backdrop color channels near the curved rim. Slider, RangeSlider, and SlideToggle default to zero color separation. The
  shared `--bx-refraction-dispersion` property accepts `0`–`0.4` and defaults to `0.26`. Zero disables the additional sampling passes. The shared renderer
  refreshes optical settings on mounted surfaces.
- Colored buttons use a tone-matched hover fill. Tonal buttons cast stronger, longer-reaching reflections in their own hue while hovered or pressed, including
  success, danger and warning. Filled status actions cast mostly neutral reflections.
- Hover, focus and selected controls keep their semantic light on their own material. Hover and press can reflect a faint neutral highlight onto nearby glass.
  Visible validation errors cast a soft danger reflection onto nearby glass in the same form. The invalid field retains its own danger contour and message.
  Adjacent controls no longer pick up one another's semantic fills as ambient light.
- The shared CSS renderer follows the visible corner arcs and gives bright samples more weight. Separate diffuse reflections carry surrounding colors into the
  face. Distance and obstruction attenuate nearby interaction light, and caps bound stacked contributions. Authored lights retain their colors. Selected buttons
  retain a thinner inset contour.
- Round radio controls use a continuous contour for hover and checked states so directional light can move across the rim smoothly.
- SVG glass blurs the backdrop before bending it, preserving the visible lens shape in Chrome.
- Custom surfaces that intentionally cast colored interaction light can set `bxSurfaceEmissionSpill="color"` or runtime `emissionSpill: 'color'`. Use `none` to
  keep all interaction illumination on the emitting surface, or omit the option for neutral reflections.
- Custom surfaces can opt into the tonal-button reflection with `bxSurfaceEmissionSpill="tinted"` or runtime `emissionSpill: 'tinted'`.

## Components and utilities

- Added [FileUpload](../../../projects/blocks/forms/components/file-upload/README.md) to `@filip.mazev/blocks/forms`. The inline drop zone supports single or
  multiple files, configurable file-type, size and count limits, manual or automatic start, translated actions and projected icons. Application-owned sessions
  report progress, failure, retry, and optional cancellation and pause/resume. Queued files support leftward swipe removal. Rows use translatable icon buttons
  with delayed tooltips. Clear all removes available rows. An optional live batch toast follows progress across navigation and updates to success in place.
  Separate success and failure notifications list filenames and count only the files in the current upload or retry request. Failures include a Review files
  link or compact Retry icon. A session position overrides the global Toastr position. Long filenames use ellipsis with a tooltip. Custom interfaces can bind
  `session.files()` to read per-file state and use file-bound pause, resume, retry, cancel, and remove controls.
- Toast close controls have a larger hit area and follow the trailing corner in both reading directions, leaving room for content and icons in RTL.
- Custom and simple toasts can take an owning `modal` reference so they appear above that dialog's backdrop and close with it.

- InputField, Select and MultiSelect inset projected `bxIconStart` and `bxIconEnd` visuals using the existing field adornment padding and gap in either text
  direction, fixing theme swatches and custom field icons against the control edges.

- SidePanel adds optional `resizeInitialWidth` for a stable double-click/Enter reset and shrink reference when restoring saved widths.
- Vertical labelled dividers retain visible line segments around their label, including intrinsically sized containers.
- Disabled collapsible and accordion-item triggers use the shared disabled foreground and opacity while readonly triggers retain enabled presentation.
- Embedded bottom drawers remove their closed surface, reset gesture state when reopened, and no longer leave translated content in scrollable overflow.
- Native sliders render themed tick marks above the custom rail when `showTickMarks` is enabled, independently of browser datalist painting.
- Added promise-based `IndexedDbService` to `@filip.mazev/blocks/core` with typed `open`, request/transaction helpers,
  `get`/`getAll`/`put`/`delete`/`clear`/`count`, commit-aware transactions with rollback on operation failures, declarative `IIndexedDbStore` store/index
  additions, shared per-name connections, and SSR-safe `supported` availability reporting.

## Shared row swipe actions

- Touch swipes suppress native vertical scrolling after horizontal intent is claimed, preventing diagonal drift from scrolling the page or enclosing menu.
  Gestures that start vertically retain native scrolling; release, cancellation and additional touches remove the gesture's scroll suppression.
- Successful actions display a checkmark during their existing closing/exit animation, with translated `swipeCompletedLabel` status feedback and no added dwell.
  Only returned promises show a loading spinner; synchronous Read/Unread updates remain immediate even while ongoing wheel input retains the row.
- The primary control now translates at fixed dimensions with its rounded hover/active highlight intact. Added `--bx-swipe-content-gap` (default `spacing(2)`)
  before the transparent action gutter.

- Added configurable successful completion: action `completion` overrides row `swipeCompletion` (`collapse` by default). `dismiss` animates the row out and
  collapses its space before hiding it and emitting `swipeDismissed` for application-owned collection removal. `restoreSwipeRow()` restores retained hidden
  rows; `swipeDismissFocus` controls focus fallback. Reduced motion removes decorative exit travel.
- Full-swipe promise handlers keep the capsule fully stretched while pending, with the spinner replacing its icon. Rejection retains the expanded action with an
  explicit retry label/icon. Added action `retryLabel`/`retryIcon`, row `swipeRetryLabel`/`swipeLoadingLabel`, event `retry`, and pending/error/dismissal
  states. Pending requests resist outside closure and repeated activation. Stale completions and teardown cannot update a newer presentation.

- Trackpads invoke immediately when actual input crosses the full-swipe commit threshold, so momentum tails do not delay loading feedback. Remaining input is
  consumed without repeated invocation. Successful completion waits for an ongoing wheel burst to end before closing/removing the row. Pointer/touch holds
  continue to activate on release; reversing before commit cancels.
- Extra trackpad resistance scales down for stretches wider than two measured action columns, bounding additional effort on long rows without accelerating
  movement beyond one-to-one. Reversals use the same continuous curve and ordinary reveal remains unresisted.
- MenuItems retain their rounded hover/active material on the moving primary control while actions are revealed; action gutters stay transparent.
- Disabled overflow arrows retain their hit area and preserve focus. Repeated clicks after reaching either end of the action carousel no longer collapse the
  row.

- Trackpad content now follows input directly; the shared spring handles release rather than continuously chasing wheel events.
- Added per-action `fullSwipeConfig` and trackpad `resistance`. Initial resistance is 1.25 for ordinary actions and 8 for destructive actions; default commit
  fractions are 0.78 and 0.94 respectively. Explicit per-action settings override row settings and role defaults. Pointer/touch travel stays one-to-one. Icon
  travel and caption fade now complete at the resolved commit threshold. Applications requiring the former 0.9 commit fraction can preserve it with
  `[swipeFullAction]="{ commitThreshold: 0.9, resistance: 1 }"`.

- Trackpad readiness follows visible action entrance completion and remains valid across continuation bursts. Exposed action strips retain hit testing during
  gestures, with wheel capture on the shared item container, so content, buttons, captions and padding support continued swiping. Dragging actions remain
  outside keyboard navigation until released. Vertical wheel tails settle the horizontal reveal without full activation; zero-delta events no longer cancel it.

- Removed the fixed trackpad readiness interval and separate-burst requirement. Multiple actions unlock stretching when their visible entrance springs finish;
  steady, accelerating or decaying opening input stays at reveal. Stretch requires a renewed outward push after easing off, or a fresh swipe. Reduced motion
  completes appearance immediately while retaining intent checks. Pre-unlock movement is discarded rather than applied later.
- At the closed boundary, a direction change or renewed wheel impulse immediately starts the next reveal without waiting for the previous tail to stop. Decaying
  collapse momentum remains closed. Release springs cannot create extra action stretch beyond direct input or the normal reveal destination.
- Trackpad resistance now supports `resistancePlateau` and `resistanceEnd`. Destructive actions use a resistance factor of 8 through 15% of travel, tapering to
  one at 90%; wide rows scale the excess resistance down. Ordinary actions taper from 1.25 to one at 40%. Resistance applies only to additional stretch after
  normal reveal, for both single and multiple actions. Revealing always follows input one-to-one. Reversal follows the same continuous curve, with no stored
  excess input. Pointer/touch movement remains one-to-one.
- Appearance uses a separate elastic spring for each entering capsule and caption, with visible growth, bounded overshoot and staggered starts. Opacity stays
  stable; live reduced motion snaps the sequence and closing cancels pending starts.

- Added ordered spring appearance for capsules and captions, reversed in RTL and subtler for one action. Live reduced motion removes decorative deformation.
  Content now translates without resizing or reflow. A reverse gesture only collapses the exposed side; a fresh gesture immediately interrupts that collapse.
- Added cancelable full pointer/touch and trackpad swipes, `swipeFullAction: boolean | ISwipeFullActionConfig`, action-level `fullSwipe`, and the `full-swipe`
  activation source. The visible physical edge command stretches, peers fade and move away, and its caption fades as the icon moves toward content. Actual
  pointer/touch release or trackpad input crossing the configurable commit threshold activates; rollback, cancellation and projected velocity never do. Long
  rows cap stretch through `--bx-swipe-full-max-width`. Trackpad commit dispatches immediately; reversing before the commit threshold cancels.
- Gestures now start on exposed action capsules as well as row content, restoring collapse, opposite-side reveal and continued stretch on touch and trackpads.
  Transferring touch capture from a descendant no longer cancels the row gesture. Appearance keeps opacity stable throughout the spring pop to prevent flashing.

- Added optional `SwipeActionsDirective` in Forms. Apply `bxSwipeActions` to list-row containers or MenuItem and configure typed
  `leftSwipeActions`/`rightSwipeActions`; existing items and empty action groups retain their previous behavior. Physical gesture directions and configured
  ordering are preserved in RTL.
- Swipe capsules, automatic right-click and ContextMenu/Shift+F10 commands share semantic colors, translated labels, disabled/loading state, typed activation
  events and optional promise handlers. Promises keep actions visible while pending, apply configured completion on success, and expose explicit retry on
  failure. Explicit context templates retain native invocation priority.
- Touch, pointer and horizontal trackpad gestures preserve native vertical scrolling and pinch zoom, track recent signed velocity through the existing exact
  spring, and roll back cancellation, lost capture and Escape. One row stays exposed at a time; overflow stays in a native action lane with reachable paging
  controls. No three-dot action menu is added.
- Added independent `Button.shape="capsule"` with configurable width/height and existing lighting, material, busy and pressure behavior. Large-row captions
  appear below capsules and only clipped captions receive tooltips. Compact rows use delayed hover/focus names. Action regions retain row height; the rounded
  primary control moves independently of transparent action gutters, preserving readable content, pill geometry and busy label alignment. MenuItem adds optional
  translated `ariaLabel`, `loading` and semantic `--bx-menu-item-color` customization.
- Overflow paging uses circular, vertically centered controls in padded gutters, with directional mask fades. Its shared spring targets measured action anchors,
  retargets repeated clicks and yields to direct scrolling; exact scroll-padding-aware destinations and removal of competing CSS snapping prevent a second
  adjustment after settling.
- Added optional `TooltipDirective.bxTooltipDwell` in milliseconds, defaulting to `0`; pending opening cancels on leave, focus loss, scroll, Escape and
  teardown. Compact swipe action names default to 400 ms through `swipeTooltipDwell`; large clipped-caption tooltips stay immediate, and neither presentation
  enables touch tooltips.
- Filled action controls opt out of shared menu-row background suppression through `data-bx-selection-exclude`, keeping semantic hover/active fills and their
  paired foregrounds intact, including accent actions inside constrained groups.
- ContextMenuDirective supports `openFrom(origin, event)` for composed controls. Shared overlay theme inheritance now tracks nested popup ownership through
  `containsOverlayTarget`, keeping parent menu focus and interaction intact. Menu selection lighting excludes rows during an active swipe.

## Date and time controls

- Added `DatePicker` and `TimePicker` to `@filip.mazev/blocks/forms`, with standalone values, Reactive Forms, `ngModel` and Signal Forms integration. Both use
  the shared field labels, errors, disabled/readonly contracts, translations, theme inheritance and responsive popover/drawer presentation.
- DatePicker supports single/multiple dates, ranges, and whole weeks, months, quarters and years, including period ranges. Values are canonical civil dates;
  month/year selection does not require choosing a day. Whole-week selection handles month/year boundaries, while hover and keyboard previews show complete
  periods. Confirmed and preview ranges join into one block across rows, with square shared edges, rounded exposed corners and curved inward joins where
  neighboring rows have different lengths. Single-cell hover retains its rounded shape.
- Confirmed date and period ranges now distinguish their endpoints with a full-opacity accent fill; intervening cells use a 20% accent tint and primary text.
  Range endpoints and today's outline have equal rounded corners on all four sides, with the lighter range band extending behind rounded endpoint fills to
  prevent gaps. Hover preserves the distinction, previews retain their separate tint, and `--bx-calendar-range-background` customizes the intervening fill.
  Forced colors retain the system selection treatment.
- Editable date fields reveal format placeholders as their labels float. Trigger-only controls keep empty labels centered. Range fields expose start/end
  placeholders and optional separate fields. Multiple selections commit immediately and appear as removable Tags with truncation and a `+N` tooltip.
- Added configurable opening icons, optional translated Today/Now actions that select through normal guards, and independent control of today's calendar marker.
  Date opening icons toggle the active panel closed. Popovers share native scroll anchoring with selects; their tracker also handles selection and navigation
  measurements without double-applying scroll offsets. Both shortcuts are off by default. Omitted shortcut labels render no action or empty space. Calendar
  weekday headings default to narrow initials and month names to short names, with full accessible names and configurable localized formats.
- Date presets work in every selection mode, support disabled items and translated descriptions/groups, and scroll independently. Restrictions include bounds,
  blocked dates/weekdays/intervals, filters, selection counts, inclusive range lengths and crossing policies. Reversed manually typed range endpoints produce
  specific field errors with formatted bounds.
- TimePicker supports one time using inertial wheels or a single-select list, with hour/minute/second/millisecond precision, locale-aware hour cycles, strict
  parsing, steps, bounds, disabled intervals and optional zone selection. Labeled `ITimePickerOption` entries provide semantic choices such as “Afternoon”. List
  rows reuse Select/MultiSelect spacing, padding, radius, checkmarks and immediate hover feedback.
- Time wheels track actual pointer and wheel/trackpad input, accelerate from recent input velocity and decelerate into an enabled choice using the shared
  spring. Pauses remove momentum, reversals change intent, and cancellation restores the committed selection. Looping remains continuous through interruption;
  Ctrl-wheel retains browser zoom. Disabled time combinations cannot be selected.
- Both pickers support application-owned availability state or Promise-based resolvers, stale-result protection, retained data on failure and explicit retry.
  Loading/failure feedback stays in the existing calendar/editor area, with centered tonal/accent Blocks retry buttons and stable dimensions. Field errors
  distinguish malformed input, bounds, blocked choices, unavailable data and step/range violations; invalid time text stays visible.
- Selections commit without footer actions: single dates immediately, date ranges on their second endpoint, multiple dates individually, and valid times on
  selection. The field's X clears with configurable tooltip text. Panels keep compact dimensions independently of field width and remain stable on selection.
- Picker drawers keep a neutral contour independent of the focused trigger and omit the nested material rim beneath the handle. The time drawer shows its
  wheel/list editor without duplicating the selected-time input. Desktop time dropdowns anchor to the visible input rather than the hint/error area, removing
  the former validation gap.
- Added reusable `Calendar`, `BottomDrawer`, `DatePresetList`, `PickerSurface` and `TimeWheel` building blocks, together with typed Core civil-date/time
  helpers, parsing/formatting, calendar adapters, clocks, restrictions, presets and explicit zone/serialization utilities.
- Select and MultiSelect retain the shared Forms field height before and after opening. Dropdowns use the shared glass material; `--bx-dropdown-opacity` and
  `--bx-dropdown-min-opacity` customize its legibility backing.

See the [DatePicker guide](../../../projects/blocks/forms/components/date-picker/README.md),
[TimePicker guide](../../../projects/blocks/forms/components/time-picker/README.md),
[Calendar guide](../../../projects/blocks/primitives/components/calendar/README.md) and [Core guide](../../../projects/blocks/core/README.md) for library APIs.

### Picker migration from the branch draft

The combined `DateTimePicker`, time-range mode, segmented time presentation, time preset sidebar and date comparison feature have been removed. Use separate
DatePicker/TimePicker controls with application validation for combined or endpoint workflows; use labeled time list options for semantic choices. Core
range/date-time helpers remain available. Compatibility `commitPolicy`, `applyLabel` and `cancelLabel` inputs do not restore rendered footers; programmatic
draft methods remain available. No Apply, Cancel or separate Clear actions are rendered, including for multiple dates.

## Side navigation

- Fixed missing label tooltips on compact submenu buttons. Parent icons now use the same shared hover, keyboard-focus, positioning, and theme behavior as
  compact route links.
- Stabilized expanded content at its final width while the panel opens, preventing labels from repeatedly wrapping into narrow columns during the transition.
- Labels, search, and disclosure arrows fade in during the final `60ms` of the width transition. The delay uses the running transition's remaining time,
  avoiding an additional wait after rendering. Initial expanded rendering and mobile drawers have no additional reveal delay.
- Added `--bx-side-nav-label-duration`, defaulting to `90ms`, to customize the fade duration. Existing `--bx-side-nav-duration` and `--bx-side-nav-easing`
  continue to configure the width transition.
- Unified root and nested icon columns, item insets, and reserved scrollbar gutters. Scrollbar measurements now follow the rendered list, including direct entry
  into a nested level and changes between short and scrollable lists.
- Fixed iconless spacing: a row without a leading icon never reserves the icon column, so root, nested, and search lists all use ordinary text padding,
  including mixed lists. Result paths align with their labels. Trailing padding mirrors the leading icon inset so tags, end icons, and long ancestor text stay
  clear of the selected border.
- Header and footer slots automatically align their first leading visual with navigation icons, search, and collapse controls. Wrapped logos and differently
  sized icons no longer require consumer margin calculations. Text-only slots keep ordinary padding; optional header/footer inset variables and
  `data-bx-side-nav-leading` support deliberate custom layouts.
- Collapsing a nested level now preserves its browsing path and scroll position while showing the root rail. The originating root item or section remains
  highlighted; expanding restores the nested list. Selecting another root page clears the retained branch, while opening another parent replaces it. Ancestor
  highlights do not claim `aria-current="page"` or expose a hidden submenu as expanded.
- Nested side- and top-navigation headers reserve a consistent two-line heading area with equal container padding, keeping the list's starting position stable
  as ancestors appear. Long section, parent, and ancestor names truncate with full-name hover, keyboard-focus, and touch-and-hold feedback. Compact trails
  condense further on narrow panels; hidden ancestor labels wrap in the existing menu.
- Search-result paths remain descriptive inside their result's native page link. Neither visible ancestor labels nor the horizontal ellipsis intercept result
  activation; hidden search ancestors appear as noninteractive tooltip text. Long and unbroken path labels wrap within the padded content area.

## Breadcrumb trails and overflow

- Added reusable `BreadcrumbTrail` (`bx-breadcrumb-trail`) to `@filip.mazev/blocks/primitives`, with typed `IBreadcrumbTrailItem`, `IBreadcrumbTrailConfig`, and
  `IBreadcrumbTrailSelection` contracts. It supports native route links, browsing actions, descriptive entries, disabled state, translated text, and original
  item/index activation events.
- Long trails keep the first entry and the last two entries by default, using the horizontal `ellipsis` icon for the hidden middle ancestors. The existing
  Blocks menu surface and shared menu-item styling provide hover, click/tap, keyboard navigation, Escape dismissal, focus restoration, and viewport constraints.
  Top-navigation overflow retains its enclosing menu panel.
- Fixed hidden-ancestor route links to use the same shared hover/focus backing and disabled presentation as ordinary menu items, including matching corner
  radii. Native links, keyboard navigation and focus restoration remain intact.
- Added configurable `maxVisibleItems`, `overflowLabel`, `overflowText`, `openOnHover`, and `placement`, plus optional application-wide
  `BX_BREADCRUMB_DEFAULTS`. The count excludes the ellipsis, clamps to at least two entries, and accepts null to remove the configured limit. Compact mode can
  still reduce the visible count to fit the container and exposes full labels through truncation tooltips.
- `Breadcrumbs` now accepts an explicit `items` trail, a translatable accessible `label`, and `breadcrumbConfig`, while retaining route-derived defaults and its
  existing minimum-count/divider inputs. `PageContainer` adds `breadcrumbConfig`; side- and top-navigation expose the same settings through
  `config.breadcrumbConfig`, merging application and instance settings property by property.
- The final page breadcrumb stays visible and retains `aria-current="page"`. Shared styles preserve RTL separation, constrained-container wrapping, live
  translations, and theme inheritance. Resize observers and tooltip/menu resources are cleaned up, and changed content or configuration closes stale overflow.

See the [Breadcrumbs guide](../../../projects/blocks/navigation/components/breadcrumbs/README.md),
[shared trail guide](../../../projects/blocks/primitives/components/breadcrumb-trail/README.md), and
[SideNav guide](../../../projects/blocks/navigation/components/side-nav/README.md) for configuration and integration examples.

## Accessibility and lifecycle

- Reduced-transparency tab triggers no longer cover the active selection surface. Stepper highlights retain a soft opaque tint instead of becoming solid accent
  blocks. Buttons expose persistent selected contours (text buttons use an underline), and selected cards default to the semantic brand border.
- Local `opaque: false` and surface `reducedTransparency: false` now defer to active application or OS accessibility preferences. Remove the owning preference
  to restore translucency; local options can still request opacity. Custom alpha-based materials can provide `--bx-glass-opaque-surface` for an opaque tint.
- Surface positioning now defaults through CSS instead of an inline runtime override, preserving absolutely positioned selection indicators when component
  styles arrive after surface initialization.

- Reduced motion removes the width animation, reveal delay, and fade. Changing the preference while the rail opens reveals content immediately.
- Keyboard focus reveals content immediately. Accessible control names remain available while labels are visually fading; icons and focus indicators remain
  independent of the text fade.
- Pending reveal work is cancelled when the rail collapses, its presentation changes, or the component is destroyed. Browser measurements run after rendering
  and are skipped during server rendering.

## Compatibility and customization

Existing navigation inputs, outputs, routes, and persistence contracts remain available. Explicit desktop collapse now retains the mounted browsing branch;
persistent storage continues to save only desktop and section-collapse preferences. Applications using the default templates receive the spacing and alignment
fixes directly. Remove manual header/footer leading-icon margins when adopting automatic slot alignment; documented padding variables provide explicit
overrides.

Breadcrumb overflow now defaults to three visible entries. Set `breadcrumbConfig.maxVisibleItems` to null, or provide that value through
`BX_BREADCRUMB_DEFAULTS`, to remove the configured count limit. Compact nested headers still condense to fit their available width. Search-result paths remain
noninteractive, while ordinary breadcrumb ancestors and nested browsing actions retain their navigation behavior.

Custom item, header, and footer templates can apply the shared reveal to their text using `opacity: var(--bx-side-nav-label-opacity, 1)` and an opacity
transition with `var(--bx-side-nav-label-transition-duration, 0ms)`. Keep icons and focus indicators outside the faded text. The inherited values follow the
navigation's reduced-motion and keyboard-focus behavior.

## Reactive modal and toast configuration

- Fixed modal bodies disappearing when an open dialog changes responsive layouts. The active layout reuses the same body component and retains its state.
- Added strongly typed `ModalRef.patch(IModalPatch)` and `ToastRef.patch(IToastPatch<D>)`, backed by one reactive configuration source per reference. Callers
  and mounted content can update supported properties without recreating the overlay, restarting its entrance animation, or resetting application content state.
- Modal patches merge heading, icon, dismissal policies, close-action visibility, and supported wrapper/content presentation. Undefined retains existing values;
  supported null values clear optional content or presentation. Layout, identity, mounting, initialization data, and lifecycle callbacks remain opening-time
  configuration.
- Added optional header and simple-toast icon loading, plus translatable accessible loading labels. The shared spinner temporarily replaces the retained icon,
  preserves its area, and respects reduced motion. Simple toasts now support configurable icons alongside their existing semantic type, title, and message.
- Toast patches shallow-merge plain-object content data and replace arrays, primitives, and nonplain objects. Translation, semantic surfaces, and derived
  presentation react to updates. Data nullability follows the application contract; simple-toast title and icon accept null to clear them.
- Explicit duration patches reset toast lifetime and progress, including repeated equal durations and duration zero for manual dismissal. Unrelated patches
  retain remaining time, paused toasts remain paused, and restoring a hidden progress indicator uses the current remaining fraction.
- Queued notifications receive patches before display without promotion or a running lifetime. Closing queued references cancels them without display. Closing
  and destroyed overlays ignore late patches; timers, subscriptions, progress controllers, and dismissal callbacks are cleaned up.
- Fixed modal close-action visibility to honor disabled dismissal and show-close-button settings consistently. Mounted modal motion responds to shared
  accessibility preferences; requested animation preferences are retained so reduced-motion changes can be applied reactively.
- Serialized toast queue processing to prevent reentrant content construction or initialization from exceeding capacity or changing queue order. Rechecked the
  current capacity and pause policy before each notification is mounted; configuration, progress, and lifetime remain instance-owned.
- Restricted Escape dismissal to the top registered modal, preventing background dialogs from closing or opening extra confirmations. Deduplicated pending close
  guards per dialog while retaining force-close behavior.
- Registered parent dialogs before constructing content so synchronously opened children retain correct stacking and depth. Failed content initialization
  releases the affected dialog, and bottom-sheet views remain mounted through their close animation.

## Reactive API migration

- Replace `ModalRef.modalConfig` with `ModalRef.config()`. `ModalCore.config` and `ToastCore.config` are now signals; `ToastRef.config` is read with `config()`.
  Use patch methods rather than mutating configuration snapshots. References are service-created; their construction/attachment lifecycle has changed.
- `Toast<D, R>.data` and the `IToast` data contract are now `Signal<D | undefined>`. Read `data()?.message` in templates or `this.data()?.message` in
  TypeScript. Custom toast implementations must expose reactive data and a read-only reference. `TOAST_DATA` remains an initialization snapshot; migrate to
  `ToastRef.data` for live updates. Modal initialization data is unchanged.
- Removed the unused `ModalRef.modalContainer` and `parentElement` properties. Mounted content/container getters are undefined after destruction. The toast host
  no longer replaces the reference's close method at runtime; service-created content can inject its typed reference directly.

## Stepper

- Added standalone `Stepper` (`bx-stepper`), declarative `Step` (`bx-step`), and content/label template directives to `@filip.mazev/blocks/navigation`. The same
  component supports passive progress indicators, application-owned section navigation, and guarded wizard workflows.
- Supports typed data-driven definitions or projected steps, stable-ID `activeStep` binding, optional and disabled steps, explicit completion/skipping,
  non-editable completed steps, and separate loading/error state. Visiting a step does not imply completion.
- Added `goTo`, `next`, `previous`, `skip`, `finish`, and `reset`, with typed request, selection, transition, and completion events. Synchronous, promise, and
  observable guards share validation, duplicate-request protection, cancellation, and stale-result checks. Failed saves retain the current selection and content
  for an explicit retry.
- Integrates with Reactive Forms and Signal Forms through a structural validation contract. Linear workflows enforce required predecessors, invalid forward
  attempts mark controls touched, optional steps can be skipped, and completion remains distinct from visiting the final step.
- Supports internal selection and application-confirmed wizard selection. Accepted controlled destinations show a clock marker, accent text, and translatable
  “Awaiting confirmation” feedback while the current step remains selected. Confirmation, reset, and superseding requests clear the waiting presentation.
- Added eager, retained, and active-only content policies, configurable wizard controls, custom label/content templates, and an application-owned completion
  view. Reset clears workflow progress without clearing application-owned form values.
- Added steps, segments, dots, progress, and cards in three sizes, horizontal/vertical layouts, and scroll, vertical, or compact responsive behavior. Connectors
  are solid and continuous between marker bounds and update on layout changes; small markers and dots leave room around status symbols. Card text uses the same
  top alignment as alerts and banners. Horizontal scrollbars have a reserved strip below the steps, keeping mobile WebKit overlay scrollbars clear of glass card
  surfaces and focus indicators.
- Supports percentage progress and `progressFormat="fraction"` for completed/enabled step counts such as `1/3`. The `showPercentage` input controls visibility
  for both formats; explicit `progressValue` overrides only the percentage and progress bar.
- Uses Blocks semantic colors, shared glass and lighting, translation support, and configurable CSS variables. Non-card variants keep transparent selected
  backgrounds with marker/label hover feedback. Disabled steps are visibly muted; read-only presentation retains focus and progress with neutral markers.
- Includes roving keyboard navigation, RTL support, accessible status descriptions, predictable wizard focus, and shared reduced-motion/transparency and
  forced-color behavior. Shared text defaults are configurable through `BX_STEPPER_DEFAULTS` and per-instance labels.

See the [Stepper guide](../../../projects/blocks/navigation/components/stepper/README.md) for public imports, runnable examples, configuration, and
accessibility.

## Material and motion refinement

- Related nested contours now follow `inner radius = max(0px, outer radius - inset)`, including padding, intervening gaps and the parent's border width. The
  shared `nested-radius()` Sass helper applies this to menu and select options, autocomplete results, tab triggers/backings, card media, collapsible headings,
  chip actions and numeric-field spinner groups. Independent controls and circular markers retain their own shapes.
- Menu and option hover/focus surfaces now copy all four computed corners from their target, including asymmetric overrides. Menu, select, autocomplete and
  pill-tab surfaces expose documented radius overrides; their default inner corners track the containing surface's live radius and spacing tokens.
- Stepper markers and connectors now receive the existing engine's directional and ambient light independently of their emission. Current filled indicators emit
  more strongly than tonal completed or neutral inactive indicators; errors receive restrained additional emphasis. Card surfaces retain their backing.
- Rounded stepper highlights use semantic color mixed with the theme surface instead of an enlarged dark hover shadow; the traveling accent has no drop shadow.
- Steps and dots use one persistent tinted glass lens for both resting selection and travel. It magnifies live icon vectors and connectors as it passes, with a
  sharp native vector center and refractive rim. Icons retain their ordinary size before the lens arrives. Opaque fallbacks retain semantic indicators.
  `--bx-stepper-lens-gap` defaults to 6px, `--bx-stepper-magnification` to 1.22, and `--bx-stepper-lens-border` controls its subtle neutral contour. Backing
  markers omit borders, rims and shadows while the lens is active, preventing their outlines from becoming refraction artifacts.
- The traveling stepper accent now measures layout geometry and snaps on container, orientation, and presentation changes: it stays centered on its marker
  inside a scaled dialog and no longer trails behind while the viewport resizes. Committed step changes keep their spring.
- Segment tracks retain a continuous, brighter fill without extra inner geometry. Descendant emission origins paint their registered material. Error contours
  take precedence over cached ambient tint, and semantic changes request urgent marker-lighting refresh.
- Circular step indicators use the shared pressure spring for squash and recovery. A persistent selection surface travels between committed markers in both axes
  and stretches modestly along its velocity. Its fluid spring runs about 12% more slowly while retaining the original damping ratio, easing and bounded
  squash/stretch; rapid changes preserve velocity and retarget the same surface. Cards use an in-place border/rim response without travel across unconnected
  cards. Completion fills remain separate from active navigation. Rejected guards and unconfirmed controlled requests never advance the animated selection.
- Tabs use one persistent lit selection surface with spring position/size interpolation and bounded velocity stretch. Pointer/touch dragging previews the
  surface continuously and selects the nearest enabled tab on release. Escape, cancellation, outside release and stale gestures restore committed selection. New
  `dragSelection` defaults to true; false disables selection dragging; native touch swipe scrolling remains available with either setting. Click and keyboard
  selection remain available.
- Added optional `bxSurfaceEmissionStrength` / runtime `emissionStrength` (0–2, default 1) without changing reception, pressure feedback, or existing defaults.
  Added runtime `createSpringMotion`, `ISpringMotion`, `MOTION_PRESETS`, and `paintMotionStyles`, reusing the exact spring and shared lazy frame clock. Existing
  design tokens and theme scales remain intact; no dependency or competing lighting renderer was added.
- Live reduced motion snaps travel/fills and removes deformation. Reduced transparency independently uses existing opaque fallbacks. Native semantics, disabled
  states, focus outlines, and committed selection remain authoritative. Motion controllers and observers stop on teardown.

## Shared visual transitions

- Added reusable `VisualTransition` (`bx-visual-transition`) and `BxVisualPresenceDirective` (`bxVisualPresence`) to `@filip.mazev/blocks/effects`, plus
  framework-independent `createVisualPresence`, `IVisualPresence` and `IVisualPresenceOptions` APIs in the effects runtime. They reuse the existing exact snappy
  spring and lazy frame scheduler. Initial state is immediate, interrupted transitions retain velocity, live reduced motion snaps to committed state, and
  teardown releases animation work and restores owned styles.
- Mounted `bx-icon` instances retain their existing SVG while a replacement loads, then crossfade resolved changes. The new `animated` input defaults to true;
  false disables the crossfade. Stale asynchronous loads remain ignored.
- Buttons crossfade loading spinners with standard icons, custom `bxButtonIcon` visuals, or text without changing their outer dimensions, wrapping neighboring
  actions, or removing their accessible names. Custom SVG icons use their measured center rather than unavailable HTML offsets, keeping the spinner over the
  icon throughout loading and restoration. Resize observation maintains alignment when the content geometry changes.
- Simple toasts and modal banners transition between icons and loading/completion visuals. Select, MultiSelect, SearchInput, DatePicker, TimePicker and stepper
  markers share the same visual transition resource; chip check/icon changes use the mounted Icon transition. Picker action buttons remain mounted during
  loading. Outgoing visual layers become inert and accessibility-hidden immediately, stay outside layout, and are removed after settling. Existing semantic
  state, translated loading labels, action guards, focus and material/theme behavior remain authoritative.
- Stepper marker transitions keep a fixed, centered visual region when switching between icons, spinners and narrow status symbols such as the error mark,
  preventing the outgoing icon from shifting sideways or clipping during validation feedback. The magnifying lens tracks both layers’ live opacity and scale, so
  the visible error transition starts immediately rather than holding the previous icon until the crossfade ends.

## Shared motion rollout

- Segment steppers retain continuous, brighter fills; cards keep local feedback.
- Sliders and range sliders now use bounded velocity stretch and pressure recovery while preserving immediate native values and pointer precision. Range
  deformation decreases as thumbs approach. Thumb and fill use the same received-light context. Held thumbs add clear local refraction over the magnified rail,
  without an accent wash; resting thumbs retain their opaque material.
- Slide toggles retarget the shared checked-position spring, with bounded stretch, existing engine pressure response, stronger checked-state emission and RTL
  travel. Initial state and live reduced motion snap without entrance movement. Buttons keep labels/icons undistorted and refine material pressure feedback
  inside stationary hit areas.
- Added reusable runtime `mountSelectionMotion`, `ISelectionMotion`, and `ISelectionMotionOptions` for one lit surface behind enabled menu/option rows. Menus,
  selects, multi-selects and autocomplete share pointer/keyboard movement while preserving disabled states, selected values, checkmarks and focus outlines.
- Shared overlay opacity now progresses monotonically and retains a stable compositing layer while open, preventing nested picker lenses from flashing when the
  spring crosses full opacity or settles. Original compositing styles are restored on teardown.
- Shared overlay motion now combines retargetable opacity with a restrained 0.985–1 scale, preserving collision-aware positioning transforms. Dropdowns, context
  menus, tooltips, select panels, autocomplete and popovers reuse the same controller. `IGlassTransitionOptions.scale: 1` retains opacity-only motion.
  Autocomplete/popover exit makes old panels inert immediately and cancels stale completion on reopening or destruction.
- Centered modals use restrained scale and opacity instead of growing content from zero. Larger side/sheet surfaces use a calmer shared curve; side entrance
  frames clean up on close and destruction. Toasts use smaller travel and restrained settling with their existing coordinated stack collapse.
- Collapsibles/accordions gain interruptible grid-height transitions, immediate inert/accessibility state, and local trigger material feedback. Initial
  rendering and reduced motion remain immediate. Passive tags keep their established shape; their actions and pagination controls inherit button feedback.
  Existing side-navigation width/reveal behavior remains the reference for larger navigation surfaces.
- Existing theme tokens, palette roles, async data ownership, guards, and public selection contracts are retained. Shared CSS curves live in the existing motion
  Sass helper; no dependency or parallel lighting system was added.

### Interaction review refinements

- List selection highlights now stay aligned while scrolling, including TimePicker, Select and MultiSelect. The clipped material tracks the viewport and
  refreshes the row beneath a stationary pointer as virtual rows change; scroll movement does not start a traveling animation or grow the scroll area.
- Pointer hover on menu/option rows is immediate, with a clearly visible semantic danger backing. Keyboard focus can retain spatial settling; pointer hover
  never waits for a traveling spring.
- Removed button-label squeezing and offsets. The former `--bx-button-press-compression` and `--bx-button-press-offset` effects no longer apply; migrate their
  overrides to supported material settings. Text and icons remain undistorted while the backing/rim responds to pressure.
- Sliders and range sliders enlarge their existing magnifier while held, then spring back to a fully opaque resting thumb. Native values and centers remain
  direct. Range enlargement respects actual pixel clearance to the neighboring thumb, without measuring layout on each input event. Reduced motion and
  opaque-surface fallbacks remain independent. Active refraction removes the thumb border and shadow; the resting contour returns after release.
- Slider and RangeSlider reserve permanent vertical clearance based on the configured thumb diameter, with `--bx-slider-vertical-padding` defaulting to shared
  spacing 2 per side. The native input and visible rail share their center. Removing border width during the held phase prevents Chrome from flattening the
  glass at its upper/lower edges; pressing adds no layout shift.
- Picker surfaces fade without scaling, keeping adjoining calendar range fills continuous throughout opening and closing.
- TimeWheel optical depth reaches farther inward with `--bx-wheel-refraction-depth-scale` (default `4`) while preserving the band radius and distortion
  strength.
- TimeWheel selection bands use clear local lenses with 1.3 magnification and a subtle neutral contour. `--bx-wheel-magnification` and `--bx-wheel-band-border`
  customize the treatment; a decorative, accessibility-hidden rendering magnifies only the numbers beneath the band. A neutral rim and restrained distortion
  keep larger AM/PM labels readable.
- The shared optical renderer adds bounded `--bx-refraction-strength` and `--bx-refraction-magnification` customization. Local lenses use the existing surface
  renderer and appearance policy; global Off/baseline and accessibility preferences remain authoritative, without adding refraction to ordinary panels.
- The held thumb's enlargement is clipped on the slider's own shell, so sliders inside scrolling panels no longer grow a horizontal scroll container.
  `--bx-slider-overflow-clip-margin` extends the painted region beyond the shell from its `0.75rem` default, keeping the focus ring and enlarged decoration
  visible. The thumb's resting box is also clamped inside the shell, so a stale track measurement cannot push it past the control.
- Side panels scroll in the block axis only. Content that paints past the panel's content box can no longer create a horizontal scrollbar inside the panel.

### Tab overflow and disclosure timing

- Isolated tab-selection deformation in a clipped decorative layer. A separate viewport scrolls the actual tab row, preventing artificial horizontal scrollbar
  changes during spring travel, including nested code-file tabs in the modal configurator. Genuine overflow, keyboard scrolling and drag edge scrolling remain
  available.
- Reduced collapsible/accordion height transitions from 220ms to 120ms. `--bx-collapsible-duration` optionally customizes the duration; live reduced motion
  still removes the transition immediately.

## Fluid interaction across the library

- Restored native horizontal touch scrolling in tabs. A short hold begins selection dragging; release uses bounded recent-velocity projection, with direct
  tracking, preserved spring velocity and continuous edge scrolling. Pausing removes flick momentum.
- Added shared `GestureVelocity`, `projectMotion`, `ISpringMotion.track`, and `subscribeFrame` APIs to the effects runtime. Gesture previews remain separate
  from committed state, guards, native scrolling and precise input values.
- Bottom-sheet handles now support touch, pen and mouse, with predicted release intent and spring recovery. Cancellation, lost capture, blur and Escape during
  dragging restore the sheet without dismissing it; accepted release requests still use the modal close guard.
- Shared surface pressure adapts to the input modality and preserves velocity through repeated presses. Reduced motion removes deformation and all CSS delays.
- Menu and option selection surfaces use a clipped decorative layer so spring overshoot cannot create scrolling. Field, disclosure and panel feedback uses
  shared motion curves.

- Swipe actions keep pill-shaped commands while the configured group fits the area the row can reveal and use icon-only circles only when it does not, so the
  presentation follows the measured row width and action count rather than the viewport. Smaller paging gutters preserve keyboard access, named actions and
  full-swipe behavior.

- Select and MultiSelect options now support typed per-row swipe commands, leading/trailing visual templates, trailing icons and viewport-bounded `panelWidth`.
  Option commands use a grid popup with separate selection and action cells; ordinary options retain listbox semantics. No migration is required for existing
  option data.
- Added `IconContentDirective` (`bxIconStart` / `bxIconEnd`) for custom projected visuals in supported icon positions, including loading buttons and menu items.
  Icon, data-driven icon configurations, tabs, step markers, picker actions, date presets and breadcrumb separators accept custom visual templates while
  preserving built-in icons and semantic feedback. `Icon.name` and `IIconData.name` are now optional when custom artwork is provided.

Consumers reading `Icon.name()` or `IIconData.name` must now allow `undefined` for template-only visuals. Existing named icon configuration continues to work.

## File upload actions and glass feedback

- The Upload action stays visible, disabled and loading while its submitted files are uploading, and hides once its submitted files finish and no staged files
  remain. Its existing label and dimensions are preserved during loading.
- Added translated `labels.retryAll` (default `Retry all`) before Clear all, and `FileUploadSession.retryAll()` to retry failed files grouped by their original
  batches without restarting successful or active files.
- Failure notifications are suppressed while all retryable failed rows are fully visible. Offscreen and background failures retain review/retry notifications.
  Custom upload views can report visibility through `setVisibleFiles(view, fileIds)` and release their report with an empty list.
- Drop zones and file rows use restrained shared glass materials and received lighting; drop zones retain their dashed upload outline. Failed rows retain their
  last known progress and use ProgressBar’s failed state and danger emission. Added optional `--bx-file-upload-shadow`, `--bx-file-upload-row-shadow`,
  `--bx-file-upload-row-radius`, `--bx-file-upload-failed-border`, and `--bx-file-upload-light-opacity` (default `0.4`). Retry actions do not make the Upload
  action reappear. Retrying known-progress files starts at 0% without an intermediate indeterminate animation; explicitly reported unknown progress remains
  supported.

## Nested drawer dismissal

- Bottom drawers isolated by a nested modal no longer consume Escape intended for that modal; dismissing the child preserves the parent drawer.
