import type { Signal, WritableSignal } from '@angular/core';

import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Clipboard } from '@angular/cdk/clipboard';
import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, effect, ElementRef, inject, Injectable, signal } from '@angular/core';

import type { IButtonActionConfig } from '@forms/interfaces/ibutton-action-config.interface';
import type { IButtonActionSource } from '@forms/interfaces/ibutton-action-source.interface';
import type { IButtonFeedbackConfig } from '@forms/interfaces/ibutton-feedback-config.interface';
import type { IConfirmButtonConfig } from '@forms/interfaces/iconfirm-button-config.interface';
import type { ICopyButtonConfig } from '@forms/interfaces/icopy-button-config.interface';
import type { ButtonType } from '@forms/types/button-action.types';

import { BX_I18N, resolveText } from '@filip.mazev/blocks/core';
import { subscribeFrame } from '@filip.mazev/blocks/effects/runtime';
import { ModalRef } from '@filip.mazev/blocks/modal';
import { ToastrService } from '@filip.mazev/blocks/toastr';

import { ButtonFeedbackToast } from '@forms/components/button-feedback-toast/button-feedback-toast';
import { BX_BUTTON_DEFAULTS } from '@forms/tokens/button-defaults.token';

/** Internal per-button controller for clipboard and confirmation interaction. */
@Injectable()
export class ButtonActionService {
  private readonly liveAnnouncer = inject(LiveAnnouncer);
  private readonly clipboard = inject(Clipboard);
  private readonly document = inject(DOCUMENT);
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly defaults = inject(BX_BUTTON_DEFAULTS);
  private readonly i18n = inject(BX_I18N, { optional: true });
  private readonly modalRef = inject(ModalRef, { optional: true });
  private readonly toastrService = inject(ToastrService);

  private readonly source: WritableSignal<IButtonActionSource | undefined> = signal<IButtonActionSource | undefined>(undefined);

  /** Current resolved instance settings; nested toast options retain unrelated application defaults. */
  public readonly config: Signal<ICopyButtonConfig & IConfirmButtonConfig> = computed(() => {
    const defaults = this.buttonType() === 'copy' ? this.defaults.copy : this.defaults.confirm;
    const instance = this.buttonType() === 'copy' ? this.source()?.copy() : this.source()?.confirm();
    const toast = instance?.toast ?? defaults?.toast;

    return {
      ...defaults,
      ...instance,
      toast: typeof toast === 'object' ? { ...(typeof defaults?.toast === 'object' ? defaults.toast : {}), ...toast } : toast
    };
  });

  /** Whether a completed action is temporarily unavailable. */
  public readonly succeeded: WritableSignal<boolean> = signal(false);
  /** Whether a pointer or keyboard hold is active; completion ends it immediately. */
  public readonly holding: WritableSignal<boolean> = signal(false);

  /** Current hold completion between zero and one; it never changes button dimensions. */
  public readonly progress: WritableSignal<number> = signal(0);

  /** Existing Button disabled/loading state, supplied by the presentation component. */
  public readonly blocked: Signal<boolean> = computed(() => this.source()?.blocked() ?? false);
  /** Whether confirmation currently requires a deliberate hold. */
  public readonly requiresHold: Signal<boolean> = computed(() => this.buttonType() === 'confirm' && !!this.config().holdToConfirm);
  /** Effective hold duration in milliseconds; negative values clamp to zero and nonfinite values fall back to 1000. */
  public readonly holdDurationMs: Signal<number> = computed(() => {
    const duration = this.config().holdDurationMs ?? 1000;

    return Number.isFinite(duration) ? Math.max(0, duration) : 1000;
  });
  /** Translated instruction used as an accessible description for hold actions. */
  public readonly holdDescription: Signal<string | null> = computed(() =>
    this.requiresHold() ? resolveText(this.config().holdLabel ?? 'Hold to confirm', this.i18n) : null
  );
  /** Behavior selected by the owning Button; defaults to default before connection. */
  public readonly buttonType: Signal<ButtonType> = computed(() => this.source()?.type() ?? 'default');

