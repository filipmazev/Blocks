/** Cached position of a decorative tab label in the tab list's coordinate space. */
export interface ITabInkGeometry {
  /** Decorative label and icon layer clipped by the moving lens. */
  element: HTMLElement;
  /** Horizontal position in CSS pixels. */
  left: number;
  /** Vertical position in CSS pixels. */
  top: number;
  /** Label and icon width in CSS pixels. */
  width: number;
  /** Label and icon height in CSS pixels. */
  height: number;
}
