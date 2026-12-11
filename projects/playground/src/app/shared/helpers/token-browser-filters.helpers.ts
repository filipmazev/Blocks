import type { ParamMap } from '@angular/router';

import type { TokenCatalogCategory } from '@playground/components/screens/token-catalog/types/token-catalog.types';
import type { ITokenBrowserFilters } from '@playground/interfaces/itoken-browser-filters.interface';

import { TOKEN_CATALOG_CATEGORIES } from '@playground/components/screens/token-catalog/constants/token-catalog.constants';

/**
 * Parse validated catalog filters from route or link query parameters.
 * @param params - Query-parameter reader; supports Angular ParamMap and URLSearchParams.
 * @returns Search, known categories and an optional explicit inventory mode.
 */
export function readTokenBrowserFilters(params: Pick<ParamMap, 'get' | 'getAll'>): ITokenBrowserFilters {
  const mode = params.get('themeOnly');
  const categories = params
    .getAll('category')
    .flatMap((value) => value.split(','))
    .filter((category): category is TokenCatalogCategory => TOKEN_CATALOG_CATEGORIES.some((option) => option.value === category));

  return { search: params.get('q') ?? '', categories: [...new Set(categories)], themeOnly: mode === 'true' ? true : mode === 'false' ? false : undefined };
}
