import type { InputSignal, InputSignalWithTransform, OutputEmitterRef, Signal, WritableSignal } from '@angular/core';

import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  DestroyRef,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  signal,
  viewChild
} from '@angular/core';

import type { IBorderConfig } from '@filip.mazev/blocks/core';
import type { IBxGlassLight } from '@filip.mazev/blocks/effects';
import type { GlassinessMode, ISpringMotion, IVisualPresence } from '@filip.mazev/blocks/effects/runtime';
import type { IConfirmButtonConfig } from '@forms/interfaces/iconfirm-button-config.interface';
import type { ICopyButtonConfig } from '@forms/interfaces/icopy-button-config.interface';
import type { ButtonType } from '@forms/types/button-action.types';

import { BX_I18N, BxA11yService, BxBorderDirective, RADIUS_VALUES, resolveText } from '@filip.mazev/blocks/core';
import { BxGlassLightingService, BxSurfaceDirective, BxVisualPresenceDirective, injectComponentSurface } from '@filip.mazev/blocks/effects';
import { createSpringMotion, createVisualPresence, MOTION_PRESETS, paintMotionStyles } from '@filip.mazev/blocks/effects/runtime';
import { Icon } from '@filip.mazev/blocks/icons';
import { IconContentDirective, LoadingSpinner } from '@filip.mazev/blocks/primitives';

import { BUTTON_HOLD_LIGHT } from '@forms/constants/button-material.constants';
import { BUTTON_HOLD_MOTION } from '@forms/constants/button-motion.constants';
import { ButtonIconDirective } from '@forms/directives/button-icon/button-icon.directive';
import { buttonEmissionStrength, resolveButtonHoldMaterial } from '@forms/helpers/button-material.helpers';
import { buttonHoldProgress, buttonHoldVelocity } from '@forms/helpers/button-motion.helpers';
import { getButtonIconSide } from '@forms/helpers/button-slot.helpers';
import { ButtonActionService } from '@forms/services/button-action.service';
import { ButtonColor, ButtonShape, ButtonVariant } from '@forms/types/form.types';

@Component({
  hostDirectives: [{ directive: BxBorderDirective, inputs: ['bxBorder: borderConfig'] }],
  selector: 'bx-button, button[bx-button], a[bx-button]',
  standalone: true,
  imports: [LoadingSpinner, BxVisualPresenceDirective, Icon, BxSurfaceDirective],
  providers: [ButtonActionService],
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--bx-button-radius]': 'configuredRadius()',
    '[class]': '"bx-btn bx-btn-" + variant() + " bx-btn-color-" + color()',
    '[class.bx-btn-hold]': 'buttonActionService.requiresHold()',
    '[class.bx-btn-succeeded]': 'buttonActionService.succeeded()',
    '[attr.aria-description]': 'buttonActionService.holdDescription()',
    '[class.bx-btn-capsule]': 'shape() === "capsule"',
    '[class.bx-btn-is-outlined]': 'outlined()',
    '[class.bx-btn-is-elevated]': 'elevated()',
    '[class.bx-btn-animated]': 'isAnimated()',
    '[class.bx-btn-non-interactive]': '!interactive()',
    '[class.bx-btn-has-icon-start]': 'hasLeadingIcon() || (showActionIcon() && buttonActionService.config().iconPlacement !== "end")',
    '[class.bx-btn-has-icon-end]': 'hasTrailingIcon() || (showActionIcon() && buttonActionService.config().iconPlacement === "end")',
    '[attr.disabled]': 'disabled() || loading() ? true : null',
    '[attr.aria-disabled]': 'isDisabled()',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.tabindex]': 'disabled() || loading() ? "-1" : null'
  }
})
export class Button {
  private readonly bxBorderDirective = inject(BxBorderDirective);
  private readonly bxA11yService = inject(BxA11yService);
  private readonly i18n = inject(BX_I18N, { optional: true });
  private readonly bxGlassLightingService = inject(BxGlassLightingService);

  protected readonly buttonActionService = inject(ButtonActionService);
  protected readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly visualSlots: Signal<readonly ElementRef<HTMLElement | SVGElement>[]> = computed(() => {
    const merged = new Map<Element, ElementRef<HTMLElement | SVGElement>>();

    for (const slot of [...this.projectedVisuals(), ...this.markedVisuals(), ...this.buttonIconVisuals()]) merged.set(slot.nativeElement, slot);

    return [...merged.values()];
  });

