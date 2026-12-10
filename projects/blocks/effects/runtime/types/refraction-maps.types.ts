// Adapted from Nordify refraction (MIT). See effects/THIRD_PARTY_NOTICES.md.
import type { CORNERS, EDGES, SLOTS } from '@effects/runtime/constants/refraction-maps.constants';

export type Slot = (typeof SLOTS)[number];

export type Corner = (typeof CORNERS)[number];

export type Edge = (typeof EDGES)[number];

export type Tiles = { r: number; reach: number; interpolateTilt?: boolean; img: Partial<Record<Slot, string>> };

export type SliceRect = { x: number; y: number; w: number; h: number };

/** Space around the element in CSS px: top, right, bottom, left. */
export type ReflectAvail = [number, number, number, number];

/** Decoded displacement field, with a second image for reflection coverage when present. */
export type OpticalFieldImages = readonly [displacement: string] | readonly [displacement: string, mask: string];

export type RefractionMap = {
  slice: Tiles;
  gain: number;
};

export type V3 = [number, number, number];

export type ReflectionMap = {
  slice: Tiles;
  /** Fresnel weight as a nine-slice CSS mask (PNG corners, gradient edges). */
  mask: Tiles & { img: Record<Slot, string> };
  /** Overhang of the layer: top, right, bottom, left. */
  pad: ReflectAvail;
  scale: number;
  blur: number;
};
