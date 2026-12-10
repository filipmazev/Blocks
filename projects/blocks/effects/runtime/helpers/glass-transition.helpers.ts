import type { IGlassTransition, IGlassTransitionOptions, MotionResult } from '@effects/runtime/types/runtime.types';

import { configurationEvent } from '@effects/runtime/constants/appearance-configuration.constants';
import { MOTION_PRESETS } from '@effects/runtime/constants/motion.constants';

import { inheritedAttribute } from './appearance-configuration.helpers';
import { finiteClamp, rememberStyles } from './dom.helpers';
import { refreshGlassLighting } from './scene.helpers';
import { createSpringMotion, paintMotionStyles } from './spring-motion.helpers';

/**
 * Materialize a positioned overlay while preserving its collision-aware position and live backdrop.
 * @param origin - Opening element providing the transition interaction context.
 * @param target - Already positioned overlay element whose material is animated.
 * @param options - Optional motion preference, scale, pivot anchor, and paint callback. Defaults to inherited preferences and a centered edge pivot.
 */
export function createGlassTransition(origin: HTMLElement, target: HTMLElement, options: IGlassTransitionOptions = {}): IGlassTransition {
  const doc = target.ownerDocument;
  const view = doc.defaultView;

  if (!view) throw new Error('Glass transitions must be mounted in a browser document.');

  if (origin.ownerDocument !== doc) throw new Error('Glass transition endpoints must share a document.');

  const skin = target.matches('[data-bx-surface]') ? target : (target.querySelector<HTMLElement>('[data-bx-surface]') ?? target);
  const restoreVisibility = rememberStyles(target, ['visibility']);
  const restoreSkin = rememberStyles(skin, ['opacity', 'scale', 'transform-origin']);
  const restoreCompositing = rememberStyles(skin, ['will-change']);
  const style = view.getComputedStyle(skin);
  const compositing = style.willChange;
  const opacity = Number(style.opacity);
  const backdropFilter = style.getPropertyValue('backdrop-filter') || style.getPropertyValue('-webkit-backdrop-filter');
  const preserveBackdrop = skin.hasAttribute('data-bx-surface') || (backdropFilter !== '' && backdropFilter !== 'none');
  const anchor = options.anchor;
  const defaultScale = anchor && preserveBackdrop ? Math.max(0.94, 1 - 16 / Math.max(skin.offsetWidth, skin.offsetHeight, 1)) : 0.985;
  const scale = finiteClamp(options.scale, 0.9, 1, defaultScale);
  const preference = view.matchMedia('(prefers-reduced-motion: reduce)');

  let above = !anchor && target.getBoundingClientRect().bottom <= origin.getBoundingClientRect().top;
  let pivot: readonly [number, number] = [0.5, 0];
  let paintedPivot = pivot;
  let paintedScale = 1;
  let disposed = false;
  let active = false;
  let destination = 0;
  let renderedOpacity = 0;
  let resolvePending: ((result: MotionResult) => void) | undefined;

  // Keep the same compositing layer through settling. Opacity would isolate nested lenses from the page backdrop.
  const animatedProperty = preserveBackdrop ? 'transform' : 'opacity';

  skin.style.willChange = compositing === 'auto' ? animatedProperty : `${compositing}, ${animatedProperty}`;

  const reduced = (): boolean => {
    const inherited = inheritedAttribute(origin, 'data-bx-reduced-motion');

    return options.reducedMotion ?? (inherited === null ? preference.matches : inherited === 'true');
  };

  function refreshOrigin(): void {
    if (!anchor) {
      above = target.getBoundingClientRect().bottom <= origin.getBoundingClientRect().top;

      return;
    }

    const rect = skin.getBoundingClientRect();
    // Recover the positioned bounds so a placement flip can update the pivot during an animation.
    const width = rect.width / paintedScale;
    const height = rect.height / paintedScale;
    const left = rect.left - (width - rect.width) * paintedPivot[0];
    const top = rect.top - (height - rect.height) * paintedPivot[1];

    let x: number;
    let y: number;

    if (anchor === 'trigger') {
      const source = origin.getBoundingClientRect();

      x = source.left + source.width / 2;
      y = source.top + source.height / 2;
    } else {
      [x, y] = anchor;
    }

    pivot = [finiteClamp((x - left) / width, 0, 1, 0.5), finiteClamp((y - top) / height, 0, 1, 0)];
  }

  const motion = createSpringMotion(
    [0],
    ([position], [velocity]) => {
      if (!active) return;

      const progress = Math.max(0, Math.min(1, position));

      renderedOpacity = destination === 1 ? Math.max(renderedOpacity, progress) : Math.min(renderedOpacity, progress);
      // Crossing native scale changes the sampling grid of SVG backdrops and nested lenses.
      paintedScale = scale + (1 - scale) * (preserveBackdrop || anchor ? progress : position);
      paintedPivot = pivot;
      paintMotionStyles(skin, {
        ...(preserveBackdrop ? {} : { opacity: String(renderedOpacity * opacity) }),
        scale: String(paintedScale),
        'transform-origin': anchor ? `${pivot[0] * 100}% ${pivot[1] * 100}%` : above ? 'center bottom' : 'center top'
      });
      options.onUpdate?.();

      const settled = position === destination && velocity === 0;
      const entranceComplete = preserveBackdrop && destination === 1 && progress >= 0.995;
      const exitComplete = preserveBackdrop && destination === 0 && progress <= 0.1 && velocity <= 0;

      if (!active || (!settled && !entranceComplete && !exitComplete)) return;

      active = false;

      if (!settled) motion.track([destination]);

      restoreSkin();
      restoreVisibility();
      paintedScale = 1;

      if (destination === 0) target.style.visibility = 'hidden';

      refreshGlassLighting(skin);

      const resolve = resolvePending;

      resolvePending = undefined;
      resolve?.('finished');
    },
    MOTION_PRESETS.snappy
  );

  function move(open: boolean): Promise<MotionResult> {
    if (disposed) return Promise.resolve('cancelled');

    const snap = reduced();

    resolvePending?.('cancelled');
    destination = open ? 1 : 0;
    active = true;
    restoreVisibility();

    if (anchor && !snap) refreshOrigin();

    const finished = new Promise<MotionResult>((resolve) => {
      resolvePending = resolve;
    });

    motion.retarget([destination], snap);

    return finished;
  }

  const onPreference = (): void => {
    if (active && reduced()) motion.retarget([destination], true);
  };

  preference.addEventListener('change', onPreference);
  doc.addEventListener(configurationEvent, onPreference);

  return {
    enter: () => move(true),
    exit: () => move(false),
    refresh() {
      if (!disposed && (!anchor || active)) refreshOrigin();
    },
    destroy() {
      if (disposed) return;

      disposed = true;
      active = false;
      motion.destroy();
      resolvePending?.('cancelled');
      resolvePending = undefined;
      preference.removeEventListener('change', onPreference);
      doc.removeEventListener(configurationEvent, onPreference);
      restoreSkin();
      restoreCompositing();
      restoreVisibility();
    }
  };
}