  private readonly projectedIcon: Signal<Icon | undefined> = contentChild(Icon);
  private readonly iconElement: Signal<ElementRef<HTMLElement> | undefined> = contentChild(Icon, { read: ElementRef<HTMLElement> });
  private readonly iconContent: Signal<IconContentDirective | undefined> = contentChild(IconContentDirective);
  private readonly customIcon: Signal<ButtonIconDirective | undefined> = contentChild(ButtonIconDirective);

  private readonly holdLens: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('holdLens');
  private readonly holdFill: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('holdFill');
  private readonly actionIconElement: Signal<ElementRef<HTMLElement> | undefined> = viewChild('actionIcon', { read: ElementRef<HTMLElement> });
  private readonly contentWrapper: Signal<ElementRef<HTMLElement>> = viewChild.required('contentWrapper');
  private readonly label: Signal<ElementRef<HTMLElement>> = viewChild.required('label');

  private readonly projectedVisuals: Signal<readonly ElementRef<HTMLElement | SVGElement>[]> = contentChildren(Icon, { read: ElementRef });
  private readonly markedVisuals: Signal<readonly ElementRef<HTMLElement | SVGElement>[]> = contentChildren(IconContentDirective, { read: ElementRef });
  private readonly buttonIconVisuals: Signal<readonly ElementRef<HTMLElement | SVGElement>[]> = contentChildren(ButtonIconDirective, { read: ElementRef });

  protected readonly configuredRadius: Signal<string | null> = computed(() => {
    const radius = this.bxBorderDirective.bxBorder()?.radius;

    return radius !== undefined ? `var(--bx-rounded-${radius}, ${RADIUS_VALUES[radius]})` : null;
  });
  protected readonly holdingText: Signal<string | undefined> = computed(() => {
    const text = this.buttonActionService.config().holdingText;

    return text === undefined ? undefined : resolveText(text, this.i18n);
  });
  protected readonly successText: Signal<string | undefined> = computed(() => {
    const text = this.buttonActionService.config().successText;

    return text === undefined ? undefined : resolveText(text, this.i18n);
  });
  protected readonly hasStateTexts: Signal<boolean> = computed(() => this.holdingText() !== undefined || this.successText() !== undefined);
  protected readonly showActionIcon: Signal<boolean> = computed(
    () => this.buttonActionService.buttonType() !== 'default' && this.buttonActionService.config().showIcon !== false
  );
  protected readonly hasProjectedIcon: Signal<boolean> = computed(() => !!this.iconContent() || !!this.customIcon() || !!this.projectedIcon());

  protected readonly spinnerSize: WritableSignal<number> = signal(20);

  protected readonly spinnerLeft: WritableSignal<number | null> = signal(null);

  protected readonly retainSpinner: WritableSignal<boolean> = signal(false);
  /** Whether a visual is projected before the label text; the leading side then takes the shared optical correction. */
  protected readonly hasLeadingIcon: WritableSignal<boolean> = signal(false);
  /** Whether a visual is projected after the label text; the trailing side then takes the shared optical correction. */
  protected readonly hasTrailingIcon: WritableSignal<boolean> = signal(false);

  /** Resolved configured text for the current hold/cooldown state, or undefined when projected content is visible. Useful for custom accessible-name bindings. */
  public readonly activeText: Signal<string | undefined> = computed(() =>
    this.buttonActionService.succeeded() ? this.successText() : this.buttonActionService.holding() ? this.holdingText() : undefined
  );
  /** Whether decorative motion is enabled after applying shared reduced-motion preferences. */
  public readonly isAnimated: Signal<boolean> = computed(() => {
    return !this.bxA11yService.isReducedMotion();
  });
  /** Whether disabled, loading or action cooldown state blocks the button's native activation. */
  public readonly isDisabled: Signal<boolean> = computed(() => this.disabled() || this.loading() || this.buttonActionService.succeeded());

