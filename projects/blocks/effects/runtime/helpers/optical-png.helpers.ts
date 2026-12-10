// Adapted from Nordify refraction (MIT). See effects/THIRD_PARTY_NOTICES.md.
import { CRC_TABLE } from '@effects/runtime/constants/refraction-maps.constants';

/**
 * Round and clamp a sample to the unsigned 8-bit channel range.
 *
 * @param v - Channel sample to round and clamp between zero and 255.
 */
export const clamp255 = (v: number) => Math.max(0, Math.min(255, Math.round(v)));

/**
 * Compute the unsigned CRC-32 checksum used by PNG chunks.
 *
 * @param bytes - Bytes included in the checksum.
 */
export const crc32 = (bytes: Uint8Array) => {
  let c = ~0;

  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8);

  return ~c >>> 0;
};

/**
 * Encode a PNG chunk with its payload length, four-character type, data, and checksum.
 *
 * @param type - Four-character PNG chunk type.
 * @param data - Raw chunk payload bytes.
 */
export const chunk = (type: string, data: Uint8Array) => {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);

  view.setUint32(0, data.length);

  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);

  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));

  return out;
};

/**
 * `channels` 1 = grey, 2 = grey + alpha. A single stored block holds up to
 * 65535 bytes, which covers every tile built here.
 *
 * @param w - Image width in pixels.
 * @param h - Image height in pixels.
 * @param channels - One for grayscale or two for grayscale with alpha.
 * @param pixels - Row-major channel samples to encode.
 */
export function encodePng(w: number, h: number, channels: 1 | 2, pixels: Uint8Array) {
  const row = w * channels;
  const raw = new Uint8Array((row + 1) * h);

  for (let y = 0; y < h; y++) raw.set(pixels.subarray(y * row, (y + 1) * row), y * (row + 1) + 1);

  const len = raw.length;
  const z = new Uint8Array(len + 11);

  z.set([0x78, 0x01, 1, len & 255, len >>> 8, ~len & 255, (~len >>> 8) & 255]);
  z.set(raw, 7);

  let a = 1;
  let b = 0;

  for (let i = 0; i < len; i++) {
    a = (a + raw[i]) % 65521;
    b = (b + a) % 65521;
  }

  new DataView(z.buffer).setUint32(len + 7, ((b << 16) | a) >>> 0);

  const ihdr = new Uint8Array(13);
  const hv = new DataView(ihdr.buffer);

  hv.setUint32(0, w);
  hv.setUint32(4, h);
  ihdr[8] = 8;
  ihdr[9] = channels === 1 ? 0 : 4;

  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', z), chunk('IEND', new Uint8Array(0))];
  const bytes: string[] = [];

  for (const part of parts) {
    for (let offset = 0; offset < part.length; offset += 8192) bytes.push(String.fromCharCode(...part.subarray(offset, offset + 8192)));
  }

  return 'data:image/png;base64,' + btoa(bytes.join(''));
}
