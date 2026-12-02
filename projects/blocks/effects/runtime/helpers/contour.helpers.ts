/**
 * Resolve the CSS corner radii for a border box, including percentage radii and the browser's overlap reduction.
 * @param style - Computed style of the element.
 * @param width - Border-box width in local CSS pixels.
 * @param height - Border-box height in local CSS pixels.
 * @returns Horizontal and vertical radii in clockwise order, starting at the top left.
 */
export function readContour(style: CSSStyleDeclaration, width: number, height: number): readonly (readonly [number, number])[] {
  const length = (value: string, size: number) => (parseFloat(value) || 0) * (value.endsWith('%') ? size / 100 : 1);
  const radii = [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius].map((corner) => {
    const [x, y = x] = corner.split(/\s+/);

    return [length(x, width), length(y, height)] as const;
  });
  const [tl, tr, br, bl] = radii;
  const scale = Math.min(1, width / (tl[0] + tr[0]), width / (bl[0] + br[0]), height / (tl[1] + bl[1]), height / (tr[1] + br[1]));

  return scale < 1 ? radii.map(([x, y]) => [x * scale, y * scale]) : radii;
}

/**
 * Project a point onto the straight edges and corner arcs of a rounded border box.
 * @param x - Horizontal coordinate relative to the box.
 * @param y - Vertical coordinate relative to the box.
 * @param width - Border-box width.
 * @param height - Border-box height.
 * @param radii - Resolved corner radii, in clockwise order from the top left.
 * @returns Local edge coordinates and whether the point is within the visible contour.
 */
export function projectContour(x: number, y: number, width: number, height: number, radii: readonly (readonly [number, number])[]) {
  const [tl, tr, br, bl] = radii;
  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));
  const points = [
    { x: 0, y: clamp(y, tl[1], height - bl[1]) },
    { x: width, y: clamp(y, tr[1], height - br[1]) },
    { x: clamp(x, tl[0], width - tr[0]), y: 0 },
    { x: clamp(x, bl[0], width - br[0]), y: height }
  ];

  let inside = x >= 0 && x <= width && y >= 0 && y <= height;

  radii.forEach(([rx, ry], index) => {
    if (!rx || !ry) return;

    const sx = index === 0 || index === 3 ? -1 : 1;
    const sy = index < 2 ? -1 : 1;
    const cx = sx < 0 ? rx : width - rx;
    const cy = sy < 0 ? ry : height - ry;
    const dx = (x - cx) * sx;
    const dy = (y - cy) * sy;

    if (dx <= 0 || dy <= 0) return;

    const normalized = Math.hypot(dx / rx, dy / ry);

    if (normalized > 1) inside = false;

    points.push({ x: cx + (sx * dx) / normalized, y: cy + (sy * dy) / normalized });
  });

  const distance = (point: { x: number; y: number }) => (x - point.x) ** 2 + (y - point.y) ** 2;
  const edge = points.reduce((nearest, point) => (distance(point) < distance(nearest) ? point : nearest));

  return { ...edge, inside };
}
