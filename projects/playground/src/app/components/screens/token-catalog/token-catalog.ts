import type { Signal } from '@angular/core';
import type { ParamMap } from '@angular/router';

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

import type { ITokenBrowserFilters } from '@playground/interfaces/itoken-browser-filters.interface';

import { TokenBrowser } from '@playground/components/shared/token-browser/token-browser';
import { readTokenBrowserFilters } from '@playground/shared/helpers/token-browser-filters.helpers';

/** Route-owned URL state around the reusable token browser. */
@Component({
  selector: 'app-token-catalog',
  imports: [TokenBrowser],
  templateUrl: './token-catalog.html',
  styleUrl: './token-catalog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TokenCatalog {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly routeParams: Signal<ParamMap> = toSignal(this.activatedRoute.queryParamMap, { initialValue: this.activatedRoute.snapshot.queryParamMap });

  protected readonly filters: Signal<ITokenBrowserFilters> = computed(() => readTokenBrowserFilters(this.routeParams()));

  protected updateFilters(filters: ITokenBrowserFilters): void {
    void this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: {
        q: filters.search || null,
        category: filters.categories?.length ? filters.categories : null,
        themeOnly: filters.themeOnly === undefined ? null : String(filters.themeOnly)
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
      preserveFragment: true
    });
  }
}
