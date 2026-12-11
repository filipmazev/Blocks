import { OPTICAL_PREPARATION } from '@effects/runtime/constants/optical-preparation.constants';
import { REFL_REACH_MAX } from '@effects/runtime/constants/refraction-maps.constants';
import { finiteClamp, rememberStyles } from '@effects/runtime/helpers/dom.helpers';
import { createReflectionFilter, layoutReflectionFilter } from '@effects/runtime/helpers/reflection-filter.helpers';
import {
  cachedReflection,
  cachedRefraction,
  prepareOpticalMap,
  readRefractionBand,
  readRefractionDepth,
  readRefractionDispersion,
  readRefractionMagnification,
  readRefractionStrength
} from '@effects/runtime/helpers/refraction.helpers';
import { createRefractionFilter, layoutRefractionFilter } from '@effects/runtime/helpers/refraction-filter.helpers';
import { readCornerRadii } from '@effects/runtime/helpers/refraction-geometry.helpers';
import { el, layer, layoutFieldImage, setBackdrop, setStyle } from '@effects/runtime/helpers/refraction-svg.helpers';

/** One live backdrop pass; lighting stays in the existing shared Blocks decorations. */
export class RefractiveSurface {
  private readonly view: NonNullable<Document['defaultView']>;
  private readonly defs: SVGSVGElement;
  private readonly pane: HTMLElement;
  private readonly filter: ReturnType<typeof createRefractionFilter>;
  private readonly reflection: ReturnType<typeof createReflectionFilter>;
  private readonly observer: ResizeObserver;
  private readonly restore: () => void;

