/** Canonical telephone value; display punctuation is kept outside the stored value. */
export interface IPhoneNumberValue {
  /** International number beginning with +, followed by at most 15 digits; excludes the extension. */
  e164: string;
  /** Optional extension as dialled, without its separator; omission means no extension. */
  extension?: string;
}