  /** Shared border overrides exposed by the host surface directive. Omission preserves the component presentation. */
  public readonly borderConfig: InputSignal<IBorderConfig | undefined> = this.bxBorderDirective.bxBorder;
  /** Behavior independent of visual variant and native HTML type. Defaults to default. Copy uses copied/copyFailed; confirmation uses confirmed. */
  public readonly buttonType: InputSignal<ButtonType> = input<ButtonType>('default');
  /** Complete clipboard behavior, icon, cooldown and optional toast configuration. Instance settings override BX_BUTTON_DEFAULTS.copy. */
  public readonly copyConfig: InputSignal<ICopyButtonConfig | undefined> = input<ICopyButtonConfig>();
  /** Complete confirmation behavior, icon, cooldown, optional toast and hold settings. Instance settings override BX_BUTTON_DEFAULTS.confirm. */
  public readonly confirmConfig: InputSignal<IConfirmButtonConfig | undefined> = input<IConfirmButtonConfig>();
  /** Visual presentation variant using the shared Blocks theme and component styles. Defaults to `'text'`. */
  public readonly variant: InputSignal<ButtonVariant> = input<ButtonVariant>('text');
  /** Geometry independent of variant. Defaults to 'default'; 'capsule' uses configurable pill-shaped icon-button dimensions. Supply an accessible name. */
  public readonly shape: InputSignal<ButtonShape> = input<ButtonShape>('default');
  /** Semantic color role applied to the component presentation. Defaults to `'primary'`. */
  public readonly color: InputSignal<ButtonColor> = input<ButtonColor>('primary');
  /** Whether the button renders an outline treatment. Defaults to `false`. */
  public readonly outlined: InputSignal<boolean> = input<boolean>(false);
  /** Whether the button uses the shared elevated surface treatment. Defaults to `false`. */
  public readonly elevated: InputSignal<boolean> = input<boolean>(false);
  /** Whether user interaction is disabled; disabled controls do not accept ordinary activation or edits. Defaults to `false`. */
  public readonly disabled: InputSignalWithTransform<boolean, unknown> = input<boolean, unknown>(false, { transform: booleanAttribute });
  /** Whether asynchronous work is in progress; the owning control renders its appropriate busy feedback. Defaults to `false`. */
  public readonly loading: InputSignalWithTransform<boolean, unknown> = input<boolean, unknown>(false, { transform: booleanAttribute });
  /** Whether the button enables decorative interaction feedback. Defaults to `true`. */
  public readonly interactive: InputSignalWithTransform<boolean, unknown> = input<boolean, unknown>(true, { transform: booleanAttribute });
  /** Enable runtime glass lighting and deformation; defaults to true. Disable for dense collections while retaining button styling and semantics. */
  public readonly surfaceEffects: InputSignalWithTransform<boolean, unknown> = input<boolean, unknown>(true, { transform: booleanAttribute });
  /** Backdrop refraction defaults to 'auto'. Set 'off' for an opaque action; accessibility and browser capability take precedence. */
  public readonly glassiness: InputSignal<GlassinessMode | undefined> = input<GlassinessMode | undefined>('auto');

  /** Emitted after a successful clipboard write; never includes clipboard contents. */
  public readonly copied: OutputEmitterRef<undefined> = output<undefined>();
  /** Emitted when clipboard access fails; success feedback and cooldown do not start. */
  public readonly copyFailed: OutputEmitterRef<undefined> = output<undefined>();
  /** Emitted once when confirmation commits. Bind guarded application work here instead of click. */
  public readonly confirmed: OutputEmitterRef<undefined> = output<undefined>();

  private holdMaterialColors: string = '';
  private holdLight: IBxGlassLight | undefined;
  private holdMotionLens: HTMLElement | undefined;
  private holdMotionElement: HTMLElement | undefined;
  private holdWidthMotion: ISpringMotion | undefined;
  private holdPressureMotion: ISpringMotion | undefined;
  private presence: IVisualPresence | undefined;
  private presenceElement: HTMLElement | SVGElement | undefined;

