import { BOTTOM_DRAWER_TRANSITION_DURATION } from '@filip.mazev/blocks/primitives';

export const MODAL_DEFAULT_ANIM_DURATION = BOTTOM_DRAWER_TRANSITION_DURATION;
export const MODAL_DEFAULT_INTERNAL_ANIM_DURATION = 350;

export const MODAL_DEFAULT_ANIM_DURATION_MULTIPLIER_SMALL = 0.65;
export const MODAL_DEFAULT_ANIM_DURATION_MULTIPLIER_LARGE = 0.85;

/** Centered presentation frame owned directly by the modal host, excluding application-owned nested dialogs. */
export const MODAL_CENTERED_FRAME_SELECTOR: string = ':scope > bx-modal-centered > .modal-overlay > .modal-overlay-wrapper > .centered-modal-frame';
/** Owned layers whose opacity/transform transitions must complete before destroying the modal task. */
export const MODAL_PRESENTATION_LAYERS_SELECTOR: string = [
  MODAL_CENTERED_FRAME_SELECTOR,
  ':scope > bx-modal-side > bx-side-panel > .panel-layer > .panel-surface',
  ':scope > bx-modal-backdrop > .modal-backdrop',
  ':scope > bx-modal-centered > .modal-overlay > bx-modal-backdrop > .modal-backdrop'
].join(', ');
