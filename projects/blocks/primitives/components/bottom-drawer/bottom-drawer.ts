import type { InputSignal, InputSignalWithTransform, ModelSignal, OutputEmitterRef, Signal, WritableSignal } from '@angular/core';

import { CdkTrapFocus } from '@angular/cdk/a11y';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { DOCUMENT, isPlatformBrowser, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  model,
  NgZone,
  output,
  PLATFORM_ID,
  signal,
  TemplateRef,
  untracked,
  viewChild,
  ViewContainerRef
} from '@angular/core';

import type { IBorderConfig } from '@filip.mazev/blocks/core';
import type { IBottomDrawerGestureConfig } from '@primitives/interfaces/ibottom-drawer-gesture-config.interface';

import {
  BX_I18N,
  BxA11yService,
  BxBorderDirective,
  inheritOverlayTheme,
  ResolvableText,
  resolveText,
  ScrollLockService,
  uuidv4
} from '@filip.mazev/blocks/core';
import { BxSurfaceDirective } from '@filip.mazev/blocks/effects';
import {
  createSpringMotion,
  GestureVelocity,
  inheritGlassLighting,
  ISpringMotion,
  MOTION_PRESETS,
  paintMotionStyles,
  refreshGlassLighting
} from '@filip.mazev/blocks/effects/runtime';
import { Icon, IconName } from '@filip.mazev/blocks/icons';

import { LoadingSpinner } from '@primitives/components/loading-spinner/loading-spinner';
import {
  BOTTOM_DRAWER_MIN_TRANSITION_DURATION,
  BOTTOM_DRAWER_MOTION_REFERENCE_HEIGHT,
  BOTTOM_DRAWER_TRANSITION_DURATION
} from '@primitives/constants/bottom-drawer.constants';
import { resolveDrawerRelease } from '@primitives/helpers/bottom-drawer.helpers';
import { BX_BOTTOM_DRAWER_MOTION } from '@primitives/tokens/bottom-drawer-motion.token';
import { BottomDrawerCloseReason, BottomDrawerHandleAction, BottomDrawerSize } from '@primitives/types/bottom-drawer.types';

/**
 * Reusable Blocks bottom drawer with an optional modal backdrop, focus trap, scroll lock, swipe dismissal and spring settling.
 *
 * The drawer renders into a CDK overlay when used standalone. Set `embedded` when an owning overlay, such as the Modal bottom-sheet presentation,
 * already provides the backdrop, focus trap, scroll lock and Escape handling; the drawer then renders its surface in place without competing for those
 * responsibilities.
 */
