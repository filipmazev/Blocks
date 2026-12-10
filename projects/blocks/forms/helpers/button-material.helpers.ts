import type { ButtonColor, ButtonVariant } from '@forms/types/form.types';

import { BUTTON_EMISSION_EMPHASIS, BUTTON_EMISSION_STRENGTH } from '@forms/constants/button-material.constants';

/**
 * Resolve emission from the existing button appearance and semantic role without changing reception.
 * @param variant - Existing button presentation; filled and floating actions receive the strongest emission.
 * @param outlined - Whether the action uses a restrained outline instead of its normal backing.
 * @param color - Semantic role; danger/warning receive modest emphasis and grayscale remains neutral.
 * @returns A local engine emission multiplier within its supported 0–2 range.
 */
export function buttonEmissionStrength(variant: ButtonVariant, outlined: boolean, color: ButtonColor): number {
  const appearance = variant === 'text' ? 'text' : outlined ? 'outlined' : variant === 'tonal' ? 'tonal' : variant === 'icon' ? 'icon' : 'filled';

  return BUTTON_EMISSION_STRENGTH[appearance] * BUTTON_EMISSION_EMPHASIS[color];
}

/**
 * Resolve a distinct filled hold material from its actual ink and backing, retaining contrast headroom for the existing light renderer.
 * @param foreground - Computed label color, including any alpha.
 * @param background - Computed opaque button backing; translucent backings return undefined.
 * @param document - Owning browser document used to resolve supported CSS color formats; unavailable canvas contexts return undefined.
 * @returns An opaque RGB material with bounded tonal separation, or undefined when colors cannot be sampled.
 */
export function resolveButtonHoldMaterial(foreground: string, background: string, document: Document): string | undefined {
  const canvas = document.createElement('canvas');

  canvas.width = canvas.height = 1;

  const context = canvas.getContext('2d', { willReadFrequently: true });

  if (!context) return undefined;

  const sample = (color: string): number[] => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);

    return Array.from(context.getImageData(0, 0, 1, 1).data);
  };

  const ink = sample(foreground);
  const backing = sample(background);

  if (backing[3] !== 255 || ink[3] === 0) return undefined;

  const alpha = ink[3] / 255;
  const luminance = (channels: readonly number[]): number =>
    channels.slice(0, 3).reduce((sum, channel, index) => {
      const value = channel / 255;
      const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;

      return sum + linear * [0.2126, 0.7152, 0.0722][index];
    }, 0);
  const mix = (from: readonly number[], to: readonly number[], amount: number): number[] =>
    from.slice(0, 3).map((value, index) => value + (to[index] - value) * amount);
  const contrast = (base: readonly number[]): number => {
    const first = luminance(mix(base, ink, alpha));
    const second = luminance(base);

    return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
  };

  const endpoint = contrast([0, 0, 0]) > contrast([255, 255, 255]) ? [0, 0, 0] : [255, 255, 255];
  const target = Math.min(5.5, contrast(endpoint));

  let base = backing.slice(0, 3);

  if (contrast(base) < target) {
    let low = 0;
    let high = 1;

    for (let step = 0; step < 16; step++) {
      const amount = (low + high) / 2;

      if (contrast(mix(base, endpoint, amount)) < target) low = amount;
      else high = amount;
    }

    base = mix(base, endpoint, high);
  }

  let low = 0;
  let high = 0.32;

  for (let step = 0; step < 16; step++) {
    const amount = (low + high) / 2;

    if (contrast(mix(base, ink, amount)) >= target) low = amount;
    else high = amount;
  }

  return `rgb(${mix(base, ink, low)
    .map((value) => value.toFixed(3))
    .join(' ')})`;
}
