import type { TokenCatalogCategory } from '@playground/components/screens/token-catalog/types/token-catalog.types';

/** Host-supplied token browsing filters, independent of route state. */
export interface ITokenBrowserFilters {
  /** Optional search text; omission starts with an empty search. */
  search?: string;
  /** Optional category selection; omission includes every enabled family. */
  categories?: readonly TokenCatalogCategory[];
  /** Optional inventory mode; omission follows the browser's saved preference. */
  themeOnly?: boolean;
}
