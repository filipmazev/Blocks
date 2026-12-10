import type { SceneRuntime } from '@effects/runtime/classes/scene-runtime';
export const runtimes = new WeakMap<Document, SceneRuntime>();

export const disabledSelector = ':disabled, [aria-disabled="true"], .is-disabled, [inert]';

export const relatedLightContainerSelector = '[role="menu"], [role="tablist"]';

export const interactionLightRadius = { hover: 56, press: 72, tintedHover: 90, tintedPress: 104, container: 64, color: 120 } as const;

export const interactionLightIntensity = { hover: 0.16, press: 0.3, tintedHover: 0.3, tintedPress: 0.42, container: 0.16, color: 0.65 } as const;

export const receivedLightBudget = {
  ambient: { edge: 0.22, face: 0.055 },
  scene: { edge: 0.24, face: 0.06 },
  line: { edge: 0.2, face: 0.06 }
} as const;
