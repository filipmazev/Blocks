import type { Signal, WritableSignal } from '@angular/core';

import { CdkTrapFocus } from '@angular/cdk/a11y';
import { DOCUMENT, NgClass } from '@angular/common';
import {
  afterRenderEffect,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  signal,
  TemplateRef,
  untracked,
  viewChild,
  viewChildren,
  ViewContainerRef
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { filter, finalize, from, fromEvent, Observable, of, Subject, take } from 'rxjs';

import type { IWindowDimensions } from '@filip.mazev/blocks/core';

import {
  BreakpointKey,
  BX_I18N,
  BxA11yService,
  isTextWithKey,
  resolveText,
  ScrollLockService,
  uuidv4,
  WindowDimensionsService
} from '@filip.mazev/blocks/core';
import { paintMotionStyles } from '@filip.mazev/blocks/effects/runtime';
import { BX_BOTTOM_DRAWER_MOTION } from '@filip.mazev/blocks/primitives';

import { ModalConfig } from '@modal/classes/modal-config';
import { ModalRef } from '@modal/classes/modal-ref';
import { ModalBackdrop } from '@modal/components/shared/ui/backdrop/modal-backdrop';
import { ModalBottomSheet } from '@modal/components/views/bottom-sheet/modal-bottom-sheet';
import { ModalCentered } from '@modal/components/views/centered/modal-centered';
import { ModalSide } from '@modal/components/views/side/modal-side';
import { IModal } from '@modal/interfaces/imodal.interface';
import { IModalCloseResult } from '@modal/interfaces/imodal-close-result.interface';
import { IModalComponent } from '@modal/interfaces/imodal-component.interface';
import { ModalService } from '@modal/services/modal.service';
import { ModalCloseMode, ModalLayout } from '@modal/types/modal.types';

import * as animConst from '@modal/constants/modal-animation.constants';

@Component({
  selector: 'bx-modal',
  hostDirectives: [CdkTrapFocus],
  providers: [
    {
      provide: BX_BOTTOM_DRAWER_MOTION,
      useFactory: () => {
        const nativeElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

        return (offset: number, height: number): void =>
          paintMotionStyles(nativeElement, { '--bx-drawer-dismiss-progress': `${Math.min(1, offset / height)}` });
      }
    }
  ],
  imports: [NgClass, ModalCentered, ModalSide, ModalBackdrop],
  host: {
    role: 'dialog',
    'aria-modal': 'true',
    tabindex: '-1',
    '[attr.data-bx-modal-task]': 'id()',
    '[attr.aria-label]': 'dialogLabelledBy() ? null : dialogLabel()',
    '[attr.aria-labelledby]': 'dialogLabelledBy()',
    '[attr.aria-describedby]': 'config().ariaDescribedBy || null',
    '[class.has-backdrop]': 'config().style.hasBackdrop',
    '[class.is-side]': 'isSide() && !isBottomSheetModalActive()',
    '[class.is-nested]': 'nestingDepth() > 0'
  },
  templateUrl: './modal-core.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modal-core.scss'
})
export class ModalCore<D, R, C extends IModal<D, R> = IModal<D, R>> implements IModalComponent<D, R, C>, OnInit, AfterViewInit, OnDestroy {
  private readonly i18n = inject(BX_I18N, { optional: true });
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly cdkTrapFocus = inject(CdkTrapFocus, { self: true });
  private readonly modalService = inject(ModalService);
  private readonly scrollLockService = inject(ScrollLockService);
  private readonly windowDimensionsService = inject(WindowDimensionsService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);
  private readonly bxA11yService = inject(BxA11yService);
  private readonly modalRef = inject<ModalRef<D, R, C>>(ModalRef);

  private readonly hasBackdrop: Signal<boolean> = computed(() => this.config().style.hasBackdrop);

  private readonly sideModalComponents: Signal<readonly ModalSide<unknown, unknown>[]> = viewChildren(ModalSide);
  private readonly centeredModalComponents: Signal<readonly ModalCentered<unknown, unknown>[]> = viewChildren(ModalCentered);

  protected readonly headerTemplate: WritableSignal<TemplateRef<void> | null> = signal<TemplateRef<void> | null>(null);
  protected readonly footerTemplate: WritableSignal<TemplateRef<void> | null> = signal<TemplateRef<void> | null>(null);

  protected readonly isBottomSheetModalActive: WritableSignal<boolean> = signal<boolean>(false);

  protected readonly windowDimensions: Signal<IWindowDimensions> = this.windowDimensionsService.dimensions;

  protected readonly id: Signal<string> = computed(() => this.config().id ?? this.scrollLockId);
  protected readonly dialogLabel: Signal<string> = computed(() => resolveText(this.config().ariaLabel ?? this.config().header?.text ?? 'Dialog', this.i18n));
  protected readonly dialogLabelledBy: Signal<string | null> = computed(
    () => this.config().ariaLabelledBy || (!this.config().ariaLabel && this.config().header?.text ? `${this.id()}-title` : null)
  );
  protected readonly hasBanner: Signal<boolean> = computed(() => {
    const config = this.config();
    const header = config.header;
    const text = header?.text;
    const hasText = text && (isTextWithKey(text) ? !!text.key : text.length > 0);

    return !!(hasText || header?.icon || header?.loading || (!config.disableClose && config.style.showCloseButton !== false && !this.headerTemplate()));
  });
  protected readonly hasDefaultContentWrapperClass: Signal<boolean> = computed(() => this.config().style.contentWrapper !== false);

  protected readonly modalContainer: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef>('modalContainer');
  protected readonly contentTemplate: Signal<TemplateRef<HTMLElement> | undefined> = viewChild<TemplateRef<HTMLElement>>('contentTemplate');
  protected readonly dynamicContainer: Signal<ViewContainerRef | undefined> = viewChild('dynamicContainer', {
    read: ViewContainerRef
  });

  /** Resolved configuration shared with the active ModalRef; updates reactively after patch(). */
  public readonly config: Signal<ModalConfig<D, R>> = this.modalRef.config;
  /** Resolved modal entrance/exit duration in milliseconds. */
  public readonly animationDuration: number = animConst.MODAL_DEFAULT_ANIM_DURATION;

  /** Current open state of the overlay. Initially `true`. */
  public readonly isOpen: WritableSignal<boolean> = signal<boolean>(true);

  /** Resolved modal layout after applying the current viewport breakpoint overrides. Initially `'center'`. */
  public readonly effectiveLayout: WritableSignal<ModalLayout> = signal<ModalLayout>('center');

  /** Whether the resolved modal layout uses centered presentation. Initially `false`. */
  public readonly isCentered: WritableSignal<boolean> = signal<boolean>(false);
  /** Whether the resolved modal layout uses a left or right side panel. Initially `false`. */
  public readonly isSide: WritableSignal<boolean> = signal<boolean>(false);

  /** Zero-based mounted dialog depth assigned by ModalService. Nested dialogs have independent backdrops. Initially zero. */
  public readonly nestingDepth: WritableSignal<number> = signal(0);

  /** Whether decorative motion is enabled after applying shared reduced-motion preferences. */
  public readonly isAnimated: Signal<boolean> = computed(() => !this.bxA11yService.isReducedMotion() && this.config().style.animate);

  /** Dynamically created content component reference assigned by the owning overlay service. */
  public componentRef?: ComponentRef<C>;
  /** Lifecycle callback receiving the final modal close mode and optional result. */
  public closeFunction?: (data: IModalCloseResult<R | undefined>) => void;
  /** Event source used by the modal host to publish backdrop pointer activations. */
  public backdropClickSubject: Subject<MouseEvent> = new Subject<MouseEvent>();
  /** Observable of backdrop pointer activations, independent of whether a close guard allows dismissal. */
  public backdropClick: Observable<MouseEvent> = this.backdropClickSubject.asObservable();

  private layoutFocus?: HTMLElement;
  private isCloseGuardPending: boolean = false;
  private scrollLockId: string = uuidv4();
  private _sortedBreakpoints: Array<{ width: number; layout: ModalLayout }> = [];
  private _currentVcr: ViewContainerRef | null = null;

  constructor() {
    this.cdkTrapFocus.autoCapture = true;
    this.initKeyboardSubscription();

    effect(() => {
      const containedOverlay = this.hasBackdrop();

      untracked(() => this.scrollLockService.disableScroll(this.scrollLockId, { containedOverlay, handleTouchInput: true, mobileOnlyTouchPrevention: true }));
    });

    afterRenderEffect(() => {
      this.dynamicContainer();
      this.effectiveLayout();

      const target = this.layoutFocus;

      if (!target?.isConnected) return;

      this.layoutFocus = undefined;

      if (!target.closest('[inert]')) target.focus({ preventScroll: true });
    });

    effect(() => {
      this.cdkTrapFocus.enabled = this.modalService.isTopmost(this.modalRef);
    });

    effect(() => {
      const width = this.windowDimensions().width;

      this.handleLayout(width);
    });

    effect(() => {
      const vcr = this.dynamicContainer();

      if (vcr && this.componentRef) {
        this._currentVcr = vcr;

        if (vcr.indexOf(this.componentRef.hostView) === -1) {
          vcr.insert(this.componentRef.hostView);
        }
      }
    });
  }

  /** Resolve modal configuration and breakpoint overrides before rendering. */
  public ngOnInit(): void {
    this.initBreakpointCache();
  }

  /** Apply the responsive modal layout after the content containers have rendered. */
  public ngAfterViewInit(): void {
    const width = this.windowDimensionsService.dimensions().width;

    this.handleLayout(width);
  }

  /** Destroy mounted modal content, clear its view container, and release only this modal's scroll lock. */
  public ngOnDestroy(): void {
    if (this.componentRef && !this.componentRef.hostView.destroyed) this.componentRef.destroy();

    this.dynamicContainer()?.clear();
    this.scrollLockService.enableScroll(this.scrollLockId);
    this.closeFunction = undefined;
    this.backdropClickSubject.complete();
  }

  /** Wait for the active presentation's own exit motion, excluding animations belonging to application content. */
  public whenPresentationClosed(): Promise<void> {
    if (!this.document.defaultView) return Promise.resolve();

    const sheet = this.getBottomSheetModal();
    const layers = this.elementRef.nativeElement.querySelectorAll(animConst.MODAL_PRESENTATION_LAYERS_SELECTOR);
    const animations = Array.from(layers)
      .flatMap((layer) => layer.getAnimations())
      .filter((animation) => 'transitionProperty' in animation && (animation.transitionProperty === 'opacity' || animation.transitionProperty === 'transform'));

    return Promise.all([sheet?.whenClosed() ?? Promise.resolve(), Promise.allSettled(animations.map((animation) => animation.finished))]).then(() => undefined);
  }

  /**
   * Register the template used by the component's custom header slot.
   *
   * @param template - Header template to render; null clears an optional registered template.
   */
  public setHeaderTemplate(template: TemplateRef<void>): void {
    this.headerTemplate.set(template);
  }

  /**
   * Register the template used by the component's custom footer slot.
   *
   * @param template - Footer template to render; null clears an optional registered template.
   */
  public setFooterTemplate(template: TemplateRef<void>): void {
    this.footerTemplate.set(template);
  }

  /**
   * Request modal closure, applying disabled-dismissal behavior and asynchronous close guards unless force closing is requested.
   *
   * @param state - Close mode reported to the caller, distinguishing confirmation from cancellation. Defaults to `'cancel'`.
   * @param result - Optional typed content result delivered when closure completes. Defaults to `undefined`.
   * @param fromInsideInteraction - Whether dismissal came from an internal action such as Escape or the backdrop, which must honor disableClose.
   * Defaults to `false`.
   * @param forceClose - Whether to bypass disabled-dismissal checks and close guards. Defaults to `false`.
   */
  public close(state: ModalCloseMode = 'cancel', result: R | undefined = undefined, fromInsideInteraction: boolean = false, forceClose: boolean = false): void {
    if (!this.isOpen() || (this.isCloseGuardPending && !forceClose)) return;

    if (forceClose) {
      this.handleClose(state, result);

      return;
    }

    if (this.config().disableClose === true && fromInsideInteraction) {
      this.resetBottomSheetModalLayout();

      return;
    }

    const shouldCheckCloseGuard = this.config().closeGuardOnlyOnCancel !== true || state !== 'confirm';
    const closeGuard = this.config().closeGuard;

    if (shouldCheckCloseGuard && closeGuard) {
      this.isCloseGuardPending = true;

      try {
        const guardResult = closeGuard.canClose(this.modalService);
        const canClose$ = guardResult instanceof Observable ? guardResult : guardResult instanceof Promise ? from(guardResult) : of(guardResult);

        if (this.isBottomSheetModalActive()) this.resetBottomSheetModalLayout();

        canClose$
          .pipe(
            take(1),
            takeUntilDestroyed(this.destroyRef),
            finalize(() => {
              this.isCloseGuardPending = false;
            })
          )
          .subscribe((canClose) => {
            if (canClose && (!fromInsideInteraction || !this.config().disableClose)) this.handleClose(state, result);
          });
      } catch (error) {
        this.isCloseGuardPending = false;

        throw error;
      }

      return;
    }

    this.handleClose(state, result);
  }

  protected onBackdropClick(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();

    if (!this.isOpen()) {
      return;
    }

    this.backdropClickSubject.next(event);

    if (this.config().style?.hasBackdrop && this.config().disableCloseOnBackdropClick !== true) {
      this.close('cancel', undefined, true);
    }
  }

  //#region Helpers

  private initKeyboardSubscription(): void {
    fromEvent<KeyboardEvent>(this.document, 'keydown')
      .pipe(
        filter((event: KeyboardEvent) => event.key === 'Escape' && !event.defaultPrevented),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((event) => {
        if (!this.modalService.isTopmost(this.modalRef)) return;

        event.preventDefault();
        this.close('cancel', undefined, true);
      });
  }

  private initBreakpointCache(): void {
    const definedBreakpoints = this.config().style?.breakpoints;

    if (definedBreakpoints && Object.keys(definedBreakpoints).length > 0) {
      const serviceBreakpoints = this.windowDimensionsService.breakpoints;

      this._sortedBreakpoints = (Object.keys(definedBreakpoints) as BreakpointKey[])
        .map((key) => ({
          width: serviceBreakpoints[key],
          layout: definedBreakpoints[key] ?? this.config().style.layout ?? 'center'
        }))
        .sort((a, b) => a.width - b.width);
    }
  }

  private async handleClose(state: ModalCloseMode, result: R | undefined): Promise<void> {
    if (!this.isOpen()) return;

    this.isOpen.set(false);
    this.setBottomSheetModalFinishedState(true);

    const returnResult = {
      data: result,
      state: state
    } as IModalCloseResult<R | undefined>;

    if (this.closeFunction) {
      this.closeFunction(returnResult);
    }
  }

  private handleLayout(width: number): void {
    if (!this.isOpen()) return;

    let resolvedLayout: ModalLayout = this.config().style.layout;

    for (const bp of this._sortedBreakpoints) {
      if (width <= bp.width) {
        resolvedLayout = bp.layout;
        break;
      }
    }

    const nextIsSide = resolvedLayout === 'left' || resolvedLayout === 'right';
    const shouldBeBottomSheet = resolvedLayout === 'bottom-sheet';
    const currentSwipeState = this.isBottomSheetModalActive();
    const contentOutletChanged = this.isSide() !== nextIsSide || currentSwipeState !== shouldBeBottomSheet;
    const focused = this.document.activeElement;

    if (contentOutletChanged && this.document.defaultView && focused instanceof HTMLElement && this.elementRef.nativeElement.contains(focused))
      this.layoutFocus = focused;

    // Detach the live component before Angular destroys its outgoing layout outlet.
    if (contentOutletChanged && this._currentVcr && this.componentRef) {
      const index = this._currentVcr.indexOf(this.componentRef.hostView);

      if (index !== -1) {
        this._currentVcr.detach(index);
      }
    }

    this.effectiveLayout.set(resolvedLayout);
    this.isSide.set(nextIsSide);
    this.isCentered.set(resolvedLayout === 'center' || resolvedLayout === 'bottom-sheet');

    if (shouldBeBottomSheet && !currentSwipeState) {
      this.isBottomSheetModalActive.set(true);
    } else if (!shouldBeBottomSheet && currentSwipeState) {
      this.isBottomSheetModalActive.set(false);
    }
  }

  private getBottomSheetModal(): ModalBottomSheet | undefined {
    return this.sideModalComponents()[0]?.bottomSheet()[0] ?? this.centeredModalComponents()[0]?.bottomSheet()[0];
  }

  private resetBottomSheetModalLayout(): void {
    const bottomSheet = this.getBottomSheetModal();

    if (bottomSheet) {
      bottomSheet.currentTranslateY.set(0);
    }
  }

  private setBottomSheetModalFinishedState(isFinished: boolean): void {
    const bottomSheet = this.getBottomSheetModal();

    if (bottomSheet) {
      bottomSheet.isSwipingVerticallyFinished.set(isFinished);
    }
  }

  //#endregion
}