@Component({
  selector: 'bx-bottom-drawer',
  imports: [BxBorderDirective, BxSurfaceDirective, CdkTrapFocus, Icon, LoadingSpinner, NgClass, NgTemplateOutlet],
  templateUrl: './bottom-drawer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './bottom-drawer.scss'
})
export class BottomDrawer {
  private readonly overlay = inject(Overlay);
  private readonly ngZone = inject(NgZone);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly i18n = inject(BX_I18N, { optional: true });
  private readonly bxA11yService = inject(BxA11yService);
  private readonly scrollLockService = inject(ScrollLockService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly motionObserver = inject(BX_BOTTOM_DRAWER_MOTION, { optional: true });

  private readonly browser: boolean = isPlatformBrowser(this.platformId);

  private readonly entranceHeight: WritableSignal<number> = signal(0);

  private readonly isEntering: WritableSignal<boolean> = signal(false);
  private readonly isClosing: WritableSignal<boolean> = signal(false);

  private readonly lockId: string = `bx-drawer-${uuidv4()}`;

  private readonly surfaceTemplate: Signal<TemplateRef<unknown> | undefined> = viewChild<TemplateRef<unknown>>('surfaceTemplate');
  private readonly handleZone: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('handleZone');
  private readonly surface: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('surface');

  protected readonly resolvedMaxHeight: Signal<string> = computed(() => this.maxHeight() || (this.size() === 'full' ? '100dvh' : '92dvh'));
  protected readonly resolvedHandleLabel: Signal<string> = computed(() =>
    resolveText(this.expandable() && (this.handleAction() === 'resize' || !this.dismissible()) ? this.resizeLabel() : this.closeLabel(), this.i18n)
  );
  protected readonly duration: Signal<number> = computed(() => {
    if (this.bxA11yService.isReducedMotion()) return 0;

    const requested = this.animationDuration();
    const duration = Number.isFinite(requested) ? Math.max(0, requested) : BOTTOM_DRAWER_TRANSITION_DURATION;

    if (duration !== BOTTOM_DRAWER_TRANSITION_DURATION || this.entranceHeight() === 0) return duration;

    return Math.max(BOTTOM_DRAWER_MIN_TRANSITION_DURATION, duration * Math.min(1, this.entranceHeight() / BOTTOM_DRAWER_MOTION_REFERENCE_HEIGHT));
  });

  protected readonly rendered: WritableSignal<boolean> = signal(false);

  protected readonly titleId: string = `bx-drawer-title-${uuidv4()}`;

  protected readonly resolvedTitle: Signal<string> = computed(() => resolveText(this.title(), this.i18n));
  protected readonly resolvedSubtitle: Signal<string> = computed(() => resolveText(this.subtitle(), this.i18n));
  protected readonly resolvedAriaLabel: Signal<string> = computed(() => resolveText(this.ariaLabel(), this.i18n));
  protected readonly resolvedCloseLabel: Signal<string> = computed(() => resolveText(this.closeLabel(), this.i18n));
  protected readonly isDismissible: Signal<boolean> = computed(() => this.dismissible() && !this.busy() && !this.disabled());
  protected readonly showHeader: Signal<boolean> = computed(
    () => this.headerVisible() ?? !!(this.title() || this.subtitle() || this.icon() || this.showCloseButton() || this.busy())
  );

  /** Optional token-based border and corner overrides for the rendered surface. Omission preserves component defaults. */
  public readonly borderConfig: InputSignal<IBorderConfig | undefined> = input<IBorderConfig | undefined>(undefined);

  /** Whether the drawer is open; supports two-way binding through `[(open)]`. Defaults to `false`. */
  public readonly open: ModelSignal<boolean> = model<boolean>(false);
  /** Current downward drag displacement in CSS pixels; supports two-way binding for hosts that coordinate dismissal motion. Defaults to `0`. */
  public readonly offset: ModelSignal<number> = model<number>(0);

  /** Maximum default entrance/exit duration in milliseconds, initially 175. Short drawers adapt down to 110ms; nondefault values are honored. Detents use the shared spring. */
  public readonly animationDuration: InputSignal<number> = input(BOTTOM_DRAWER_TRANSITION_DURATION);
  /** Whether the drawer provides its own overlay, backdrop, focus trap, scroll lock and Escape handling. Defaults to `true`. */
  public readonly modal: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether the drawer renders its surface in the owner's DOM instead of creating an overlay. Defaults to `false`. */
  public readonly embedded: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Whether user-initiated dismissal is allowed. Defaults to `true`. */
  public readonly dismissible: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether a successful close request closes the drawer automatically. Set false when the owner controls `open` and performs its own guarded close. Defaults to `true`. */
  public readonly autoClose: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether clicking the backdrop requests dismissal. Defaults to `true`. */
  public readonly closeOnBackdrop: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether a backdrop is rendered behind a modal drawer. Defaults to `true`. */
  public readonly showBackdrop: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether the drag handle is rendered. Defaults to `true`. */
  public readonly showHandle: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether a downward fling from any detent or dragging below the lowest detent can dismiss the drawer. Defaults to true; resizing is controlled separately. */
  public readonly swipeToDismiss: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether the close action is rendered in the header. Defaults to `true`. */
  public readonly showCloseButton: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether the footer stays visible while the body scrolls. Defaults to `true`. */
  public readonly stickyFooter: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether focus moves into the drawer when it opens in modal mode. Defaults to `true`. */
  public readonly autoFocus: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Whether asynchronous work is in progress; shows a busy indicator, marks the drawer busy and blocks dismissal. Defaults to `false`. */
  public readonly busy: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Whether drawer interactions are disabled while content remains readable. Defaults to `false`. */
  public readonly disabled: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Initial content-height cap before resolving detents. Defaults to auto; expandable drawers can subsequently reach maxHeight. */
  public readonly size: InputSignal<BottomDrawerSize> = input<BottomDrawerSize>('auto');
  /** CSS maximum height. Defaults to an empty automatic value: 92dvh normally, 100dvh for full size. Nonempty values cap every preset. */
  public readonly maxHeight: InputSignal<string> = input('');
  /** Resting heights as fractions of available height, in (0, 1]. Defaults to the measured initial height and maximum when expandable. */
  public readonly detents: InputSignal<readonly number[]> = input<readonly number[]>([]);
  /** Initial resting fraction of available height. Omission preserves the content/preset height; clamped to configured detents. */
  public readonly initialDetent: InputSignal<number | undefined> = input<number | undefined>(undefined);
  /** Minimum resting fraction of available height, default 0. Does not prevent an allowed dismissal. */
  public readonly minDetent: InputSignal<number> = input(0);
  /** Whether upward dragging and handle activation can expand the drawer. Defaults to true; false preserves a fixed initial height. */
  public readonly expandable: InputSignal<boolean> = input(true);
  /** Optional drag, collapse, expansion and dismissal thresholds. Omitted properties use shared defaults. */
  public readonly gestureConfig: InputSignal<IBottomDrawerGestureConfig> = input<IBottomDrawerGestureConfig>({});
  /** Translated accessible name for the resizable handle. Defaults to Resize drawer; activation cycles through resting heights. */
  public readonly resizeLabel: InputSignal<ResolvableText> = input<ResolvableText>('Resize drawer');
  /** Grabber activation behavior, default close for compatibility. Resize cycles detents. Nondismissible expandable grabbers cycle heights in either mode. */
  public readonly handleAction: InputSignal<BottomDrawerHandleAction> = input<BottomDrawerHandleAction>('close');
  /** Optional heading rendered in the drawer header; translation keys resolve through BX_I18N. Optional. */
  public readonly title: InputSignal<ResolvableText | undefined> = input<ResolvableText | undefined>(undefined);
  /** Optional supporting text rendered below the heading; translation keys resolve through BX_I18N. Optional. */
  public readonly subtitle: InputSignal<ResolvableText | undefined> = input<ResolvableText | undefined>(undefined);
  /** Optional Blocks icon rendered before the heading. Optional. */
  public readonly icon: InputSignal<IconName | undefined> = input<IconName | undefined>(undefined);
  /** Accessible name of the drawer when no visible heading names it; translation keys resolve through BX_I18N. Optional. */
  public readonly ariaLabel: InputSignal<ResolvableText | undefined> = input<ResolvableText | undefined>(undefined);
  /** Accessible name of the close action and drag handle; translation keys resolve through BX_I18N. Defaults to `'Close'`. */
  public readonly closeLabel: InputSignal<ResolvableText> = input<ResolvableText>('Close');
  /** Whether the header row is rendered; omission derives visibility from the configured heading, close action and busy state. Optional. */
  public readonly headerVisible: InputSignal<boolean | undefined> = input<boolean | undefined>(undefined);
  /** Optional application CSS class applied to the drawer surface. Defaults to `''`. */
  public readonly panelClass: InputSignal<string> = input('');
  /** Optional inline styles applied to the drawer surface. Defaults to `''`. */
  public readonly panelStyle: InputSignal<string> = input('');
  /** Optional DOM identifier applied to the drawer surface. Defaults to `''`. */
  public readonly surfaceId: InputSignal<string> = input('');
  /** Optional asynchronous guard consulted before a dismissal; returning false keeps the drawer open. Optional. */
  public readonly closeGuard: InputSignal<(() => boolean | Promise<boolean>) | undefined> = input<(() => boolean | Promise<boolean>) | undefined>(undefined);

  /** Emits the committed resting height in CSS pixels after pointer or keyboard resizing, never during preview or cancellation. */
  public readonly detentChange: OutputEmitterRef<number> = output<number>();
  /** Emits the requested close reason before the close guard runs. */
  public readonly closeRequest: OutputEmitterRef<BottomDrawerCloseReason> = output<BottomDrawerCloseReason>();
  /** Emits after the drawer has closed successfully. */
  public readonly closed: OutputEmitterRef<BottomDrawerCloseReason> = output<BottomDrawerCloseReason>();
  /** Emits when a close guard or dismissal policy rejected a close request. */
  public readonly closeCancelled: OutputEmitterRef<BottomDrawerCloseReason> = output<BottomDrawerCloseReason>();

  private heights: number[] = [];
  private viewportHeight: number = 0;
  private restingHeight: number = 0;
  private visibleHeight: number = 0;
  private maximumHeight: number = 0;
  private displacement: number = 0;
  private cleanupDrag: (() => void) | undefined;
  private disconnectTheme: (() => void) | undefined;
  private disconnectLighting: (() => void) | undefined;
  private overlayRef: OverlayRef | undefined;
  private originElement: HTMLElement | undefined;
  private returnMotion: ISpringMotion | undefined;
  private exitPromise: Promise<void> | undefined;
  private finishExit: (() => void) | undefined;
  private exitRevision: number = 0;
  private guardRevision: number = 0;
  private guardPending: boolean = false;
  private suppressClick: boolean = false;
  private releaseVelocity: number = 0;
  private releaseAt: number = 0;

  constructor() {
    effect(() => {
      const open = this.open();
      const embedded = this.embedded();
      const modal = this.modal();

      this.surfaceTemplate();

      if (!this.browser || embedded) return;

      untracked(() => {
        if (open) this.attach(modal);
        else this.detach();
      });
    });

    effect((onCleanup) => {
      if (!this.browser || !this.embedded()) return;

      const open = this.open();
      const win = this.document.defaultView;

      if (open) {
        this.cancelExit();
        this.returnMotion?.destroy();
        this.surface()?.nativeElement.classList.remove('is-exiting');
        this.rendered.set(true);
        this.isEntering.set(true);
        this.isClosing.set(false);

        const frame = win?.requestAnimationFrame(() => {
          if (!this.open() || this.destroyRef.destroyed) return;

          this.isEntering.set(false);
          this.startDragDetection();
        });

        onCleanup(() => win?.cancelAnimationFrame(frame ?? 0));
      } else {
        this.cleanupDrag?.();
        this.cleanupDrag = undefined;
        this.isClosing.set(true);

        const revision = this.exitRevision;

        void this.animateExit().then(() => {
          if (!this.open() && !this.destroyRef.destroyed && revision === this.exitRevision) this.rendered.set(false);
        });
      }
    });

    effect(() => {
      if (this.bxA11yService.isReducedMotion()) this.returnMotion?.retarget([this.isClosing() ? this.visibleHeight : this.restingHeight], true);
    });

    effect(() => {
      const offset = this.offset();
      const surface = this.surface()?.nativeElement;

      if (surface && this.open() && !this.isClosing() && !this.isEntering()) {
        untracked(() => paintMotionStyles(surface, { '--bx-drawer-offset': `${Math.max(0, offset)}px` }));
      }
    });

    this.destroyRef.onDestroy(() => {
      this.guardRevision += 1;
      this.cleanup();
      this.scrollLockService.enableScroll(this.lockId);
    });
  }

  /** Open the drawer through the same state used by two-way binding. */
  public show(): void {
    this.open.set(true);
  }

  /**
   * Request programmatic dismissal using the shared guard and busy-state policy.
   *
   * @param reason - Close reason reported to consumers. Defaults to `'programmatic'`.
   */
  public close(reason: BottomDrawerCloseReason = 'programmatic'): void {
    this.requestClose(reason);
  }

  /** Wait until the surface is completely outside the viewport; resolves on interrupted reopening or destruction too. Open drawers resolve immediately. */
  public whenClosed(): Promise<void> {
    return this.open() ? Promise.resolve() : this.animateExit();
  }

  protected onHandleClick(event: MouseEvent): void {
    if (this.suppressClick && event.detail !== 0) {
      this.suppressClick = false;

      return;
    }

    if ((this.handleAction() === 'resize' || !this.dismissible()) && this.expandable()) this.onResizeClick();
    else if (this.isDismissible()) this.requestClose('close-button');
  }

  protected onHandleKeydown(event: KeyboardEvent): void {
    if (!this.expandable() || this.busy() || this.disabled()) return;

    const key = event.key;
    const target =
      key === 'ArrowUp'
        ? this.heights.find((height) => height > this.restingHeight + 1)
        : key === 'ArrowDown'
          ? [...this.heights].reverse().find((height) => height < this.restingHeight - 1)
          : key === 'Home'
            ? this.heights[0]
            : key === 'End'
              ? this.heights.at(-1)
              : undefined;

    if (target === undefined) return;

    event.preventDefault();
    event.stopPropagation();
    this.settle(target, 0, true);
  }

  protected onResizeClick(): void {
    if (!this.expandable() || this.busy() || this.disabled()) return;

    const next = this.heights.find((value) => value > this.restingHeight + 1) ?? this.heights[0];

    if (next !== undefined) this.settle(next, 0, true);
  }

  protected onCloseClick(): void {
    if (this.isDismissible()) this.requestClose('close-button');
  }

  protected sizeClass(): string {
    return `is-size-${this.size()}`;
  }

  //#region Helpers

  private requestClose(reason: BottomDrawerCloseReason): void {
    if (!this.open() || this.isClosing() || this.guardPending) return;

    this.closeRequest.emit(reason);

    if (reason !== 'programmatic' && !this.isDismissible()) {
      this.closeCancelled.emit(reason);

      return;
    }

    if (this.busy()) {
      this.closeCancelled.emit(reason);

      return;
    }

    if (!this.autoClose()) return;

    const guard = this.closeGuard();
    const revision = ++this.guardRevision;

    if (!guard) {
      this.commitClose(reason);

      return;
    }

    this.guardPending = true;

    Promise.resolve()
      .then(() => guard())
      .then((allowed) => {
        if (revision !== this.guardRevision || this.destroyRef.destroyed || !this.open()) return;

        if (allowed) this.commitClose(reason);
        else this.closeCancelled.emit(reason);
      })
      .catch(() => {
        if (revision === this.guardRevision && !this.destroyRef.destroyed) this.closeCancelled.emit(reason);
      })
      .finally(() => {
        this.guardPending = false;
      });
  }

  private commitClose(reason: BottomDrawerCloseReason): void {
    this.isClosing.set(true);
    this.open.set(false);
    this.closed.emit(reason);
  }

  private attach(modal: boolean): void {
    this.cancelExit();

    if (this.overlayRef) {
      this.returnMotion?.destroy();
      this.surface()?.nativeElement.classList.remove('is-exiting');
      this.isClosing.set(false);
      this.isEntering.set(false);
      this.startDragDetection();

      return;
    }

    const template = this.surfaceTemplate();

    if (!template) return;

    this.originElement = this.document.activeElement instanceof HTMLElement ? this.document.activeElement : undefined;
    this.isEntering.set(true);

    const overlayRef = this.overlay.create({
      positionStrategy: this.overlay.position().global().bottom('0').centerHorizontally(),
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      hasBackdrop: modal && this.showBackdrop(),
      backdropClass: 'bx-drawer-backdrop',
      panelClass: 'bx-drawer-overlay-pane'
    });

    this.overlayRef = overlayRef;

    const pane = overlayRef.overlayElement;

    pane.setAttribute('role', 'presentation');
    this.disconnectTheme = inheritOverlayTheme(this.originElement ?? this.viewContainerRef.element.nativeElement, pane);

    if (this.originElement) this.disconnectLighting = inheritGlassLighting(pane, this.originElement);

    overlayRef.attach(new TemplatePortal(template, this.viewContainerRef));
    overlayRef.updatePosition();

    if (modal) {
      this.scrollLockService.disableScroll(this.lockId, {
        containedOverlay: !!overlayRef.backdropElement,
        handleTouchInput: true,
        mobileOnlyTouchPrevention: true
      });
    }

    if (modal) {
      overlayRef.keydownEvents().subscribe((event) => {
        if (event.key !== 'Escape' || event.defaultPrevented || pane.closest('[inert]')) return;

        event.preventDefault();
        event.stopPropagation();
        this.requestClose('escape');
      });
    }

    overlayRef.backdropClick().subscribe(() => {
      if (this.closeOnBackdrop()) this.requestClose('backdrop');
    });

    this.document.defaultView?.requestAnimationFrame(() => {
      if (!this.open() || this.destroyRef.destroyed) return;

      this.isEntering.set(false);
      this.startDragDetection();
      this.focusInitial();
    });
  }

  private detach(): void {
    const overlayRef = this.overlayRef;

    if (!overlayRef) return;

    this.cleanupDrag?.();
    this.cleanupDrag = undefined;
    this.isClosing.set(true);

    const revision = this.exitRevision;
    const completion = this.animateExit();

    const finish = (): void => {
      if (this.open() || this.overlayRef !== overlayRef || revision !== this.exitRevision) return;

      this.disconnectTheme?.();
      this.disconnectTheme = undefined;
      this.disconnectLighting?.();
      this.disconnectLighting = undefined;
      this.returnMotion?.destroy();
      overlayRef.dispose();
      this.overlayRef = undefined;
      this.offset.set(0);
      this.isClosing.set(false);
      this.scrollLockService.enableScroll(this.lockId);
      this.restoreFocus();
    };

    if (this.duration() === 0) {
      finish();

      return;
    }

    void completion.then(finish);
  }

  private focusInitial(): void {
    if (!this.modal() || !this.autoFocus() || this.embedded()) return;

    const surface = this.surface()?.nativeElement;

    if (!surface) return;

    const first = surface.querySelector<HTMLElement>(
      'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
    );

    (first ?? surface).focus({ preventScroll: true });
  }

  private restoreFocus(): void {
    const origin = this.originElement;

    this.originElement = undefined;

    if (origin && origin.isConnected) origin.focus({ preventScroll: true });
  }

  private animateExit(): Promise<void> {
    const surface = this.surface()?.nativeElement;

    if (!surface) return Promise.resolve();

    if (this.exitPromise) return this.exitPromise;

    this.exitPromise = new Promise<void>((resolve) => {
      this.finishExit = resolve;
    });

    // Capture the painted position before stopping an interrupted native entrance transition.
    const height = surface.getBoundingClientRect().height;
    const transform = surface.ownerDocument.defaultView?.getComputedStyle(surface).transform ?? 'none';
    const paintedOffset = transform !== 'none' && typeof DOMMatrixReadOnly === 'function' ? new DOMMatrixReadOnly(transform).m42 : this.displacement;
    const offset = Math.max(0, Math.min(height, paintedOffset));

    this.visibleHeight = height;
    this.entranceHeight.set(height);
    this.returnMotion?.destroy();
    surface.classList.add('is-exiting');
    paintMotionStyles(surface, { 'block-size': `${height}px` });

    const velocity = (this.document.defaultView?.performance.now() ?? 0) - this.releaseAt < 100 ? this.releaseVelocity : 0;

    const rate = BOTTOM_DRAWER_TRANSITION_DURATION / Math.max(1, this.duration());

    this.releaseVelocity = 0;
    this.returnMotion = this.ngZone.runOutsideAngular(() =>
      createSpringMotion(
        [offset],
        ([position]) => {
          const displacement = Math.max(0, Math.min(height, position));

          this.displacement = displacement;

          paintMotionStyles(surface, { '--bx-drawer-offset': `${displacement}px`, '--bx-drawer-dismiss-progress': `${displacement / Math.max(1, height)}` });
          this.motionObserver?.(displacement, Math.max(1, height));

          if (height - displacement <= 0.5) {
            paintMotionStyles(surface, { '--bx-drawer-offset': `${height + 1}px`, '--bx-drawer-dismiss-progress': '1' });
            this.finishExit?.();
            this.finishExit = undefined;
            this.returnMotion?.destroy();
          }
        },
        { ...MOTION_PRESETS.snappy, stiffness: MOTION_PRESETS.snappy.stiffness * rate * rate, damping: MOTION_PRESETS.snappy.damping * rate }
      )
    );
    this.returnMotion.track([offset], [velocity]);
    this.returnMotion.retarget([height + 1], this.duration() === 0);

    return this.exitPromise;
  }

  private cancelExit(): void {
    this.exitRevision += 1;
    this.finishExit?.();
    this.finishExit = undefined;
    this.exitPromise = undefined;
  }

  private settle(height: number, velocity: number, commit: boolean): void {
    const target = Math.max(this.heights[0] ?? height, Math.min(this.maximumHeight, height));

    let refreshed = false;

    this.returnMotion?.destroy();
    this.returnMotion = this.ngZone.runOutsideAngular(() =>
      createSpringMotion(
        [this.visibleHeight - this.displacement],
        ([position], [speed]) => {
          this.paintHeight(position);

          if (!refreshed && Math.abs(position - target) < 0.5 && Math.abs(speed) < 2) {
            refreshed = true;

            const surface = this.surface()?.nativeElement;

            if (surface) refreshGlassLighting(surface);
          }
        },
        MOTION_PRESETS.smooth
      )
    );
    this.returnMotion.track([this.visibleHeight - this.displacement], [velocity]);
    this.returnMotion.retarget([target], !this.isAnimated() || this.animationDuration() === 0);
    this.restingHeight = target;

    if (commit) this.detentChange.emit(target);
  }

  private paintHeight(height: number): void {
    const surface = this.surface()?.nativeElement;

    if (!surface) return;

    const lowest = this.heights[0] ?? height;

    this.visibleHeight = Math.max(lowest, Math.min(this.maximumHeight, height));
    this.displacement = Math.max(0, lowest - height);
    paintMotionStyles(surface, {
      'block-size': `${this.visibleHeight}px`,
      '--bx-drawer-offset': `${this.displacement}px`,
      '--bx-drawer-dismiss-progress': `${Math.min(1, this.displacement / Math.max(1, this.visibleHeight))}`
    });
    this.offset.set(this.displacement);
    this.motionObserver?.(this.displacement, Math.max(1, this.visibleHeight));
    surface.classList.toggle('is-tall', this.visibleHeight > this.viewportHeight * 0.68 + 0.5);
    surface.classList.add('is-settling');
  }

  private startDragDetection(): void {
    if (!this.browser || this.cleanupDrag) return;

    const zone = this.handleZone()?.nativeElement;
    const host = this.surface()?.nativeElement;
    const capture = zone?.querySelector('button');
    const doc = host?.ownerDocument;
    const win = doc?.defaultView;

    if (!host || !doc || !win) return;

    const measure = (): void => {
      const viewport = win.visualViewport;
      const available = Math.max(0, Math.min(viewport?.height ?? win.innerHeight, win.innerHeight));

      this.viewportHeight = available;
      host.style.setProperty(
        '--bx-drawer-viewport-inset',
        `${Math.max(0, win.innerHeight - ((viewport?.offsetTop ?? 0) + (viewport?.height ?? win.innerHeight)))}px`
      );

      const original = host.style.blockSize;
      const priority = host.style.getPropertyPriority('block-size');

      host.classList.add('is-measuring');
      host.style.setProperty('block-size', `${available}px`);
      this.maximumHeight = Math.min(available, host.getBoundingClientRect().height);
      host.classList.remove('is-measuring');

      if (original) host.style.setProperty('block-size', original, priority);
      else host.style.removeProperty('block-size');

      const initial = this.restingHeight || host.getBoundingClientRect().height;
      const minDetent = this.minDetent();
      const minimum = Math.max(1, Math.min(1, Math.max(0, Number.isFinite(minDetent) ? minDetent : 0)) * this.maximumHeight);
      const configured = this.detents()
        .filter((value) => Number.isFinite(value) && value > 0 && value <= 1)
        .map((value) => value * this.maximumHeight);
      const preferred = this.initialDetent();
      const initialHeight = Math.max(
        minimum,
        Math.min(
          this.maximumHeight,
          this.restingHeight === 0 && preferred !== undefined && Number.isFinite(preferred) ? preferred * this.maximumHeight : initial
        )
      );
      const heights = this.expandable() ? [...configured, ...(configured.length ? [] : [initialHeight, this.maximumHeight])] : [initialHeight];

      this.heights = [...new Set(heights.map((value) => Math.max(minimum, Math.min(this.maximumHeight, value))))].sort((a, b) => a - b);
      this.restingHeight = this.heights.reduce((a, b) => (Math.abs(b - initialHeight) < Math.abs(a - initialHeight) ? b : a));
      this.entranceHeight.set(this.restingHeight);
      this.paintHeight(this.restingHeight);
      host.classList.add('has-resting-height');
      host.classList.remove('is-settling');
    };

    measure();

    let pointerId: number | undefined;
    let startY = 0;
    let startX = 0;
    let origin = 0;
    let moved = false;
    let velocity: GestureVelocity | undefined;
    let lastY = 0;
    let lastTime = 0;
    let acceleration = 0;
    let pendingHeight = 0;
    let frame = 0;

    const paint = (): void => {
      frame = 0;
      this.paintHeight(pendingHeight);
    };

    const finish = (cancelled: boolean, timestamp: number): void => {
      if (pointerId === undefined) return;

      const captured = pointerId;

      pointerId = undefined;
      win.cancelAnimationFrame(frame);

      if (moved) paint();

      host.classList.remove('is-dragging');

      if (capture?.hasPointerCapture(captured)) capture.releasePointerCapture(captured);

      cancelled ||= this.busy() || this.disabled();

      const speed = cancelled ? 0 : -(velocity?.velocity(timestamp) ?? 0);
      const canDismiss = this.swipeToDismiss() && this.isDismissible();
      const target = cancelled
        ? origin
        : resolveDrawerRelease(this.heights, origin, this.visibleHeight - this.displacement, speed, this.gestureConfig(), canDismiss, acceleration);

      this.suppressClick = moved;
      this.ngZone.run(() => {
        if (moved && target === 0 && !cancelled && canDismiss) {
          this.releaseVelocity = -speed;
          this.releaseAt = win.performance.now();
          this.requestClose('swipe');
        }

        if (this.open()) this.settle(target || origin, speed, !cancelled && target !== 0 && target !== origin);
      });
    };

    const cancel = (): void => finish(true, 0);
    const pointerDown = (event: PointerEvent): void => {
      if (!event.isPrimary || event.button !== 0 || pointerId !== undefined || !this.open() || this.busy() || this.disabled()) return;

      if (!this.expandable() && (!this.swipeToDismiss() || !this.isDismissible())) return;

      this.returnMotion?.destroy();
      this.returnMotion = undefined;
      this.suppressClick = false;
      pointerId = event.pointerId;
      startY = event.clientY;
      startX = event.clientX;
      origin = this.restingHeight;
      pendingHeight = this.visibleHeight - this.displacement;
      startY += pendingHeight - origin;
      moved = false;
      lastY = event.clientY;
      lastTime = event.timeStamp;
      acceleration = 0;
      velocity = new GestureVelocity(lastY, lastTime);
      capture?.setPointerCapture(event.pointerId);
    };

    const pointerMove = (event: PointerEvent): void => {
      if (event.pointerId !== pointerId) return;

      const distance = event.clientY - startY;
      const config = this.gestureConfig();

      if (velocity && event.clientY !== lastY && event.timeStamp > lastTime) {
        const previous = velocity.velocity(event.timeStamp);

        velocity.update(event.clientY, event.timeStamp);
        acceleration = previous > 0 ? ((velocity.velocity(event.timeStamp) - previous) * 1000) / (event.timeStamp - lastTime) : 0;
        lastTime = event.timeStamp;
        lastY = event.clientY;
      }

      if (
        !moved &&
        (Math.abs(distance) < (config.activationDistance ?? 4) || Math.abs(distance) < Math.abs(event.clientX - startX) * (config.axisRatio ?? 1.2))
      )
        return;

      moved = true;
      host.classList.add('is-dragging');

      if (event.cancelable) event.preventDefault();

      pendingHeight = Math.max(0, Math.min(this.heights.at(-1) ?? this.maximumHeight, origin - distance));

      if (!this.isDismissible() || !this.swipeToDismiss()) pendingHeight = Math.max(this.heights[0], pendingHeight);

      if (!frame) frame = win.requestAnimationFrame(paint);
    };

    const pointerUp = (event: PointerEvent): void => {
      if (event.pointerId !== pointerId) return;

      pointerMove(event);
      finish(false, event.timeStamp);
    };

    const pointerCancel = (event: PointerEvent): void => {
      if (event.pointerId === pointerId) cancel();
    };

    const keydown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || pointerId === undefined) return;

      event.preventDefault();
      event.stopPropagation();
      cancel();
    };

