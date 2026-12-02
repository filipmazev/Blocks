import type { InputSignal, InputSignalWithTransform } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, booleanAttribute, DestroyRef, Directive, effect, ElementRef, inject, input, NgZone, PLATFORM_ID } from '@angular/core';

import { BxA11yService } from '@filip.mazev/blocks/core';
import { GlassinessMode, GlassLightSpill, GlassQuality, mountSurface, SurfaceOptions } from '@filip.mazev/blocks/effects/runtime';

import { optionalBoolean, optionalNumber } from '@effects/helpers/surface-input.helpers';

/** Adds a decorative material without replacing native controls or their content. */
@Directive({
  selector: '[bxSurface]',
  standalone: true,
  exportAs: 'bxSurface'
})
export class BxSurfaceDirective implements AfterViewInit {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly bxA11yService = inject(BxA11yService);
  private readonly ngZone = inject(NgZone);

  private readonly isBrowser: boolean = isPlatformBrowser(inject(PLATFORM_ID));

  /** Optional containing hit area used to check visibility of an inert visual's lighting. Omission uses this surface; geometry and interaction stay local. */
  public readonly bxSurfaceLightingTarget: InputSignal<HTMLElement | undefined> = input<HTMLElement | undefined>();
  /**
   * Enable decorative pointer and keyboard pressure feedback for this surface; omission inherits runtime policy. Optional; omission leaves the value
   * undefined.
   */
  public readonly bxSurfaceInteractive: InputSignalWithTransform<boolean | undefined, unknown> = input<boolean | undefined, unknown>(undefined, {
    transform: optionalBoolean
  });
  /** Override surface translucency on the shared 0–1 scale; omission inherits application appearance. Optional; omission leaves the value undefined. */
  public readonly bxSurfaceTranslucency: InputSignalWithTransform<number | undefined, unknown> = input<number | undefined, unknown>(undefined, {
    transform: optionalNumber
  });
  /** Opt this surface into SVG refraction; omitted surfaces retain the existing material. Global Off and accessibility settings still win. */
  public readonly bxSurfaceGlassiness: InputSignal<GlassinessMode | undefined> = input<GlassinessMode | undefined>();
  /**
   * Allow this explicitly glassy surface to refract local content inside a parent material. Defaults to false. Intended for small lenses; application
   * quality and accessibility preferences still take precedence.
   */
  public readonly bxSurfaceLocalRefraction: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /**
   * Override material detail for this surface; omission inherits application quality and accessibility limits. Optional; omission leaves the value
   * undefined.
   */
  public readonly bxSurfaceQuality: InputSignal<GlassQuality | undefined> = input<GlassQuality | undefined>();
  /**
   * CSS color emitted on hover, press, active state or keyboard focus; omission uses the theme accent/error color. Set `false` to keep press feedback and
   * received lighting without automatic emission. An explicit `bxSurfaceFocusEmission` can still enable focus-only emission.
   */
  public readonly bxSurfaceEmission: InputSignal<string | false | undefined> = input<string | false | undefined>();
  /** Defaults to neutral reflections. Use `tinted` for colored hover and press, `none` for local feedback, or `color` for colored spill while emitting. */
  public readonly bxSurfaceEmissionSpill: InputSignal<GlassLightSpill | undefined> = input<GlassLightSpill | undefined>();
  /** Optional descendant CSS selector for the visible light source. Omission or no match emits from the entire surface; interaction stays on the host. */
  public readonly bxSurfaceEmissionOrigin: InputSignal<string | undefined> = input<string | undefined>();
  /** Emission strength on a 0–2 scale; defaults to 1. Does not change received light or pressure feedback. */
  public readonly bxSurfaceEmissionStrength: InputSignalWithTransform<number | undefined, unknown> = input<number | undefined, unknown>(undefined, {
    transform: optionalNumber
  });
  /** CSS color emitted while a contained control has focus; omission uses normal focus-emission policy. Optional; omission leaves the value undefined. */
  public readonly bxSurfaceFocusEmission: InputSignal<string | undefined> = input<string | undefined>();
  /**
   * Request opaque material for this surface; omission inherits application and system transparency preferences. Optional; omission leaves the value
   * undefined. False cannot override an active application or operating-system reduced-transparency preference.
   */
  public readonly bxReducedTransparency: InputSignalWithTransform<boolean | undefined, unknown> = input<boolean | undefined, unknown>(undefined, {
    transform: optionalBoolean
  });

  private surface?: ReturnType<typeof mountSurface>;

  constructor() {
    effect(() => {
      const options = this.options();

      this.ngZone.runOutsideAngular(() => this.surface?.update(options));
    });

    inject(DestroyRef).onDestroy(() => {
      this.surface?.destroy();
      this.surface = undefined;
    });
  }

  /** Mount the decorative surface controller after its native host has rendered. */
  public ngAfterViewInit(): void {
    if (this.isBrowser) {
      const options = this.options();

      this.surface = this.ngZone.runOutsideAngular(() => mountSurface(this.elementRef.nativeElement, options));
    }
  }

  //#region Helpers

  private options(): SurfaceOptions {
    return {
      lightingTarget: this.bxSurfaceLightingTarget(),
      translucency: this.bxSurfaceTranslucency(),
      glassiness: this.bxSurfaceGlassiness(),
      localRefraction: this.bxSurfaceLocalRefraction(),
      quality: this.bxSurfaceQuality(),
      interactive: this.bxSurfaceInteractive(),
      reducedMotion: this.bxA11yService.isReducedMotion(),
      reducedTransparency: this.bxReducedTransparency(),
      emission: this.bxSurfaceEmission(),
      emissionSpill: this.bxSurfaceEmissionSpill(),
      emissionOrigin: this.bxSurfaceEmissionOrigin(),
      emissionStrength: this.bxSurfaceEmissionStrength(),
      focusEmission: this.bxSurfaceFocusEmission()
    };
  }

  //#endregion
}
