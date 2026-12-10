/** Date fields supported when deriving an editable Blocks pattern from Intl conventions. Omitted fields are not requested. */
export interface ILocaleDatePatternOptions {
  /** Optional year width; omitted unless the caller uses the helper's default options. */
  readonly year?: 'numeric' | '2-digit';
  /** Optional month width. Named narrow months are excluded because initials cannot be parsed unambiguously. */
  readonly month?: 'numeric' | '2-digit' | 'short' | 'long';
  /** Optional day-of-month width. */
  readonly day?: 'numeric' | '2-digit';
  /** Optional weekday name width, primarily for accessible date descriptions. */
  readonly weekday?: 'long' | 'short' | 'narrow';
}
