export type { Translations, PluralForms, DeepPartial } from './types';
export {
  defaultTranslations,
  builtInTranslations,
  SUPPORTED_LANGUAGES,
  resolveLanguage,
  getTranslations,
  interpolate,
  plural,
  type SupportedLanguage,
} from './translations';
export { en as enTranslations } from './locales/en';
export { de as deTranslations } from './locales/de';
export { es as esTranslations } from './locales/es';
export { it as itTranslations } from './locales/it';
export { nl as nlTranslations } from './locales/nl';
export { ja as jaTranslations } from './locales/ja';
export { I18nProvider, useI18n } from './I18nContext';
