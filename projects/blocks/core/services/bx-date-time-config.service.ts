import type { Signal } from '@angular/core';

import { computed, inject, Injectable, signal, WritableSignal } from '@angular/core';

import type { ICalendarAdapter } from '@core/interfaces/icalendar-adapter.interface';
import type { IDateFormatContext } from '@core/interfaces/idate-format-context.interface';
import type { DateTimeConfigInput, IDateTimeConfig } from '@core/interfaces/idate-time-config.interface';
import type { IDateTimeValue } from '@core/interfaces/idate-time-value.interface';
import type { IsoDate, IsoTime } from '@core/types/date-time.types';

import { GregorianCalendarAdapter } from '@core/classes/gregorian-calendar-adapter';
import { IntlCalendarAdapter } from '@core/classes/intl-calendar-adapter';
import { localeDateTimePattern, localeTimePattern, resolveDateTimeConfig, runtimeDateTimeDefaults } from '@core/helpers/date-time-config.helpers';
import { formatIsoDate, formatIsoDateTimePattern, formatIsoTime } from '@core/helpers/date-time-format.helpers';
import { dateTimeFromInstant, dateTimeToInstant } from '@core/helpers/date-time-serialize.helpers';
import { isoDateInTimeZone } from '@core/helpers/timezone.helpers';
import { BX_CLOCK } from '@core/tokens/bx-clock.token';
import { BX_DATE_TIME_CONFIG } from '@core/tokens/bx-date-time-config.token';
import { BX_I18N } from '@core/tokens/bx-i18n.token';

/**
 * Central date-time configuration and calendar-adapter registry.
 *
 * Defaults resolve in a predictable order: instance overrides, application defaults configured here or through `BX_DATE_TIME_CONFIG`, then runtime-aware
 * library defaults. All values are exposed as signals so mounted controls update when the application changes locale, calendar, time zone or formats.
 */
@Injectable({
  providedIn: 'root'
})
export class BxDateTimeConfigService {
  private readonly initialConfig = inject(BX_DATE_TIME_CONFIG, { optional: true });
  private readonly clock = inject(BX_CLOCK);
  private readonly i18n = inject(BX_I18N, { optional: true });

  private readonly runtimeDefaults: IDateTimeConfig = this.createRuntimeDefaults();

  private readonly overrides: WritableSignal<DateTimeConfigInput> = signal<DateTimeConfigInput>(this.initialConfig ?? {});

  private readonly adapters: Map<string, ICalendarAdapter> = new Map<string, ICalendarAdapter>();
  private readonly gregorianAdapter: GregorianCalendarAdapter = new GregorianCalendarAdapter();

  /** Effective application-wide date-time configuration after merging runtime, library and application defaults. */
  public readonly defaults: Signal<IDateTimeConfig> = computed<IDateTimeConfig>(() => this.resolveConfiguration());

  /**
   * Merge partial application defaults into the effective configuration.
   *
   * @param overrides - Partial configuration; undefined members keep their current values.
   */
  public configure(overrides: DateTimeConfigInput): void {
    this.overrides.update((current) => ({ ...current, ...Object.fromEntries(Object.entries(overrides).filter(([, value]) => value !== undefined)) }));
  }

  /** Restore startup provider configuration and discard runtime patches; an unconfigured locale resumes following the optional i18n adapter. */
  public reset(): void {
    this.overrides.set(this.initialConfig ?? {});
  }

  /**
   * Resolve the effective configuration for one component instance.
   *
   * @param overrides - Partial instance configuration applied over application defaults.
   */
  public resolve(overrides?: DateTimeConfigInput): IDateTimeConfig {
    return overrides ? this.resolveConfiguration(overrides) : this.defaults();
  }

  /**
   * Format a civil date using shared conventions without converting it between time zones. Tracks settings when called inside a computation.
   *
   * @param date - Canonical Gregorian calendar date; invalid values produce an empty string.
   * @param overrides - Optional instance conventions, including an explicit display pattern.
   */
  public formatDate(date: IsoDate, overrides?: DateTimeConfigInput): string {
    const settings = this.resolve(overrides);

    return formatIsoDate(date, settings.dateFormat, this.formatContext(settings));
  }

  /**
   * Format a wall-clock time using shared conventions without treating it as an instant.
   *
   * @param time - Canonical time of day; invalid values produce an empty string.
   * @param overrides - Optional instance conventions, including a time pattern or hour cycle.
   */
  public formatTime(time: IsoTime, overrides?: DateTimeConfigInput): string {
    const settings = this.resolve(overrides);

    return formatIsoTime(time, settings.timeFormat, settings.locale);
  }

  /**
   * Format civil date/time components with the shared combined pattern, preserving their wall-clock values.
   *
   * @param date - Canonical Gregorian calendar date.
   * @param time - Canonical wall-clock time; no timezone conversion is performed.
   * @param overrides - Optional instance conventions; invalid components produce an empty string.
   */
  public formatDateTime(date: IsoDate, time: IsoTime, overrides?: DateTimeConfigInput): string {
    const settings = this.resolve(overrides);

    return formatIsoDateTimePattern(date, time, settings.dateTimeFormat, this.formatContext(settings));
  }