  constructor() {
    this.buttonActionService.connect({
      type: this.buttonType,
      copy: this.copyConfig,
      confirm: this.confirmConfig,
      blocked: computed(() => this.disabled() || this.loading()),
      copied: () => this.copied.emit(undefined),
      copyFailed: () => this.copyFailed.emit(undefined),
      confirmed: () => this.confirmed.emit(undefined)
    });
    injectComponentSurface(
      () => ({
        glassiness: this.glassiness(),
        emissionStrength: buttonEmissionStrength(this.variant(), this.outlined(), this.color()),
        emissionSpill: this.variant() === 'tonal' && this.color() !== 'grayscale' ? 'tinted' : undefined,
        emissionSpillTint:
          this.color() === 'grayscale' ? 0 : this.variant() === 'tonal' ? 0.95 : ['danger', 'success', 'warn'].includes(this.color()) ? 0.18 : 0.88,
        interactive: this.variant() === 'text' || !this.interactive() || this.isDisabled() ? false : undefined,
        emission:
          this.variant() !== 'text' && this.interactive() && !this.isDisabled()
            ? this.color() === 'primary' || this.color() === 'grayscale'
              ? 'var(--bx-primary)'
              : this.color() === 'accent'
                ? 'var(--bx-accent)'
                : `var(--bx-text-${this.color()})`
            : undefined
      }),
      () => this.surfaceEffects()
    );

    afterRenderEffect((onCleanup) => {
      const icon =
        this.iconContent()?.elementRef.nativeElement ??
        this.customIcon()?.elementRef.nativeElement ??
        this.iconElement()?.nativeElement ??
        this.actionIconElement()?.nativeElement;

      this.projectedIcon()?.size();
      this.measureSpinner(icon);
      this.syncVisualSlots();

      if (!icon || typeof ResizeObserver === 'undefined') return;

      const resizeObserver = new ResizeObserver(() => {
        this.measureSpinner(icon);
        this.syncVisualSlots();
      });

      resizeObserver.observe(this.contentWrapper().nativeElement);
      resizeObserver.observe(icon);
      onCleanup(() => resizeObserver.disconnect());
    });
    afterRenderEffect(() => {
      const icon =
        this.iconContent()?.elementRef.nativeElement ??
        this.customIcon()?.elementRef.nativeElement ??
        this.iconElement()?.nativeElement ??
        this.actionIconElement()?.nativeElement;
      const loading = this.loading();
      const reduced = this.bxA11yService.isReducedMotion();
      const changed = icon !== this.presenceElement;

      if (loading) this.retainSpinner.set(true);

      if (changed) {
        this.presence?.destroy();
        this.presenceElement = icon;
        this.presence = icon ? createVisualPresence(icon, { initiallyVisible: !loading }) : undefined;
      }

      this.presence?.update(!loading, reduced || changed);
    });
    afterRenderEffect(() => this.syncHoldMotion());
    afterRenderEffect(() => this.syncHoldLight());
    inject(DestroyRef).onDestroy(() => {
      this.presence?.destroy();
      this.holdWidthMotion?.destroy();
      this.holdPressureMotion?.destroy();
      this.holdLight?.destroy();
    });
  }

  protected releaseSpinner(): void {
    if (!this.loading()) this.retainSpinner.set(false);
  }

