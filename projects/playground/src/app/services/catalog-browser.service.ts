import type { Signal, WritableSignal } from '@angular/core';

import { inject, Injectable, signal } from '@angular/core';

import type { ICatalogBrowserRequest } from '@playground/interfaces/icatalog-browser-request.interface';
import type { IDemoTokenReference } from '@playground/interfaces/idemo-token-reference.interface';

import { ModalService } from '@filip.mazev/blocks/modal';

import { readTokenBrowserFilters } from '@playground/shared/helpers/token-browser-filters.helpers';

/** Opens shared catalog browsers without navigating or importing their inventories into reference views. */
@Injectable({ providedIn: 'root' })
export class CatalogBrowserService {
  private readonly modalService = inject(ModalService);

  private readonly opening: WritableSignal<boolean> = signal(false);

  /** Whether the lightweight modal host is being loaded. Browser data loads separately inside its task surface. */
  public readonly loading: Signal<boolean> = this.opening.asReadonly();

  /**
   * Browse a reference while preserving the caller's route, configuration and focus-return target.
   * @param reference - Catalog and initial token family filters.
   * @param trigger - Optional invoking element; disconnected or hidden triggers cancel delayed opening.
   * @returns Completion of host loading and opening; import errors reject so the caller can offer a retry.
   */
  public async open(reference: IDemoTokenReference, trigger?: HTMLElement): Promise<void> {
    const catalog = reference.catalog ?? 'tokens';
    const request: ICatalogBrowserRequest = {
      catalog,
      filters:
        catalog === 'tokens'
          ? { categories: reference.category ? [reference.category] : [], search: reference.search, themeOnly: reference.themeOnly ?? false }
          : undefined
    };

    await this.openRequest(request, `Browse ${reference.label}`, trigger);
  }

  /**
   * Open a catalog link from rendered documentation, retaining its existing URL as the native new-tab fallback.
   * @param url - Same-application catalog URL, already checked by the documentation host.
   * @param catalog - Destination catalog selected from the validated route.
   * @param trigger - Invoking link used for delayed-opening guards and focus restoration.
   * @returns Completion of modal-host loading and opening; import errors reject.
   */
  public async openLink(url: URL, catalog: 'tokens' | 'icons', trigger: HTMLElement): Promise<void> {
    await this.openRequest(
      { catalog, filters: catalog === 'tokens' ? readTokenBrowserFilters(url.searchParams) : undefined },
      catalog === 'icons' ? 'Browse icons' : 'Browse tokens',
      trigger
    );
  }

  //#region Helpers

  private async openRequest(request: ICatalogBrowserRequest, title: string, trigger?: HTMLElement): Promise<void> {
    if (this.opening()) return;

    this.opening.set(true);

    try {
      const modalModule = await import('@playground/components/shared/catalog-browser-modal/catalog-browser-modal');

      if (trigger && (!trigger.isConnected || trigger.closest('[inert]') || !trigger.getClientRects().length)) return;

      trigger?.focus({ preventScroll: true });
      this.modalService.open<ICatalogBrowserRequest, undefined>(modalModule.CatalogBrowserModal, {
        data: request,
        header: { text: title },
        style: { layout: 'center', breakpoints: { md: 'bottom-sheet' }, wrapperClasses: 'catalog-browser-frame' }
      });
    } finally {
      this.opening.set(false);
    }
  }

  //#endregion
}
