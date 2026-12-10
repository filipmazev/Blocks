import type { IBxSelectOption } from '@filip.mazev/blocks/forms';

/** Regional conventions offered by the shared date/time demonstration. */
export const DATE_TIME_DEMO_LOCALES: readonly IBxSelectOption<string>[] = [
  { value: 'en-US', label: 'United States' },
  { value: 'en-GB', label: 'United Kingdom' },
  { value: 'de-DE', label: 'Germany' },
  { value: 'ja-JP', label: 'Japan' },
  { value: 'ko-KR', label: 'South Korea' },
  { value: 'ar-EG', label: 'Egypt' },
  { value: 'fi-FI', label: 'Finland' }
];
/** Independent IANA zones offered by the shared date/time demonstration. */
export const DATE_TIME_DEMO_ZONES: readonly IBxSelectOption<string>[] = [
  { value: 'UTC', label: 'UTC' },
  { value: 'Europe/Skopje', label: 'Europe/Skopje' },
  { value: 'Europe/Berlin', label: 'Europe/Berlin' },
  { value: 'America/New_York', label: 'America/New_York' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo' }
];
