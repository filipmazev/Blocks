import type { IPointLight } from '@effects/runtime/helpers/scene.helpers';
import type { IAmbientReceiver } from '@effects/runtime/interfaces/iambient-receiver.interface';
import type { IRasterSample } from '@effects/runtime/interfaces/iraster-sample.interface';
import type { ISample } from '@effects/runtime/interfaces/isample.interface';
import type { IVisualSource } from '@effects/runtime/interfaces/ivisual-source.interface';

import {
  diffuseIntensity,
  diffuseProbeDistances,
  diffuseReach,
  diffuseSamplesPerEdge,
  liveInterval,
  rasterSize,
  sampleInterval
} from '@effects/runtime/constants/ambient.constants';
import { inheritedAttribute } from '@effects/runtime/helpers/appearance-configuration.helpers';
import { projectContour, readContour } from '@effects/runtime/helpers/contour.helpers';
import { diffuseReceptionWeight } from '@effects/runtime/helpers/diffuse-reception.helpers';
import { subscribeFrame } from '@effects/runtime/helpers/frame-scheduler.helpers';
import { lightingVisibility } from '@effects/runtime/helpers/lighting-visibility.helpers';

export type { IAmbientReceiver } from '@effects/runtime/interfaces/iambient-receiver.interface';
/** @deprecated Use IAmbientReceiver; the historical type name remains available for compatibility. */
export type { IAmbientReceiver as AmbientReceiver } from '@effects/runtime/interfaces/iambient-receiver.interface';

/** Shared environmental sampling; geometry changes bypass the visual-source cooldown. */
export class AmbientSampler {
  private samples: Map<IAmbientReceiver, ISample> = new Map<IAmbientReceiver, ISample>();
  private dirty: Set<IAmbientReceiver> = new Set<IAmbientReceiver>();
  private pending: Set<IAmbientReceiver> = new Set<IAmbientReceiver>();
  private urgent: Set<IAmbientReceiver> = new Set<IAmbientReceiver>();
  private priority: Set<IAmbientReceiver> = new Set<IAmbientReceiver>();
  private sources: Set<Element> = new Set<Element>();
  private initialized: boolean = false;
  private media: WeakMap<Element, IRasterSample> = new WeakMap<Element, IRasterSample>();
  private dependencies?: Set<Element>;
  private sampleCanvas: HTMLCanvasElement;
  private sampleContext: CanvasRenderingContext2D | null;
  private timer?: number;
  private liveTimer?: number;
  private stopFrame?: () => void;
  private nextSample: number = 0;
  private liveDelay: number = liveInterval;
  private motion: MediaQueryList;

  constructor(
    private doc: Document,
    private view: Window,
    private changed: (entry: IAmbientReceiver, immediate?: boolean) => void,
    private observeRoot: (root: ShadowRoot) => void
  ) {
    this.sampleCanvas = doc.createElement('canvas');
    this.sampleCanvas.width = this.sampleCanvas.height = rasterSize;
    this.sampleContext = this.sampleCanvas.getContext('2d', { willReadFrequently: true });
    this.motion = view.matchMedia('(prefers-reduced-motion: reduce)');
  }

  public add(entry: IAmbientReceiver): void {
    if (!this.initialized) {
      this.scan(this.doc);
      this.initialized = true;
    }

    const root = entry.element.getRootNode();

    if ('host' in root) this.scan(root as ShadowRoot);

    this.samples.set(entry, { lights: [], media: new Set(), rects: new Map() });
    this.invalidate(entry);
  }

  public remove(entry: IAmbientReceiver): void {
    this.samples.delete(entry);
    this.dirty.delete(entry);
    this.pending.delete(entry);
    this.urgent.delete(entry);
    this.priority.delete(entry);
    this.syncLive();
  }

  /** Drop resolved colours after a theme or appearance change so no surface paints the previous palette while re-sampling. */
  public reset(entries: readonly IAmbientReceiver[]): void {
    for (const entry of entries) {
      if (this.samples.has(entry)) this.samples.set(entry, { lights: [], media: new Set(), rects: new Map() });
    }
  }

  public lights(entry: IAmbientReceiver): IPointLight[] {
    const sample = this.samples.get(entry);

    if (!sample) return [];

    const dx = entry.bounds && sample.bounds ? entry.bounds.left - sample.bounds.left : 0;
    const dy = entry.bounds && sample.bounds ? entry.bounds.top - sample.bounds.top : 0;

    return dx || dy ? sample.lights.map((light) => ({ ...light, x: light.x + dx, y: light.y + dy })) : sample.lights;
  }

  /**
   * Queue visible receivers for resampling through the shared, bounded frame scheduler.
   * @param entry - Receiver or receivers to refresh; omitted refreshes all registered receivers.
   * @param immediate - Bypass the visual-source cooldown for geometry changes; defaults to false.
   * @param priority - Sample adjacent fixed chrome ahead of scrolling content; defaults to false and requires immediate sampling.
   */
  public invalidate(entry?: IAmbientReceiver | IAmbientReceiver[], immediate = false, priority = false): void {
    for (const receiver of entry ? (Array.isArray(entry) ? entry : [entry]) : this.samples.keys()) {
      if (!receiver.visible || !receiver.element.isConnected) continue;

      if (!this.pending.has(receiver)) this.dirty.add(receiver);

      if (immediate) this.urgent.add(receiver);

      if (immediate && priority) this.priority.add(receiver);
    }

    this.resume();
  }

