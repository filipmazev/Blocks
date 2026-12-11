import type { ResourceRef, Signal, Type } from '@angular/core';

import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, resource } from '@angular/core';

import type { ICatalogBrowserRequest } from '@playground/interfaces/icatalog-browser-request.interface';

import { Button } from '@filip.mazev/blocks/forms';
import { Modal, ModalFooterDirective } from '@filip.mazev/blocks/modal';
import { LoadingSpinner } from '@filip.mazev/blocks/primitives';

/** A bounded task surface that loads only its requested catalog browser. */
@Component({
  selector: 'app-catalog-browser-modal',
  imports: [Button, LoadingSpinner, ModalFooterDirective, NgComponentOutlet],
  templateUrl: './catalog-browser-modal.html',
  styleUrl: './catalog-browser-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CatalogBrowserModal extends Modal<ICatalogBrowserRequest, undefined> {
  protected readonly browser: ResourceRef<Type<unknown> | undefined> = resource<Type<unknown>, 'tokens' | 'icons'>({
    params: () => this.data.catalog,
    loader: async ({ params }) => {
      if (params === 'icons') {
        const browserModule = await import('@playground/components/shared/icon-browser/icon-browser');

        return browserModule.IconBrowser;
      }

      const browserModule = await import('@playground/components/shared/token-browser/token-browser');

      return browserModule.TokenBrowser;
    }
  });

  protected readonly browserInputs: Signal<Record<string, unknown>> = computed(() =>
    this.data.catalog === 'tokens' ? { embedded: true, filters: this.data.filters ?? {} } : { embedded: true }
  );
}
