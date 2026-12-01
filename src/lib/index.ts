export { BoxExplorer } from './BoxExplorer';
export type { BoxExplorerProps, FolderConfig, BoxNode, ItemPermissions } from './types';
export {
  DEFAULT_BASE_URL as DEFAULT_BOX_BASE_URL,
  DEFAULT_UPLOAD_BASE_URL as DEFAULT_BOX_UPLOAD_BASE_URL,
} from './api/boxClient';
export type { Translations, PluralForms, DeepPartial, SupportedLanguage } from './i18n';
export {
  defaultTranslations,
  builtInTranslations,
  SUPPORTED_LANGUAGES,
  resolveLanguage,
  getTranslations,
  enTranslations,
  deTranslations,
  esTranslations,
  itTranslations,
  nlTranslations,
  jaTranslations,
} from './i18n';
