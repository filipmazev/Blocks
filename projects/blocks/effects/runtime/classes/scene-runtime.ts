import type { IEntry } from '@effects/runtime/interfaces/ientry.interface';
import type { IInteractionEmission } from '@effects/runtime/interfaces/iinteraction-emission.interface';
import type { ILightContribution } from '@effects/runtime/interfaces/ilight-contribution.interface';
import type { ILightProjection } from '@effects/runtime/interfaces/ilight-projection.interface';
import type { ILighting } from '@effects/runtime/interfaces/ilighting.interface';
import type { IPointLight } from '@effects/runtime/interfaces/ipoint-light.interface';
import type { IReflection } from '@effects/runtime/interfaces/ireflection.interface';
import type { ISceneEntry } from '@effects/runtime/interfaces/iscene-entry.interface';
import type { ISurfaceHooks } from '@effects/runtime/interfaces/isurface-hooks.interface';
import type { IGlassLight, IGlassReflector, IGlassScene, IGlassSceneOptions } from '@effects/runtime/types/runtime.types';

import { configurationEvent } from '@effects/runtime/constants/appearance-configuration.constants';
import { lightBoundarySelector } from '@effects/runtime/constants/lighting-visibility.constants';
import {
  disabledSelector,
  interactionLightIntensity,
  interactionLightRadius,
  receivedLightBudget,
  relatedLightContainerSelector
} from '@effects/runtime/constants/scene.constants';
import { ACTIVE_SURFACE_STATE_SELECTOR } from '@effects/runtime/constants/surface-interaction.constants';
import { SURFACE_RENDERED_STYLES } from '@effects/runtime/constants/surface-style.constants';
import { finiteClamp } from '@effects/runtime/helpers/dom.helpers';
import { subscribeFrame } from '@effects/runtime/helpers/frame-scheduler.helpers';
import { projectLight } from '@effects/runtime/helpers/light-projection.helpers';
import { lightingOrigin, lightingVisibility } from '@effects/runtime/helpers/lighting-visibility.helpers';
import { isSurfaceActivationKey } from '@effects/runtime/helpers/surface-interaction.helpers';

import { AmbientSampler } from './ambient-sampler';
export class SceneRuntime {
  private readonly renderedStyles: WeakMap<HTMLElement, string | null> = SURFACE_RENDERED_STYLES;
  private readonly projections: Map<string, ILightProjection> = new Map<string, ILightProjection>();

  private scrolling: boolean = false;
  private overlayRefreshPending: boolean = false;
  private scrollTarget: HTMLElement | null = null;
  private entries: Map<HTMLElement, IEntry> = new Map<HTMLElement, IEntry>();
  private scenes: Set<ISceneEntry> = new Set<ISceneEntry>();
  private observer?: IntersectionObserver;
  private stateObserver?: MutationObserver;
  private selected: Set<IEntry> = new Set<IEntry>();
  private pressed?: IEntry;
  private pressedPointer?: number;
  private pressedKey?: string;
  private hovered?: IEntry;
  private focused?: IEntry;
  private focusedTarget?: Element;
  private emitting: Map<IEntry, IInteractionEmission> = new Map<IEntry, IInteractionEmission>();
  private nextId: number = 0;
  private lightIds: WeakMap<HTMLElement, number> = new WeakMap<HTMLElement, number>();
  private queue: Set<IEntry> = new Set<IEntry>();
  private stopFrame?: () => void;
  private connected: boolean = false;
  private motion: MediaQueryList;
  private transparency: MediaQueryList;
  private contrast: MediaQueryList;
  private view: Window;
  private ambient: AmbientSampler;
  private assetLoad: (event: Event) => void = (event: Event) => {
    const target = event.target as Element | null;

    if (target && /^(IMG|VIDEO)$/.test(target.tagName)) this.ambient.assetChanged(target);
  };
  private visibilityChange: () => void = () => {
    if (!this.doc.hidden) this.refresh();
    else this.blur();

    this.ambient.resume();
  };
  private down: (event: PointerEvent) => void = (event: PointerEvent) => {
    if (event.button !== 0 || !event.isPrimary) return;

    this.up();

    if (event.pointerType === 'touch') this.hovered = undefined;

    this.pressedPointer = event.pointerId;
    this.pressed = this.find(event);
    this.pressed?.hooks.press(event.pointerType);
    this.updateEmitter();
  };
  private up: (event?: PointerEvent) => void = (event?: PointerEvent) => {
    if (event && event.pointerId !== this.pressedPointer) return;

    this.pressed?.hooks.release();
    this.pressed = undefined;
    this.pressedPointer = undefined;
    this.pressedKey = undefined;
    this.updateEmitter();
  };
  private keydown: (event: KeyboardEvent) => void = (event: KeyboardEvent) => {
    const target = event.target as Element | null;

    if (
      !target ||
      target.nodeType !== 1 ||
      event.defaultPrevented ||
      event.repeat ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      !isSurfaceActivationKey(target, event.key)
    )
      return;

    const entry = this.find(event);

    if (!entry) return;

    this.up();
    this.pressed = entry;
    this.pressedKey = event.key;
    entry.hooks.press();
    this.updateEmitter();
  };
  private keyup: (event: KeyboardEvent) => void = (event: KeyboardEvent) => {
    if (event.key === this.pressedKey) this.up();
  };
  private leave: () => void = () => {
    if (this.pressedPointer !== undefined) this.up();

    this.hovered = undefined;
    this.updateEmitter();
  };
  private blur: () => void = () => {
    this.up();
    this.hovered = this.focused = undefined;
    this.focusedTarget = undefined;
    this.updateEmitter();
  };
  private over: (event: PointerEvent) => void = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;

    const next = this.find(event);

