import type { ITokenBrowserFilters } from './itoken-browser-filters.interface';

/** Data passed to the lazy catalog modal without modifying the owning page. */
export interface ICatalogBrowserRequest {
  /** Which independently loaded browser to show. */
  catalog: 'tokens' | 'icons';
  /** Optional token filters. Icon browsing ignores this member. */
  filters?: ITokenBrowserFilters;
}
