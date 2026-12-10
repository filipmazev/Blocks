import { SLOTS } from '@effects/runtime/constants/refraction-maps.constants';
import { rememberStyles } from '@effects/runtime/helpers/dom.helpers';
import {
  cachedRefraction,
  readRadius,
  readRefractionBand,
  readRefractionDepth,
  readRefractionDispersion,
  readRefractionMagnification,
  readRefractionStrength
} from '@effects/runtime/helpers/refraction.helpers';
import { createRefractionFilter, layoutRefractionFilter } from '@effects/runtime/helpers/refraction-filter.helpers';
import { el, layer, setAttr, setBackdrop, setFieldImages, setStyle } from '@effects/runtime/helpers/refraction-svg.helpers';

/** One live backdrop pass; lighting stays in the existing shared Blocks decorations. */
export class RefractiveSurface {
  private readonly view: NonNullable<Document['defaultView']>;
  private readonly defs: SVGSVGElement;
  private readonly pane: HTMLElement;
  private readonly filter: ReturnType<typeof createRefractionFilter>;
  private readonly observer: ResizeObserver;
  private readonly restore: () => void;

  private static instances: number = 0;
  private visible: boolean = true;
  private disposed: boolean = false;
  private width: number = 0;
  private height: number = 0;
  private radius: number = -1;
  private band: number = -1;
  private depth: number = -1;
  private strength: number = -1;
  private magnification: number = -1;
  private dispersion: number = -1;

  constructor(private readonly host: HTMLElement) {
    const doc = host.ownerDocument;
    const view = doc.defaultView;

    if (!view) throw new Error('Refraction must be mounted in a browser document.');

    this.view = view;
    this.restore = rememberStyles(host, ['--bx-refraction-r']);

    const root = doc.createDocumentFragment();
    const id = `bx-refraction-balanced-${++RefractiveSurface.instances}`;

    this.defs = el(root, 'svg', { class: 'bx-refraction-defs', width: 0, height: 0, 'aria-hidden': 'true', focusable: 'false' });
    this.filter = createRefractionFilter(this.defs, id);
    this.pane = layer(root, 'bx-refraction-layer bx-refraction-pane');
    host.prepend(root);
    // Soften the backdrop first so the final blur does not flatten the lens's curved boundary.
    setBackdrop(this.pane, `var(--bx-refraction-backdrop) url(#${id})`);
    this.observer = new view.ResizeObserver(() => this.update());
    this.observer.observe(host);
    this.update();
  }

  /** Reconcile live corner and border tokens, including changes that do not resize the surface. */
  public refresh(): void {
    this.update();
  }

  public setVisible(visible: boolean): void {
    if (this.disposed || this.visible === visible) return;

    this.visible = visible;
    this.pane.hidden = !visible;

    if (visible) this.update();
  }

  public update(): void {
    if (this.disposed || !this.visible) return;

    const width = this.host.offsetWidth;
    const height = this.host.offsetHeight;
    const radius = readRadius(this.host);
    const style = this.view.getComputedStyle(this.host);
    const strength = readRefractionStrength(style);
    const band = readRefractionBand(style);
    const depth = readRefractionDepth(style, Math.min(radius, width / 2, height / 2));
    const magnification = readRefractionMagnification(style);
    const dispersion = readRefractionDispersion(style);

    for (const side of ['top', 'right', 'bottom', 'left']) {
      setStyle(this.pane, side, `${-(parseFloat(style.getPropertyValue(`border-${side}-width`)) || 0)}px`);
    }

    if (
      width < 8 ||
      height < 8 ||
      (width === this.width &&
        height === this.height &&
        radius === this.radius &&
        band === this.band &&
        depth === this.depth &&
        strength === this.strength &&
        magnification === this.magnification &&
        dispersion === this.dispersion)
    )
      return;

    this.width = width;
    this.height = height;
    this.radius = radius;
    this.band = band;
    this.depth = depth;
    this.strength = strength;
    this.magnification = magnification;
    this.dispersion = dispersion;

    const map = cachedRefraction(Math.max(width, height), depth, band);

    setFieldImages(this.filter.refrField, map);

    for (const slot of SLOTS) setAttr(this.filter.tiltTiles[slot], 'href', map.tilt.img[slot]);

    setAttr(this.filter.tiltRamp, 'href', map.tiltRamp);
    layoutRefractionFilter(this.filter, map, width, height, strength, magnification, dispersion);
    this.host.style.setProperty('--bx-refraction-r', `${Math.max(0.01, Math.min(radius, width / 2, height / 2))}px`);
  }

  public destroy(): void {
    if (this.disposed) return;

    this.disposed = true;
    this.observer.disconnect();
    this.pane.remove();
    this.defs.remove();
    this.restore();
  }
}
