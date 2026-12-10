import type { InputSignal, InputSignalWithTransform, Signal, WritableSignal } from '@angular/core';

import {
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild
} from '@angular/core';

import { BX_I18N, BxA11yService, ResolvableText, resolveText } from '@filip.mazev/blocks/core';
import { BxGlassLightingService, BxSurfaceDirective, IBxGlassLight } from '@filip.mazev/blocks/effects';
import { createSpringMotion, getGlassLightRoot, ISpringMotion, MOTION_PRESETS, paintMotionStyles } from '@filip.mazev/blocks/effects/runtime';

import { ProgressBarMode } from '@primitives/types/progress-bar.types';

@Component({
  selector: 'bx-progress-bar',
  imports: [BxSurfaceDirective],
  templateUrl: './progress-bar.html',
  styleUrl: './progress-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'progressbar',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-valuenow]': 'unknownProgress() ? (failed() ? 100 : null) : progress()',
    '[attr.aria-label]': 'resolvedLabel()',
    '[class.is-indeterminate]': 'unknownProgress()',
    '[class.is-reduced-motion]': 'bxA11yService.isReducedMotion()',
    '[class.is-failed]': 'failed()',
    '[attr.aria-valuetext]': 'failed() ? resolvedFailureText() : null',
    '[class.is-query]': 'mode() === "query"'
  }
})
export class ProgressBar {
  private readonly bxGlassLightingService = inject(BxGlassLightingService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly i18n = inject(BX_I18N, { optional: true });

  protected readonly bxA11yService = inject(BxA11yService);

  private readonly rendered: WritableSignal<boolean> = signal(false);

  private readonly heldProgress: WritableSignal<number | null> = signal<number | null>(null);

  private readonly lightSource: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('lightSource');

  protected readonly resolvedLabel: Signal<string> = computed(() => resolveText(this.label(), this.i18n));
  protected readonly resolvedFailureText: Signal<string> = computed(() => resolveText(this.failureText(), this.i18n));
  protected readonly progress: Signal<number> = computed(
    () => this.heldProgress() ?? (Number.isFinite(this.value()) ? Math.min(100, Math.max(0, this.value())) : 0)
  );
  protected readonly buffer: Signal<number> = computed(() =>
    Math.max(this.progress(), Number.isFinite(this.bufferValue()) ? Math.min(100, Math.max(0, this.bufferValue())) : 0)
  );
  protected readonly unknownProgress: Signal<boolean> = computed(() => this.mode() === 'indeterminate' || this.mode() === 'query');
  protected readonly displayedProgress: Signal<number> = computed(() => (this.unknownProgress() ? (this.failed() ? 100 : 40) : this.progress()));

  /** Progress presentation: determinate, buffer, indeterminate, or query. Defaults to `'determinate'`. */
  public readonly mode: InputSignal<ProgressBarMode> = input<ProgressBarMode>('determinate');
  /** Completed determinate progress as a percentage on the 0–100 scale. Defaults to `0`. */
  public readonly value: InputSignal<number> = input(0);
  /** Buffered progress percentage shown behind the completed determinate progress. Defaults to `100`. */
  public readonly bufferValue: InputSignal<number> = input(100);
  /** Accessible name of the progress bar; supports shared translation keys. Defaults to `'Progress'`. */
  public readonly label: InputSignal<ResolvableText> = input<ResolvableText>('Progress');
  /** External failure state; true holds determinate progress and expands unknown progress to full, using danger color. Defaults to false. */
  public readonly failed: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Accessible failure status announced as aria-valuetext; supports shared translation keys. Defaults to 'Failed'. */
  public readonly failureText: InputSignal<ResolvableText> = input<ResolvableText>('Failed');
  /** Emit steady light from the completed or traveling segment through the shared lighting engine. Defaults to true. */
  public readonly emissive: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Strength of light received by surrounding surfaces; the shared renderer clamps to 0–4. Defaults to 0.22. */
  public readonly emissionIntensity: InputSignal<number> = input(0.22);
  /** Light falloff distance in CSS pixels. Defaults to 160. */
  public readonly emissionRadius: InputSignal<number> = input(160);

  private light: IBxGlassLight | undefined;
  private failedFillMotion: ISpringMotion | undefined;

  constructor() {
    afterNextRender(() => this.rendered.set(true));
    effect(() => {
      if (this.failed()) {
        if (this.heldProgress() === null) this.heldProgress.set(Number.isFinite(this.value()) ? Math.min(100, Math.max(0, this.value())) : 0);
      } else this.heldProgress.set(null);
    });
    effect(() => this.syncLight());
    afterRenderEffect(() => this.syncFailedFill());
    this.destroyRef.onDestroy(() => {
      this.light?.destroy();
      this.failedFillMotion?.destroy();
    });
  }

  //#region Helpers

  private syncFailedFill(): void {
    const source = this.lightSource()?.nativeElement;
    const unknown = this.unknownProgress();
    const failed = this.failed();
    const reduced = this.bxA11yService.isReducedMotion();
    const progress = this.progress();

    if (!source) return;

    if (!failed || !unknown) {
      if (this.failedFillMotion) {
        this.failedFillMotion.destroy();
        this.failedFillMotion = undefined;
        source.style.removeProperty('animation');
        source.style.removeProperty('inset-inline-start');
        source.style.inlineSize = `${unknown ? 40 : progress}%`;
      }

      return;
    }

    if (!this.failedFillMotion) {
      const travel = source
        .getAnimations()
        .find((animation) => 'animationName' in animation && (animation as CSSAnimation).animationName.includes('bx-progress-travel'));
      const phase = travel?.effect?.getComputedTiming().progress ?? 0;
      const start = -40 + 140 * phase;

      source.style.animation = 'none';
      this.failedFillMotion = createSpringMotion(
        [start, 40],
        ([offset, width]) => {
          paintMotionStyles(
            source,
            {
              'inset-inline-start': `${offset}%`,
              'inline-size': `${Math.max(0, Math.min(100, width))}%`
            },
            true
          );
        },
        MOTION_PRESETS.smooth
      );
    }

    this.failedFillMotion.retarget([0, 100], reduced);
  }

  private syncLight(): void {
    const source = this.lightSource()?.nativeElement;
    const visible = this.unknownProgress() || this.progress() > 0;

    if (!this.rendered() || !source || !visible || !this.emissive()) {
      this.light?.destroy();
      this.light = undefined;

      return;
    }

    const light = {
      element: source,
      edge: 'horizontal' as const,
      z: 32,
      color: this.failed() ? 'var(--bx-progress-failed-color, var(--bx-text-danger))' : 'var(--bx-progress-color, var(--bx-accent))',
      intensity: this.emissionIntensity(),
      radius: this.emissionRadius(),
      excludeSource: true
    };

    if (this.light) this.light.update(light);
    else this.light = this.bxGlassLightingService.register(getGlassLightRoot(source), light);
  }

  //#endregion
}
