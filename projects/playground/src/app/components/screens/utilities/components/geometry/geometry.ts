import type { Signal, WritableSignal } from '@angular/core';

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { Button, SliderDirective } from '@filip.mazev/blocks/forms';
import { Icon } from '@filip.mazev/blocks/icons';
import { Alert, Card, Stack } from '@filip.mazev/blocks/primitives';

@Component({
  selector: 'app-geometry',
  imports: [Alert, Button, Card, Icon, SliderDirective, Stack],
  templateUrl: './geometry.html',
  styleUrls: ['../../utility-demo.scss', './geometry.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Geometry {
  protected readonly radius: WritableSignal<number> = signal(24);
  protected readonly smoothing: WritableSignal<number> = signal(1.6);
  protected readonly inset: WritableSignal<number> = signal(8);
  protected readonly borderWidth: WritableSignal<number> = signal(1);
  protected readonly contentHeight: WritableSignal<number> = signal(20);
  protected readonly containerHeight: WritableSignal<number> = signal(40);
  protected readonly clearance: WritableSignal<number> = signal(8);
  protected readonly iconSize: WritableSignal<number> = signal(20);
  protected readonly coefficient: WritableSignal<number> = signal(0.15);

  protected readonly optical: WritableSignal<boolean> = signal(true);
  protected readonly diagnostics: WritableSignal<boolean> = signal(false);

  /** Superellipse exponent that the CSS `superellipse()` argument describes: `2^smoothing`. */
  protected readonly exponent: Signal<number> = computed(() => 2 ** this.smoothing());
  /** Radius multiplier that matches a smoothed corner's diagonal depth to a circular corner of the same radius. */
  protected readonly compensation: Signal<number> = computed(() => (1 - 2 ** -0.5) / (1 - 2 ** (-1 / this.exponent())));
  /** Depth a circular corner removes from its bounding square, for comparison with the smoothed silhouette. */
  protected readonly circleDepth: Signal<number> = computed(() => this.radius() * (1 - 2 ** -0.5));
  /** Depth the current smoothed corner removes from its bounding square. */
  protected readonly smoothedDepth: Signal<number> = computed(() => this.radius() * (1 - 2 ** (-1 / this.exponent())));
  /** Concentric inner radius: the outer radius clamped at zero after the inset distance. */
  protected readonly innerRadius: Signal<number> = computed(() => Math.max(0, this.radius() - this.totalInset()));
  protected readonly totalInset: Signal<number> = computed(() => this.inset() + this.borderWidth());
  /** Inner radius that ignores the inset, demonstrating a non-concentric pair. */
  protected readonly equalRadius: Signal<number> = computed(() => this.radius());
  /** Curvature inset that keeps a centered content envelope clear of a capsule boundary. */
  protected readonly curvatureInset: Signal<number> = computed(() => {
    const radius = this.containerHeight() / 2;
    const distance = Math.min(radius, this.contentHeight() / 2);

    return Math.max(0, radius - Math.sqrt(Math.max(0, radius * radius - distance * distance)));
  });
  /** Minimum capsule inset including the configured horizontal clearance. */
  protected readonly capsuleInset: Signal<number> = computed(() => this.curvatureInset() + this.clearance());
  /** Bounded optical correction applied beside a single icon. */
  protected readonly iconCorrection: Signal<number> = computed(() => Math.min(3, Math.max(0, this.iconSize() * this.coefficient())));
  /** Icon-side padding after the optical correction is subtracted from the token padding. */
  protected readonly iconPadding: Signal<number> = computed(() => 16 - (this.optical() ? this.iconCorrection() : 0));
  /** Surface style for the shape comparison, resolved from the page's own controls. */
  protected readonly shapeStyle: Signal<Record<string, string>> = computed(() => ({
    'border-radius': `${this.radius()}px`,
    'corner-shape': this.smoothing() > 1 ? `superellipse(${this.smoothing().toFixed(2)})` : 'round'
  }));
  /** Surface style for the smoothed corner comparison at matched diagonal depth. */
  protected readonly compensatedStyle: Signal<Record<string, string>> = computed(() => ({
    'border-radius': `${(this.radius() * this.compensation()).toFixed(2)}px`,
    'corner-shape': `superellipse(${this.smoothing().toFixed(2)})`
  }));
  /** Capsule style resolved from the curvature controls. */
  protected readonly capsuleStyle: Signal<Record<string, string>> = computed(() => ({
    'block-size': `${this.containerHeight()}px`,
    'border-radius': `${this.containerHeight() / 2}px`,
    'padding-inline': `${this.capsuleInset().toFixed(2)}px`
  }));
  /** Optical button padding on the icon side, resolved from the correction controls. */
  protected readonly opticalStyle: Signal<Record<string, string>> = computed(() => ({
    '--bx-demo-icon-padding': `${this.iconPadding()}px`
  }));

  protected setSmoothing(event: Event): void {
    this.smoothing.set(Number((event.target as HTMLInputElement).value));
  }

  protected setRadius(event: Event): void {
    this.radius.set(Number((event.target as HTMLInputElement).value));
  }

  protected setInset(event: Event): void {
    this.inset.set(Number((event.target as HTMLInputElement).value));
  }

  protected setBorderWidth(event: Event): void {
    this.borderWidth.set(Number((event.target as HTMLInputElement).value));
  }

  protected setContentHeight(event: Event): void {
    this.contentHeight.set(Number((event.target as HTMLInputElement).value));
  }

  protected setContainerHeight(event: Event): void {
    this.containerHeight.set(Number((event.target as HTMLInputElement).value));
  }

  protected setClearance(event: Event): void {
    this.clearance.set(Number((event.target as HTMLInputElement).value));
  }

  protected setIconSize(event: Event): void {
    this.iconSize.set(Number((event.target as HTMLInputElement).value));
  }

  protected setCoefficient(event: Event): void {
    this.coefficient.set(Number((event.target as HTMLInputElement).value) / 100);
  }

  protected toggleOptical(): void {
    this.optical.update((enabled) => !enabled);
  }

  protected toggleDiagnostics(): void {
    this.diagnostics.update((enabled) => !enabled);
  }
}
