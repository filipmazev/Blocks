import type { InputSignal, Signal, WritableSignal } from '@angular/core';

import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  NgZone,
  signal,
  untracked,
  viewChild
} from '@angular/core';

import { BxA11yService, findScrollContainer } from '@filip.mazev/blocks/core';
import { Button } from '@filip.mazev/blocks/forms';
import { Icon } from '@filip.mazev/blocks/icons';
import { TooltipDirective } from '@filip.mazev/blocks/primitives';

@Component({
  selector: 'app-scroll-to-top',
  imports: [Button, Icon, TooltipDirective],
  templateUrl: './scroll-to-top.html',
  styleUrl: './scroll-to-top.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ScrollToTop {
  private readonly nativeElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly bxA11yService = inject(BxA11yService);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  private readonly position: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('position');

  protected readonly visible: WritableSignal<boolean> = signal(false);

  protected readonly label: Signal<string> = computed(() => (this.boundary() ? 'Scroll to catalog top' : 'Scroll to top'));

  public readonly container: InputSignal<HTMLElement | undefined> = input<HTMLElement | undefined>(undefined);
  public readonly boundary: InputSignal<HTMLElement | undefined> = input<HTMLElement | undefined>(undefined);
  public readonly suppressed: InputSignal<boolean> = input(false);

  private target: HTMLElement | undefined;
  private disconnect: (() => void) | undefined;
  private cancelScroll: (() => void) | undefined;
  private finishScroll: (() => void) | undefined;

  constructor() {
    afterRenderEffect(() => {
      const target = this.container() ?? findScrollContainer(this.nativeElement);
      const boundary = this.boundary();

      untracked(() => this.connect(target, boundary));
    });
    afterRenderEffect(() => {
      if (this.bxA11yService.isReducedMotion()) untracked(() => this.finishScroll?.());
    });
    this.destroyRef.onDestroy(() => {
      this.cancelScroll?.();
      this.disconnect?.();
    });
  }

  protected scrollToTop(): void {
    this.cancelScroll?.();

    const target = this.target;

    if (!target) return;

    const boundary = this.boundary() ?? this.nativeElement.closest<HTMLElement>('main');

    (boundary?.hasAttribute('tabindex') ? boundary : target).focus({ preventScroll: true });

    this.ngZone.runOutsideAngular(() => {
      const top = this.destination(target);
      const document = target.ownerDocument;
      const win = document.defaultView;

      if (!win || this.bxA11yService.isReducedMotion() || Math.abs(top - target.scrollTop) < 1) {
        target.scrollTo({ top, behavior: 'instant' });

        return;
      }

      const events = new AbortController();
      const scrollTarget = target === document.scrollingElement ? document : target;
      const options = { signal: events.signal, passive: true };

      let resumed = false;

      const stop = (): void => {
        events.abort();
        win.clearTimeout(timeout);
        this.cancelScroll = undefined;
        this.finishScroll = undefined;
      };

      const cancel = (): void => {
        stop();
        target.scrollTo({ top: target.scrollTop, behavior: 'instant' });
      };

      const finish = (smooth: boolean): void => {
        const destination = this.destination(target);

        if (Math.abs(target.scrollTop - destination) < 1) {
          stop();

          return;
        }

        // Focus changes or virtual row measurements can end a native animation early.
        // Resume smoothly once and keep a bounded fallback if layout changes again.
        if (smooth && !resumed) {
          resumed = true;
          target.scrollTo({ top: destination, behavior: 'smooth' });

          return;
        }

        stop();
        target.scrollTo({ top: destination, behavior: 'instant' });
      };

      const settle = (): void => finish(false);
      const timeout = win.setTimeout(settle, 1500);

      for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) document.addEventListener(event, cancel, { ...options, capture: true });

      scrollTarget.addEventListener('scrollend', () => finish(true), options);
      this.cancelScroll = cancel;
      this.finishScroll = settle;
      target.scrollTo({ top, behavior: 'smooth' });
    });
  }

  //#region Helpers

  private connect(target: HTMLElement | undefined, boundary: HTMLElement | undefined): void {
    this.cancelScroll?.();
    this.disconnect?.();
    this.target = target;

    if (!target) return;

    const document = target.ownerDocument;
    const win = document.defaultView;

    if (!win) return;

    this.ngZone.runOutsideAngular(() => {
      const scrollTarget = target === document.scrollingElement ? document : target;

      let start = 0;

      const onScroll = (): void => {
        const visible = target.scrollTop > start + 400;

        if (visible !== this.visible()) this.ngZone.run(() => this.visible.set(visible));
      };

      const align = (): void => {
        start = this.measure(target, boundary);
        onScroll();
      };

      const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(align);

      resize?.observe(target);

      if (boundary) {
        resize?.observe(boundary);

        if (boundary.parentElement) resize?.observe(boundary.parentElement);
      }

      scrollTarget.addEventListener('scroll', onScroll, { passive: true });
      win.addEventListener('resize', align);
      this.disconnect = () => {
        resize?.disconnect();
        scrollTarget.removeEventListener('scroll', onScroll);
        win.removeEventListener('resize', align);
      };

      align();
    });
  }

  private measure(target: HTMLElement, boundary: HTMLElement | undefined): number {
    const position = this.position()?.nativeElement;
    const win = target.ownerDocument.defaultView;

    if (!position || !win) return 0;

    let parent = this.nativeElement.parentElement;

    while (parent && (win.getComputedStyle(parent).position === 'static' || win.getComputedStyle(parent).display === 'contents')) parent = parent.parentElement;

    if (!parent) return 0;

    const parentBounds = parent.getBoundingClientRect();
    const viewportBounds = target.getBoundingClientRect();
    const contentBounds = boundary?.getBoundingClientRect() ?? viewportBounds;
    const right = Math.max(viewportBounds.left, Math.min(contentBounds.right, viewportBounds.right));
    const inset = `${Math.max(0, parentBounds.right - right)}px`;

    if (position.style.right !== inset) position.style.right = inset;

    const viewportTop = target === target.ownerDocument.scrollingElement ? 0 : viewportBounds.top + target.clientTop;

    return boundary ? target.scrollTop + contentBounds.top - viewportTop : 0;
  }

  private destination(target: HTMLElement): number {
    const boundary = this.boundary();

    if (!boundary) return 0;

    const viewportTop = target === target.ownerDocument.scrollingElement ? 0 : target.getBoundingClientRect().top + target.clientTop;

    return Math.max(0, Math.min(target.scrollHeight - target.clientHeight, target.scrollTop + boundary.getBoundingClientRect().top - viewportTop));
  }

  //#endregion
}