  /** Whether an urgent geometry sample is pending; receivers retain their cached paint until it completes.
   * @param entry - Registered receiver whose sampling state is inspected.
   */
  public isPending(entry: IAmbientReceiver): boolean {
    return this.urgent.has(entry);
  }

  public assetChanged(element: Element): void {
    this.media.delete(element);
    this.invalidate();
  }

  public sourcesChanged(record: MutationRecord): void {
    for (const node of record.addedNodes) {
      if (node.nodeType === 1) this.scan(node as Element);
    }

    for (const source of this.sources) if (!source.isConnected) this.sources.delete(source);
  }

  public resume(): void {
    if (this.doc.hidden) {
      if (this.timer !== undefined) this.view.clearTimeout(this.timer);

      if (this.liveTimer !== undefined) this.view.clearTimeout(this.liveTimer);

      this.timer = this.liveTimer = undefined;
      this.stopFrame?.();
      this.stopFrame = undefined;

      for (const entry of this.pending) this.dirty.add(entry);

      this.pending.clear();

      return;
    }

    if (this.urgent.size) {
      if (this.timer !== undefined) this.view.clearTimeout(this.timer);

      this.timer = undefined;

      for (const entry of this.dirty) this.pending.add(entry);

      this.dirty.clear();
      this.stopFrame ??= subscribeFrame(() => this.sampleBatch());
    }

    if (this.dirty.size && this.timer === undefined && !this.stopFrame) {
      this.timer = this.view.setTimeout(
        () => {
          this.timer = undefined;
          this.nextSample = this.view.performance.now() + sampleInterval;
          this.pending = this.dirty;
          this.dirty = new Set();
          this.stopFrame = subscribeFrame(() => this.sampleBatch());
        },
        Math.max(0, this.nextSample - this.view.performance.now())
      );
    }

    this.syncLive();
  }

  public destroy(): void {
    if (this.timer !== undefined) this.view.clearTimeout(this.timer);

    if (this.liveTimer !== undefined) this.view.clearTimeout(this.liveTimer);

    this.stopFrame?.();
    this.stopFrame = undefined;
    this.timer = this.liveTimer = undefined;
    this.samples.clear();
    this.dirty.clear();
    this.pending.clear();
    this.urgent.clear();
    this.priority.clear();
    this.sources.clear();
    this.media = new WeakMap();
    this.initialized = false;
    this.nextSample = 0;
    this.liveDelay = liveInterval;
  }

  //#region Helpers

  private scan(root: ParentNode): void {
    if ('host' in root) this.observeRoot(root as ShadowRoot);

    if ('tagName' in root && /^(IMG|VIDEO|CANVAS)$/.test(String(root.tagName))) this.sources.add(root as Element);

    const shadow = 'shadowRoot' in root ? (root as Element).shadowRoot : null;

    if (shadow) this.scan(shadow);

    for (const element of root.querySelectorAll('*')) {
      if (/^(IMG|VIDEO|CANVAS)$/.test(element.tagName)) this.sources.add(element);

      if (element.shadowRoot) this.scan(element.shadowRoot);
    }
  }

  private sampleBatch(): boolean {
    const start = this.view.performance.now();
    const visibility = lightingVisibility(this.doc, this.view);
    const rects = new Map<Element, DOMRect>();
    const rasterSamples = new Map<Element, ImageData | null>();
    const sources = [...this.sources];
    const completed = new Map<IAmbientReceiver, boolean>();

    // Scroll receivers stay ahead of deferred work even while new scroll events
    // keep arriving. Set order rotates completed receivers behind waiting peers.
    for (const entry of new Set([...this.priority, ...this.urgent, ...this.pending])) {
      const immediate = this.urgent.has(entry);

      this.pending.delete(entry);
      this.urgent.delete(entry);
      this.priority.delete(entry);

      if (!entry.visible || !entry.element.isConnected || !this.samples.has(entry)) continue;

      entry.bounds = entry.element.getBoundingClientRect();

      const bounds = entry.bounds;

      // IntersectionObserver's margin keeps receivers warm, but hit tests outside
      // the viewport have no pixels. Keep their last lighting until they return.
      if (bounds.bottom <= 0 || bounds.right <= 0 || bounds.top >= this.view.innerHeight || bounds.left >= this.view.innerWidth) continue;

      this.dependencies = new Set();

      const lights = this.environmentLights(entry, sources, rasterSamples, rects, visibility);
      const mediaRects = new Map<Element, DOMRect>();

      for (const source of this.dependencies) mediaRects.set(source, this.rectFor(source, rects));

      this.samples.set(entry, { bounds, lights, media: this.dependencies, rects: mediaRects });
      completed.set(entry, immediate);

      // A receiver is atomic. Yield between receivers rather than block a frame with a whole page.
      if (completed.size >= 4 || this.view.performance.now() - start >= 4) break;
    }

    this.dependencies = undefined;

    for (const [entry, immediate] of completed) this.changed(entry, immediate);

    if (this.pending.size) return true;

    this.stopFrame = undefined;
    this.nextSample = this.view.performance.now() + sampleInterval;
    this.resume();

    return false;
  }