  private static instances: number = 0;
  private visible: boolean = true;
  private disposed: boolean = false;
  private revision: number = 0;
  private stopPreparation: (() => void) | undefined;
  private width: number = 0;
  private height: number = 0;
  private radius: number = -1;
  private corners: string = '';
  private maxDisplacement: number = -1;
  private band: number = -1;
  private depth: number = -1;
  private strength: number = -1;
  private magnification: number = -1;
  private dispersion: number = -1;
  private reflectionOpacity: number = -1;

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
    this.reflection = createReflectionFilter(this.filter.refrFilter);
    this.pane = layer(root, 'bx-refraction-layer bx-refraction-pane');
    host.prepend(root);
    // Soften the backdrop first so the final blur does not flatten the lens's curved boundary.
    setBackdrop(this.pane, 'var(--bx-refraction-backdrop)');
    this.observer = new view.ResizeObserver(() => this.update());
    this.observer.observe(host);
    this.update();
  }

  /** Reconcile live corner and border tokens, including changes that do not resize the surface. */
  public refresh(): void {
    this.update();
  }

  /**
   * Pause offscreen measurement while keeping the last complete lens ready to paint on the first returning frame.
   * @param visible - Whether the surface is currently visible to the scene.
   */
  public setVisible(visible: boolean): void {
    if (this.disposed || this.visible === visible) return;

    this.visible = visible;
  }

  /** Reconcile local geometry and optical overrides, applying decoded maps only if this revision is still current. */
  public update(): void {
    if (this.disposed || !this.visible) return;

    const width = this.host.offsetWidth;
    const height = this.host.offsetHeight;
    const style = this.view.getComputedStyle(this.host);
    const radii = readCornerRadii(style, Math.min(width, height));
    const corners = Object.values(radii).join('|');
    const radius = Math.max(...Object.values(radii));
    const strength = readRefractionStrength(style);
    const displacementLimit = (
      style.getPropertyValue('--bx-refraction-max-displacement') || style.getPropertyValue('--bx-refraction-default-max-displacement')
    ).trim();
    // Custom properties preserve relative units. Resolve spacing tokens before interpreting the optical limit in local pixels.
    const displacementUnit = displacementLimit.endsWith('rem')
      ? parseFloat(this.view.getComputedStyle(this.host.ownerDocument.documentElement).fontSize)
      : displacementLimit.endsWith('em')
        ? parseFloat(style.fontSize)
        : 1;
    const rawMaxDisplacement = parseFloat(displacementLimit) * displacementUnit;
    const maxDisplacement = Number.isFinite(rawMaxDisplacement) ? Math.max(0, rawMaxDisplacement) : Infinity;
    const band = readRefractionBand(style);
    const depth = readRefractionDepth(style, Math.min(radius, width / 2, height / 2), Math.min(width, height));
    const magnification = readRefractionMagnification(style);
    const dispersion = readRefractionDispersion(style);
    const reflectionOpacity = finiteClamp(parseFloat(style.getPropertyValue('--bx-refraction-reflection-opacity')), 0, 1, 1);

    for (const side of ['top', 'right', 'bottom', 'left']) {
      setStyle(this.pane, side, `${-(parseFloat(style.getPropertyValue(`border-${side}-width`)) || 0)}px`);
    }

    if (
      width < 8 ||
      height < 8 ||
      (width === this.width &&
        height === this.height &&
        radius === this.radius &&
        corners === this.corners &&
        maxDisplacement === this.maxDisplacement &&
        band === this.band &&
        depth === this.depth &&
        strength === this.strength &&
        magnification === this.magnification &&
        dispersion === this.dispersion &&
        reflectionOpacity === this.reflectionOpacity)
    )
      return;

    this.width = width;
    this.height = height;
    this.radius = radius;
    this.corners = corners;
    this.maxDisplacement = maxDisplacement;
    this.band = band;
    this.depth = depth;
    this.strength = strength;
    this.magnification = magnification;
    this.dispersion = dispersion;
    this.reflectionOpacity = reflectionOpacity;

    const revision = ++this.revision;

    this.stopPreparation?.();
    this.stopPreparation = OPTICAL_PREPARATION.schedule(() => {
      this.stopPreparation = undefined;

      const map = cachedRefraction(width, height, depth, band, radii);

      const reflection =
        reflectionOpacity > 0
          ? cachedReflection(width, height, radius, 1.3, 1, [REFL_REACH_MAX, REFL_REACH_MAX, REFL_REACH_MAX, REFL_REACH_MAX], depth, radii)
          : null;

      void Promise.all([
        prepareOpticalMap(map, this.host.ownerDocument, width, height),
        reflection ? prepareOpticalMap(reflection, this.host.ownerDocument, width, height) : undefined
      ])
        .then(([refracted, reflected]) => {
          if (this.disposed || revision !== this.revision) return;

          layoutFieldImage(this.filter.refrField, refracted[0], width, height);
          layoutRefractionFilter(this.filter, map, width, height, strength, magnification, dispersion, maxDisplacement);

          if (reflection && reflected?.[1]) {
            layoutFieldImage(this.reflection.field, reflected[0], width, height);
            layoutFieldImage(this.reflection.mask, reflected[1], width, height);
          }

          layoutReflectionFilter(this.reflection, reflection, width, height, this.filter.dispersion.current ? 'refracted' : 'bent', reflectionOpacity);
          this.host.style.setProperty('--bx-refraction-r', `${Math.max(0.01, Math.min(radius, width / 2, height / 2))}px`);
          setBackdrop(this.pane, `var(--bx-refraction-backdrop) url(#${this.filter.refrFilter.id}) blur(var(--bx-refraction-sampling-blur, 0px))`);
          this.pane.setAttribute('data-bx-optics-ready', '');
        })
        .catch(() => {
          // Keep the last complete material; an initial failure retains the shared tinted frost.
          if (!this.disposed && revision === this.revision) this.width = 0;
        });
    });
  }

  /** Release observation and decorative nodes, invalidating any pending map decode. */
  public destroy(): void {
    if (this.disposed) return;

    this.disposed = true;
    this.stopPreparation?.();
    this.observer.disconnect();
    this.pane.remove();
    this.defs.remove();
    this.restore();
  }
}
