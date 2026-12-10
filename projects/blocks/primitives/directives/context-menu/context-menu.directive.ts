import type { InputSignal, InputSignalWithTransform, Signal, WritableSignal } from '@angular/core';

import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { booleanAttribute, DestroyRef, Directive, ElementRef, HostListener, inject, input, NgZone, signal, TemplateRef, ViewContainerRef } from '@angular/core';

import { Subscription } from 'rxjs';

import type { IGlassTransitionOptions } from '@filip.mazev/blocks/effects/runtime';
import type { ITouchPress } from '@primitives/interfaces/itouch-press.interface';

import { BxA11yService, BxOverlayPositionService, inheritOverlayOwnership, inheritOverlayTheme, ScrollLockService, uuidv4 } from '@filip.mazev/blocks/core';
import { createGlassTransition, inheritGlassLighting } from '@filip.mazev/blocks/effects/runtime';

import { BX_OVERLAY_CONTEXT } from '@primitives/tokens/overlay-context.token';

@Directive({ selector: '[bxContextMenu]' })
export class ContextMenuDirective {
  private readonly overlay = inject(Overlay);
  private readonly bxOverlayPositionService = inject(BxOverlayPositionService);
  private readonly overlayContext = inject(BX_OVERLAY_CONTEXT, { optional: true });
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly bxA11yService = inject(BxA11yService);
  private readonly ngZone = inject(NgZone);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly scrollLockService = inject(ScrollLockService);

  private readonly scrollLockId: string = uuidv4();

  private readonly opened: WritableSignal<boolean> = signal(false);

  private readonly onPointerDown: (event: PointerEvent) => void = (event: PointerEvent): void => {
    this.lastPointerType = event.pointerType;
    this.cancelTouchPress();

    if (event.isPrimary) this.clearTouchGuard();

    if (event.pointerType !== 'touch' || !event.isPrimary || event.button !== 0 || !this.bxContextMenuLongPress() || this.hasNativeTouchAction(event)) return;

    const source = this.elementRef.nativeElement;
    const doc = source.ownerDocument;
    const win = doc.defaultView;

    if (!win || this.hasTextSelection()) return;

    const press: ITouchPress = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, timer: 0, opened: false, events: new AbortController() };

    this.touchPress = press;

    const options = { capture: true, passive: true, signal: press.events.signal };
    const finish = () => this.cancelTouchPress();

    doc.addEventListener(
      'pointermove',
      (move) => {
        if (move.pointerId === press.pointerId && !press.opened && Math.hypot(move.clientX - press.x, move.clientY - press.y) > 10) finish();
      },
      options
    );

    for (const type of ['pointerup', 'pointercancel'] as const) {
      doc.addEventListener(
        type,
        (end) => {
          if (end.pointerId === press.pointerId) finish();
        },
        options
      );
    }

