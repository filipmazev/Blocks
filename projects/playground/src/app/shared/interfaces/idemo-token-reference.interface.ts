import type { TokenCatalogCategory } from '@playground/components/screens/token-catalog/types/token-catalog.types';

/** A named catalog-backed value type and the view that documents its inventory. */
export interface IDemoTokenReference {
  /** Public value type name retained in the configuration reference. */
  type?: string;
  /** Destination catalog. Omission uses the Tokens page. */
  catalog?: 'tokens' | 'icons';
  /** Human-readable family label used by the catalog link. */
  label: string;
  /** Short explanation of the accepted token representation. */
  description: string;
  /** Optional token-catalog family; omission opens all families. Ignored for icons. */
  category?: TokenCatalogCategory;
  /** Optional token-catalog search, such as a CSS variable prefix. Ignored for icons. */
  search?: string;
  /** Optional token inventory-mode override; omission opens the full inventory. Ignored for icons. */
  themeOnly?: boolean;
}
