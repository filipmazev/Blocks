import type { IDemoTokenReference } from './idemo-token-reference.interface';

/** One flattened field in a JSON configuration reference. */
export interface IDemoJsonField {
  /** Path within the JSON value; [] denotes an array item. */
  path: string;
  /** Whether the containing object requires this field. */
  required: boolean;
  /** Readable declaration type or inferred JSON shape. */
  type: string;
  /** Documented purpose and default behavior. */
  description: string;
  /** Allowed literals and structural constraints. */
  values: string;
  /** Catalog links for token-backed values instead of repeated inventories. */
  references?: readonly IDemoTokenReference[];
}
