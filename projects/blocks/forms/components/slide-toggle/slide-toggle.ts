import type { Signal } from '@angular/core';

import { afterRenderEffect, ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';

import { BxA11yService } from '@filip.mazev/blocks/core';
import { BxSurfaceDirective } from '@filip.mazev/blocks/effects';
import { createSpringMotion, GestureVelocity, ISpringMotion, MOTION_PRESETS, paintMotionStyles, projectMotion } from '@filip.mazev/blocks/effects/runtime';

import { BxCheckedControl } from '@forms/classes/bx-checked-control';
import { FormField } from '@forms/components/form-field/form-field';
import { ISlideToggleDrag } from '@forms/interfaces/islide-toggle-drag.interface';

@Component({
  selector: 'bx-slide-toggle',
  imports: [BxSurfaceDirective, FormField],
  templateUrl: './slide-toggle.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './slide-toggle.scss'
})
export class SlideToggle extends BxCheckedControl {
  private readonly bxA11yService = inject(BxA11yService);

  private readonly nativeInput: Signal<ElementRef<HTMLInputElement> | undefined> = viewChild<ElementRef<HTMLInputElement>>('nativeInput');
  private readonly thumb: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('thumb');
  private readonly track: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('track');

  private motion: ISpringMotion | undefined;
  private drag: ISlideToggleDrag | undefined;
  private paintedPosition: number = 0;
  private suppressTrackClick: boolean = false;

  constructor() {
    super();

    afterRenderEffect(() => {
      const track = this.track()?.nativeElement;
      const value = this.displayedChecked() ? 1 : 0;
      const reduced = this.bxA11yService.isReducedMotion();
      const editable = !this.disabled() && !this.isReadonly();

      if (!track) return;

      if (this.drag && (this.drag.checked !== Boolean(value) || !editable)) this.finishDrag();

      const initial = !this.motion;

      this.motion ??= createSpringMotion(
        [value],
        ([position], [velocity]) => {
          const reducedMotion = this.bxA11yService.isReducedMotion();
          const speed = reducedMotion ? 0 : Math.abs(velocity);
          const lifted = !reducedMotion && track.hasAttribute('data-bx-toggle-lifted');
          const lift = lifted ? Math.min(1, Math.max(speed * 0.2, Math.abs(position - Number(this.displayedChecked())) * 2)) : 0;

          this.paintedPosition = position;
          paintMotionStyles(track, {
            '--bx-toggle-position': String(position),
            '--bx-toggle-motion': String(lift)
          });

          if (lift === 0 && !this.drag) track.removeAttribute('data-bx-toggle-lifted');
        },
        MOTION_PRESETS.elastic
      );

      if (!this.drag) this.motion.retarget([value], initial || reduced);
    });
    this.destroyRef.onDestroy(() => {
      this.motion?.destroy();
      this.drag?.cleanup();
    });
  }

  protected onTrackPointerDown(event: PointerEvent): void {
    if (this.drag || !event.isPrimary || event.button !== 0 || this.disabled() || this.isReadonly()) return;

    this.suppressTrackClick = false;

    const track = this.track()?.nativeElement;
    const thumb = this.thumb()?.nativeElement;
    const doc = track?.ownerDocument;
    const view = doc?.defaultView;

    if (!track || !thumb || !doc || !view || !(event.target instanceof view.Node)) return;

    const style = view.getComputedStyle(thumb);
    const scale = track.getBoundingClientRect().width / track.offsetWidth;
    const span = Number.parseFloat(style.getPropertyValue('--bx-toggle-travel')) * scale;

    if (!Number.isFinite(span) || span <= 0) return;

    const pointerId = event.pointerId;
    const captureTarget = thumb.contains(event.target) ? thumb : track;
    const cancel = (): void => this.finishDrag();
    const onVisibility = (): void => {
      if (doc.hidden) cancel();
    };

    const onEscape = (key: KeyboardEvent): void => {
      if (key.key !== 'Escape') return;

      key.preventDefault();
      key.stopPropagation();
      cancel();
    };

    this.drag = {
      pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startPosition: this.paintedPosition,
      travel: style.direction === 'rtl' ? -span : span,
      checked: this.displayedChecked(),
      velocity: new GestureVelocity(this.paintedPosition, event.timeStamp),
      cleanup: () => {
        view.removeEventListener('blur', cancel);
        doc.removeEventListener('visibilitychange', onVisibility);
        doc.removeEventListener('keydown', onEscape, true);
        track.style.removeProperty('--bx-toggle-grab');

        if (captureTarget.hasPointerCapture(pointerId)) captureTarget.releasePointerCapture(pointerId);
      },
      moved: false
    };
    captureTarget.setPointerCapture(pointerId);
    this.motion?.track([this.paintedPosition]);
    track.setAttribute('data-bx-toggle-lifted', '');
    track.style.setProperty('--bx-toggle-grab', '1');
    view.addEventListener('blur', cancel);
    doc.addEventListener('visibilitychange', onVisibility);
    doc.addEventListener('keydown', onEscape, true);
  }

  protected onTrackPointerMove(event: PointerEvent): void {
    const drag = this.drag;

    if (!drag || event.pointerId !== drag.pointerId) return;

    const dx = Math.abs(event.clientX - drag.startX);
    const dy = Math.abs(event.clientY - drag.startY);

    if (!drag.moved && dy >= 3 && dy > dx) {
      this.finishDrag();

      return;
    }

    if (!drag.moved && dx < 3) return;

    if (!drag.moved) {
      drag.moved = true;
      this.nativeInput()?.nativeElement.focus({ preventScroll: true });
    }

    this.previewDrag(drag, event);
  }

  protected onTrackPointerEnd(event: PointerEvent, cancelled: boolean): void {
    const drag = this.drag;

    if (!drag || event.pointerId !== drag.pointerId) return;

    if (cancelled) {
      this.finishDrag();

      return;
    }

    if (this.disabled() || this.isReadonly() || drag.checked !== this.displayedChecked()) {
      this.finishDrag();

      return;
    }

    if (!drag.moved) {
      this.nativeInput()?.nativeElement.focus({ preventScroll: true });
      this.finishDrag(!drag.checked);

      return;
    }

    const position = this.previewDrag(drag, event);
    const projected = projectMotion(position, drag.velocity.velocity(event.timeStamp), 0.14);
    const next = drag.checked ? position > 0.58 && projected >= 0.5 : position >= 0.42 || projected > 0.5;

    this.finishDrag(next);
  }

  protected onTrackClick(event: MouseEvent): void {
    if (!this.suppressTrackClick || event.detail === 0) return;

    event.preventDefault();
    this.suppressTrackClick = false;
  }

  //#region Helpers

  private previewDrag(drag: ISlideToggleDrag, event: PointerEvent): number {
    const position = drag.startPosition + (event.clientX - drag.startX) / drag.travel;
    const bounded = Math.max(0, Math.min(1, position));
    const track = this.track()?.nativeElement;

    drag.velocity.update(position, event.timeStamp);
    track?.style.setProperty('--bx-toggle-preview', String(bounded));

    const velocity = drag.velocity.velocity(event.timeStamp);
    const springVelocity = bounded === 0 || bounded === 1 ? 0 : Math.max(-8, Math.min(8, velocity));

    this.motion?.track([bounded], [springVelocity]);

    return position;
  }

  private finishDrag(next?: boolean): void {
    const drag = this.drag;
    const track = this.track()?.nativeElement;

    if (!drag) return;

    this.drag = undefined;
    this.suppressTrackClick = true;
    drag.cleanup();
    track?.style.removeProperty('--bx-toggle-preview');

    if (next === undefined || !drag.moved) track?.removeAttribute('data-bx-toggle-lifted');

    if (next !== undefined && next !== this.displayedChecked()) {
      this.nativeInput()?.nativeElement.click();

      if (!drag.moved) this.motion?.track([this.paintedPosition], [(Number(this.displayedChecked()) - this.paintedPosition) * 2]);
    }

    this.motion?.retarget([this.displayedChecked() ? 1 : 0], this.bxA11yService.isReducedMotion());
  }

  //#endregion
}