  /**
   * Display an instant in the shared time zone and locale. Call inside a computation for live configuration changes.
   *
   * @param instant - JavaScript date representing an instant; an invalid date produces an empty string.
   * @param overrides - Optional display conventions; an explicit time zone overrides the application zone.
   */
  public formatInstant(instant: Date, overrides?: DateTimeConfigInput): string {
    if (!Number.isFinite(instant.getTime())) return '';

    const settings = this.resolve(overrides);
    const value = dateTimeFromInstant(instant, settings.timeZone, 'millisecond');

    return formatIsoDateTimePattern(value.date, value.time, settings.dateTimeFormat, this.formatContext(settings));
  }

  /**
   * Resolve civil components in the configured time zone, including the configured DST disambiguation policy.
   *
   * @param date - Canonical Gregorian calendar date.
   * @param time - Canonical wall-clock time.
   * @param overrides - Optional zone and disambiguation overrides. Invalid or rejected components return null.
   */
  public toInstant(date: IsoDate, time: IsoTime, overrides?: DateTimeConfigInput): Date | null {
    const settings = this.resolve(overrides);

    return dateTimeToInstant(date, time, settings.timeZone, settings.localTimeDisambiguation);
  }

  /**
   * Read an instant's civil components in the shared zone at the configured precision.
   *
   * @param instant - Valid JavaScript date representing an instant; invalid dates throw RangeError through Intl.
   * @param overrides - Optional zone and precision overrides.
   */
  public fromInstant(instant: Date, overrides?: DateTimeConfigInput): IDateTimeValue {
    const settings = this.resolve(overrides);

    return dateTimeFromInstant(instant, settings.timeZone, settings.precision);
  }

  /**
   * Return the calendar adapter for an identifier, creating and caching it on first use.
   *
   * @param id - `Intl` calendar identifier; omitted uses the effective default calendar.
   */
  public adapter(id?: string): ICalendarAdapter {
    const calendarId = id ?? this.defaults().calendar;

    if (calendarId === 'gregory') return this.gregorianAdapter;

    const cached = this.adapters.get(calendarId);

    if (cached) return cached;

    const adapter = new IntlCalendarAdapter(calendarId);

    this.adapters.set(calendarId, adapter);

    return adapter;
  }

  /**
   * Register a custom calendar adapter, replacing any adapter with the same identifier.
   *
   * @param adapter - Adapter implementation to register.
   */
  public registerAdapter(adapter: ICalendarAdapter): void {
    this.adapters.set(adapter.id, adapter);
  }

  /**
   * Return the current instant from the injected deterministic clock.
   */
  public now(): Date {
    return this.clock.now();
  }

  /**
   * Return today's canonical local date in the effective time zone.
   *
   * @param overrides - Optional instance time zone and related conventions; omission uses application settings.
   */
  public today(overrides?: DateTimeConfigInput): IsoDate {
    return isoDateInTimeZone(this.clock.now(), this.resolve(overrides).timeZone);
  }

  //#region Helpers

  private resolveConfiguration(overrides?: DateTimeConfigInput): IDateTimeConfig {
    this.i18n?.version?.();

    const configured: DateTimeConfigInput = {
      ...this.overrides(),
      ...Object.fromEntries(Object.entries(overrides ?? {}).filter(([, value]) => value !== undefined))
    };
    const locale = configured.locale ?? this.i18n?.locale?.() ?? this.runtimeDefaults.locale;
    const timeZone = configured.timeZone ?? this.runtimeDefaults.timeZone;
    const regionalDefaults = runtimeDateTimeDefaults(locale, timeZone);
    const settings = resolveDateTimeConfig(regionalDefaults, configured);
    const timeFormat = configured.timeFormat ?? localeTimePattern(locale, settings.hourCycle, settings.precision);

    return {
      ...settings,
      timeFormat,
      dateTimeFormat:
        configured.dateTimeFormat ??
        (configured.dateFormat !== undefined || configured.timeFormat !== undefined
          ? `${settings.dateFormat} ${timeFormat}`
          : localeDateTimePattern(locale, settings.hourCycle, settings.precision))
    };
  }

  private formatContext(settings: IDateTimeConfig): IDateFormatContext {
    return {
      locale: settings.locale,
      calendar: this.adapter(settings.calendar),
      weekStartsOn: settings.weekStartsOn,
      minimalDaysInFirstWeek: settings.minimalDaysInFirstWeek
    };
  }

  private createRuntimeDefaults(): IDateTimeConfig {
    const resolved = Intl.DateTimeFormat().resolvedOptions();
    const timeZone = this.clock.timeZone ?? resolved.timeZone ?? 'UTC';

    return runtimeDateTimeDefaults(resolved.locale ?? 'en-GB', timeZone);
  }

  //#endregion
}
