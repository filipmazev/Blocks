import type { ILightProjection } from '@effects/runtime/interfaces/ilight-projection.interface';

import type { IPointLight } from './scene.helpers';

import { projectContour, readContour } from './contour.helpers';
import { lightColorEnergy } from './light-color.helpers';

/**
 * Resolves the linear transform a surface applies to its own content, including the individual `rotate` and `scale` properties.
 *
 * @param style - Computed style of the surface.
 * @returns The composed matrix, or `null` when the surface is untransformed or the platform lacks matrix support.
 */
function elementMatrix(style: CSSStyleDeclaration): DOMMatrix | null {
  if (typeof DOMMatrix !== 'function') return null;

  const rotate = style.rotate;
  const scale = style.scale;
  const transform = style.transform;
  const rotated = !!rotate && rotate !== 'none';
  const scaled = !!scale && scale !== 'none';
  const transformed = !!transform && transform !== 'none';

  // Untransformed surfaces are the common case; skip the matrix allocation entirely.
  if (!rotated && !scaled && !transformed) return null;

  const matrix = new DOMMatrix();

  if (rotated) {
    const parts = rotate.trim().split(/\s+/);
    const angle = Number.parseFloat(parts[parts.length - 1] ?? '0');

    if (Number.isFinite(angle)) matrix.rotateSelf(angle);
  }

  if (scaled) {
    const parts = scale
      .trim()
      .split(/\s+/)
      .map((value) => Number.parseFloat(value));

    matrix.scaleSelf(parts[0] || 1, parts[1] || parts[0] || 1);
  }

  if (transformed) matrix.multiplySelf(new DOMMatrix(transform));

  return matrix.isIdentity ? null : matrix;
}

/**
 * Projects a light onto a receiver in the receiver's own coordinate space.
 *
 * Tilted surfaces paint gradients in their rotated space and their visible edges are not the axis-aligned bounds, so both the highlight position and the
 * distance to the nearest real edge are measured after undoing the surface transform. Occlusion is still tested at the mapped viewport edge point.
 *
 * @param element - Surface receiving the light.
 * @param bounds - Axis-aligned bounds of the surface in viewport pixels.
 * @param light - Resolved light position and projection settings.
 * @param style - Batch-scoped computed-style reader, reused so tilted surfaces do not re-resolve styles per light.
 * @returns Source coordinates, closest receiving edge, interior/edge weights and local percentages.
 */
export function projectLight(element: HTMLElement, bounds: DOMRect, light: IPointLight, style: (element: Element) => CSSStyleDeclaration): ILightProjection {
  const computed = style(element);
  const matrix = elementMatrix(computed);
  const borderBox = (size: string, paddingStart: string, paddingEnd: string, borderStart: string, borderEnd: string) =>
    (parseFloat(size) || 0) +
    (computed.boxSizing === 'border-box' ? 0 : [paddingStart, paddingEnd, borderStart, borderEnd].reduce((sum, size) => sum + (parseFloat(size) || 0), 0));
  const width =
    (matrix && borderBox(computed.width, computed.paddingLeft, computed.paddingRight, computed.borderLeftWidth, computed.borderRightWidth)) || bounds.width;
  const height =
    (matrix && borderBox(computed.height, computed.paddingTop, computed.paddingBottom, computed.borderTopWidth, computed.borderBottomWidth)) || bounds.height;
  const cx = bounds.left + bounds.width / 2;
  const cy = bounds.top + bounds.height / 2;
  const px = light.bounds ? Math.max(light.bounds.left, Math.min(cx, light.bounds.right)) : light.x;
  const py = light.bounds ? Math.max(light.bounds.top, Math.min(cy, light.bounds.bottom)) : light.y;
  const dx = px - cx;
  const dy = py - cy;
  const inverse = matrix?.inverse();
  const localX = width / 2 + (inverse ? inverse.a * dx + inverse.c * dy : dx);
  const localY = height / 2 + (inverse ? inverse.b * dx + inverse.d * dy : dy);
  const edge = projectContour(localX, localY, width, height, readContour(computed, width, height));
  const offsetX = edge.x - width / 2;
  const offsetY = edge.y - height / 2;
  const edgeX = cx + (matrix ? matrix.a * offsetX + matrix.c * offsetY : offsetX);
  const edgeY = cy + (matrix ? matrix.b * offsetX + matrix.d * offsetY : offsetY);
  const gap = Math.hypot(edgeX - px, edgeY - py);
  const edgeDistance = Math.hypot(gap, light.z);
  const faceInset = Math.min(18, bounds.width * 0.2, bounds.height * 0.2);
  const faceDistance = Math.hypot(Math.max(0, faceInset + (edge.inside ? -gap : gap)), light.z);
  const intensity = light.intensity * lightColorEnergy(light.color);
  const align = (value: number, size: number) => Math.max(0, Math.min(100, (value / Math.max(1, size)) * 100));

  return {
    x: px,
    y: py,
    line:
      light.distributed && light.bounds
        ? {
            startX: width / 2 + (inverse ? inverse.a * (light.bounds.left - cx) + inverse.c * (light.bounds.top - cy) : light.bounds.left - cx),
            startY: height / 2 + (inverse ? inverse.b * (light.bounds.left - cx) + inverse.d * (light.bounds.top - cy) : light.bounds.top - cy),
            endX: width / 2 + (inverse ? inverse.a * (light.bounds.right - cx) + inverse.c * (light.bounds.bottom - cy) : light.bounds.right - cx),
            endY: height / 2 + (inverse ? inverse.b * (light.bounds.right - cx) + inverse.d * (light.bounds.bottom - cy) : light.bounds.bottom - cy)
          }
        : undefined,
    edgeX,
    edgeY,
    weight: intensity * Math.pow(Math.max(0, 1 - faceDistance / light.radius), 2) * (light.z / Math.max(1, faceDistance)),
    edgeWeight: Math.min(0.85, intensity * Math.pow(Math.max(0, 1 - edgeDistance / light.radius), 2)),
    localX: align(localX, width),
    localY: align(localY, height),
    rimX: align(edge.x, width),
    rimY: align(edge.y, height)
  };
}
