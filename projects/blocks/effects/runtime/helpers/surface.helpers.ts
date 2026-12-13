import type { GlassinessMode } from '@effects/runtime/types/refraction.types';
import type { IGlassSurface, ISurfaceOptions } from '@effects/runtime/types/runtime.types';
import type { SurfaceLayer } from '@effects/runtime/types/surface-layer.types';

import { RefractiveSurface } from '@effects/runtime/classes/refractive-surface';
import { Spring } from '@effects/runtime/classes/spring';
import { diffuseSamplesPerEdge } from '@effects/runtime/constants/ambient.constants';
import { MOTION_PRESETS } from '@effects/runtime/constants/motion.constants';
import { receivedLightBudget } from '@effects/runtime/constants/scene.constants';
import { emissionPainters, mounted } from '@effects/runtime/constants/surface.constants';

import type { ILightContribution, ILighting } from './scene.helpers';

import { inheritedAttribute } from './appearance-configuration.helpers';
import { finiteClamp, rememberAttributes, rememberStyles } from './dom.helpers';
import { subscribeFrame } from './frame-scheduler.helpers';
import { lightColorEnergy } from './light-color.helpers';
import { hasGlassAncestor, hasRefractionGeometry, supportsRefraction } from './refraction.helpers';
import { refreshGlassLighting, registerSurface } from './scene.helpers';
import { isFieldSurface, isSurfaceInteractionBlocked } from './surface-interaction.helpers';
import { rememberRenderedSurfaceStyles } from './surface-style.helpers';

/** Structural surfaces receive light; controls and actionable surfaces also emit it. */
function isActionSurface(element: HTMLElement): boolean {
  if (
    element.matches(
      'button, bx-button, [bx-button], a[href], summary, input:not([type="hidden"]), select, textarea, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="menuitem"], [role="combobox"], [role="textbox"], [role="searchbox"], [role="slider"], [role="spinbutton"], [onclick]'
    ) ||
    typeof element.onclick === 'function'
  )
    return true;

  if (element.closest('label')?.control) return true;

  if (!element.closest('bx-form-field')) return false;

  const controls = element.querySelectorAll('input:not([type="hidden"]), select, textarea');

  return controls.length === 1 && controls[0].closest('[data-bx-surface]') === element;
}

/**
 * Enhance a native DOM element. Omitted options inherit configureAppearance() and Blocks theme tokens.
 *
 * @param element - Native host that receives decorative material state.
 * @param initial - Initial surface configuration; omitted settings inherit the appearance context. Defaults to `{}`.
 */
