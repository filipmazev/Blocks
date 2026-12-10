import type { GlassLightSpill } from '@effects/runtime/types/light-spill.types';
import type { GlassinessMode } from '@effects/runtime/types/refraction.types';
import type { GlassQuality } from '@effects/runtime/types/runtime.types';
/**
 * Describes the surface options contract.
 */
export interface ISurfaceOptions {
  /** Optional containing element used for lighting visibility checks when this visual is inert or covered by its owner's hit area. Defaults to the surface. Does not change lighting geometry or interaction ownership. */
  lightingTarget?: HTMLElement;
  /** Optional local renderer quality. The application's baseline policy and accessibility settings still take precedence. */
  quality?: GlassQuality;
  /** 0–1 translucency; omitted values inherit the application's balanced default. */
  translucency?: number;
  /** Explicitly opt this surface into refraction. Omitted surfaces are opaque; use auto or on for the shared glass material. 'auto' follows browser policy; 'on' allows other engines. */
  glassiness?: GlassinessMode;
  /**
   * Allow an explicitly glassy lens to sample content inside a parent material. Defaults to false, which suppresses nested refraction passes. Use only for
   * small optical overlays over local content; global quality, browser support and accessibility preferences remain authoritative.
   */
  localRefraction?: boolean;
  /** Override automatic action/control detection for interaction lighting and press deformation. */
  interactive?: boolean;
  /**
   * Override the default theme accent/error color emitted on interaction or an active ARIA state. Set `false` to disable automatic emission while retaining
   * press feedback and received lighting. An explicit `focusEmission` can still enable focus-only emission. Omission uses the theme accent/error color.
   */
  emission?: string | false;
  /**
   * Choose how this source illuminates nearby glass. The default `neutral` allows faint reflections on hover, stronger reflections during a press, and a
   * soft reflection onto a containing menu or tablist for an active child. `tinted` casts a stronger, colored reflection on hover and press.
   * `none` confines feedback to this surface. `color` shares the configured hue while the surface is active.
   */
  emissionSpill?: GlassLightSpill;
  /** Source-color share of hover and press reflections, from 0 to 1. Defaults to one for `tinted` and zero for `neutral`. */
  emissionSpillTint?: number;
  /** Optional descendant CSS selector defining the visible light source bounds. Omission or no match uses the entire surface. */
  emissionOrigin?: string;
  /** Local emission multiplier, clamped to 0–2; defaults to 1. Reception and press feedback are independent. */
  emissionStrength?: number;
  /** Override illumination for any focus. Omitted: editable fields illuminate on focus; actions illuminate only on keyboard focus. */
  focusEmission?: string;
  /** Whether motion should be reduced; omission follows the owning accessibility policy. Optional. */
  reducedMotion?: boolean;
  /** Optional opaque presentation request. Defaults to inheritance; false cannot override an owning or operating-system reduced-transparency preference. */
  reducedTransparency?: boolean;
}
