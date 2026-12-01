import type { DeepPartial, PluralForms, Translations } from './types';
import { en } from './locales/en';
import { de } from './locales/de';
import { es } from './locales/es';
import { it } from './locales/it';
import { nl } from './locales/nl';
import { ja } from './locales/ja';

/** Languages with a built-in dictionary */
export type SupportedLanguage = 'en' | 'de' | 'es' | 'it' | 'nl' | 'ja';

/** English strings — the defaults used when no `locale` is given */
export const defaultTranslations: Translations = en;

/** All built-in dictionaries, keyed by language subtag */
export const builtInTranslations: Readonly<Record<SupportedLanguage, Translations>> = {
  en,
  de,
  es,
  it,
  nl,
  ja,
};

export const SUPPORTED_LANGUAGES = Object.keys(builtInTranslations) as SupportedLanguage[];

/**
 * Resolve a BCP 47 locale ("ja", "ja-JP", "de_DE", "DE") to a supported
 * language by its primary language subtag. Falls back to `"en"`.
 */
export function resolveLanguage(locale?: string | null): SupportedLanguage {
  if (!locale) return 'en';
  const lang = locale.trim().toLowerCase().split(/[-_]/)[0];
  return (SUPPORTED_LANGUAGES as string[]).includes(lang) ? (lang as SupportedLanguage) : 'en';
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function deepMerge<T>(base: T, overrides: unknown): T {
  if (!isPlainObject(base) || !isPlainObject(overrides)) return base;
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(overrides)) {
    if (!(key in result)) continue; // ignore unknown keys
    const baseValue = result[key];
    const overrideValue = overrides[key];
    if (overrideValue === undefined || overrideValue === null) continue;
    if (isPlainObject(baseValue)) {
      result[key] = deepMerge(baseValue, overrideValue);
    } else if (typeof overrideValue === 'string') {
      result[key] = overrideValue;
    }
  }
  return result as T;
}

/**
 * Build the full set of strings for a locale: the built-in dictionary for the
 * locale's language (English if unsupported) with `overrides` deep-merged on top.
 */
export function getTranslations(
  locale?: string | null,
  overrides?: DeepPartial<Translations>,
): Translations {
  const base = builtInTranslations[resolveLanguage(locale)];
  return overrides ? deepMerge(base, overrides) : base;
}

/** Replace `{name}` placeholders. Unknown placeholders are left untouched. */
export function interpolate(
  template: string,
  values?: Record<string, string | number>,
): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
  );
}

const pluralRulesCache = new Map<string, Intl.PluralRules | null>();

function getPluralRules(language: string): Intl.PluralRules | null {
  if (!pluralRulesCache.has(language)) {
    let rules: Intl.PluralRules | null = null;
    try {
      rules = new Intl.PluralRules(language);
    } catch {
      rules = null;
    }
    pluralRulesCache.set(language, rules);
  }
  return pluralRulesCache.get(language) ?? null;
}

/**
 * Pick the `one` / `other` form for `count` using the language's plural rules
 * and interpolate it (`{count}` is filled automatically unless given).
 */
export function plural(
  forms: PluralForms,
  count: number,
  values?: Record<string, string | number>,
  language: string = 'en',
): string {
  const rules = getPluralRules(language);
  const category = rules ? rules.select(count) : count === 1 ? 'one' : 'other';
  const template = category === 'one' ? forms.one : forms.other;
  return interpolate(template, { count, ...values });
}
