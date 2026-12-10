import { ResolvableText } from '@filip.mazev/blocks/core';

/** Country choice available to a PhoneInput's number adapter. */
export interface IPhoneCountryOption {
  /** Region code understood by the configured adapter, usually an ISO two-letter country code. */
  code: string;
  /** Visible translated country name, optionally including a calling code; never inferred from a flag. */
  label: ResolvableText;
}
