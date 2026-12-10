import type { GlassLightSpill } from '@effects/runtime/types/light-spill.types';

import type { ILighting } from './ilighting.interface';
/**
 * Describes the surface hooks contract.
 */
export interface ISurfaceHooks {
  /** Optional element used for hit testing when the painted surface differs from its interactive target. */
  hitTarget?: HTMLElement;
  /** Applies the resolved scene illumination to this surface. */
  light(value: ILighting): void;
  /** Returns whether the surface currently responds to pointer and keyboard interaction. */
  interactive(): boolean;
  /** Returns an optional semantic color emitted during interaction. */
  emission?(): string | undefined;
  /** Returns the visible light source element; omission uses the registered surface bounds. */
  emissionOrigin?(): HTMLElement;
  /** Returns the local emission multiplier; omission preserves the historical strength of 1. */
  emissionStrength?(): number;
  /** Returns the source's policy for illuminating neighboring surfaces. */
  emissionSpill?(): GlassLightSpill;
  /** Returns how much source color to mix into neutral hover and press reflections. */
  emissionSpillTint?(): number;
  /** Resolve source-local CSS colors before projecting them into another element's variable scope. */
  resolveEmission?(color: string): string;
  /** Returns an optional semantic color emitted while the surface is focused. */
  focusEmission?(): string | undefined;
  /** Updates the surface's own illumination using its current interaction and optional color. */
  emit?(active: boolean, color?: string, pressed?: boolean): void;
  /**
   * Starts material pressure feedback without changing the hit target or committed state.
   * @param pointerType - Native pointer modality; omission denotes keyboard activation. Touch receives stronger feedback than precise pointers.
   */
  press(pointerType?: string): void;
  /** Releases the pressed-state deformation for this surface. */
  release(): void;
  /** Synchronizes surface state from its current DOM attributes and configuration. */
  sync(): void;
  /** Reconciles local optical geometry before painting after layout or visual-style invalidation; light-only updates omit this work. */
  refreshGeometry?(): void;
  /** Notifies the surface when it enters or leaves the visible rendering area. */
  visibility?(visible: boolean): void;
}