    if (next !== this.hovered) {
      this.hovered = next;
      this.updateEmitter();
    }
  };
  private out: (event: PointerEvent) => void = (event: PointerEvent) => {
    const target = this.hovered?.element.closest('label') ?? this.hovered?.element;

    if (target && !target.contains(event.relatedTarget as Node | null)) {
      this.hovered = undefined;
      this.updateEmitter();
    }
  };
  private focus: (event: Event) => void = (event: Event) => {
    const target = event.target as Element;
    const visual = target.matches('input[type="checkbox"], input[type="radio"]')
      ? target.closest('label')?.querySelector<HTMLElement>('[data-bx-surface]')
      : undefined;

    this.focused = visual ? this.entries.get(visual) : this.find(event);
    this.focusedTarget = target;
    this.updateEmitter();
  };
  private unfocus: () => void = () => {
    if (this.pressedKey !== undefined) this.up();

    this.focused = undefined;
    this.focusedTarget = undefined;
    this.updateEmitter();
  };
  private change: () => void = () => {
    for (const entry of this.entries.values()) this.updateSelected(entry);

    this.updateEmitter();
  };
  private sync: () => void = () => {
    this.syncEntries([...this.entries.values()]);
  };
  private refresh: () => void = () => {
    this.refreshEntries([...this.entries.values()]);
  };
  private scroll: (event: Event) => void = (event: Event) => {
    const root = event.target as HTMLElement | null;

    this.scrollTarget = root?.nodeType === 1 ? root : null;

    if (this.scrolling) return;

    this.scrolling = true;
    this.view.requestAnimationFrame(() => {
      this.scrolling = false;

      if (this.connected) this.flushScroll(this.scrollTarget);
    });
  };

  constructor(private doc: Document) {
    const view = doc.defaultView;

    if (!view) throw new Error('Glass scenes require a browser document.');

    this.view = view;
    this.ambient = new AmbientSampler(
      doc,
      view,
      (entry, immediate) => {
        const receiver = this.entries.get(entry.element);

        if (receiver !== entry) return;

        if (immediate) receiver.immediate = true;

        this.queue.add(receiver);
        this.schedule();
      },
      (root) => this.observeState(root)
    );
    this.motion = view.matchMedia('(prefers-reduced-motion: reduce)');
    this.transparency = view.matchMedia('(prefers-reduced-transparency: reduce)');
    this.contrast = view.matchMedia('(prefers-contrast: more), (forced-colors: active)');

    if (typeof view.IntersectionObserver === 'function')
      this.observer = new view.IntersectionObserver(
        (records) => {
          for (const record of records) {
            const entry = this.entries.get(record.target as HTMLElement);

            if (!entry) continue;

            if (record.isIntersecting && !entry.visible) entry.resuming = true;

            entry.visible = record.isIntersecting;
            entry.hooks.visibility?.(entry.visible);
            this.ambient.invalidate(entry, true);

            if (entry.visible) {
              entry.bounds = undefined;
              entry.geometryDirty = true;
              this.queue.add(entry);
            }
          }

          this.schedule();
        },
        { rootMargin: '64px', scrollMargin: '160px 0px' }
      );

    if (typeof view.MutationObserver === 'function')
      this.stateObserver = new view.MutationObserver((records) => {
        const changed = new Set<IEntry>();
        const materialRoots = new Set<HTMLElement>();

        // Only localize content replacement in a single backdrop-covered task. Keep full
        // invalidation for standalone style changes, task mount/removal and mixed batches.
        let task: Element | null | undefined;
        let contentChanged = false;

        const markVisualChange = (target: Node): void => {
          if (task === undefined) task = target.parentElement?.closest('bx-modal.has-backdrop[data-bx-modal-task]') ?? null;
          else if (task && (task === target || !task.contains(target))) task = null;
        };

        const themeChanged = records.some(
          (record) => record.target === this.doc.documentElement && (record.attributeName === 'class' || record.attributeName === 'data-theme')
        );

        for (const record of records) {
          if (record.type === 'childList') {
            if (record.target.nodeType === 1 && this.isLightingDecoration(record.target)) continue;

            if ([...record.addedNodes, ...record.removedNodes].some((node) => !this.isLightingDecoration(node))) {
              contentChanged = true;
              markVisualChange(record.target);
              this.ambient.sourcesChanged(record);
            }

            continue;
          }

          const target = record.target as HTMLElement;

          if (record.attributeName === 'style' && this.renderedStyles.get(target) === target.getAttribute('style')) continue;

          if (record.attributeName === 'data-bx-surface') materialRoots.add(target);

          if (record.attributeName === 'class') {
            const entry = this.entries.get(target);

            if (entry) changed.add(entry);
          }

          if (
            record.attributeName === 'class' ||
            record.attributeName === 'style' ||
            record.attributeName === 'hidden' ||
            record.attributeName === 'readonly' ||
            record.attributeName === 'aria-readonly' ||
            /^(role|data-bx-light-scope|data-bx-surface|data-bx-reduced-transparency|data-bx-reduced-motion|src|srcset|width|height)$/.test(
              record.attributeName ?? ''
            )
          ) {
            if (!this.isLightingDecoration(target)) {
              markVisualChange(record.target);

              if (/^(src|srcset|width|height)$/.test(record.attributeName ?? '') && /^(IMG|VIDEO|CANVAS)$/.test(target.tagName))
                this.ambient.assetChanged(target);
            }

            continue;
          }

          const visual = target.matches('input[type="checkbox"], input[type="radio"]')
            ? target.closest('label')?.querySelector<HTMLElement>('[data-bx-surface]')
            : undefined;
          const entry = this.entries.get(target) ?? (visual ? this.entries.get(visual) : undefined);

          if (entry) changed.add(entry);

          if (record.attributeName === 'data-bx-field-invalid') {
            for (const surface of target.querySelectorAll<HTMLElement>('[data-bx-surface]')) {
              const child = this.entries.get(surface);

              if (child) changed.add(child);
            }
          }
        }

        if (task !== undefined) {
          const boundary = task;
          const affected =
            contentChanged && boundary
              ? [...this.entries.values()].filter(
                  ({ element }) => boundary.contains(element) || !element.closest('[inert]') || boundary.contains(lightingOrigin(element))
                )
              : undefined;

          for (const entry of affected ?? this.entries.values()) {
            entry.bounds = undefined;
            entry.geometryDirty = true;
            entry.lastLighting = undefined;
          }

          this.ambient.invalidate(affected);
        }

        if (themeChanged) this.sync();
        else if (materialRoots.size) {
          const affected = [...this.entries.values()].filter(({ element }) => {
            for (const root of materialRoots) {
              if (root.contains(element) && (root !== element || root.getAttribute('data-bx-surface') !== 'glass')) return true;
            }

            return false;
          });

          if (affected.length) this.syncEntries(affected);
        }

        if (!changed.size && task === undefined) return;

        for (const entry of changed) this.updateSelected(entry);

        this.updateEmitter();
      });
  }

  public register(element: HTMLElement, hooks: ISurfaceHooks): () => void {
    this.connect();

    const entry: IEntry = { id: this.nextId++, element, hooks, visible: true, geometryDirty: true };
    const overlay = lightingVisibility(this.doc, this.view).boundary(element) !== this.doc.documentElement;

    this.entries.set(element, entry);
    this.ambient.add(entry);
    this.observer?.observe(element);
    this.updateSelected(entry);
    this.updateEmitter();
    this.queue.add(entry);
    this.schedule();

    if (overlay) this.refreshOverlayGeometry();

    return () => {
      this.observer?.unobserve(element);
      this.entries.delete(element);
      this.ambient.remove(entry);
      this.queue.delete(entry);
      this.selected.delete(entry);

      if (this.pressed === entry) this.up();

      if (this.hovered === entry || this.focused === entry || this.emitting.has(entry)) {
        if (this.hovered === entry) this.hovered = undefined;

        if (this.focused === entry) this.focused = undefined;

        this.updateEmitter();
      }

      if (overlay) this.refreshOverlayGeometry();

      this.disconnectIfEmpty();
    };
  }

  /**
   * Refresh one receiver after geometry or semantic material changes.
   * @param element - Registered surface whose cached geometry and environment need refreshing.
   * @param immediate - Wait for urgent resampling and snap environmental colors. Defaults to false.
   */
  public refreshElement(element: HTMLElement, immediate = false): void {
    const entry = this.entries.get(element);

    if (entry) this.updateSelected(entry);

    this.updateEmitter();

    if (entry) {
      if (immediate) {
        entry.resuming = true;
        entry.painted = false;
      }

      this.ambient.invalidate(entry, true);
      entry.bounds = undefined;
      entry.geometryDirty = true;
      entry.lastLighting = undefined;
      this.queue.add(entry);
      this.schedule();
    }
  }

  public scene(root: HTMLElement, options: IGlassSceneOptions): IGlassScene {
    this.connect();

    const entry = { id: this.nextId++, root, options };

    this.scenes.add(entry);
    this.refreshRoot(root);

    let disposed = false;

    return {
      update: (next) => {
        if (!disposed) {
          entry.options = next;
          this.refreshRoot(root, next.reuseGeometry !== true);
        }
      },
      refresh: () => {
        if (!disposed) {
          this.ambient.invalidate();
          this.refreshRoot(root);
        }
      },
      destroy: () => {
        if (disposed) return;

        disposed = true;
        this.scenes.delete(entry);
        this.refreshRoot(root);
        this.disconnectIfEmpty();
      }
    };
  }

  //#region Helpers

  private syncEntries(entries: IEntry[]): void {
    entries.sort((a, b) => {
      const position = a.element.compareDocumentPosition(b.element);

      return position === 0 ? 0 : position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });

    for (const entry of entries) {
      entry.hooks.sync();
      this.updateSelected(entry);
    }

    this.updateEmitter();
    this.refreshEntries(entries, 'sync');
  }

  private refreshOverlayGeometry(): void {
    if (this.overlayRefreshPending) return;

    // A panel or popup can register many surfaces while attaching one view.
    this.overlayRefreshPending = true;
    queueMicrotask(() => {
      this.overlayRefreshPending = false;

      if (this.connected) this.refresh();
    });
  }

  private flushScroll(root: HTMLElement | null): void {
    if (!root) {
      this.refreshEntries(
        [...this.entries.values()].filter((entry) => entry.visible),
        'scroll'
      );

      return;
    }

    const area = root.getBoundingClientRect();
    const task = root.closest('dialog, [role="dialog"], [role="alertdialog"]');
    const nearby: IEntry[] = [];

    const overlapping = [...this.entries.values()].filter((entry) => {
      if (!entry.visible) return false;

      // A modal owns its lighting boundary. Its internal scrolling cannot change the frozen scenery behind it.
      if (task && !task.contains(entry.element) && !task.contains(lightingOrigin(entry.element))) return false;

      if (root.contains(entry.element)) return true;

      const bounds = (entry.bounds ??= entry.element.getBoundingClientRect());

      if (bounds.right > area.left && bounds.left < area.right && bounds.bottom > area.top && bounds.top < area.bottom) return true;

      if (bounds.right >= area.left - 160 && bounds.left <= area.right + 160 && bounds.bottom >= area.top - 160 && bounds.top <= area.bottom + 160)
        nearby.push(entry);

      return false;
    });

    // Adjacent chrome follows the same scroll frame as content, ahead of the larger content queue.
    this.refreshEntries([...nearby, ...overlapping], 'scroll');
    this.ambient.invalidate(nearby, true, true);
  }

  private refreshEntries(entries: IEntry[], reason: 'scroll' | 'sync' | 'geometry' = 'geometry'): void {
    if (reason === 'sync') this.ambient.reset(entries);

    this.ambient.invalidate(entries, true);

    for (const entry of entries) {
      entry.bounds = undefined;

      // Scroll changes viewport positions. Resize and style invalidation cover changes to local lens geometry.
      if (reason !== 'scroll') entry.geometryDirty = true;

      if (reason === 'sync') entry.immediate = true;

      if (entry.visible) this.queue.add(entry);
    }

    this.schedule();
  }

  private isLightingDecoration(node: Node): boolean {
    if (node.nodeType !== node.ELEMENT_NODE) return true;

    const element = node as Element;

    return !!element.closest('.bx-glass-decoration, .bx-glass-rim, .bx-refraction-layer, .bx-refraction-defs, .bx-refraction-cover, .bx-refraction-tick');
  }

  private find(event: Event): IEntry | undefined {
    for (const node of event.composedPath()) {
      const found = this.entries.get(node as HTMLElement);

      if (!found) continue;

      if (found.element.closest(disabledSelector)) return undefined;

      if (found.hooks.interactive()) return found;
    }

    const target = event.target as Element;
    const label = target.closest('label');
    const visual = label?.control?.matches('input[type="checkbox"], input[type="radio"]') ? label.querySelector<HTMLElement>('[data-bx-surface]') : undefined;
    const found = visual ? this.entries.get(visual) : undefined;

    if (found && !found.element.closest(disabledSelector) && !label?.control?.matches(disabledSelector) && found.hooks.interactive()) return found;

    return undefined;
  }

  private scope(element: HTMLElement): HTMLElement {
    return element.closest<HTMLElement>(`${lightBoundarySelector}, main, aside, nav`) ?? this.doc.body;
  }

  private updateEmitter(): void {
    const next = new Map<IEntry, IInteractionEmission>();
    const enabled = (entry: IEntry) =>
      entry.hooks.interactive() && !entry.element.closest(disabledSelector) && !entry.element.closest('label')?.control?.matches(disabledSelector);

    const set = (entry: IEntry, color: string) => {
      const pressed = entry === this.pressed;
      const strength = entry.hooks.emissionStrength?.() ?? 1;
      const mode = entry.hooks.emissionSpill?.() ?? 'neutral';
      const related = this.selected.has(entry) && entry.element.parentElement?.closest(relatedLightContainerSelector);
      const neutral = pressed ? 'press' : entry === this.hovered ? 'hover' : related ? 'container' : undefined;
      const tint = neutral === 'hover' || neutral === 'press' ? (entry.hooks.emissionSpillTint?.() ?? (mode === 'tinted' ? 1 : 0)) : 0;
      const tinted = pressed ? 'tintedPress' : entry === this.hovered ? 'tintedHover' : undefined;
      const spill = mode === 'tinted' ? tinted : mode === 'color' ? mode : mode === 'neutral' ? neutral : undefined;

      if (strength > 0) next.set(entry, { color, pressed, strength, tint: mode === 'neutral' || mode === 'tinted' ? tint : 0, spill });
    };

    for (const entry of [...this.selected, this.hovered, this.pressed]) {
      const color = entry && enabled(entry) ? entry.hooks.emission?.() : undefined;

      if (entry && color) set(entry, color);
    }

    const focusColor = this.focused?.hooks.focusEmission?.() ?? (this.focusedTarget?.matches(':focus-visible') ? this.focused?.hooks.emission?.() : undefined);

    if (this.focused && enabled(this.focused) && focusColor) set(this.focused, focusColor);

    const previous = this.emitting;
    const changedSources = new Map<IEntry, number>();

    this.emitting = next;

    for (const [entry, before] of previous) {
      if (next.has(entry)) continue;

      entry.hooks.emit?.(false);

      if (before.spill) changedSources.set(entry, interactionLightRadius[before.spill]);
    }

    for (const [entry, current] of next) {
      const before = previous.get(entry);

      if (!before || before.color !== current.color || before.pressed !== current.pressed || before.strength !== current.strength)
        entry.hooks.emit?.(true, current.color, current.pressed);

      if (
        (before?.spill || current.spill) &&
        (before?.spill !== current.spill ||
          before?.strength !== current.strength ||
          before?.tint !== current.tint ||
          ((current.spill === 'color' || current.tint > 0) && before?.color !== current.color))
      )
        changedSources.set(
          entry,
          Math.max(before?.spill ? interactionLightRadius[before.spill] : 0, current.spill ? interactionLightRadius[current.spill] : 0)
        );
    }

    if (!changedSources.size) return;

    const affected = [...changedSources].map(([entry, radius]) => ({
      bounds: (entry.hooks.emissionOrigin?.() ?? entry.element).getBoundingClientRect(),
      key: `hover:${entry.id}`,
      radius,
      scope: this.scope(entry.element)
    }));

    for (const entry of this.entries.values()) {
      if (!entry.visible) continue;

      const scope = this.scope(entry.element);
      const inheritedScope = this.scope(lightingOrigin(entry.element) as HTMLElement);
      const bounds = entry.bounds;

      if (
        affected.some(
          (source) =>
            entry.lastLighting?.contributions.some((light) => light.key === source.key) ||
            ((source.scope === scope || source.scope === inheritedScope) && (!bounds || this.surfaceGap(bounds, source.bounds) < source.radius))
        )
      )
        this.queue.add(entry);
    }

    this.schedule();
  }

  private updateSelected(entry: IEntry): void {
    const control = entry.element.closest('label')?.control;
    const checked = control?.matches('input[type="checkbox"]:is(:checked, :indeterminate), input[type="radio"]:checked');

    if (entry.hooks.emission?.() && (entry.element.matches(ACTIVE_SURFACE_STATE_SELECTOR) || checked)) this.selected.add(entry);
    else this.selected.delete(entry);
  }

  private refreshRoot(root: HTMLElement, measure = true): void {
    for (const entry of this.entries.values()) {
      if (!root.contains(entry.element) && !root.contains(lightingOrigin(entry.element))) continue;

      if (measure) {
        entry.bounds = undefined;
        entry.geometryDirty = true;
        entry.lastLighting = undefined;
      }

      if (entry.visible) this.queue.add(entry);
    }

    this.schedule();
  }

  private observeState(root: Node): void {
    this.stateObserver?.observe(root, {
      subtree: true,
      attributes: true,
      childList: true,
      attributeFilter: [
        'aria-pressed',
        'aria-checked',
        'checked',
        'aria-selected',
        'aria-expanded',
        'aria-haspopup',
        'aria-current',
        'disabled',
        'aria-disabled',
        'readonly',
        'aria-readonly',
        'aria-invalid',
        'data-bx-field-invalid',
        'class',
        'style',
        'hidden',
        'role',
        'data-bx-light-scope',
        'data-bx-surface',
        'data-theme',
        'data-bx-reduced-transparency',
        'data-bx-reduced-motion',
        'src',
        'srcset',
        'width',
        'height'
      ]
    });
  }

  private connect(): void {
    if (this.connected) return;

    this.connected = true;
    this.observeState(this.doc.documentElement);
    this.doc.addEventListener('pointerdown', this.down, { passive: true, capture: true });
    this.doc.addEventListener('pointerover', this.over, { passive: true });
    this.doc.addEventListener('pointerout', this.out, { passive: true });
    this.doc.addEventListener('focusin', this.focus);
    this.doc.addEventListener('focusout', this.unfocus);
    this.doc.addEventListener('keydown', this.keydown, true);
    this.view.addEventListener('keyup', this.keyup, true);
    this.doc.addEventListener('change', this.change);
    this.view.addEventListener('pointerup', this.up, { passive: true, capture: true });
    this.view.addEventListener('pointercancel', this.up, { passive: true, capture: true });
    this.doc.addEventListener('pointerleave', this.leave, { passive: true });
    this.view.addEventListener('blur', this.blur);
    this.view.addEventListener('resize', this.refresh, { passive: true });
    this.doc.addEventListener('scroll', this.scroll, { passive: true, capture: true });
    this.doc.addEventListener('load', this.assetLoad, true);
    this.doc.addEventListener('loadeddata', this.assetLoad, true);
    this.doc.addEventListener('play', this.assetLoad, true);
    this.doc.addEventListener('pause', this.assetLoad, true);
    this.doc.addEventListener('seeked', this.assetLoad, true);
    this.doc.addEventListener('visibilitychange', this.visibilityChange);
    this.doc.addEventListener(configurationEvent, this.sync);
    this.motion.addEventListener('change', this.sync);
    this.transparency.addEventListener('change', this.sync);
    this.contrast.addEventListener('change', this.sync);
  }

  private disconnectIfEmpty(): void {
    if (this.entries.size || this.scenes.size) return;

    this.ambient.destroy();
    this.stopFrame?.();
    this.stopFrame = undefined;
    this.queue.clear();
    this.observer?.disconnect();
    this.connected = false;
    this.stateObserver?.disconnect();
    this.selected.clear();
    this.doc.removeEventListener('pointerdown', this.down, true);
    this.doc.removeEventListener('pointerover', this.over);
    this.doc.removeEventListener('pointerout', this.out);
    this.doc.removeEventListener('focusin', this.focus);
    this.doc.removeEventListener('focusout', this.unfocus);
    this.doc.removeEventListener('keydown', this.keydown, true);
    this.view.removeEventListener('keyup', this.keyup, true);
    this.doc.removeEventListener('change', this.change);
    this.view.removeEventListener('pointerup', this.up, true);
    this.view.removeEventListener('pointercancel', this.up, true);
    this.doc.removeEventListener('pointerleave', this.leave);
    this.view.removeEventListener('blur', this.blur);
    this.view.removeEventListener('resize', this.refresh);
    this.doc.removeEventListener('scroll', this.scroll, true);
    this.doc.removeEventListener('load', this.assetLoad, true);
    this.doc.removeEventListener('loadeddata', this.assetLoad, true);
    this.doc.removeEventListener('play', this.assetLoad, true);
    this.doc.removeEventListener('pause', this.assetLoad, true);
    this.doc.removeEventListener('seeked', this.assetLoad, true);
    this.doc.removeEventListener('visibilitychange', this.visibilityChange);
    this.doc.removeEventListener(configurationEvent, this.sync);
    this.motion.removeEventListener('change', this.sync);
    this.transparency.removeEventListener('change', this.sync);
    this.contrast.removeEventListener('change', this.sync);
  }

  private schedule(): void {
    if (this.stopFrame || !this.queue.size) return;

    this.stopFrame = subscribeFrame(() => {
      this.projections.clear();

      const batch = Array.from(this.queue).slice(0, 24);

      // Optical geometry follows layout/style invalidation, not animated light
      // positions. Reconcile it before any lighting writes can force style reads.
      for (const entry of batch) {
        if (!entry.geometryDirty || !entry.visible || !entry.element.isConnected) continue;

        entry.hooks.refreshGeometry?.();
        entry.geometryDirty = false;
      }

      const visibility = lightingVisibility(this.doc, this.view);
      const activeLights = [...this.emitting].flatMap(([emitter, emission]) => {
        const { color, spill, strength, tint } = emission;

        if (!spill) return [];

        const origin = emitter.hooks.emissionOrigin?.() ?? emitter.element;
        const bounds = origin.getBoundingClientRect();
        const container = spill === 'container' ? emitter.element.parentElement?.closest(relatedLightContainerSelector) : undefined;

        if ((spill === 'container' && !container) || emitter.element.closest(disabledSelector)) return [];

        const sourceColor = spill === 'color' || tint > 0 ? (emitter.hooks.resolveEmission?.(color) ?? color) : 'white';
        const light = {
          key: `hover:${emitter.id}`,
          bounds,
          source: origin,
          excludeSource: true,
          x: bounds.x + bounds.width / 2,
          y: bounds.y + bounds.height / 2,
          z: 16,
          color: tint > 0 ? `color-mix(in srgb, ${sourceColor} ${tint * 100}%, white)` : sourceColor,
          intensity: interactionLightIntensity[spill] * strength * (1 + tint * 1.4),
          radius: interactionLightRadius[spill],
          spread: interactionLightRadius[spill],
          checkPath: true
        } satisfies IPointLight;

        return [{ emitter, light, container }];
      });

      const sceneData = new Map<ISceneEntry, { lights: IPointLight[]; reflections: IReflection[] }>();

      const projections = batch
        .filter((entry) => {
          if (!entry.visible || !entry.element.isConnected || (entry.resuming && this.ambient.isPending(entry))) return false;

          const bounds = (entry.bounds ??= entry.element.getBoundingClientRect());
          const visible = bounds.bottom > 0 && bounds.right > 0 && bounds.top < this.view.innerHeight && bounds.left < this.view.innerWidth;

          if (!visible) entry.resuming = true;

          return visible;
        })
        .map((entry) => {
          const bounds = (entry.bounds ??= entry.element.getBoundingClientRect());

          const origin = lightingOrigin(entry.element) as HTMLElement;
          const nearest = this.nearestScene(entry.element, origin);

          if (nearest && !sceneData.has(nearest)) {
            const scene = nearest;

            sceneData.set(scene, {
              lights: (scene.options.lights ?? []).map((light, index) => this.lightPoint(light, `${scene.id}:${index}`)),
              reflections: (scene.options.reflectors ?? []).slice(0, 4).map((reflection) => this.reflectionPoint(reflection))
            });
          }

          const data = nearest ? sceneData.get(nearest) : undefined;
          const sceneRoot = nearest?.root ?? entry.element;

          // Boundary resolution reads ancestor styles. Only resolve it for sources that actually enter the projection.
          const candidates = (data?.lights ?? []).filter((light) => {
            const sourceBoundary = visibility.boundary(light.source ?? sceneRoot);

            return sourceBoundary === visibility.boundary(entry.element) || sourceBoundary === visibility.boundary(origin);
          });
          const lights = this.selectSceneLights(entry, candidates, visibility);

          for (const { emitter, light, container } of activeLights) {
            if (Math.hypot(this.surfaceGap(bounds, light.bounds), light.z) >= light.radius) continue;

            const target = visibility.boundary(emitter.element) === visibility.boundary(entry.element) ? entry.element : origin;

            if (
              (!container || entry.element === container) &&
              this.scope(emitter.element) === this.scope(target) &&
              visibility.layer(emitter.element) === visibility.layer(target) &&
              !emitter.element.contains(entry.element) &&
              (!entry.element.contains(emitter.element) || entry.element.matches(relatedLightContainerSelector))
            )
              lights.push(light);
          }

          lights.push(...this.ambient.lights(entry));

          const reflections = (data?.reflections ?? []).filter((reflection) => {
            const sourceBoundary = visibility.boundary(reflection.source);

            return sourceBoundary === visibility.boundary(entry.element) || sourceBoundary === visibility.boundary(origin);
          });
          const lighting = this.project(entry, lights, reflections, visibility);

          lighting.immediate = entry.resuming || !entry.painted || !!entry.immediate;
          entry.resuming = false;
          entry.immediate = false;

          return [entry, lighting] as const;
        });

      for (const entry of batch) this.queue.delete(entry);

      for (const [entry, lighting] of projections) {
        if (this.sameLighting(entry.lastLighting, lighting)) continue;

        entry.lastLighting = lighting;
        entry.painted = true;

        const before = entry.element.getAttribute('style');

        entry.hooks.light(lighting);

        const after = entry.element.getAttribute('style');

        if (before !== after) this.renderedStyles.set(entry.element, after);
      }

      if (!this.queue.size) this.stopFrame = undefined;

      return this.queue.size > 0;
    });
  }

  private sameLighting(previous: ILighting | undefined, next: ILighting): boolean {
    if (
      !previous ||
      previous.x !== next.x ||
      previous.y !== next.y ||
      previous.color !== next.color ||
      previous.strength !== next.strength ||
      previous.rim !== next.rim ||
      previous.reflection !== next.reflection ||
      previous.reflectionStrength !== next.reflectionStrength ||
      previous.reflectionX !== next.reflectionX ||
      previous.reflectionY !== next.reflectionY ||
      previous.contributions.length !== next.contributions.length
    )
      return false;

    return previous.contributions.every((light, index) => {
      const other = next.contributions[index];

      return (
        light.line?.startX === other.line?.startX &&
        light.line?.startY === other.line?.startY &&
        light.line?.endX === other.line?.endX &&
        light.line?.endY === other.line?.endY &&
        light.key === other.key &&
        light.x === other.x &&
        light.y === other.y &&
        light.rimX === other.rimX &&
        light.rimY === other.rimY &&
        light.color === other.color &&
        light.strength === other.strength &&
        light.edgeStrength === other.edgeStrength &&
        light.ambient === other.ambient &&
        light.spread === other.spread &&
        light.radius === other.radius
      );
    });
  }

  private surfaceGap(first: DOMRect, second: DOMRect): number {
    const x = Math.max(0, first.left - second.right, second.left - first.right);
    const y = Math.max(0, first.top - second.bottom, second.top - first.bottom);

    return Math.hypot(x, y);
  }

  private lightPoint(light: IGlassLight, key: string): IPointLight {
    const rect = light.element?.getBoundingClientRect();
    const radius = finiteClamp(light.radius, 1, 4000, 640);

    if (light.element) {
      if (!this.lightIds.has(light.element)) this.lightIds.set(light.element, this.nextId++);

      key = `scene:${this.lightIds.get(light.element)}`;
    }

    return {
      key,
      bounds: rect && light.edge ? new DOMRect(rect.left, light.edge === 'bottom' ? rect.bottom : rect.top + rect.height / 2, rect.width, 0) : undefined,
      distributed: light.edge === 'horizontal',
      source: light.element,
      excludeSource: light.excludeSource,
      excludeElement: light.excludeElement,
      x: rect ? rect.left + rect.width * finiteClamp(light.offsetX, 0, 1, 0.5) : finiteClamp(light.x, -1e6, 1e6, this.view.innerWidth * 0.25),
      y: rect ? rect.top + rect.height * finiteClamp(light.offsetY, 0, 1, 0.5) : finiteClamp(light.y, -1e6, 1e6, 0),
      z: finiteClamp(light.z, 1, 4000, 180),
      color: light.color ?? 'var(--bx-text-inverse, Canvas)',
      intensity: finiteClamp(light.intensity, 0, 4, 1),
      radius
    };
  }

  private reflectionPoint(reflector: IGlassReflector): IReflection {
    const rect = reflector.element.getBoundingClientRect();

    return {
      source: reflector.element,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      depth: finiteClamp(reflector.depth, -2000, 2000, 80),
      color: reflector.color ?? this.view.getComputedStyle(reflector.element).backgroundColor,
      intensity: finiteClamp(reflector.intensity, 0, 1, 0.28),
      radius: Math.max(rect.width, rect.height, 160)
    };
  }

  private nearestScene(element: HTMLElement, origin: HTMLElement): ISceneEntry | undefined {
    for (const target of [element, origin]) {
      let nearest: ISceneEntry | undefined;

      for (const candidate of this.scenes) {
        if (target === element && origin !== element && candidate.root.contains(origin)) continue;

        if (candidate.root.contains(target) && (!nearest || nearest.root.contains(candidate.root))) nearest = candidate;
      }

      if (nearest) return nearest;
    }

    return undefined;
  }

  private visibleProjection(entry: IEntry, light: IPointLight, visibility: ReturnType<typeof lightingVisibility>): ILightProjection {
    const cacheKey = `${entry.id}:${light.key}`;
    const cached = this.projections.get(cacheKey);

    if (cached) return cached;

    const bounds = (entry.bounds ??= entry.element.getBoundingClientRect());
    const projection = projectLight(entry.element, bounds, light, visibility.style);

    if (light.ambient || (projection.weight <= 0.001 && projection.edgeWeight <= 0.01)) return this.rememberProjection(cacheKey, projection);

    if (light.source) {
      const source = light.source.closest<HTMLElement>('[data-bx-surface]') ?? light.source;
      const sourceBounds = light.checkPath && source === light.source && light.bounds ? light.bounds : source.getBoundingClientRect();

      if (!visibility.exposed(source, projection.x, projection.y, sourceBounds))
        return this.rememberProjection(cacheKey, { ...projection, weight: 0, edgeWeight: 0 });
    }

    const target = entry.hooks.hitTarget ?? entry.element;

    const insideX = projection.edgeX + (bounds.left + bounds.width / 2 - projection.edgeX) * 0.06;
    const insideY = projection.edgeY + (bounds.top + bounds.height / 2 - projection.edgeY) * 0.06;
    const interior = projection.weight > 0.001 && visibility.pointExposed(target, projection.x, projection.y, bounds);

    const edge =
      projection.edgeWeight > 0.01 &&
      (visibility.pointExposed(target, projection.edgeX, projection.edgeY, bounds) ||
        visibility.pointExposed(target, insideX, insideY, bounds) ||
        this.edgeProbes(projection, bounds).some((point) => visibility.pointExposed(target, point.x, point.y, bounds)));
    const gap = Math.hypot(projection.x - projection.edgeX, projection.y - projection.edgeY);
    const crossesGap =
      light.bounds &&
      (light.bounds.right <= bounds.left || light.bounds.left >= bounds.right || light.bounds.bottom <= bounds.top || light.bounds.top >= bounds.bottom);
    const transmission =
      (edge || interior) && light.checkPath && light.source && crossesGap && gap >= 4
        ? visibility.pathTransmission(light.source, target, (projection.x + projection.edgeX) / 2, (projection.y + projection.edgeY) / 2)
        : 1;

    return this.rememberProjection(cacheKey, {
      ...projection,
      weight: interior ? projection.weight * transmission : 0,
      edgeWeight: edge ? projection.edgeWeight * transmission : 0
    });
  }

  private edgeProbes(projection: ILightProjection, bounds: DOMRect): { x: number; y: number }[] {
    const cx = bounds.left + bounds.width / 2;
    const cy = bounds.top + bounds.height / 2;
    const horizontal = Math.abs(projection.edgeY - cy) / Math.max(1, bounds.height) >= Math.abs(projection.edgeX - cx) / Math.max(1, bounds.width);
    const stepX = bounds.width * 0.12;
    const stepY = bounds.height * 0.12;

    return horizontal
      ? [
          { x: projection.edgeX + stepX, y: projection.edgeY },
          { x: projection.edgeX - stepX, y: projection.edgeY }
        ]
      : [
          { x: projection.edgeX, y: projection.edgeY + stepY },
          { x: projection.edgeX, y: projection.edgeY - stepY }
        ];
  }

  private rememberProjection(key: string, projection: ILightProjection): ILightProjection {
    this.projections.set(key, projection);

    return projection;
  }

  private selectSceneLights(entry: IEntry, lights: IPointLight[], visibility: ReturnType<typeof lightingVisibility>): IPointLight[] {
    return lights
      .filter((light) => !(light.excludeSource && light.source === entry.element) && light.excludeElement !== entry.element)
      .map((light) => ({ light, projection: this.visibleProjection(entry, light, visibility) }))
      .filter(({ projection }) => projection.edgeWeight > 0.01 || projection.weight > 0.001)
      .sort((a, b) => Math.max(b.projection.weight, b.projection.edgeWeight) - Math.max(a.projection.weight, a.projection.edgeWeight))
      .slice(0, 4)
      .map(({ light }) => light);
  }

  private project(entry: IEntry, lights: IPointLight[], reflectors: IReflection[], visibility: ReturnType<typeof lightingVisibility>): ILighting {
    const b = (entry.bounds ??= entry.element.getBoundingClientRect());
    const size = Math.max(b.width, b.height);
    const cx = b.left + b.width / 2,
      cy = b.top + b.height / 2;

    let x = 25,
      y = 0,
      color = 'white';

    const strength = 0.04;

    let strongest = 0,
      weightedX = 0,
      weightedY = 0,
      totalWeight = 0;

    const contributions: ILightContribution[] = [];
    const totals = { ambient: { edge: 0, face: 0 }, scene: { edge: 0, face: 0 }, line: { edge: 0, face: 0 } };

    for (const light of lights) {
      if ((light.excludeSource && light.source === entry.element) || light.excludeElement === entry.element) continue;

      const projection = this.visibleProjection(entry, light, visibility);
      const { weight, edgeWeight } = projection;

      const localX = projection.localX ?? 50;
      const localY = projection.localY ?? 50;

      // Preserve the low-energy tail of environmental light as sources approach and recede.
      if (light.ambient ? Math.max(edgeWeight, weight) <= 0.000001 : edgeWeight <= 0.01 && weight <= 0.001) continue;

      const edgeStrength = edgeWeight * 0.54;
      const faceStrength = light.ambient ? edgeStrength * 0.34 : weight * 0.29;
      const total = light.ambient ? totals.ambient : light.distributed ? totals.line : totals.scene;

      total.edge += edgeStrength;
      total.face += faceStrength;
      contributions.push({
        key: light.key,
        x: localX,
        y: localY,
        rimX: projection.rimX,
        rimY: projection.rimY,
        color: light.color,
        strength: faceStrength,
        edgeStrength,
        ambient: light.ambient,
        distributed: light.distributed,
        line: projection.line,
        spread: light.spread === undefined || size > 48 ? light.spread : Math.min(light.spread, Math.max(12, size * 0.8)),
        radius: light.radius
      });

      if (!light.ambient) {
        weightedX += localX * weight;
        weightedY += localY * weight;
        totalWeight += weight;

        if (weight > strongest) {
          strongest = weight;
          color = light.color;
        }
      }
    }

    if (totalWeight > 0.001) {
      x = weightedX / totalWeight;
      y = weightedY / totalWeight;
    }

    const rims: string[] = [];

    for (const contribution of contributions) {
      const kind = contribution.ambient ? 'ambient' : contribution.distributed ? 'line' : 'scene';
      const total = totals[kind];
      const budget = receivedLightBudget[kind];

      contribution.edgeStrength *= Math.min(1, budget.edge / Math.max(budget.edge, total.edge));
      contribution.strength *= Math.min(1, budget.face / Math.max(budget.face, total.face));

      if (contribution.edgeStrength > 0)
        rims.push(
          `radial-gradient(${contribution.spread ? `circle ${contribution.spread}px` : 'ellipse farthest-side'} at ${(contribution.rimX ?? contribution.x).toFixed(2)}% ${(contribution.rimY ?? contribution.y).toFixed(2)}%, color-mix(in srgb, ${contribution.color} ${(contribution.edgeStrength * 100).toFixed(2)}%, transparent), transparent 75%)`
        );
    }

    let reflectionStrength = 0,
      reflection = 'transparent',
      reflectionX = 50,
      reflectionY = 50;

    for (const reflector of reflectors) {
      if (!visibility.exposed(entry.hooks.hitTarget ?? entry.element, reflector.x, reflector.y, b)) continue;

      const distance = Math.hypot(reflector.x - cx, reflector.y - cy, reflector.depth);
      const weight = reflector.intensity * Math.max(0, 1 - distance / (reflector.radius * 2));

      if (weight > reflectionStrength) {
        reflectionStrength = weight;
        reflection = reflector.color;

        const direction = reflector.depth < 0 ? 1 : -1;
        const perspective = Math.max(80, Math.abs(reflector.depth) + reflector.radius * 0.5);

        reflectionX = Math.max(0, Math.min(100, 50 + ((reflector.x - cx) / perspective) * 45 * direction));
        reflectionY = Math.max(0, Math.min(100, 50 + ((reflector.y - cy) / perspective) * 45 * direction));
      }
    }

    return { x, y, strength, color, rim: rims.join(', ') || 'none', contributions, reflection, reflectionStrength, reflectionX, reflectionY };
  }

  //#endregion
}
