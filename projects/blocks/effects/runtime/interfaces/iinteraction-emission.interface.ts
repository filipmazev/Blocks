import type { InteractionLightSpill } from '@effects/runtime/types/light-spill.types';

/** Current decorative illumination from an interactive surface. */
export interface IInteractionEmission {
  /** Source-local color of the surface's own highlight. */
  color: string;
  /** Whether a pointer or activation key is held. */
  pressed: boolean;
  /** Resolved strength of the source's emission. */
  strength: number;
  /** Source-color fraction in otherwise neutral hover and press spill. */
  tint: number;
  /** Mode for light reaching a separate surface; omitted for local-only feedback. */
  spill?: InteractionLightSpill;
}
