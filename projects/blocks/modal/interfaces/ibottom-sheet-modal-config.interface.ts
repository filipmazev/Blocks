import type { BottomDrawerHandleAction, BottomDrawerSize, IBottomDrawerGestureConfig } from '@filip.mazev/blocks/primitives';

/** Sizing and direct-manipulation settings shared with the standalone bottom drawer. */
export interface IBottomSheetModalConfig {
  /** Reciprocal of the lowest resting height required to dismiss. Defaults to the shared drawer threshold when omitted; gestureConfig takes precedence. */
  downSwipeLimit?: number;
  /** Maximum sheet height in CSS pixels. Omission uses 92dvh, or 100dvh for full size. */
  customHeight?: number;
  /** Initial size preset; defaults to auto for content-dependent height. */
  size?: BottomDrawerSize;
  /** Resting fractions of available height in (0, 1]. Omission uses the initial height and maximum. */
  detents?: readonly number[];
  /** Initial resting fraction of available height. Omission preserves the content/preset height. */
  initialDetent?: number;
  /** Minimum resting fraction of available height. Defaults to zero. */
  minDetent?: number;
  /** Enable expansion and grabber cycling; defaults to true. False keeps the initial height fixed. */
  expandable?: boolean;
  /** Grabber activation behavior, default close; resize cycles resting heights. Dragging works in either mode. */
  handleAction?: BottomDrawerHandleAction;
  /** Optional gesture thresholds using the standalone drawer defaults. */
  gestureConfig?: IBottomDrawerGestureConfig;
}
