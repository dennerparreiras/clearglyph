import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import en from './locales/en/translation.json';
import es from './locales/es/translation.json';
import ptBR from './locales/pt-BR/translation.json';

/**
 * Configure i18next with English as the default and fallback locale.
 *
 * Locale preference may be persisted. Inspected text is never persisted.
 */
export async function initI18n(): Promise<typeof i18n> {
  await i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        'pt-BR': { translation: ptBR },
        es: { translation: es },
      },
      fallbackLng: 'en',
      supportedLngs: ['en', 'pt-BR', 'es'],
      interpolation: { escapeValue: true },
      detection: {
        order: ['localStorage', 'navigator'],
        lookupLocalStorage: 'cg.locale',
        caches: ['localStorage'],
      },
    });
  return i18n;
}

export { i18n };