  private liveSources(): Map<Element, IAmbientReceiver[]> {
    const sources = new Map<Element, IAmbientReceiver[]>();

    for (const [entry, sample] of this.samples) {
      if (!sample.media.size || !entry.visible || !entry.element.isConnected) continue;

      const motion = inheritedAttribute(entry.element, 'data-bx-reduced-motion');

      if (motion === null ? this.motion.matches : motion === 'true') continue;

      const bounds = entry.bounds;

      if (bounds && (bounds.bottom <= 0 || bounds.right <= 0 || bounds.top >= this.view.innerHeight || bounds.left >= this.view.innerWidth)) continue;

      for (const source of sample.media) {
        if (!source.isConnected || !/^(CANVAS|VIDEO)$/.test(source.tagName) || this.media.get(source)?.data === null) continue;

        if (source.tagName === 'VIDEO' && (source as HTMLVideoElement).paused) continue;

        const entries = sources.get(source) ?? [];

        entries.push(entry);
        sources.set(source, entries);
      }
    }

    return sources;
  }

  private syncLive(): void {
    const active = !this.doc.hidden && this.liveSources().size > 0;

    if (!active && this.liveTimer !== undefined) {
      this.view.clearTimeout(this.liveTimer);
      this.liveTimer = undefined;
    }

    if (!active || this.liveTimer !== undefined) return;

    this.liveTimer = this.view.setTimeout(() => {
      this.liveTimer = undefined;

      let changed = false;

      const recolored = new Set<IAmbientReceiver>();
      const visibility = lightingVisibility(this.doc, this.view);

      for (const [source, entries] of this.liveSources()) {
        const previous = this.media.get(source);
        const next = this.readRaster(source, true);

        if (previous?.data && next?.data && this.samePixels(previous.data, next.data)) continue;

        if (previous?.data === next?.data) continue;

        changed = true;

        const coverageChanged = !previous?.data || !next?.data || !this.samePixels(previous.data, next.data, true);

        for (const entry of entries) {
          const sample = this.samples.get(entry);

          if (!sample || coverageChanged || this.dirty.has(entry) || this.pending.has(entry)) {
            this.dirty.add(entry);
            this.urgent.add(entry);
            continue;
          }

          // Animation changes pixels, not the hit-test stack. Reuse the source bindings and
          // geometry until a real layout/visibility invalidation, and repaint only changed taps.
          const pixels = new Map([[source, next?.data ?? null]]);

          sample.lights = sample.lights.map((light) => {
            if (light.source !== source) return light;

            const color = this.rasterColorAt(source, light.x, light.y, pixels, sample.rects, visibility);

            if (!color || color === light.color) return light;

            recolored.add(entry);

            return { ...light, color };
          });
        }
      }

      for (const entry of recolored) this.changed(entry);

      this.liveDelay = changed ? liveInterval : Math.min(250, this.liveDelay * 2);
      this.resume();
    }, this.liveDelay);
  }

  private samePixels(first: ImageData, second: ImageData, alphaOnly = false): boolean {
    for (let index = alphaOnly ? 3 : 0; index < first.data.length; index += alphaOnly ? 4 : 1) {
      if (alphaOnly ? first.data[index] >> 3 !== second.data[index] >> 3 : Math.abs(first.data[index] - second.data[index]) >= 2) return false;
    }

    return true;
  }

  private readRaster(element: Element, refresh = false): IRasterSample | undefined {
    const cached = this.media.get(element);

    if (cached && !refresh) return cached;

    const tag = element.tagName;

    let source: CanvasImageSource;
    let stamp: number | undefined;

    if (tag === 'IMG') {
      const image = element as HTMLImageElement;

      if (!image.complete || !image.naturalWidth) return undefined;

      source = image;
    } else if (tag === 'VIDEO') {
      const video = element as HTMLVideoElement;

      if (video.readyState < 2 || !video.videoWidth) return undefined;

      stamp = video.currentTime;

      if (cached?.stamp === stamp) return cached;

      source = video;
    } else {
      const canvas = element as HTMLCanvasElement;

      if (!canvas.width || !canvas.height) return undefined;

      source = canvas;
    }

    if (!this.sampleContext) return undefined;

    let data: ImageData | null = null;

    try {
      this.sampleContext.clearRect(0, 0, rasterSize, rasterSize);
      this.sampleContext.drawImage(source, 0, 0, rasterSize, rasterSize);
      data = this.sampleContext.getImageData(0, 0, rasterSize, rasterSize);
    } catch {
      // Cache failures too, and recover the shared buffer after a cross-origin source taints it.
      this.sampleCanvas.width = rasterSize;
      this.sampleContext = this.sampleCanvas.getContext('2d', { willReadFrequently: true });
    }

    const result = { data, stamp };

    this.media.set(element, result);

    return result;
  }

