/**
 * Estimate how much light a sampled CSS color contributes. Peak-channel energy keeps saturated colors present
 * alongside perceptual luminance. Unresolved theme tokens retain their configured intensity.
 * @param color - Computed CSS color, sampled RGB pixel or authored light color.
 * @returns A light multiplier from zero for black to one for white.
 */
export function lightColorEnergy(color: string): number {
  const hex = color.match(/^#([\da-f]{3})(?:[\da-f])?$/i)?.[1] ?? color.match(/^#([\da-f]{6})(?:[\da-f]{2})?$/i)?.[1];
  const rgb = color.match(/^(?:rgba?\(|color\((?:srgb|srgb-linear|display-p3)\s+)([-\d.]+%?)[,\s]+([-\d.]+%?)[,\s]+([-\d.]+%?)/i);

  if (!hex && !rgb) {
    const mix = color.match(/^color-mix\(in srgb, (.+) ([\d.]+)%, (.+)\)$/);
    const perceptual = color.match(/^(?:oklab|oklch)\(([-\d.]+)(%?)/);

    if (mix) {
      const ratio = Number(mix[2]) / 100;

      return lightColorEnergy(mix[1]) * ratio + lightColorEnergy(mix[3]) * (1 - ratio);
    }

    if (perceptual) return Math.pow(Math.max(0, Math.min(1, Number(perceptual[1]) / (perceptual[2] ? 100 : 1))), 1.5);

    return color === 'black' || color === 'transparent' ? 0 : 1;
  }

  const unit = rgb && color.startsWith('color(') ? 1 : 255;
  const channels = hex
    ? (hex.length === 3 ? [...hex].map((digit) => digit + digit) : (hex.match(/../g) ?? [])).map((value) => parseInt(value, 16) / 255)
    : (rgb?.slice(1, 4) ?? []).map((value) => parseFloat(value) / (value.endsWith('%') ? 100 : unit));
  const [red, green, blue] = channels.map((channel) => {
    const value = Math.max(0, Math.min(1, channel));

    return color.startsWith('color(srgb-linear') ? value : value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;

  return Math.sqrt(0.7 * luminance + 0.3 * Math.max(red, green, blue));
}
