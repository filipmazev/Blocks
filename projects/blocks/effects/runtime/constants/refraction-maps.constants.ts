// Adapted from Nordify refraction (MIT). See effects/THIRD_PARTY_NOTICES.md.

/* Displacement maps for refraction and reflection, built as a nine-slice.

   Both maps only depend on the distance to the edge and the outward normal.
   On a rounded rectangle the normal is constant along a straight edge and
   radial in a corner, so each map splits into four corner tiles, four edge
   tiles and a neutral centre. The tiles are normalised, so a size change is
   just re-laying them (x/y/width/height), never rebaking.

   Every tile is a tiny greyscale PNG data URL. Grey on purpose: on Display-P3
   screens Chrome converts coloured filter inputs into the display profile,
   which leaks green into red and twists the image. Grey and alpha survive. */

export const SLOTS = ['tl', 'tr', 'br', 'bl', 'top', 'right', 'bottom', 'left'] as const;

export const CORNERS = ['tl', 'tr', 'br', 'bl'] as const;

export const EDGES = ['top', 'right', 'bottom', 'left'] as const;

export const CORNER_TEX = 32;

export const LINE_TEX = 128;

/* --- A minimal synchronous PNG encoder (zlib "stored", no compression) --- */

export const CRC_TABLE = (() => {
  const t = new Uint32Array(256);

  for (let n = 0; n < 256; n++) {
    let c = n;

    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;

    t[n] = c >>> 0;
  }

  return t;
})();

/** Refractive index of the material, shared by transmission and reflection. */
export const IOR = 1.5;

/** Fraction of the optical radius occupied by the raised rim. The remaining face is flat. */
export const REFR_BAND = 0.56;

/** Material thickness in optical-radius units. */
export const REFR_DEPTH = 1.8;

/** Maximum tilt of the rim normal, in radians. Keep the slope finite at the edge. */
export const REFR_RIM_ANGLE = 1.4;

/** Extra pull towards the long axis' centre, so straight pill edges bend
 *  visibly. Not measured: a circle has no straight edge. 0 turns it off. */
export const REFR_TILT = 0.2;

export const REFR_HEAD = 1 + REFR_TILT;

/** Displacement at the rim, used to encode the vector field without clipping. */
export const REFR_PEAK = REFR_DEPTH * Math.tan(REFR_RIM_ANGLE - Math.asin(Math.sin(REFR_RIM_ANGLE) / IOR));

/** Multiplies two values encoded around 0.5: 0.5 + 2(a - 0.5)(b - 0.5). */
export const TILT_MULTIPLY = { k1: 2, k2: -1, k3: -1, k4: 1 } as const;

/** y field into alpha (a = 0.5 + 0.5y), so x can be masked by it with "in". */
export const PACK_Y = '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.5 0 0 0 0.5';

/** R = x, G = 2a - 1 = y, B = 0, A = 1. Goes straight into feDisplacementMap. */
export const UNPACK = '1 0 0 0 0  0 0 0 2 -1  0 0 0 0 0  0 0 0 0 1';

/* --- Reflection ----------------------------------------------------------

   The part of the light that never enters the glass: it pulls in what sits
   NEXT TO the element. A backdrop-filter only sees its own border box, so the
   reflection layer overhangs the element by `pad` and a mask cuts it back to
   the shape. The overhang only feeds the filter, it never shows. */

export const R0 = ((1 - IOR) / (1 + IOR)) ** 2;

export const SIN_CRIT = 1 / IOR;

export const EYE_DIST = 2.6;

/** How far the edge reaches out, times the short side. Also the overhang. */
export const REFL_REACH = 2.6;

/** Absolute cap on that reach in px. The maps have 8 bits, so the step size
 *  is scale / 255: on a big element an unbounded reach turns the reflection
 *  into stairs and squeezes far-away content into the rim. */
export const REFL_REACH_MAX = 64;

export const RIM_SPAN = 2;

/** Curvature of the mirrored image: compressed towards the rim like a
 *  curved surface would. 0 is a flat mirror. */
export const REFL_CURVE = 1.3;

export const REFL_FLOOR = 0.3;

export const REFL_INNER = 0.35;

export const REFL_FADE = 0.22;

/** Softening of the mirrored image, at least REFL_BLUR px. The maps have 8
 *  bits, so the reflection moves in steps of scale / 255 px; a hard edge in
 *  the reflected content shows them as stairs unless the blur covers them. */
export const REFL_BLUR = 1;

export const REFL_BLUR_PER_STEP = 1.4;

/** Mask corner sampling: wedges sit on the fan's EDGES so the corner meets
 *  the edge tile without a jump. Radial stops are denser near the rim. */
export const WEDGES = 24;

export const CSTOPS = 28;

export const RSTOPS = 48;