  private environmentLights(
    entry: IAmbientReceiver,
    rasterSources: Element[],
    rasterSamples: Map<Element, ImageData | null>,
    rects: Map<Element, DOMRect>,
    visibility: ReturnType<typeof lightingVisibility>
  ): IPointLight[] {
    const bounds = entry.bounds;

    if (
      !bounds ||
      bounds.width <= 0 ||
      bounds.height <= 0 ||
      entry.element.getAttribute('data-bx-surface') === 'solid' ||
      entry.element.getAttribute('data-bx-reduced-transparency') === 'true'
    )
      return [];

    const receiverStyle = visibility.style(entry.element);

    if (receiverStyle.getPropertyValue('--bx-glass-environment-sampling').trim() === 'none') return [];

    const diffuse = receiverStyle.getPropertyValue('--bx-glass-environment-diffuse').trim() === '1';
    const opaqueDiffuse = diffuse && entry.element.getAttribute('data-bx-material') === 'opaque';
    const insetX = Math.min(3, bounds.width * 0.1);
    const insetY = Math.min(3, bounds.height * 0.1);
    const points = diffuse
      ? Array.from({ length: 4 }, (_, edge) =>
          Array.from({ length: diffuseSamplesPerEdge }, (_, index) => {
            const fraction = (index + 0.5) / diffuseSamplesPerEdge;
            const gapX = opaqueDiffuse ? 24 : -insetX;
            const gapY = opaqueDiffuse ? 24 : -insetY;

            return {
              x: edge === 1 ? bounds.right + gapX : edge === 3 ? bounds.left - gapX : bounds.left + bounds.width * fraction,
              y: edge === 0 ? bounds.top - gapY : edge === 2 ? bounds.bottom + gapY : bounds.top + bounds.height * fraction,
              side: opaqueDiffuse ? ('outside' as const) : ('inside' as const),
              edge
            };
          })
        ).flat()
      : [
          { x: bounds.left + bounds.width * 0.24, y: bounds.top + insetY, side: 'inside' as const, edge: 0 },
          { x: bounds.left + bounds.width * 0.76, y: bounds.top + insetY, side: 'inside' as const, edge: 0 },
          { x: bounds.right - insetX, y: bounds.top + bounds.height * 0.24, side: 'inside' as const, edge: 1 },
          { x: bounds.right - insetX, y: bounds.top + bounds.height * 0.76, side: 'inside' as const, edge: 1 },
          { x: bounds.left + bounds.width * 0.76, y: bounds.bottom - insetY, side: 'inside' as const, edge: 2 },
          { x: bounds.left + bounds.width * 0.24, y: bounds.bottom - insetY, side: 'inside' as const, edge: 2 },
          { x: bounds.left + insetX, y: bounds.top + bounds.height * 0.76, side: 'inside' as const, edge: 3 },
          { x: bounds.left + insetX, y: bounds.top + bounds.height * 0.24, side: 'inside' as const, edge: 3 },
          ...[24, 96].flatMap((gap) => [
            { x: bounds.left + bounds.width / 2, y: bounds.top - gap, side: 'outside' as const, edge: 0 },
            { x: bounds.right + gap, y: bounds.top + bounds.height / 2, side: 'outside' as const, edge: 1 },
            { x: bounds.left + bounds.width / 2, y: bounds.bottom + gap, side: 'outside' as const, edge: 2 },
            { x: bounds.left - gap, y: bounds.top + bounds.height / 2, side: 'outside' as const, edge: 3 }
          ])
        ];
    const visibleX = Math.max(1, Math.min(this.view.innerWidth - 1, bounds.left + bounds.width / 2));
    const visibleY = Math.max(1, Math.min(this.view.innerHeight - 1, bounds.top + bounds.height / 2));

    if (!visibility.exposed(entry.element, visibleX, visibleY, bounds)) return [];

    const targetBoundaries = new Set([visibility.ambientBoundary(entry.element), visibility.ambientBoundary(entry.element, false)]);

    if (opaqueDiffuse) {
      for (const source of rasterSources) {
        const boundary = visibility.ambientBoundary(source, false);

        let scope: HTMLElement = boundary;

        while (scope.hasAttribute('data-bx-light-scope') && scope.parentElement) scope = visibility.ambientBoundary(scope.parentElement, false);

        // Visible scenery may illuminate surrounding structural panels without exporting the scene's registered lights or crossing an overlay.
        if (targetBoundaries.has(scope)) targetBoundaries.add(boundary);
      }
    }

    const radii = readContour(receiverStyle, bounds.width, bounds.height);
    const passiveTooltip = receiverStyle.pointerEvents === 'none' && !!entry.element.closest('bx-tooltip, [role="tooltip"]');

    const receptionRange = opaqueDiffuse ? diffuseReach : 96;

    // Cull once per receiver, rather than walking every media element at every edge probe.
    rasterSources = rasterSources.filter((source) => {
      const rect = this.rectFor(source, rects);

      return (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.right >= bounds.left - receptionRange &&
        rect.left <= bounds.right + receptionRange &&
        rect.bottom >= bounds.top - receptionRange &&
        rect.top <= bounds.bottom + receptionRange &&
        this.isMaterialSource(source, entry.element, visibility) &&
        targetBoundaries.has(visibility.ambientBoundary(source, false))
      );
    });

    const lights: IPointLight[] = [];
    const sourcesByEdge = new Map<number, Set<Element>>();
    const colorsByEdge = new Map<number, Map<Element, Set<string>>>();

    points.forEach((point, index) => {
      if (opaqueDiffuse) {
        const sources = new Map<Element, IVisualSource>();
        const counts = new Map<Element, number>();
        const fraction = ((index % diffuseSamplesPerEdge) + 0.5) / diffuseSamplesPerEdge;

        for (const distance of diffuseProbeDistances) {
          const x = point.edge === 1 ? bounds.right + distance : point.edge === 3 ? bounds.left - distance : point.x;
          const y = point.edge === 0 ? bounds.top - distance : point.edge === 2 ? bounds.bottom + distance : point.y;

          if (x < 0 || y < 0 || x >= this.view.innerWidth || y >= this.view.innerHeight) continue;

          const stack = visibility
            .elementsAt(x, y)
            .filter((element) => !element.closest('[data-bx-surface-interactive="true"], .bx-btn, [data-bx-field-invalid="true"]'));
          const visibleRasterSources = rasterSources.filter((source) => stack[0] && (stack[0] === source || this.isInside(source, stack[0])));
          const source =
            this.findRasterSource(visibleRasterSources, entry, x, y, visibility, rasterSamples, rects, stack, -1, undefined, targetBoundaries) ??
            this.findVisualSource(stack, entry, x, y, visibility, rasterSamples, rects, {
              skipAncestors: true,
              skipRoot: true,
              boundaries: targetBoundaries
            });

          if (!source || !targetBoundaries.has(visibility.ambientBoundary(source.element, false))) continue;

          const previous = sources.get(source.element);
          const count = counts.get(source.element) ?? 0;
          const color = previous ? `color-mix(in srgb, ${previous.color} ${((count / (count + 1)) * 100).toFixed(2)}%, ${source.color})` : source.color;

          sources.set(source.element, { element: source.element, color });
          counts.set(source.element, count + 1);
        }

        let color = 'transparent';
        let weight = 0;

        for (const source of sources.values()) {
          const contribution = diffuseReceptionWeight(bounds, this.rectFor(source.element, rects), point.edge, fraction);

          if (contribution <= 0) continue;

          color = weight > 0 ? `color-mix(in srgb, ${color} ${((weight / (weight + contribution)) * 100).toFixed(2)}%, ${source.color})` : source.color;
          weight += contribution;
        }

        if (weight > 0)
          lights.push({
            key: `environment:${entry.id}:${index}`,
            ambient: true,
            x: point.x,
            y: point.y,
            z: 52,
            color,
            intensity: diffuseIntensity * Math.min(1, weight),
            radius: 240,
            spread: Math.max(48, Math.min(240, (point.edge % 2 === 0 ? bounds.width : bounds.height) * 0.65))
          });

        return;
      }

      if (point.side === 'inside') {
        const edge = projectContour(point.x - bounds.left, point.y - bounds.top, bounds.width, bounds.height, radii);

        if (!edge.inside) {
          point.x = bounds.left + edge.x * 0.9 + bounds.width * 0.05;
          point.y = bounds.top + edge.y * 0.9 + bounds.height * 0.05;
        }
      }

      if (point.x < 0 || point.y < 0 || point.x >= this.view.innerWidth || point.y >= this.view.innerHeight) return;

      const stack = visibility.elementsAt(point.x, point.y);
      const receiverIndex = stack.findIndex((element) => this.isInside(element, entry.element));

      let source: IVisualSource | undefined;
      let foreground = false;

      if (point.side === 'inside' && receiverIndex >= 0) {
        source = this.findVisualSource(stack.slice(0, receiverIndex), entry, point.x, point.y, visibility, rasterSamples, rects, {
          skipAncestors: true,
          skipRoot: true
        });

        if (source) foreground = true;

        source ??= this.findRasterSource(
          rasterSources,
          entry,
          point.x,
          point.y,
          visibility,
          rasterSamples,
          rects,
          stack,
          receiverIndex,
          true,
          targetBoundaries
        );
        source ??= this.findVisualSource(stack.slice(receiverIndex + 1), entry, point.x, point.y, visibility, rasterSamples, rects, {
          skipAncestors: true,
          skipRoot: true
        });
        source ??= this.findRasterSource(
          rasterSources,
          entry,
          point.x,
          point.y,
          visibility,
          rasterSamples,
          rects,
          stack,
          receiverIndex,
          false,
          targetBoundaries
        );
        source ??= this.findVisualSource(stack.slice(receiverIndex + 1), entry, point.x, point.y, visibility, rasterSamples, rects, {
          skipAncestors: false,
          skipRoot: true
        });
        source ??= this.findVisualSource(stack.slice(receiverIndex + 1), entry, point.x, point.y, visibility, rasterSamples, rects, {
          skipAncestors: false,
          skipRoot: false
        });
      } else if (point.side === 'outside' || (receiverIndex < 0 && passiveTooltip)) {
        // Adjacent controls own their semantic tints. Actual content beneath a receiver is sampled above.
        const scenery =
          point.side === 'outside'
            ? stack.filter((element) => !element.closest('[data-bx-surface-interactive="true"], .bx-btn, [data-bx-field-invalid="true"]'))
            : stack;

        source = this.findVisualSource(scenery, entry, point.x, point.y, visibility, rasterSamples, rects, {
          skipAncestors: true,
          skipRoot: true
        });
        source ??= this.findRasterSource(rasterSources, entry, point.x, point.y, visibility, rasterSamples, rects, scenery, -1, undefined, targetBoundaries);
        source ??= this.findVisualSource(scenery, entry, point.x, point.y, visibility, rasterSamples, rects, {
          skipAncestors: false,
          skipRoot: true
        });
        source ??= this.findVisualSource(scenery, entry, point.x, point.y, visibility, rasterSamples, rects, {
          skipAncestors: false,
          skipRoot: false
        });
      }

      if (!source || !targetBoundaries.has(visibility.ambientBoundary(source.element, false))) return;

      const sourceRect = this.rectFor(source.element, rects);
      const gapX = Math.max(bounds.left - sourceRect.right, sourceRect.left - bounds.right, 0);
      const gapY = Math.max(bounds.top - sourceRect.bottom, sourceRect.top - bounds.bottom, 0);

      if (point.side === 'outside' && Math.hypot(gapX, gapY) > 160) return;

      if (source.element === entry.element || this.isInside(source.element, entry.element)) return;

      const edgeSources = sourcesByEdge.get(point.edge) ?? new Set<Element>();

      if (!diffuse && point.side === 'outside' && edgeSources.has(source.element)) return;

      const edgeColors = colorsByEdge.get(point.edge) ?? new Map<Element, Set<string>>();
      const sourceColors = edgeColors.get(source.element) ?? new Set<string>();

      if (!diffuse && point.side === 'outside' && sourceColors.has(source.color)) return;

      sourceColors.add(source.color);
      edgeColors.set(source.element, sourceColors);
      colorsByEdge.set(point.edge, edgeColors);

      if (point.side === 'inside') {
        edgeSources.add(source.element);
        sourcesByEdge.set(point.edge, edgeSources);
      }

      if (point.side === 'outside') {
        foreground = this.isAmbientForeground(source.element, entry.element, stack, -1, visibility);
      }

      const depth = foreground ? 24 : 52;
      const gap = Math.hypot(gapX, gapY);
      const edgeLength = point.edge % 2 === 0 ? bounds.width : bounds.height;

      lights.push({
        key: `environment:${entry.id}:${index}`,
        source: source.element.namespaceURI === 'http://www.w3.org/1999/xhtml' ? (source.element as HTMLElement) : undefined,
        ambient: true,
        x: point.x,
        y: point.y,
        z: depth,
        color: source.color,
        intensity: (point.side === 'inside' ? 0.38 : 0.48) * Math.pow(Math.max(0, 1 - gap / 160), 2),
        radius: 240,
        spread: Math.max(48, Math.min(240, edgeLength * 0.65))
      });
    });

    return lights;
  }