    const visibility = (): void => {
      if (doc.hidden) cancel();
    };

    const resize = (): void => {
      cancel();
      this.returnMotion?.destroy();
      measure();
    };

    this.ngZone.runOutsideAngular(() => {
      zone?.addEventListener('pointerdown', pointerDown);
      zone?.addEventListener('pointermove', pointerMove, { passive: false });
      zone?.addEventListener('pointerup', pointerUp);
      zone?.addEventListener('pointercancel', pointerCancel);
      zone?.addEventListener('lostpointercapture', pointerCancel);
      doc.addEventListener('keydown', keydown, true);
      doc.addEventListener('visibilitychange', visibility);
      win.addEventListener('blur', cancel);
      win.addEventListener('resize', resize);
      win.visualViewport?.addEventListener('resize', resize);
      win.visualViewport?.addEventListener('scroll', resize);
    });
    this.cleanupDrag = () => {
      cancel();
      win.cancelAnimationFrame(frame);
      zone?.removeEventListener('pointerdown', pointerDown);
      zone?.removeEventListener('pointermove', pointerMove);
      zone?.removeEventListener('pointerup', pointerUp);
      zone?.removeEventListener('pointercancel', pointerCancel);
      zone?.removeEventListener('lostpointercapture', pointerCancel);
      doc.removeEventListener('keydown', keydown, true);
      doc.removeEventListener('visibilitychange', visibility);
      win.removeEventListener('blur', cancel);
      win.removeEventListener('resize', resize);
      win.visualViewport?.removeEventListener('resize', resize);
      win.visualViewport?.removeEventListener('scroll', resize);
      this.restingHeight = 0;
    };
  }

  private isAnimated(): boolean {
    return !this.bxA11yService.isReducedMotion();
  }

  private cleanup(): void {
    this.cancelExit();
    this.cleanupDrag?.();
    this.cleanupDrag = undefined;
    this.returnMotion?.destroy();
    this.returnMotion = undefined;
    this.disconnectTheme?.();
    this.disconnectLighting?.();
    this.overlayRef?.dispose();
    this.overlayRef = undefined;
  }

  //#endregion
}
