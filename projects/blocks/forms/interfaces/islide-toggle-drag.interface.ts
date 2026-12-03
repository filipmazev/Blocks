import type { GestureVelocity } from '@filip.mazev/blocks/effects/runtime';

/** Tracks one pointer's uncommitted switch movement in track-relative coordinates. */
export interface ISlideToggleDrag {
  /** Pointer that owns the gesture. */
  readonly pointerId: number;
  /** Pointer coordinates at press, in viewport CSS pixels. */
  readonly startX: number;
  /** Vertical coordinate used to distinguish scrolling from dragging. */
  readonly startY: number;
  /** Visual thumb position at press, from zero to one. */
  readonly startPosition: number;
  /** Signed distance between the endpoints in viewport CSS pixels. */
  readonly travel: number;
  /** Checked state at the start of the gesture. */
  readonly checked: boolean;
  /** Recent signed velocity in normalized track lengths per second. */
  readonly velocity: GestureVelocity;
  /** Release the pointer and remove the gesture's document listeners. */
  readonly cleanup: () => void;
  /** Whether horizontal movement has claimed the gesture. */
  moved: boolean;
}