  private findVisualSource(
    elements: Element[],
    entry: IAmbientReceiver,
    x: number,
    y: number,
    visibility: ReturnType<typeof lightingVisibility>,
    rasterSamples: Map<Element, ImageData | null>,
    rects: Map<Element, DOMRect>,
    options: { skipAncestors: boolean; skipRoot: boolean; boundaries?: ReadonlySet<HTMLElement> }
  ): IVisualSource | undefined {
    for (const element of elements) {
      if (element === entry.element || this.isInside(element, entry.element)) continue;

      // A containing material receives the backdrop itself; its children must not sample the unfiltered layers behind it.
      if (!this.isMaterialSource(element, entry.element, visibility)) continue;

      if (options.skipAncestors && this.isInside(entry.element, element)) continue;

      if (options.skipRoot && (element === this.doc.documentElement || element === this.doc.body)) continue;

      const boundary = visibility.ambientBoundary(element, false);

      if (
        options.boundaries
          ? !options.boundaries.has(boundary)
          : boundary !== visibility.ambientBoundary(entry.element) && boundary !== visibility.ambientBoundary(entry.element, false)
      )
        continue;

      const color = this.visualColorAt(element, x, y, visibility, rasterSamples, rects);

      if (color) return { element, color };
    }

    return undefined;
  }