export function mountSurface(element: HTMLElement, initial: ISurfaceOptions = {}): IGlassSurface {
  if (mounted.has(element)) throw new Error('A glass surface is already mounted on this element.');

  const doc = element.ownerDocument;
  const view = doc.defaultView;

  if (!view) throw new Error('Glass surfaces must be mounted in a browser document.');

  const ownProperties = [
    'position',
    '--bx-glass-press',
    '--bx-translucency',
    '--bx-glass-lit-edge',
    '--bx-glass-lit-edge-top',
    '--bx-glass-lit-edge-right',
    '--bx-glass-lit-edge-bottom',
    '--bx-glass-lit-edge-left'
  ];
  const restoreStyles = rememberStyles(element, ownProperties);
  const attributes = [
    'data-bx-surface',
    'data-bx-material',
    'data-bx-reduced-transparency',
    'data-bx-reduced-motion',
    'data-bx-glass-renderer',
    'data-bx-refraction',
    'data-bx-surface-interactive'
  ];
  const originalAttributes = new Map(attributes.map((name) => [name, element.getAttribute(name)]));
  const restoreAttributes = rememberAttributes(element, attributes);
  const originals = new Map(
    ownProperties.map((property) => [
      property,
      {
        value: element.style.getPropertyValue(property),
        priority: element.style.getPropertyPriority(property)
      }
    ])
  );

  const decoration = doc.createElement('span');

  decoration.className = 'bx-glass-decoration';
  decoration.setAttribute('aria-hidden', 'true');

  const light = doc.createElement('span');

  light.className = 'bx-glass-light';

  const rim = doc.createElement('span');

  rim.className = 'bx-glass-rim';
  rim.setAttribute('aria-hidden', 'true');
  element.append(rim);

  const environment = doc.createElement('span');

  environment.className = 'bx-glass-contribution bx-glass-environment';
  rim.append(environment);

  let environmentImage = 'none';
  let environmentFaceImage = 'none';

  const environmentLayers = new Map<number, string>();
  const environmentColors = new Map<number, string>();
  const environmentFaceColors = new Map<number, string>();
  const environmentFaceLayers = new Map<number, string>();
  const diffuseEdges = new Map<number, HTMLElement>();

  const ambient = doc.createElement('span');

  ambient.className = 'bx-glass-ambient';

  const compression = doc.createElement('span');

  compression.className = 'bx-glass-pressure';
  decoration.append(light);
  element.append(decoration);
  decoration.append(ambient, compression);

  const motion = view.matchMedia('(prefers-reduced-motion: reduce)');
  const transparency = view.matchMedia('(prefers-reduced-transparency: reduce)');

  let options = { ...initial };
  let disposed = false;
  let unsubscribe: (() => void) | undefined;
  let reducedMotion = false;
  let unifiedLighting = false;
  let diffuseEnvironment = false;
  let paintedPressure: string | undefined;
  let refraction: RefractiveSurface | undefined;
  let visible = typeof view.IntersectionObserver !== 'function';
  let awaitingOptics = false;

  const interactive = () => (options.interactive ?? isActionSurface(element)) && !isSurfaceInteractionBlocked(element);

  let emitting = false;
  let emittingPressed = false;
  let emittingColor: string | undefined;
  let emissionTarget: HTMLElement | undefined;
  let sourceColor: string | undefined;

  const layers = new Map<string, SurfaceLayer>();

  const removeLayer = (key: string, layer: SurfaceLayer) => {
    layer.animations.forEach((animation) => animation.cancel());
    layer.edge.remove();
    layer.glow.remove();
    layers.delete(key);
  };

  const fadeLayer = (key: string, layer: SurfaceLayer, visible: boolean, initialOpacity?: string) => {
    const opacity = initialOpacity ?? view.getComputedStyle(layer.edge).opacity;

    layer.animations.forEach((animation) => animation.cancel());
    layer.leaving = !visible;

    for (const node of [layer.edge, layer.glow]) node.style.opacity = visible ? '1' : '0';

    if (reducedMotion) {
      if (!visible) removeLayer(key, layer);

      return;
    }

    layer.animations = [layer.edge, layer.glow].map((node) => node.animate([{ opacity }, { opacity: visible ? 1 : 0 }], { duration: 200, easing: 'ease-out' }));
    void Promise.all(layer.animations.map((animation) => animation.finished))
      .then(() => {
        if (layer.leaving && layers.get(key) === layer) removeLayer(key, layer);
      })
      .catch(() => {
        /* Interrupted fades continue from their rendered opacity. */
      });
  };

  const setLayer = (value: ILightContribution) => {
    let layer = layers.get(value.key);

    const fresh = !layer;

    if (!layer) {
      const edge = doc.createElement('span'),
        glow = doc.createElement('span');

      edge.className = glow.className = 'bx-glass-contribution';
      edge.dataset['bxLightSource'] = glow.dataset['bxLightSource'] = value.key;
      edge.style.opacity = glow.style.opacity = '0';
      rim.append(edge);
      ambient.append(glow);
      layer = { edge, glow, animations: [], leaving: false };
      layers.set(value.key, layer);
    }

    const at = `${value.x.toFixed(2)}% ${value.y.toFixed(2)}%`;
    const rimAt = `${(value.rimX ?? value.x).toFixed(2)}% ${(value.rimY ?? value.y).toFixed(2)}%`;

    const edgeColor = `color-mix(in srgb, ${value.color} ${(value.edgeStrength * 100).toFixed(2)}%, transparent)`;

    const local = value.key === 'emitter';
    const edgeShape = local ? 'ellipse 42% 65%' : value.spread ? `circle ${value.spread}px` : 'ellipse farthest-side';
    const bodySize = Math.max(28, Math.min(150, (value.spread ?? value.radius ?? 160) * 0.75));
    const bodyShape = local ? 'ellipse 72% 115%' : `circle ${bodySize.toFixed(0)}px`;
    const bodyColor = `color-mix(in srgb, ${value.color} ${(value.strength * 100).toFixed(2)}%, transparent)`;

    if (value.line) {
      const { startX, startY, endX, endY } = value.line;
      const length = Math.hypot(endX - startX, endY - startY);
      const angle = Math.atan2(endY - startY, endX - startX);

      for (const [node, color] of [
        [layer.edge, edgeColor],
        [layer.glow, bodyColor]
      ] as const) {
        node.style.inset = 'auto';
        node.style.left = `${startX - bodySize}px`;
        node.style.top = `${startY - bodySize}px`;
        node.style.width = `${length + bodySize * 2}px`;
        node.style.height = `${bodySize * 2}px`;
        node.style.borderRadius = '0';
        node.style.transformOrigin = `${bodySize}px ${bodySize}px`;
        node.style.transform = `rotate(${angle}rad)`;
        node.style.backgroundImage = `linear-gradient(to bottom, transparent, ${color} 50%, transparent)`;
        node.style.maskImage = `linear-gradient(to right, transparent, black ${bodySize}px, black calc(100% - ${bodySize}px), transparent)`;
      }
    } else {
      for (const node of [layer.edge, layer.glow]) {
        for (const property of ['inset', 'left', 'top', 'width', 'height', 'border-radius', 'transform-origin', 'transform', 'mask-image'])
          node.style.removeProperty(property);
      }

      layer.edge.style.backgroundImage = `radial-gradient(${edgeShape} at ${rimAt}, ${edgeColor}, transparent 75%)`;
      layer.glow.style.backgroundImage = `radial-gradient(${bodyShape} at ${at}, ${bodyColor}, transparent)`;
    }

    if (fresh || layer.leaving) fadeLayer(value.key, layer, true, fresh ? '0' : undefined);

    if (layers.size > 8)
      for (const [key, old] of layers) {
        if (old.leaving) removeLayer(key, old);

        if (layers.size <= 8) break;
      }
  };

  const emissionColor = () =>
    options.emission === false
      ? undefined
      : (options.emission ??
        options.focusEmission ??
        (element.closest('[data-bx-field-invalid="true"]') || element.matches('[aria-invalid="true"]') ? 'var(--bx-text-danger)' : 'var(--bx-primary)'));

  const emissionStrength = (): number => finiteClamp(options.emissionStrength, 0, 2, 1);
  const resolveEmission = (color: string): string => {
    // Reuse the rim as a color probe so currentColor and scoped theme variables resolve on the emitting surface.
    if (sourceColor !== color) {
      rim.style.color = color;
      sourceColor = color;
    }

    return view.getComputedStyle(rim).color;
  };

  const paintEmission = (active: boolean, color: string | undefined, strength: number, pressed = false): void => {
    const energy = active && color ? strength * lightColorEnergy(color) : 0;

    if (color && energy > 0) {
      setLayer({
        key: 'emitter',
        color,
        x: 50,
        y: 0,
        strength: Math.min(0.072, (pressed ? 0.055 : 0.038) * energy),
        edgeStrength: Math.min(0.32, (pressed ? 0.25 : 0.19) * energy)
      });
    } else {
      const layer = layers.get('emitter');

      if (layer && !layer.leaving) fadeLayer('emitter', layer, false);
    }
  };

  const emit = (active: boolean, color = emissionColor(), pressed = false): void => {
    emitting = active;
    emittingPressed = pressed;
    emittingColor = color;

    const origin = options.emissionOrigin ? element.querySelector<HTMLElement>(options.emissionOrigin) : null;
    const target = origin && emissionPainters.has(origin) ? origin : element;

    if (emissionTarget && emissionTarget !== target) emissionPainters.get(emissionTarget)?.(false, undefined, 0);

    emissionTarget = target;
    (emissionPainters.get(target) ?? paintEmission)(active, active && color ? resolveEmission(color) : color, emissionStrength(), pressed);
  };

  emissionPainters.set(element, paintEmission);

  const x = new Spring(25, { stiffness: 300, damping: 30 });
  const y = new Spring(0, { stiffness: 300, damping: 30 });
  const strength = new Spring(0.04, { stiffness: 300, damping: 30 });
  const pressure = new Spring(0, MOTION_PRESETS.elastic);
  const globalValue = (name: string) => inheritedAttribute(element.parentElement ?? element, name);

  const paint = () => {
    decoration.style.setProperty('--bx-glass-light-x', `${x.value.toFixed(2)}%`);
    decoration.style.setProperty('--bx-glass-light-y', `${y.value.toFixed(2)}%`);
    decoration.style.setProperty('--bx-glass-light-strength', strength.value.toFixed(3));

    const value = finiteClamp(pressure.value, 0, 1.1, 0).toFixed(4);

    if (value !== paintedPressure) {
      element.style.setProperty('--bx-glass-press', value);
      rememberRenderedSurfaceStyles(element);
      paintedPressure = value;
    }
  };

  const animate = () => {
    if (disposed || unsubscribe) return;

    if (reducedMotion || typeof requestAnimationFrame !== 'function') {
      x.snap(x.target);
      y.snap(y.target);
      strength.snap(strength.target);
      pressure.snap(reducedMotion ? 0 : pressure.target);
      paint();

      return;
    }

    unsubscribe = subscribeFrame((dt) => {
      if (disposed) return false;

      const moving = [x.step(dt), y.step(dt), strength.step(dt), pressure.step(dt)].some(Boolean);

      paint();

      if (!moving) unsubscribe = undefined;

      return moving;
    });
  };

  const lighting = (value: ILighting) => {
    x.snap(value.x);
    y.snap(value.y);
    strength.target = value.strength;

    if (unifiedLighting) {
      const sources = [...value.contributions].sort((a, b) => a.edgeStrength - b.edgeStrength).slice(-4);
      // Sample the same localized falloff used by the rim, rather than tinting
      // the entire silhouette. Small attached shapes can share a facing edge.
      const edgeAt = (x: number, y: number) => {
        let edge = 'var(--bx-border-default, GrayText)';

        for (const source of sources) {
          const rimX = source.rimX ?? source.x;
          const rimY = source.rimY ?? source.y;
          const distance = Math.hypot((x - rimX) / Math.max(1, rimX, 100 - rimX), (y - rimY) / Math.max(1, rimY, 100 - rimY));
          const strength = source.edgeStrength * 0.22 * Math.max(0, 1 - distance / 0.75);

          if (strength > 0.001) edge = `color-mix(in srgb, ${source.color} ${(strength * 100).toFixed(2)}%, ${edge})`;
        }

        return edge;
      };

      element.style.setProperty('--bx-glass-lit-edge', edgeAt(50, 50));
      element.style.setProperty('--bx-glass-lit-edge-top', edgeAt(50, 0));
      element.style.setProperty('--bx-glass-lit-edge-right', edgeAt(100, 50));
      element.style.setProperty('--bx-glass-lit-edge-bottom', edgeAt(50, 100));
      element.style.setProperty('--bx-glass-lit-edge-left', edgeAt(0, 50));
    }

    const activeEnvironment = new Set<number>();

    const faces = new Map<number, ILightContribution>();

    for (const contribution of value.contributions) {
      if (!contribution.ambient) continue;

      const slot = Number(contribution.key.split(':').pop());

      if (!Number.isInteger(slot) || slot < 0 || slot >= 16) continue;

      const side = slot < 8 ? Math.floor(slot / 2) : slot % 4;

      const faceSlot = diffuseEnvironment ? slot : side;

      if (contribution.strength > (faces.get(faceSlot)?.strength ?? 0)) faces.set(faceSlot, contribution);

      activeEnvironment.add(slot);

      const property = `--bx-glass-environment-color-${slot}`;
      const color = `color-mix(in srgb, ${contribution.color} ${(contribution.edgeStrength * 100).toFixed(2)}%, transparent)`;

      if (environmentColors.get(slot) !== color) {
        environment.style.setProperty(property, color);
        environmentColors.set(slot, color);
      }

      environmentLayers.set(
        slot,
        `radial-gradient(circle ${contribution.spread}px at ${(contribution.rimX ?? contribution.x).toFixed(2)}% ${(contribution.rimY ?? contribution.y).toFixed(2)}%, var(${property}), transparent 75%)`
      );
    }

    for (const slot of environmentColors.keys()) {
      if (!activeEnvironment.has(slot) && environmentColors.get(slot) !== 'transparent') {
        environment.style.setProperty(`--bx-glass-environment-color-${slot}`, 'transparent');
        environmentColors.set(slot, 'transparent');
      }
    }

    const ambientImage = [...environmentLayers.values()].join(', ') || 'none';

    if (ambientImage !== environmentImage) {
      environmentImage = ambientImage;
      environment.style.backgroundImage = ambientImage;
    }

    if (diffuseEnvironment && !diffuseEdges.size) {
      for (let edge = 0; edge < 4; edge++) {
        const layer = doc.createElement('span');

        layer.className = 'bx-glass-diffuse-edge';
        ambient.prepend(layer);
        diffuseEdges.set(edge, layer);
      }
    }

    for (const layer of diffuseEdges.values()) layer.hidden = !diffuseEnvironment;

    for (let slot = 0; slot < 16; slot++) {
      const face = faces.get(slot);
      const property = `--bx-glass-environment-color-${slot}`;
      // Interpolation replaces four overlapping spots with one continuous edge, preserving its received energy.
      const strength = face ? (diffuseEnvironment ? Math.min(face.strength * diffuseSamplesPerEdge, receivedLightBudget.ambient.face) : face.strength) : 0;
      const color = face
        ? `color-mix(in srgb, ${face.color} calc(${(strength * 100).toFixed(2)}% * clamp(0, var(--bx-glass-environment-gain, 1), 4)), transparent)`
        : 'transparent';
      const layer = diffuseEnvironment ? (diffuseEdges.get(Math.floor(slot / diffuseSamplesPerEdge)) ?? ambient) : ambient;

      if (environmentFaceColors.get(slot) !== color || layer.style.getPropertyValue(property) !== color) {
        environmentFaceColors.set(slot, color);
        layer.style.setProperty(property, color);
      }

      if (!diffuseEnvironment && face) {
        environmentFaceLayers.set(slot, `radial-gradient(ellipse 75% 100% at ${face.x.toFixed(2)}% ${face.y.toFixed(2)}%, var(${property}), transparent)`);
      }
    }

    if (diffuseEnvironment) {
      for (const [edge, layer] of diffuseEdges) {
        const slots = Array.from({ length: diffuseSamplesPerEdge }, (_, index) => edge * diffuseSamplesPerEdge + index);
        const stops = slots.map((slot, index) => `var(--bx-glass-environment-color-${slot}) ${((index + 0.5) / diffuseSamplesPerEdge) * 100}%`);
        const spread = Math.max(...slots.map((slot) => faces.get(slot)?.spread ?? 0));

        layer.style.backgroundImage = `linear-gradient(${edge % 2 === 0 ? 'to right' : 'to bottom'}, ${stops.join(', ')})`;

        // Keep the previous mask during fade-out, just as the rim retains inactive sample geometry.
        if (spread > 0) {
          const depth = `min(50%, calc(${spread}px * clamp(0.5, var(--bx-glass-environment-spread, 1), 3)))`;

          layer.style.maskImage = `linear-gradient(${['to bottom', 'to left', 'to top', 'to right'][edge]}, black, rgb(0 0 0 / 56%) calc(${depth} * 0.25), rgb(0 0 0 / 25%) calc(${depth} * 0.5), rgb(0 0 0 / 6%) calc(${depth} * 0.75), transparent ${depth})`;
        }
      }
    }

    const faceImage = diffuseEnvironment
      ? 'none'
      : [...environmentFaceLayers]
          .sort(([a], [b]) => a - b)
          .map(([, layer]) => layer)
          .join(', ') || 'none';

    if (faceImage !== environmentFaceImage) {
      environmentFaceImage = faceImage;
      ambient.style.backgroundImage = faceImage;
    }

    // Finish only environmental transitions when an already-lit element returns.
    // During motion, typed colors retarget continuously from their rendered value.
    if (value.immediate || reducedMotion)
      for (const layer of [environment, ambient]) for (const animation of layer.getAnimations({ subtree: true })) animation.finish();

    const contributions = value.contributions.filter((contribution) => !contribution.ambient);
    const active = new Set(contributions.map((contribution) => contribution.key));

    for (const contribution of contributions) setLayer(contribution);

    for (const [key, layer] of layers) if (key !== 'emitter' && !active.has(key) && !layer.leaving) fadeLayer(key, layer, false);

    decoration.style.setProperty('--bx-glass-light-color', value.color);
    decoration.style.setProperty('--bx-glass-reflection-color', value.reflection);
    decoration.style.setProperty('--bx-glass-reflection-strength', String(value.reflectionStrength));
    decoration.style.setProperty('--bx-glass-reflection-x', `${value.reflectionX.toFixed(2)}%`);
    decoration.style.setProperty('--bx-glass-reflection-y', `${value.reflectionY.toFixed(2)}%`);
    animate();
  };

  const sync = () => {
    if (element.getAttribute('data-bx-surface') !== 'glass') element.setAttribute('data-bx-surface', 'glass');

    element.setAttribute('data-bx-surface-interactive', String(interactive()));

    const inheritedMotion = globalValue('data-bx-reduced-motion') ?? originalAttributes.get('data-bx-reduced-motion');
    const inheritedTransparency = globalValue('data-bx-reduced-transparency') ?? originalAttributes.get('data-bx-reduced-transparency');

    reducedMotion = options.reducedMotion ?? (inheritedMotion === null || inheritedMotion === undefined ? motion.matches : inheritedMotion === 'true');

    const reducedTransparency = options.reducedTransparency === true || inheritedTransparency === 'true' || transparency.matches;

    element.setAttribute('data-bx-reduced-transparency', String(reducedTransparency));
    element.setAttribute('data-bx-reduced-motion', String(reducedMotion));

    const applicationQuality = inheritedAttribute(element, 'data-bx-glass-quality') ?? 'auto';
    const quality = applicationQuality === 'baseline' ? 'baseline' : (options.quality ?? applicationQuality);
    const supported =
      typeof CSS !== 'undefined' &&
      CSS.supports('background', 'color-mix(in srgb, white, black)') &&
      (CSS.supports('backdrop-filter', 'blur(1px)') || CSS.supports('-webkit-backdrop-filter', 'blur(1px)'));
    const connection = (view.navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const economical =
      connection?.saveData ||
      (view.navigator.hardwareConcurrency > 0 && view.navigator.hardwareConcurrency <= 4) ||
      view.matchMedia('(pointer: coarse)').matches;
    const enhanced = quality !== 'baseline' && supported && (quality === 'enhanced' || !economical);

    element.setAttribute('data-bx-glass-renderer', enhanced ? 'enhanced' : 'baseline');

    if (options.translucency !== undefined) element.style.setProperty('--bx-translucency', String(finiteClamp(options.translucency, 0, 1, 0.5)));
    else restoreProperty('--bx-translucency');

    // Absolutely positioned children use the padding box. Extend only across the
    // host's real border so their inherited outer radius describes the same curve.
    // Borderless and one-sided surfaces must never grow beyond their border box.
    const style = view.getComputedStyle(element);

    unifiedLighting = style.getPropertyValue('--bx-glass-unified-lighting').trim() === '1';
    diffuseEnvironment = style.getPropertyValue('--bx-glass-environment-diffuse').trim() === '1';

    const policy = (inheritedAttribute(element, 'data-bx-glassiness-mode') as GlassinessMode | null) ?? 'auto';
    const optedIn = policy !== 'off' && options.glassiness !== undefined && options.glassiness !== 'off';

    element.setAttribute('data-bx-material', optedIn ? 'glass' : 'opaque');

    const refractionMode = policy === 'off' || options.glassiness === 'off' ? 'off' : policy === 'on' || options.glassiness === 'on' ? 'on' : 'auto';
    const refractionTreatment = style.getPropertyValue('--bx-refraction-treatment').trim();
    const opticalMaterial =
      optedIn &&
      refractionMode !== 'off' &&
      supported &&
      quality !== 'baseline' &&
      !reducedTransparency &&
      !view.matchMedia('(prefers-contrast: more), (forced-colors: active)').matches &&
      !element.closest('.high-contrast, .bx-high-contrast-scope') &&
      (options.localRefraction === true || refractionTreatment === 'local' || !hasGlassAncestor(element)) &&
      !element.matches('.bx-btn-text');
    const refractionEnabled =
      opticalMaterial &&
      refractionTreatment !== 'frost' &&
      (!economical || applicationQuality === 'enhanced' || refractionMode === 'on') &&
      (enhanced || refractionMode === 'on') &&
      supportsRefraction(view, refractionMode) &&
      hasRefractionGeometry(element, style);

    awaitingOptics = refractionEnabled && !refraction && !visible;

    if (refractionEnabled && !awaitingOptics) {
      element.setAttribute('data-bx-refraction', 'true');

      if (refraction) refraction.update();
      else refraction = new RefractiveSurface(element);

      refraction.setVisible(visible);
    } else {
      refraction?.destroy();
      refraction = undefined;

      if (opticalMaterial) element.setAttribute('data-bx-refraction', 'fallback');
      else element.removeAttribute('data-bx-refraction');
    }

    for (const side of ['top', 'right', 'bottom', 'left']) {
      const width = style.getPropertyValue(`border-${side}-width`);
      const inset = `${-parseFloat(width || '0')}px`;

      for (const layer of [decoration, rim]) {
        if (layer.style.getPropertyValue(side) !== inset) layer.style.setProperty(side, inset);
      }
    }

    if (reducedMotion || !interactive()) {
      unsubscribe?.();
      unsubscribe = undefined;
      x.snap(x.target);
      y.snap(y.target);
      strength.snap(strength.target);
      pressure.snap(0);
      paint();
    }

    if (reducedMotion)
      for (const [key, layer] of layers) {
        if (layer.leaving) removeLayer(key, layer);
        else layer.animations.forEach((animation) => animation.cancel());
      }

    if (emitting) emit(true, emittingColor, emittingPressed);
  };

  function restoreProperty(property: string): void {
    const original = originals.get(property);

    if (original?.value) element.style.setProperty(property, original.value, original.priority);
    else element.style.removeProperty(property);
  }

  // Apply the material before registering scene measurements.
  paint();
  sync();

  const unregister = registerSurface(element, {
    get hitTarget() {
      return options.lightingTarget ?? element;
    },
    light: lighting,
    sync,
    refreshGeometry: () => refraction?.refresh(),
    visibility(value) {
      visible = value;

      if (value && awaitingOptics) sync();
      else refraction?.setVisible(value);
    },
    interactive,
    emission: emissionColor,
    emissionOrigin: () => (options.emissionOrigin ? element.querySelector<HTMLElement>(options.emissionOrigin) : undefined) ?? element,
    emissionSpill: () => options.emissionSpill ?? 'neutral',
    emissionSpillTint: () => finiteClamp(options.emissionSpillTint, 0, 1, options.emissionSpill === 'tinted' ? 1 : 0),
    emissionStrength,
    resolveEmission,
    focusEmission: () => options.focusEmission ?? (isFieldSurface(element) ? emissionColor() : undefined),
    emit,
    press(pointerType) {
      if (!interactive()) return;

      pressure.target = reducedMotion ? 0 : pointerType === 'touch' ? 1 : 0.65;

      // Initial contact is immediate; repeated presses preserve the moving spring's velocity.
      if (pressure.value === 0 && pressure.velocity === 0) pressure.value = pressure.target * 0.4;

      paint();
      animate();
    },
    release() {
      pressure.target = 0;
      animate();
    }
  });
  const controller: IGlassSurface = {
    update(next) {
      if (!disposed) {
        options = { ...next };
        sync();
        refreshGlassLighting(element);
      }
    },
    destroy() {
      if (disposed) return;

      disposed = true;

      if (emissionTarget && emissionTarget !== element) emissionPainters.get(emissionTarget)?.(false, undefined, 0);

      emissionPainters.delete(element);
      unsubscribe?.();
      unregister();
      refraction?.destroy();
      decoration.remove();
      rim.remove();

      for (const [key, layer] of layers) removeLayer(key, layer);

      restoreStyles();
      restoreAttributes();
      mounted.delete(element);
    }
  };

  mounted.set(element, controller);

  return controller;
}