    doc.addEventListener(
      'pointerdown',
      (next) => {
        if (next.pointerId !== press.pointerId) finish();
      },
      options
    );
    doc.addEventListener('scroll', finish, options);
    doc.addEventListener(
      'visibilitychange',
      () => {
        if (doc.hidden) finish();
      },
      options
    );
    win.addEventListener('blur', finish, { signal: press.events.signal });
    press.timer = win.setTimeout(() => this.ngZone.run(() => this.openTouchMenu(press)), 500);
  };

  /** Whether the context menu is open and available for interaction. False while closing. */
  public readonly isOpen: Signal<boolean> = this.opened.asReadonly();

  /** Template rendered inside the context-menu overlay. Required input. */
  public readonly bxContextMenu: InputSignal<TemplateRef<unknown>> = input.required<TemplateRef<unknown>>();
  /** Whether touch long-press opens the context menu. Defaults to `true`. */
  public readonly bxContextMenuLongPress: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });

  private openingOrigin: HTMLElement | undefined;
  private overlayRef: OverlayRef | null = null;
  private transition?: ReturnType<typeof createGlassTransition>;
  private disconnectBackdropOwnership?: () => void;
  private disconnectTheme?: () => void;
  private disconnectLighting?: () => void;
  private subscriptions: Subscription = new Subscription();
  private revision: number = 0;
  private touchPress?: ITouchPress;
  private touchGuard?: AbortController;
  private touchGuardTimer?: number;
  private lastPointerType: string = '';

  constructor() {
    const source = this.elementRef.nativeElement;

    if (source.ownerDocument.defaultView) {
      this.ngZone.runOutsideAngular(() => source.addEventListener('pointerdown', this.onPointerDown, { passive: true }));
    }

    inject(DestroyRef).onDestroy(() => {
      ++this.revision;
      source.removeEventListener('pointerdown', this.onPointerDown);
      this.cancelTouchPress();
      this.clearTouchGuard();
      this.dispose();
    });
  }

  /**
   * Open the context menu at the triggering pointer position and consume the native context-menu event.
   *
   * @param event - Pointer event providing the client coordinates and native context-menu behavior to replace.
   */
  @HostListener('contextmenu', ['$event'])
  public open(event: MouseEvent): void {
    if (event.type === 'contextmenu' && this.lastPointerType === 'touch') {
      const press = this.touchPress;

      if (!press) return;

      if (!this.bxContextMenuLongPress() || this.hasNativeTouchAction(event) || this.hasTextSelection()) {
        this.cancelTouchPress();

        return;
      }

      event.preventDefault();
      this.openTouchMenu(press);

      return;
    }

    event.preventDefault();
    this.cancelTouchPress();
    this.clearTouchGuard();
    this.openAt(event.clientX, event.clientY);
  }

  /**
   * Open the configured context menu for a composed control, retaining its real trigger as the theme and focus origin.
   * @param origin - Visible, focusable command that owns this context menu.
   * @param event - A context-menu event opens at the pointer. A click or keyboard request anchors to the origin and focuses the first enabled command.
   */
  public openFrom(origin: HTMLElement, event: MouseEvent | KeyboardEvent): void {
    event.preventDefault();
    this.cancelTouchPress();
    this.clearTouchGuard();

    const anchored = event instanceof KeyboardEvent || event.type === 'click';
    const rect = origin.getBoundingClientRect();

    this.openAt(anchored ? rect.left : event.clientX, anchored ? rect.bottom : event.clientY, origin, anchored ? 'trigger' : undefined);

    if (anchored) this.items()[0]?.focus();
  }

  /**
   * Close the component's overlay and apply its configured focus-restoration behavior.
   *
   * @param restoreFocus - Whether focus should return to the opening control after closing. Defaults to `false`.
   */
  public close(restoreFocus = false): void {
    if (!this.overlayRef || !this.isOpen()) return;

    const revision = ++this.revision;

    this.opened.set(false);
    this.scrollLockService.enableScroll(this.scrollLockId);

    if (restoreFocus || this.overlayRef.overlayElement.contains(this.elementRef.nativeElement.ownerDocument.activeElement)) {
      (this.openingOrigin ?? this.elementRef.nativeElement).focus({ preventScroll: true });
    }

    this.overlayRef.overlayElement.inert = true;

    const transition = this.transition;

    if (transition && !this.bxA11yService.isReducedMotion()) {
      void this.ngZone
        .runOutsideAngular(() => transition.exit())
        .then(() => {
          if (revision === this.revision) this.dispose();
        })
        .catch(() => {
          if (revision === this.revision) this.dispose();
        });
    } else this.dispose();
  }

  @HostListener('keydown', ['$event'])
  protected onKey(event: KeyboardEvent): void {
    if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return;

    event.preventDefault();
    this.lastPointerType = '';
    this.cancelTouchPress();
    this.clearTouchGuard();

    const origin = event.target instanceof HTMLElement ? event.target : this.elementRef.nativeElement;
    const rect = origin.getBoundingClientRect();

    this.openAt(rect.left + Math.min(24, rect.width / 2), rect.bottom, origin, 'trigger');
    this.items()[0]?.focus();
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;

    if (target && this.overlayRef?.overlayElement.contains(target) && target.closest('button, a, [role="menuitem"]')) this.close();
  }

  //#region Helpers

  private hasNativeTouchAction(event: Event): boolean {
    const source = this.elementRef.nativeElement;

    for (const node of event.composedPath()) {
      if (node instanceof HTMLElement) {
        if (node.isContentEditable || node.matches('input, textarea, select, :disabled, [aria-disabled="true"], [inert]')) return true;

        if (node === source) break;
      }
    }

    return !!source.closest(':disabled, [aria-disabled="true"], [inert]');
  }

  private hasTextSelection(): boolean {
    const source = this.elementRef.nativeElement;
    const selection = source.ownerDocument.getSelection();

    return !!selection && !selection.isCollapsed && (source.contains(selection.anchorNode) || source.contains(selection.focusNode));
  }

  private openTouchMenu(press: ITouchPress): void {
    if (this.touchPress !== press || press.opened) return;

    const source = this.elementRef.nativeElement;

    if (
      !this.bxContextMenuLongPress() ||
      !source.isConnected ||
      source.isContentEditable ||
      source.closest(':disabled, [aria-disabled="true"], [inert]') ||
      this.hasTextSelection()
    ) {
      this.cancelTouchPress();

      return;
    }

    press.opened = true;
    this.elementRef.nativeElement.ownerDocument.defaultView?.clearTimeout(press.timer);
    this.guardTouchRelease();
    this.openAt(press.x, press.y + 12, source, [press.x, press.y]);
  }

  private cancelTouchPress(): void {
    const press = this.touchPress;

    if (!press) return;

    this.touchPress = undefined;

    const win = this.elementRef.nativeElement.ownerDocument.defaultView;

    win?.clearTimeout(press.timer);
    press.events.abort();

    if (press.opened && win) this.touchGuardTimer = win.setTimeout(() => this.clearTouchGuard(), 800);
  }

  private guardTouchRelease(): void {
    this.clearTouchGuard();

    const doc = this.elementRef.nativeElement.ownerDocument;
    const guard = new AbortController();

    this.touchGuard = guard;

    const options = { capture: true, signal: guard.signal };

    // Consume only the hold's compatibility click; a fresh press can select or dismiss normally.
    doc.addEventListener(
      'click',
      (event) => {
        if (event.detail === 0) return;

        event.preventDefault();
        event.stopImmediatePropagation();
        this.clearTouchGuard();
      },
      options
    );
    doc.addEventListener(
      'contextmenu',
      (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
      },
      options
    );
    doc.addEventListener(
      'pointerdown',
      (event) => {
        if (event.isPrimary) this.clearTouchGuard();
      },
      { ...options, passive: true }
    );
    doc.addEventListener('keydown', () => this.clearTouchGuard(), options);
  }

  private clearTouchGuard(): void {
    this.touchGuard?.abort();
    this.touchGuard = undefined;
    this.elementRef.nativeElement.ownerDocument.defaultView?.clearTimeout(this.touchGuardTimer);
    this.touchGuardTimer = undefined;
  }

  private openAt(x: number, y: number, origin = this.elementRef.nativeElement, anchor: IGlassTransitionOptions['anchor'] = [x, y]): void {
    this.dispose();
    ++this.revision;

    const source = origin;
    const positionStrategy = this.bxOverlayPositionService.getCoordinateStrategy(x, y);

    this.openingOrigin = origin;
    this.overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      usePopover: !!this.overlayContext?.useTopLayer || !!source.closest('dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]'),
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop'
    });
    this.subscriptions = new Subscription();
    this.scrollLockService.disableScroll(this.scrollLockId, { handleTouchInput: true, origin: this.elementRef.nativeElement });

    const win = source.ownerDocument.defaultView;

    if (win) {
      this.ngZone.runOutsideAngular(() => {
        const closeOnScroll = (event: Event) => {
          const target = event.target;

          if (this.overlayRef?.overlayElement.inert) return;

          if (target === win || (target instanceof Node && target.contains(source))) this.ngZone.run(() => this.close());
        };

        win.addEventListener('scroll', closeOnScroll, { capture: true, passive: true });
        this.subscriptions.add(() => win.removeEventListener('scroll', closeOnScroll, true));
      });
    }

    this.subscriptions.add(
      this.overlayRef.backdropClick().subscribe((event) => {
        event.stopPropagation();
        this.close();
      })
    );
    this.subscriptions.add(this.overlayRef.detachments().subscribe(() => this.dispose()));
    this.subscriptions.add(this.overlayRef.keydownEvents().subscribe((event) => this.onMenuKey(event)));

    const pane = this.overlayRef.overlayElement;

    this.disconnectTheme = this.ngZone.runOutsideAngular(() => inheritOverlayTheme(source, pane));
    this.disconnectLighting = inheritGlassLighting(pane, source);

    const view = this.overlayRef.attach(new TemplatePortal(this.bxContextMenu(), this.viewContainerRef));
    const backdrop = this.overlayRef.backdropElement;

    if (backdrop) this.disconnectBackdropOwnership = inheritOverlayOwnership(source, backdrop);

    view.detectChanges();

    const menu = pane.querySelector('[role="menu"]');

    if (origin.id && origin.getAttribute('aria-haspopup') === 'menu' && menu && !menu.hasAttribute('aria-label') && !menu.hasAttribute('aria-labelledby')) {
      menu.setAttribute('aria-labelledby', origin.id);
    }

    this.opened.set(true);
    this.overlayRef.updatePosition();

    if (!this.bxA11yService.isReducedMotion()) {
      const transition = this.ngZone.runOutsideAngular(() => createGlassTransition(source, pane, { anchor }));

      this.transition = transition;
      this.subscriptions.add(positionStrategy.positionChanges.subscribe(() => this.ngZone.runOutsideAngular(() => transition.refresh())));
      void this.ngZone
        .runOutsideAngular(() => transition.enter())
        .catch(() => {
          transition.destroy();

          if (this.transition === transition) this.transition = undefined;
        });
    }
  }

  private items(): HTMLElement[] {
    return Array.from(this.overlayRef?.overlayElement.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [role="menuitem"]') ?? []).filter(
      (item) => !item.matches('[disabled], [aria-disabled="true"]') && !item.closest('[hidden], [inert]')
    );
  }

  private onMenuKey(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.close(true);

      return;
    }

    if ((event.target as HTMLElement)?.closest('input,textarea,[contenteditable="true"]')) return;

    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;

    const items = this.items();

    if (!items.length) return;

    event.preventDefault();

    const current = items.indexOf(this.elementRef.nativeElement.ownerDocument.activeElement as HTMLElement);
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? items.length - 1
          : event.key === 'ArrowDown'
            ? (current + 1) % items.length
            : current < 0
              ? items.length - 1
              : (current - 1 + items.length) % items.length;

    items[next].focus();
  }

  private dispose(): void {
    this.subscriptions.unsubscribe();
    this.disconnectBackdropOwnership?.();
    this.disconnectBackdropOwnership = undefined;
    this.disconnectTheme?.();
    this.disconnectTheme = undefined;
    this.transition?.destroy();
    this.transition = undefined;

    const overlay = this.overlayRef;

    this.opened.set(false);
    this.overlayRef = null;
    this.openingOrigin = undefined;
    overlay?.dispose();
    this.scrollLockService.enableScroll(this.scrollLockId);
    this.disconnectLighting?.();
    this.disconnectLighting = undefined;
  }

  //#endregion
}