  private findRasterSource(
    sources: Element[],
    entry: IAmbientReceiver,
    x: number,
    y: number,
    visibility: ReturnType<typeof lightingVisibility>,
    rasterSamples: Map<Element, ImageData | null>,
    rects: Map<Element, DOMRect>,
    stack: Element[],
    receiverIndex: number,
    foreground: boolean | undefined,
    targetBoundaries: ReadonlySet<HTMLElement>
  ): IVisualSource | undefined {
    const matches = sources
      .filter((element) => {
        if (this.isInside(element, entry.element) || !targetBoundaries.has(visibility.ambientBoundary(element, false))) return false;

        const bounds = this.rectFor(element, rects);

        if (x < bounds.left || x >= bounds.right || y < bounds.top || y >= bounds.bottom) return false;

        return foreground === undefined || this.isAmbientForeground(element, entry.element, stack, receiverIndex, visibility) === foreground;
      })
      .sort((first, second) => this.rasterOrder(second, stack, entry.element, visibility) - this.rasterOrder(first, stack, entry.element, visibility));

    for (const element of matches) {
      const color = this.rasterColorAt(element, x, y, rasterSamples, rects, visibility);

      if (color) return { element, color };
    }

    return undefined;
  }

  private visualColorAt(
    element: Element,
    x: number,
    y: number,
    visibility: ReturnType<typeof lightingVisibility>,
    rasterSamples: Map<Element, ImageData | null>,
    rects: Map<Element, DOMRect>
  ): string | undefined {
    const raster = this.rasterColorAt(element, x, y, rasterSamples, rects, visibility);

    if (raster) return raster;

    const style = visibility.style(element);
    const gradient = this.gradientColorAt(style.backgroundImage, this.rectFor(element, rects), x, y);

    if (gradient) return gradient;

    if (!this.isTransparent(style.backgroundColor)) return style.backgroundColor;

    for (const side of ['top', 'right', 'bottom', 'left']) {
      const color = style.getPropertyValue(`border-${side}-color`);

      if (parseFloat(style.getPropertyValue(`border-${side}-width`)) > 0 && !this.isTransparent(color)) return color;
    }

    return undefined;
  }

