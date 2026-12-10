import { IPhoneNumberValue } from './iphone-number-value.interface';

/** Extension point for application-selected telephone metadata and national formatting. */
export interface IPhoneNumberAdapter {
  /**
   * Parse complete input into a canonical value without mutating application state.
   *
   * @param text - Raw editing text, including any display punctuation and extension.
   * @param country - Optional application-supplied region code used for national numbers.
   * @returns The canonical number, or null for incomplete or invalid text.
   */
  parse(text: string, country?: string): IPhoneNumberValue | null;
  /**
   * Format a canonical value for editing without mutating it.
   *
   * @param value - Canonical number and optional extension to display.
   * @param country - Optional application-supplied region code controlling national formatting.
   * @returns Editable text that parse can round-trip for the same region.
   */
  format(value: IPhoneNumberValue, country?: string): string;
}
