import type { ElementRef, InputSignal, OutputEmitterRef, Signal, WritableSignal } from '@angular/core';

import { NgClass, NgTemplateOutlet } from '@angular/common';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  TemplateRef,
  viewChild,
  viewChildren
} from '@angular/core';

import type { IModalCenteredModalClassesState } from '@modal/interfaces/imodal-centered-modal-classes-state.interface';

import { BREAKPOINTS, BX_I18N, BxBorderDirective, RADIUS_VALUES, resolveText } from '@filip.mazev/blocks/core';
import { BxSurfaceDirective } from '@filip.mazev/blocks/effects';
import { Icon } from '@filip.mazev/blocks/icons';

import { ModalConfig } from '@modal/classes/modal-config';
import { ModalBackdrop } from '@modal/components/shared/ui/backdrop/modal-backdrop';
import { ModalBanner } from '@modal/components/shared/ui/banner/modal-banner';
import { ModalBottomSheet } from '@modal/components/views/bottom-sheet/modal-bottom-sheet';
import { IModalView } from '@modal/interfaces/imodal-view.interface';
import { ModalCloseMode } from '@modal/types/modal.types';

@Component({
  selector: 'bx-modal-centered',
  imports: [BxBorderDirective, BxSurfaceDirective, NgTemplateOutlet, NgClass, ModalBottomSheet, ModalBanner, ModalBackdrop, Icon],
  templateUrl: './modal-centered.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './modal-centered.scss'
})
export class ModalCentered<D = unknown, R = unknown> implements IModalView<D, R> {
  private readonly i18n = inject(BX_I18N, { optional: true });

  private readonly renderedOpen: WritableSignal<boolean> = signal(false);

  private readonly frame: Signal<ElementRef<HTMLElement> | undefined> = viewChild<ElementRef<HTMLElement>>('frame');

  protected readonly compact: WritableSignal<boolean> = signal(false);

  protected readonly frameRadius: Signal<string | null> = computed(() => {
    const radius = this.config()?.style?.border?.radius;

    return radius !== undefined ? `var(--bx-rounded-${radius}, ${RADIUS_VALUES[radius]})` : null;
  });
  protected readonly resolvedCloseLabel: Signal<string> = computed(() => resolveText(this.config()?.closeLabel ?? 'Close dialog', this.i18n));

  /** Resolved CSS classes for the modal layout, wrapper, and animation state. */
  public readonly modalClasses: Signal<IModalCenteredModalClassesState> = computed(() => {
    return {
      'centered-modal-content-wrapper': true,
      'centered-modal-default-style': this.hasDefaultContentWrapperClass() || this.hasBanner(),

      'centered-modal-animate-in': this.isAnimated() && this.isOpen() && this.renderedOpen(),
      'centered-modal-animate-out': this.isAnimated() && (!this.isOpen() || !this.renderedOpen())
    };
  });

  /** Custom modal header template registered with the lifecycle host; null uses the configured banner. Required input. */
  public readonly headerTemplate: InputSignal<TemplateRef<void> | null> = input.required<TemplateRef<void> | null>();
  /** Custom modal footer template registered with the lifecycle host; null omits custom footer content. Required input. */
  public readonly footerTemplate: InputSignal<TemplateRef<void> | null> = input.required<TemplateRef<void> | null>();
  /** Body template rendered in the active layout. Defaults to `null`, which renders projected content. */
  public readonly bodyTemplate: InputSignal<TemplateRef<unknown> | null> = input<TemplateRef<unknown> | null>(null);
  /** Resolved modal configuration supplied by the modal lifecycle host. Required input. */
  public readonly config: InputSignal<ModalConfig<D, R> | undefined> = input.required<ModalConfig<D, R> | undefined>();
  /** Modal DOM identifier supplied by the lifecycle host; null leaves the identifier unset. Required input. */
  public readonly id: InputSignal<string | null> = input.required<string | null>();
  /** Current open state of the overlay. Required input. */
  public readonly isOpen: InputSignal<boolean> = input.required<boolean>();
  /** Whether decorative motion is enabled after applying shared reduced-motion preferences. Required input. */
  public readonly isAnimated: InputSignal<boolean> = input.required<boolean>();
  /** Whether the responsive layout currently delegates presentation to a bottom sheet. Required input. */
  public readonly isBottomSheetModalActive: InputSignal<boolean> = input.required<boolean>();
  /** Duration of overlay entrance and exit motion in milliseconds. Required input. */
  public readonly animationDuration: InputSignal<number> = input.required<number>();
  /** Whether the view should apply the standard modal content-wrapper styling. Required input. */
  public readonly hasDefaultContentWrapperClass: InputSignal<boolean> = input.required<boolean>();
  /** Whether the modal renders its configured heading and close-action banner. Required input. */
  public readonly hasBanner: InputSignal<boolean> = input.required<boolean>();

  /** Emits a requested modal close mode; the lifecycle host performs guarded dismissal. */
  // eslint-disable-next-line @angular-eslint/no-output-native -- Preserve the public modal close event name.
  public readonly close: OutputEmitterRef<ModalCloseMode | undefined> = output<ModalCloseMode | undefined>();
  /** Emits pointer activation of the backdrop for the lifecycle host to handle. */
  // eslint-disable-next-line @angular-eslint/no-output-on-prefix -- Keep the existing modal backdrop event.
  public readonly onBackdropClick: OutputEmitterRef<MouseEvent> = output<MouseEvent>();

  /** Bottom-sheet child view currently rendered by the responsive modal presentation, if present. */
  public readonly bottomSheet: Signal<readonly ModalBottomSheet<unknown, unknown>[]> = viewChildren(ModalBottomSheet);

  constructor() {
    afterRenderEffect((onCleanup) => {
      const frame = this.frame()?.nativeElement;
      const view = frame?.ownerDocument.defaultView;

      if (!frame || !view?.ResizeObserver) return;

      // Use the untransformed dialog box so the entrance scale cannot switch the rim on and off.
      const observer = new view.ResizeObserver(([entry]) => {
        if (!entry || this.frame()?.nativeElement !== frame) return;

        this.compact.set(entry.contentRect.width <= BREAKPOINTS.sm && entry.contentRect.height <= BREAKPOINTS.xs);
      });

      observer.observe(frame);
      onCleanup(() => observer.disconnect());
    });
    afterRenderEffect({
      earlyRead: () => {
        const frame = this.frame()?.nativeElement;
        const open = this.isOpen() && !this.isBottomSheetModalActive() && !!frame;

        // Establish the closed style after content construction, before starting the native transition clock.
        if (open && this.isAnimated() && !this.renderedOpen()) frame?.ownerDocument.defaultView?.getComputedStyle(frame).getPropertyValue('transform');

        return open;
      },
      write: (open) => this.renderedOpen.set(open())
    });
  }
}
