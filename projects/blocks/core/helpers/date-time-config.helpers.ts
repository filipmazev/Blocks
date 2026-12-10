import type { DateTimeConfigInput, IDateTimeConfig } from '@core/interfaces/idate-time-config.interface';
import type { ILocaleDatePatternOptions } from '@core/interfaces/ilocale-date-pattern-options.interface';
import type { IWeekInfoSource } from '@core/interfaces/iweek-info-source.interface';
import type { HourCycle, TimePrecision } from '@core/types/date-time.types';

import { DATE_TIME_DEFAULT_CONFIG } from '@core/constants/date-time.constants';

import { normalizeDigits } from './date-time-format.helpers';

/**
 * Merge application or instance overrides over resolved date-time defaults.
 *
 * Undefined overrides never discard related configuration; `false`, `0` and empty strings remain meaningful values.
 *
 * @param defaults - Resolved application defaults.
 * @param overrides - Partial instance configuration applied last.
 */
export function resolveDateTimeConfig(defaults: IDateTimeConfig, overrides: DateTimeConfigInput | undefined): IDateTimeConfig {
  if (!overrides) return defaults;

  const defined = Object.fromEntries(Object.entries(overrides).filter(([, value]) => value !== undefined));

  return { ...defaults, ...defined };
}

/**
 * Resolve runtime locale conventions used when an application supplies no date-time configuration.
 *
 * @param locale - BCP 47 locale to inspect.
 * @param timeZone - Runtime time zone, or undefined when it cannot be detected.
 */
export function runtimeDateTimeDefaults(locale: string, timeZone: string | undefined): IDateTimeConfig {
  const resolvedLocale = locale || DATE_TIME_DEFAULT_CONFIG.locale;

  try {
    const weekInfo = new Intl.Locale(resolvedLocale) as unknown as IWeekInfoSource;
    const info = weekInfo.getWeekInfo?.() ?? weekInfo.weekInfo;
    const hour24 = !new Intl.DateTimeFormat(resolvedLocale, { hour: 'numeric' }).resolvedOptions().hour12;
    const hourCycle = hour24 ? 24 : 12;
    const dateFormat = localeDatePattern(resolvedLocale);

    return {
      ...DATE_TIME_DEFAULT_CONFIG,
      locale: resolvedLocale,
      timeZone: timeZone ?? 'UTC',
      weekStartsOn: info?.firstDay === 7 ? 0 : (info?.firstDay ?? 1),
      minimalDaysInFirstWeek: info?.minimalDays ?? 4,
      hourCycle,
      timeFormat: localeTimePattern(resolvedLocale, hourCycle),
      dateTimeFormat: localeDateTimePattern(resolvedLocale, hourCycle),
      dateFormat,
      monthFormat: localeDatePattern(resolvedLocale, { year: 'numeric', month: 'long' }),
      yearFormat: localeDatePattern(resolvedLocale, { year: 'numeric' }),
      quarterFormat: dateFormat.startsWith('yyyy') ? 'yyyy QQQ' : 'QQQ yyyy'
    };
  } catch {
    return { ...DATE_TIME_DEFAULT_CONFIG, locale: resolvedLocale, timeZone: timeZone ?? 'UTC' };
  }
}

/**
 * Derive the locale's numeric date pattern from `Intl` part ordering.
 *
 * @param locale - BCP 47 locale to inspect.
 * @param options - Requested date fields; defaults to a numeric year and two-digit month/day. Calendar days are inspected in UTC using Gregorian fields.
 */
export function localeDatePattern(locale: string, options: ILocaleDatePatternOptions = { year: 'numeric', month: '2-digit', day: '2-digit' }): string {
  return localePattern(locale, options);
}

/**
 * Derive a time pattern retaining localized separators, day-period placement and precision.
 *
 * @param locale - BCP 47 locale to inspect.
 * @param hourCycle - Optional explicit 12- or 24-hour preference; omission follows the locale.
 * @param precision - Smallest displayed unit. Defaults to `'minute'`.
 */
export function localeTimePattern(locale: string, hourCycle?: HourCycle, precision: TimePrecision = 'minute'): string {
  return localePattern(locale, timeOptions(hourCycle, precision));
}

/**
 * Derive a numeric date/time pattern retaining the locale's ordering and literals.
 *
 * @param locale - BCP 47 locale to inspect.
 * @param hourCycle - Optional explicit 12- or 24-hour preference; omission follows the locale.
 * @param precision - Smallest displayed time unit. Defaults to `'minute'`.
 */
export function localeDateTimePattern(locale: string, hourCycle?: HourCycle, precision: TimePrecision = 'minute'): string {
  return localePattern(locale, { year: 'numeric', month: '2-digit', day: '2-digit', ...timeOptions(hourCycle, precision) });
}

//#region Helpers

function timeOptions(hourCycle: HourCycle | undefined, precision: TimePrecision): Intl.DateTimeFormatOptions {
  return {
    hour: '2-digit',
    hourCycle: hourCycle === undefined ? undefined : hourCycle === 12 ? 'h12' : 'h23',
    minute: precision === 'hour' ? undefined : '2-digit',
    second: precision === 'second' || precision === 'millisecond' ? '2-digit' : undefined,
    fractionalSecondDigits: precision === 'millisecond' ? 3 : undefined
  };
}

function localePattern(locale: string, options: Intl.DateTimeFormatOptions): string {
  const formatter = new Intl.DateTimeFormat(locale, { ...options, calendar: 'gregory', timeZone: 'UTC' });
  const parts = formatter.formatToParts(new Date(Date.UTC(2026, 10, 23, 15, 46, 57, 123)));

  return parts
    .map((part) => {
      switch (part.type) {
        case 'year':
          return options.year === '2-digit' ? 'yy' : 'yyyy';
        case 'month':
          return /^\d+$/.test(normalizeDigits(part.value, locale)) ? (options.month === '2-digit' ? 'MM' : 'M') : options.month === 'short' ? 'MMM' : 'MMMM';
        case 'day':
          return options.day === '2-digit' ? 'dd' : 'd';
        case 'weekday':
          return options.weekday === 'narrow' ? 'EEEEE' : options.weekday === 'short' ? 'EEE' : 'EEEE';
        case 'hour':
          return formatter.resolvedOptions().hour12 ? 'hh' : 'HH';
        case 'minute':
          return 'mm';
        case 'second':
          return 'ss';
        case 'fractionalSecond':
          return 'SSS';
        case 'dayPeriod':
          return 'a';
        default:
          return part.value.replace(/[A-Za-z]+/g, (literal) => `'${literal}'`);
      }
    })
    .join('');
}

//#endregion
