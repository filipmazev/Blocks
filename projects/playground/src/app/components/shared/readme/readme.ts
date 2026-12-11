import type { InputSignal, Signal } from '@angular/core';

import { ChangeDetectionStrategy, Component, computed, DestroyRef, DOCUMENT, HostListener, inject, input, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';

import { DOCUMENTATION, DOCUMENTATION_ALIASES } from '@playground/generated/documentation';
import { CatalogBrowserService } from '@playground/services/catalog-browser.service';

@Component({
  selector: 'app-readme',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './readme.html',
  styleUrl: './readme.scss'
})
export class Readme {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly catalogBrowserService = inject(CatalogBrowserService);

  protected readonly catalogError: WritableSignal<string> = signal('');

  protected readonly readmeContent: Signal<string> = computed(() => {
    const requested = this.path().replace(/^\/+/, '');

    return (
      DOCUMENTATION[DOCUMENTATION_ALIASES[requested] ?? requested] ??
      '<p>This documentation page is unavailable. Run npm run tools:build-docs after adding a README.</p>'
    );
  });

  public readonly path: InputSignal<string> = input.required<string>();

  /** Generated HTML uses a single delegated handler so internal links keep SPA navigation. */
  @HostListener('click', ['$event'])
  protected navigateDocumentation(event: MouseEvent): void {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const target = event.target as Element | null;
    const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;

    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;

    const destination = new URL(anchor.href, this.document.baseURI);
    const base = new URL('.', this.document.baseURI);

    if (destination.origin !== base.origin || !destination.pathname.startsWith(base.pathname)) return;

    const route = destination.pathname.slice(base.pathname.length);

    if (route === 'tokens' || route === 'icons') {
      event.preventDefault();
      this.catalogError.set('');
      void this.catalogBrowserService.openLink(destination, route, anchor).catch(() => {
        if (!this.destroyRef.destroyed) this.catalogError.set('Could not open the catalog. Try the link again.');
      });

      return;
    }

    if (
      !/^(?:home|glass|appearance|installation|studio(?:\/new-project)?|utilities(?:\/[^/?#]+)?|components(?:\/[^/?#]+)?|release-notes(?:\/[^/?#]+)?|modal|toastr|tokens|icons|icon-catalog)\/?$/.test(
        route
      )
    )
      return;

    event.preventDefault();
    void this.router.navigateByUrl(`/${route}${destination.search}${destination.hash}`);
  }
}
