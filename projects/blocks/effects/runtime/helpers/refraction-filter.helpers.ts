import type { RefractionMap } from '@effects/runtime/types/refraction-maps.types';

import { MAX_REFRACTION_DISPERSION_SPREAD, REFRACTION_MAGNIFICATION_MAPS, REGION } from '@effects/runtime/constants/refraction.constants';

import { refractionScale } from './refraction-maps.helpers';
import { displacementField, el, setAttr } from './refraction-svg.helpers';

/**
 * Create the SVG filter primitives and displacement-field references for a refractive surface.
 *
 * @param defs - SVG container that will own the generated filter.
 * @param id - Unique filter ID referenced by the surface's backdrop-filter URL.
 */
export const createRefractionFilter = (defs: SVGSVGElement, id: string) => {
  const refrFilter = el(defs, 'filter', {
    id,
    filterUnits: 'userSpaceOnUse',
    'color-interpolation-filters': 'sRGB',
    x: -REGION,
    y: -REGION
  });
  const { field: refrField, displacement: refrDisp } = displacementField(refrFilter, 'rmap', 'bent');
  const magnifier: { current?: ReturnType<typeof createMagnifier> } = {};
  const dispersion: { current?: ReturnType<typeof createDispersion> } = {};

  return { refrFilter, refrField, refrDisp, magnifier, dispersion };
};

/**
 * Lay out refraction primitives and update displacement/tilt strength for the current surface dimensions.
 *
 * @param filter - Filter primitives previously returned by createRefractionFilter.
 * @param map - Cached refraction tiles and scaling metadata to render.
 * @param width - Rendered surface width in CSS pixels.
 * @param height - Rendered surface height in CSS pixels.
 * @param strength - Optical displacement multiplier from zero to one; defaults to one.
 * @param magnification - Backdrop magnification around the surface center; defaults to one (unchanged size).
 * @param dispersion - Optional relative separation of the red and blue samples at the rim. Defaults to zero.
 * @param maxDisplacement - Optional maximum displacement scale in CSS pixels; defaults to unbounded for standalone helper callers.
 */
export const layoutRefractionFilter = (
  filter: ReturnType<typeof createRefractionFilter>,
  map: RefractionMap,
  width: number,
  height: number,
  strength = 1,
  magnification = 1,
  dispersion = 0,
  maxDisplacement = Infinity
): void => {
  const source = magnification > 1 ? 'magnified' : 'SourceGraphic';

  if (magnification > 1) {
    const lens = (filter.magnifier.current ??= createMagnifier(filter.refrFilter));
    const zoom = 1 - 1 / magnification;

    for (const field of lens.fields) {
      setAttr(field, 'width', width);
      setAttr(field, 'height', height);
    }

    setAttr(lens.magnifyX, 'scale', width * zoom);
    setAttr(lens.magnifyY, 'scale', height * zoom);
  } else if (filter.magnifier.current) {
    for (const node of filter.magnifier.current.nodes) node.remove();

    filter.magnifier.current = undefined;
  }

  setAttr(filter.refrDisp, 'in', source);

  const scale = Math.min(maxDisplacement, refractionScale(map, width, height)) * strength;

  setAttr(filter.refrDisp, 'scale', scale);
  setAttr(filter.refrFilter, 'width', width + REGION * 2);
  setAttr(filter.refrFilter, 'height', height + REGION * 2);
  layoutDispersion(filter, source, scale, dispersion);
};

function createMagnifier(filter: SVGFilterElement) {
  const fragment = filter.ownerDocument.createDocumentFragment();
  const magnifyFieldX = el(fragment, 'feImage', {
    x: 0,
    y: 0,
    preserveAspectRatio: 'none',
    href: REFRACTION_MAGNIFICATION_MAPS.x,
    result: 'magnify-x-field'
  });

  el(fragment, 'feColorMatrix', { in: 'magnify-x-field', type: 'matrix', values: '1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 1', result: 'magnify-x-map' });

  const magnifyX = el(fragment, 'feDisplacementMap', {
    in: 'SourceGraphic',
    in2: 'magnify-x-map',
    xChannelSelector: 'R',
    yChannelSelector: 'G',
    result: 'magnified-x'
  });
  const magnifyFieldY = el(fragment, 'feImage', {
    x: 0,
    y: 0,
    preserveAspectRatio: 'none',
    href: REFRACTION_MAGNIFICATION_MAPS.y,
    result: 'magnify-y-field'
  });

  el(fragment, 'feColorMatrix', { in: 'magnify-y-field', type: 'matrix', values: '0 0 0 0 0.5  1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 1', result: 'magnify-y-map' });

  const magnifyY = el(fragment, 'feDisplacementMap', {
    in: 'magnified-x',
    in2: 'magnify-y-map',
    xChannelSelector: 'R',
    yChannelSelector: 'G',
    result: 'magnified'
  });
  const nodes = Array.from(fragment.children);

  filter.prepend(fragment);

  return { fields: [magnifyFieldX, magnifyFieldY], magnifyX, magnifyY, nodes };
}

// Each channel follows the same field. Screen recombines the disjoint RGB channels over the sampled backdrop.
function layoutDispersion(filter: ReturnType<typeof createRefractionFilter>, source: string, scale: number, dispersion: number): void {
  const spread = Math.min(MAX_REFRACTION_DISPERSION_SPREAD, scale * dispersion);

  if (spread <= 0) {
    for (const primitive of filter.dispersion.current?.primitives ?? []) primitive.remove();

    filter.dispersion.current = undefined;

    return;
  }

  const { red, blue } = (filter.dispersion.current ??= createDispersion(filter.refrFilter));

  setAttr(red, 'in', source);
  setAttr(blue, 'in', source);
  setAttr(red, 'scale', scale + spread);
  setAttr(blue, 'scale', scale - spread);
}

function createDispersion(filter: SVGFilterElement) {
  const red = el(filter, 'feDisplacementMap', { in2: 'rmap', xChannelSelector: 'R', yChannelSelector: 'G', result: 'bent-red' });
  const blue = el(filter, 'feDisplacementMap', { in2: 'rmap', xChannelSelector: 'R', yChannelSelector: 'G', result: 'bent-blue' });
  const redChannel = el(filter, 'feColorMatrix', {
    in: 'bent-red',
    type: 'matrix',
    values: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
    result: 'red'
  });
  const greenChannel = el(filter, 'feColorMatrix', {
    in: 'bent',
    type: 'matrix',
    values: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
    result: 'green'
  });
  const blueChannel = el(filter, 'feColorMatrix', {
    in: 'bent-blue',
    type: 'matrix',
    values: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
    result: 'blue'
  });
  const redGreen = el(filter, 'feBlend', { in: 'red', in2: 'green', mode: 'screen', result: 'red-green' });
  const rgb = el(filter, 'feBlend', { in: 'red-green', in2: 'blue', mode: 'screen', result: 'refracted' });

  return { red, blue, primitives: [red, blue, redChannel, greenChannel, blueChannel, redGreen, rgb] };
}