  private rasterColorAt(
    element: Element,
    x: number,
    y: number,
    cache: Map<Element, ImageData | null>,
    rects: Map<Element, DOMRect>,
    visibility: ReturnType<typeof lightingVisibility>
  ): string | undefined {
    const tag = element.tagName;

    if (!/^(IMG|CANVAS|VIDEO)$/.test(tag)) return undefined;

    const bounds = this.rectFor(element, rects);

    if (bounds.width <= 0 || bounds.height <= 0) return undefined;

    const css = visibility.style(element);

    if (css.visibility !== 'visible' || Number(css.opacity) === 0) return undefined;

    this.dependencies?.add(element);

    let data = cache.get(element);

    if (data === undefined) {
      data = this.readRaster(element)?.data ?? null;
      cache.set(element, data);
    }

    if (!data) return undefined;

    let u = Math.max(0, Math.min(1, (x - bounds.left) / bounds.width));
    let v = Math.max(0, Math.min(1, (y - bounds.top) / bounds.height));

    if ((tag === 'IMG' || tag === 'VIDEO') && css.objectFit !== 'fill') {
      const width = tag === 'IMG' ? (element as HTMLImageElement).naturalWidth : (element as HTMLVideoElement).videoWidth;
      const height = tag === 'IMG' ? (element as HTMLImageElement).naturalHeight : (element as HTMLVideoElement).videoHeight;

      if (!width || !height) return undefined;

      const contain = Math.min(bounds.width / width, bounds.height / height);
      const scale =
        css.objectFit === 'cover'
          ? Math.max(bounds.width / width, bounds.height / height)
          : css.objectFit === 'none'
            ? 1
            : css.objectFit === 'scale-down'
              ? Math.min(1, contain)
              : contain;
      const [positionX = '50%', positionY = '50%'] = css.objectPosition.split(' ');
      const offset = (position: string, space: number) => {
        if (position.endsWith('%')) return (parseFloat(position) / 100) * space;

        if (position.endsWith('px')) return parseFloat(position);

        return position === 'left' || position === 'top' ? 0 : position === 'right' || position === 'bottom' ? space : space / 2;
      };

      u = (x - bounds.left - offset(positionX, bounds.width - width * scale)) / (width * scale);
      v = (y - bounds.top - offset(positionY, bounds.height - height * scale)) / (height * scale);

      // A letterbox is the element's CSS background, not a stretched image edge.
      if (u < 0 || u > 1 || v < 0 || v > 1) return undefined;
    }

    // Interpolate between texel centers. Nearest-neighbor taps on the shared
    // downsample jumped between whole color blocks as an image scrolled.
    const px = Math.max(0, Math.min(data.width - 1, u * data.width - 0.5));
    const py = Math.max(0, Math.min(data.height - 1, v * data.height - 0.5));
    const left = Math.floor(px),
      top = Math.floor(py);
    const right = Math.min(data.width - 1, left + 1),
      bottom = Math.min(data.height - 1, top + 1);
    const taps = [
      [left, top, (1 - (px - left)) * (1 - (py - top))],
      [right, top, (px - left) * (1 - (py - top))],
      [left, bottom, (1 - (px - left)) * (py - top)],
      [right, bottom, (px - left) * (py - top)]
    ];
    const channels = [0, 0, 0];

    let alpha = 0;

    for (const [x, y, weight] of taps) {
      const offset = (y * data.width + x) * 4;
      const coverage = (data.data[offset + 3] / 255) * weight;

      alpha += coverage;

      for (let channel = 0; channel < 3; channel++) channels[channel] += data.data[offset + channel] * coverage;
    }

    if (alpha < 0.08) return undefined;

    return `rgb(${channels.map((channel) => Math.round(channel / alpha)).join(' ')} / ${alpha.toFixed(2)})`;
  }