  private previousType: ButtonType = 'default';
  private pointerId: number | undefined;
  private holdKey: string | undefined;
  private holdStarted: number | undefined;
  private holdConfig: IConfirmButtonConfig | undefined;
  private stopFrame: (() => void) | undefined;
  private resetTimer: ReturnType<typeof setTimeout> | undefined;
  private armedTimer: ReturnType<typeof setTimeout> | undefined;
  private armed: boolean = false;

  constructor() {
    const element = this.elementRef.nativeElement;
    const click = (event: MouseEvent): void => this.activate(event);

    const listeners = new AbortController();
    const options = { signal: listeners.signal };

    if (this.document.defaultView) {
      element.addEventListener('click', click, { ...options, capture: true });
      element.addEventListener('pointerdown', (event) => this.pointerDown(event), options);
      element.addEventListener('pointermove', (event) => this.pointerMove(event), options);
      element.addEventListener('pointerup', (event) => this.pointerUp(event), options);
      element.addEventListener('pointercancel', (event) => this.pointerCancel(event), options);
      element.addEventListener('lostpointercapture', (event) => this.pointerCancel(event), options);
      element.addEventListener('keydown', (event) => this.keyDown(event), options);
      element.addEventListener('keyup', (event) => this.keyUp(event), options);
      element.addEventListener('blur', () => this.blur(), options);
      this.document.defaultView.addEventListener('blur', () => this.blur(), options);
      this.document.addEventListener('visibilitychange', () => this.visibilityChanged(), options);
      this.document.addEventListener(
        'keydown',
        (event) => {
          if (event.key === 'Escape') this.blur();
        },
        options
      );
    }

    effect(() => {
      const type = this.buttonType();

      this.config();
      this.blocked();

      if (type !== this.previousType) {
        this.previousType = type;
        clearTimeout(this.resetTimer);
        this.succeeded.set(false);
      }

      this.cancelHold();
      this.clearArmed();
    });
    inject(DestroyRef).onDestroy(() => {
      listeners.abort();
      this.cancelHold();
      clearTimeout(this.resetTimer);
      clearTimeout(this.armedTimer);
    });
  }

  /**
   * Connects the owner's signals without mirroring derived state.
   * @param source - Live Button input signals and its disabled/loading computation.
   */
  public connect(source: IButtonActionSource): void {
    this.source.set(source);
  }

  //#region Helpers

  private pointerDown(event: PointerEvent): void {
    if (!this.requiresHold() || this.blocked() || this.succeeded() || event.button !== 0 || !event.isPrimary || this.holdStarted !== undefined) return;

    this.pointerId = event.pointerId;
    this.elementRef.nativeElement.setPointerCapture?.(event.pointerId);
    this.startHold();
  }

