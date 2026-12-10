/** Endpoints of a continuous light source in the receiving surface's local CSS pixels. */
export interface ILightSegment {
  /** Horizontal start coordinate, including positions outside the receiver. */
  startX: number;
  /** Vertical start coordinate, including positions outside the receiver. */
  startY: number;
  /** Horizontal end coordinate, including positions outside the receiver. */
  endX: number;
  /** Vertical end coordinate, including positions outside the receiver. */
  endY: number;
}