  private gradientColorAt(image: string, bounds: DOMRect, x: number, y: number): string | undefined {
    if (!image.includes('gradient(')) return undefined;

    const matches = image.match(
      /#[\da-f]{3,8}\b|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|\b(?:transparent|black|white|red|green|blue|orange|yellow|purple|gray|grey|teal|cyan|magenta)\b/gi
    );
    const colors = (matches ?? []).filter((color) => !this.isTransparent(color));

    if (!colors.length) return undefined;

    let amount = 0.5;

    if (image.includes('linear-gradient(')) {
      const prelude =
        image
          .match(/linear-gradient\(\s*([^,]+)/i)?.[1]
          ?.trim()
          .toLowerCase() ?? '';

      let dx = 0,
        dy = 1;

      const angle = prelude.match(/^(-?[\d.]+)deg$/);

      if (angle) {
        const radians = (Number(angle[1]) * Math.PI) / 180;

        dx = Math.sin(radians);
        dy = -Math.cos(radians);
      } else if (prelude.startsWith('to ')) {
        dx = prelude.includes('right') ? 1 : prelude.includes('left') ? -1 : 0;
        dy = prelude.includes('bottom') ? 1 : prelude.includes('top') ? -1 : 0;
      }

      const range = Math.max(0.01, Math.abs(dx) + Math.abs(dy));
      const u = (x - bounds.left) / Math.max(1, bounds.width) - 0.5;
      const v = (y - bounds.top) / Math.max(1, bounds.height) - 0.5;

      amount = Math.max(0, Math.min(1, 0.5 + (u * dx + v * dy) / range));
    } else {
      const u = (x - (bounds.left + bounds.width / 2)) / Math.max(1, bounds.width / 2);
      const v = (y - (bounds.top + bounds.height / 2)) / Math.max(1, bounds.height / 2);

      amount = Math.max(0, Math.min(1, Math.hypot(u, v) / Math.SQRT2));
    }

    const position = amount * (colors.length - 1);
    const index = Math.min(colors.length - 1, Math.floor(position));

    if (index === colors.length - 1 || position === index) return colors[index];

    return `color-mix(in srgb, ${colors[index]} ${((1 - (position - index)) * 100).toFixed(2)}%, ${colors[index + 1]})`;
  }

  private isTransparent(color: string): boolean {
    const value = color.trim().toLowerCase();

    if (!value || value === 'transparent') return true;

    const alpha = value.match(/\/\s*([\d.]+)%?\s*\)$/) ?? (/^rgba\(|^hsla\(/.test(value) ? value.match(/,\s*([\d.]+)\s*\)$/) : null);

    return !!alpha && Number(alpha[1]) <= 0.02;
  }

  private isInside(element: Element, ancestor: Element): boolean {
    let current: Element | null = element;

    while (current) {
      if (current === ancestor) return true;

      const root = current.getRootNode() as ShadowRoot;

      current = current.parentElement ?? root.host ?? null;
    }

    return false;
  }

  private isMaterialSource(source: Element, receiver: HTMLElement, visibility: ReturnType<typeof lightingVisibility>): boolean {
    const material = visibility.materialBoundary(receiver);

    if (!material || this.isInside(source, material)) return true;

    if (this.isInside(receiver, material)) return false;

    // Portals inherit their origin's shielding while keeping sources from their own physical overlay available.
    const localBoundary = visibility.ambientBoundary(receiver, false);

    return localBoundary !== this.doc.documentElement && this.isInside(source, localBoundary);
  }

  private layerElement(element: Element, visibility: ReturnType<typeof lightingVisibility>): HTMLElement {
    let current: Element | null = element;

    while (current && current.namespaceURI !== 'http://www.w3.org/1999/xhtml') {
      const root = current.getRootNode() as ShadowRoot;

      current = current.parentElement ?? root.host ?? null;
    }

    return current ? visibility.layer(current as HTMLElement) : this.doc.documentElement;
  }

  private zIndex(element: HTMLElement, visibility: ReturnType<typeof lightingVisibility>): number {
    const value = Number.parseFloat(visibility.style(element).zIndex);

    return Number.isFinite(value) ? value : 0;
  }

  private isAmbientForeground(
    source: Element,
    receiver: HTMLElement,
    stack: Element[],
    receiverIndex: number,
    visibility: ReturnType<typeof lightingVisibility>
  ): boolean {
    const sourceIndex = stack.indexOf(source);

    if (sourceIndex >= 0 && receiverIndex >= 0) return sourceIndex < receiverIndex;

    const sourceLayer = this.layerElement(source, visibility);
    const receiverLayer = visibility.layer(receiver);
    const depth = this.zIndex(sourceLayer, visibility) - this.zIndex(receiverLayer, visibility);

    if (depth !== 0) return depth > 0;

    return !!(source.compareDocumentPosition(receiver) & 2);
  }

  private rasterOrder(element: Element, stack: Element[], receiver: HTMLElement, visibility: ReturnType<typeof lightingVisibility>): number {
    const index = stack.indexOf(element);

    if (index >= 0) return 10000 - index;

    return this.zIndex(this.layerElement(element, visibility), visibility) - this.zIndex(visibility.layer(receiver), visibility);
  }

  private rectFor(element: Element, rects: Map<Element, DOMRect>): DOMRect {
    let rect = rects.get(element);

    if (!rect) {
      rect = element.getBoundingClientRect();
      rects.set(element, rect);
    }

    return rect;
  }

  //#endregion
}
