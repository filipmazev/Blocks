import type { ILightSegment } from './ilight-segment.interface';

/** Position and falloff of a source projected onto one receiver. */
export interface ILightProjection {
  /** Optional continuous source segment; omission retains point-source rendering. */
  line?: ILightSegment;
  /** Horizontal coordinate in the owning coordinate system, in CSS pixels. */
  x: number;
  /** Vertical coordinate in the owning coordinate system, in CSS pixels. */
  y: number;
  /** Horizontal coordinate of the closest receiving edge in viewport CSS pixels. */
  edgeX: number;
  /** Vertical coordinate of the closest receiving edge in viewport CSS pixels. */
  edgeY: number;
  /** Contribution weight used when combining projected illumination. */
  weight: number;
  /** Contribution weight used for edge illumination. */
  edgeWeight: number;
  /** Horizontal position inside the receiving surface as a `0–100` percentage, in its own rotated space. Optional. */
  localX?: number;
  /** Vertical position inside the receiving surface as a `0–100` percentage, in its own rotated space. Optional. */
  localY?: number;
  /** Horizontal highlight position on the rounded rim, in percent of the surface width. */
  rimX?: number;
  /** Vertical highlight position on the rounded rim, in percent of the surface height. */
  rimY?: number;
}
