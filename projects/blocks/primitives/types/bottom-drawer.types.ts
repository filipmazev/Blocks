/** Initial height presets offered by the reusable bottom drawer. */
export type BottomDrawerSize = 'auto' | 'sm' | 'md' | 'lg' | 'full';

/** Reason a bottom drawer requested dismissal. */
export type BottomDrawerCloseReason = 'backdrop' | 'escape' | 'swipe' | 'close-button' | 'programmatic';

/**
 * Paints an owning overlay's backdrop alongside direct drawer motion without Angular state updates.
 * @param offset - Downward dismissal displacement in CSS pixels.
 * @param height - Current surface height in CSS pixels, always positive.
 */
export type BottomDrawerMotionObserver = (offset: number, height: number) => void;

/** Activation behavior for the grabber; dragging remains available in either mode. */
export type BottomDrawerHandleAction = 'close' | 'resize';