  private pointerMove(event: PointerEvent): void {
    if (event.pointerId !== this.pointerId) return;

    const rect = this.elementRef.nativeElement.getBoundingClientRect();

    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) this.cancelHold();
  }

  private pointerUp(event: PointerEvent): void {
    if (event.pointerId === this.pointerId) this.cancelHold();
  }

  private pointerCancel(event: PointerEvent): void {
    if (event.pointerId === this.pointerId) this.cancelHold();
  }

  private keyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.cancelHold();
      this.clearArmed();

      return;
    }

    if (![' ', 'Enter'].includes(event.key)) return;

    if (event.repeat && this.buttonType() !== 'default') {
      event.preventDefault();

      return;
    }

    if (!this.requiresHold()) return;

    event.preventDefault();

    if (this.blocked() || this.succeeded() || this.holdStarted !== undefined) return;

    this.holdKey = event.key;
    this.startHold();
  }

  private keyUp(event: KeyboardEvent): void {
    if (!this.requiresHold() || ![' ', 'Enter'].includes(event.key)) return;

    event.preventDefault();

    if (event.key === this.holdKey) this.cancelHold();
  }

  private blur(): void {
    this.cancelHold();
    this.clearArmed();
  }

  private visibilityChanged(): void {
    if (this.document.hidden) this.blur();
  }

  private activate(event: MouseEvent): void {
    if (this.buttonType() === 'default') return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if (this.blocked() || this.succeeded()) return;

    if (this.buttonType() === 'copy') {
      this.copy();

      return;
    }

    if (!this.requiresHold()) {
      this.complete();

      return;
    }

    if (event.detail !== 0) return;

    if (this.armed) {
      this.clearArmed();
      this.complete();
    } else {
      this.armed = true;
      void this.liveAnnouncer.announce(resolveText(this.config().armedLabel ?? 'Activate again to confirm', this.i18n), 'polite');
      this.armedTimer = setTimeout(() => this.clearArmed(), 5000);
    }
  }

  private copy(): void {
    const text = this.config().text ?? '';

    let success = false;

    try {
      success = this.clipboard.copy(typeof text === 'function' ? text() : text);
    } catch {
      success = false;
    }

    if (success) this.complete();
    else {
      void this.liveAnnouncer.announce(resolveText(this.config().errorLabel ?? 'Copy failed', this.i18n), 'polite');
      this.source()?.copyFailed();
    }
  }

  private startHold(): void {
    this.clearArmed();
    this.holdStarted = performance.now();
    this.holdConfig = this.config();
    this.holding.set(true);
    this.progress.set(0);

    const holdingText = this.config().holdingText;

    if (holdingText !== undefined) void this.liveAnnouncer.announce(resolveText(holdingText, this.i18n), 'polite');

    this.stopFrame = subscribeFrame(() => {
      if (this.holdStarted === undefined || this.config() !== this.holdConfig || !this.requiresHold() || this.blocked() || this.document.hidden) {
        this.cancelHold();

        return false;
      }

      const progress = this.holdFraction();

      this.progress.set(progress);

      if (progress >= 1) {
        this.cancelHold();
        this.complete();

        return false;
      }

      return true;
    });
  }

  private holdFraction(): number {
    const duration = this.holdDurationMs();

    return this.holdStarted === undefined ? 0 : duration === 0 ? 1 : Math.min(1, (performance.now() - this.holdStarted) / duration);
  }

  private cancelHold(): void {
    const pointer = this.pointerId;
    const element = this.elementRef.nativeElement;

    this.pointerId = undefined;
    this.holdKey = undefined;
    this.holdStarted = undefined;
    this.holdConfig = undefined;
    this.holding.set(false);
    this.stopFrame?.();
    this.stopFrame = undefined;
    this.progress.set(0);

    if (pointer !== undefined && element.hasPointerCapture?.(pointer)) element.releasePointerCapture(pointer);
  }

  private clearArmed(): void {
    this.armed = false;
    clearTimeout(this.armedTimer);
    this.armedTimer = undefined;
  }

  private complete(): void {
    const config: IButtonActionConfig = this.config();
    const label = config.successLabel ?? config.successText ?? (this.buttonType() === 'copy' ? 'Copied to clipboard' : 'Confirmed');
    const duration = config.resetAfterMs ?? 1600;
    const toast = config.toast;

    this.succeeded.set(true);

    if (!toast) void this.liveAnnouncer.announce(resolveText(label, this.i18n), 'polite');

    clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout(
      () => {
        this.succeeded.set(false);
      },
      Number.isFinite(duration) ? Math.max(0, duration) : 1600
    );

    if (toast) {
      const feedback = typeof toast === 'object' ? toast : {};

      this.toastrService.queueToast<IButtonFeedbackConfig, undefined, ButtonFeedbackToast>(ButtonFeedbackToast, {
        position: feedback.position ?? 'bottom-right',
        modal: this.modalRef ?? undefined,
        durationInMs: feedback.durationInMs ?? 2400,
        showCloseButton: feedback.durationInMs === 0,
        showProgressBar: false,
        data: { ...feedback, content: feedback.content ?? label }
      });
    }

    if (this.buttonType() === 'copy') this.source()?.copied();
    else this.source()?.confirmed();
  }

  //#endregion
}
