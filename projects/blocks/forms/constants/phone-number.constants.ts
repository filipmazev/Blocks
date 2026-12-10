import { IPhoneNumberAdapter } from '@forms/interfaces/iphone-number-adapter.interface';

/** Lightweight international-only adapter; national numbering rules require an application-supplied metadata adapter. */
export const INTERNATIONAL_PHONE_ADAPTER: IPhoneNumberAdapter = {
  parse: (text) => {
    const match = text.trim().match(/^(.*?)(?:\s*(?:ext\.?|x|#)\s*(\d+))?$/i);
    const number = match?.[1].replace(/[\s().-]/g, '') ?? '';

    if (!/^\+[1-9]\d{1,14}$/.test(number)) return null;

    return { e164: number, ...(match?.[2] ? { extension: match[2] } : {}) };
  },
  format: (value) => `${value.e164}${value.extension ? ` ext. ${value.extension}` : ''}`
};
