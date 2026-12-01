import { createContext, useContext, useMemo } from 'react';
import type { DeepPartial, PluralForms, Translations } from './types';
import {
  getTranslations,
  interpolate,
  plural,
  resolveLanguage,
  type SupportedLanguage,
} from './translations';

export interface I18nValue {
  /** Resolved strings (built-in dictionary + overrides) */
  t: Translations;
  /** Resolved language of the built-in dictionary */
  language: SupportedLanguage;
  /** Locale used for Intl formatting; `undefined` = runtime default (legacy behaviour) */
  intlLocale: string | undefined;
  format: (template: string, values?: Record<string, string | number>) => string;
  plural: (forms: PluralForms, count: number, values?: Record<string, string | number>) => string;
  formatNumber: (value: number) => string;
  formatDate: (dateStr?: string) => string;
  formatSize: (bytes?: number) => string;
}

/** Validate a locale for Intl; invalid tags fall back to the runtime default. */
function toIntlLocale(locale?: string): string | undefined {
  if (!locale) return undefined;
  try {
    return Intl.getCanonicalLocales(locale.replace(/_/g, '-'))[0];
  } catch {
    return undefined;
  }
}

function createI18n(locale?: string, overrides?: DeepPartial<Translations>): I18nValue {
  const t = getTranslations(locale, overrides);
  const language = resolveLanguage(locale);
  const intlLocale = toIntlLocale(locale);

  const formatNumber = (value: number) => value.toLocaleString(intlLocale);

  // Without an explicit locale, keep the historic `toFixed(1)` output exactly.
  const formatDecimal = (value: number) =>
    intlLocale
      ? value.toLocaleString(intlLocale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
      : value.toFixed(1);

  const formatSize = (bytes?: number) => {
    if (bytes == null) return t.format.empty;
    if (bytes < 1024) return interpolate(t.format.bytes, { size: formatNumber(bytes) });
    if (bytes < 1024 * 1024)
      return interpolate(t.format.kilobytes, { size: formatDecimal(bytes / 1024) });
    if (bytes < 1024 * 1024 * 1024)
      return interpolate(t.format.megabytes, { size: formatDecimal(bytes / (1024 * 1024)) });
    return interpolate(t.format.gigabytes, { size: formatDecimal(bytes / (1024 * 1024 * 1024)) });
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return t.format.empty;
    return new Date(dateStr).toLocaleDateString(intlLocale, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return {
    t,
    language,
    intlLocale,
    format: interpolate,
    plural: (forms, count, values) => plural(forms, count, values, language),
    formatNumber,
    formatDate,
    formatSize,
  };
}

const defaultI18n = createI18n(undefined, undefined);

const I18nContext = createContext<I18nValue>(defaultI18n);

export function I18nProvider({
  locale,
  translations,
  children,
}: {
  locale?: string;
  translations?: DeepPartial<Translations>;
  children: React.ReactNode;
}) {
  // Overrides are often passed as inline literals; key the memo on content.
  const overridesKey = translations ? JSON.stringify(translations) : '';
  const value = useMemo(
    () => createI18n(locale, translations),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, overridesKey],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Access translations and locale-aware formatters. Defaults to English outside a provider. */
export function useI18n(): I18nValue {
  return useContext(I18nContext);
}