  @HostListener('click', ['$event'])
  protected onClick(event: Event) {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  //#region Helpers

  private syncHoldLight(): void {
    const lens = this.holdLens()?.nativeElement;
    const fraction = this.buttonActionService.progress();
    const progress = this.bxA11yService.isReducedMotion() ? fraction : buttonHoldProgress(fraction);

    if (!lens || !this.buttonActionService.holding() || !this.surfaceEffects()) {
      this.holdLight?.destroy();
      this.holdLight = undefined;

      return;
    }

    const host = this.elementRef.nativeElement;

    const options = {
      ...BUTTON_HOLD_LIGHT,
      element: host,
      offsetX: host.matches(':dir(rtl)') ? 1 - progress : progress,
      excludeElement: host,
      color: 'var(--bx-button-hold-emission)'
    };

    // The inert fill receives through its host; the same exposed host anchors the light so hit testing cannot hide it.
    if (this.holdLight) this.holdLight.update(options);
    else this.holdLight = this.bxGlassLightingService.register(host, options);
  }

  private syncHoldMaterial(host: HTMLElement): void {
    if (this.outlined() || !['filled', 'fab', 'mini-fab', 'extended-fab'].includes(this.variant())) {
      this.holdMaterialColors = '';
      paintMotionStyles(host, { '--bx-button-hold-resolved-fill': '' });

      return;
    }

    const style = getComputedStyle(host);
    const colors = `${style.color}/${style.backgroundColor}`;

    if (colors === this.holdMaterialColors) return;

    this.holdMaterialColors = colors;

    const material = resolveButtonHoldMaterial(style.color, style.backgroundColor, host.ownerDocument);

    paintMotionStyles(host, { '--bx-button-hold-resolved-fill': material ?? '' });
  }

  private syncHoldMotion(): void {
    const fill = this.holdFill()?.nativeElement;
    const lens = this.holdLens()?.nativeElement;
    const holding = this.buttonActionService.holding();
    const fraction = this.buttonActionService.progress();
    const complete = this.buttonActionService.succeeded();
    const reduced = this.bxA11yService.isReducedMotion();
    const effects = this.surfaceEffects();
    const progress = reduced ? fraction : buttonHoldProgress(fraction);
    const speed = reduced ? 1 : buttonHoldVelocity(fraction);

    if (fill && holding) this.syncHoldMaterial(this.elementRef.nativeElement);

    if (fill !== this.holdMotionElement || lens !== this.holdMotionLens) {
      this.holdWidthMotion?.destroy();
      this.holdPressureMotion?.destroy();
      this.holdMotionElement = fill;
      this.holdMotionLens = lens;
      this.holdWidthMotion = fill
        ? createSpringMotion(
            [0],
            ([width]) => {
              const styles = { '--bx-button-hold-progress': String(Math.max(0, Math.min(1, width))) };

              paintMotionStyles(fill, styles);

              if (lens) paintMotionStyles(lens, styles, true);
            },
            MOTION_PRESETS.fluid
          )
        : undefined;
      this.holdPressureMotion = fill
        ? createSpringMotion(
            [0],
            ([value]) => {
              const pressure = Math.max(-BUTTON_HOLD_MOTION.peakPressure, Math.min(BUTTON_HOLD_MOTION.peakPressure, value));

              const styles = {
                '--bx-button-hold-inline-scale': String(1 + pressure * BUTTON_HOLD_MOTION.inlineStretch),
                '--bx-button-hold-block-scale': String(1 - pressure * BUTTON_HOLD_MOTION.blockCompression)
              };

              paintMotionStyles(fill, styles);

              if (lens)
                paintMotionStyles(
                  lens,
                  {
                    ...styles,
                    '--bx-button-hold-lens-opacity': String(Math.max(0, Math.min(1, pressure)) * BUTTON_HOLD_MOTION.lensOpacity),
                    '--bx-button-hold-lens-visibility': pressure > BUTTON_HOLD_MOTION.lensVisibilityThreshold ? 'visible' : 'hidden'
                  },
                  true
                );
            },
            MOTION_PRESETS.elastic
          )
        : undefined;
    }

    if (holding)
      this.holdWidthMotion?.track(
        [progress],
        [Math.min(BUTTON_HOLD_MOTION.maxFillVelocity, (speed * 1000) / Math.max(1, this.buttonActionService.holdDurationMs()))]
      );
    else this.holdWidthMotion?.retarget([complete ? 1 : 0], reduced || !effects);

    this.holdPressureMotion?.retarget([holding && !reduced && effects ? 1 : 0], reduced || !effects);
  }

  private syncVisualSlots(): void {
    const slots = this.visualSlots();
    const iconSide = slots.length === 1 ? getButtonIconSide(this.label().nativeElement, slots[0].nativeElement) : null;

    this.hasLeadingIcon.set(iconSide === 'start');
    this.hasTrailingIcon.set(iconSide === 'end');
  }

  private measureSpinner(icon: HTMLElement | SVGElement | undefined): void {
    const wrapper = this.contentWrapper().nativeElement;
    const wrapperRect = wrapper.getBoundingClientRect();
    const iconRect = icon?.getBoundingClientRect();
    const measured = icon ? ('offsetWidth' in icon ? icon.offsetWidth : icon.clientWidth) : 0;
    const requestedSize = Number(this.projectedIcon()?.size());
    const layoutWidth = Number.parseFloat(getComputedStyle(wrapper).width);
    const scaleX = layoutWidth > 0 ? wrapperRect.width / layoutWidth : 1;

    this.spinnerSize.set(measured || (Number.isFinite(requestedSize) && requestedSize > 0 ? requestedSize : 20));
    // SVG has no offsetLeft. Rect centers retain the anchor through local icon scaling, RTL and positioned custom wrappers.
    this.spinnerLeft.set(iconRect && scaleX > 0 ? (iconRect.left + iconRect.width / 2 - wrapperRect.left) / scaleX : null);
  }

  //#endregion
}
