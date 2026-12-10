/**
 * Preserve temporal bounds while accepting numeric constraint metadata from Angular forms.
 *
 * @param value - Optional native bound; empty strings and non-finite numbers are omitted.
 * @returns The original date/time string or finite number, or undefined when absent.
 */
export function inputConstraint(value: string | number | undefined): string | number | undefined {
  return value === '' || (typeof value === 'number' && !Number.isFinite(value)) ? undefined : value;
}
