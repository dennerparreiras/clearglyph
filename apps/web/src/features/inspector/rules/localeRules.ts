/**
 * Supported UI locales. Inspected text is never inferred from this list.
 */

export const SUPPORTED_LOCALES = ['en', 'pt-BR', 'es'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

/**
 * Map an i18next language tag onto a shipped locale.
 *
 * @param language - Raw `i18n.language` value.
 * @returns A supported locale, defaulting to English.
 */
export function resolveSupportedLocale(language: string): SupportedLocale {
  for (const locale of SUPPORTED_LOCALES) {
    if (language === locale || language.startsWith(`${locale}-`)) {
      return locale;
    }
  }
  return 'en';
}
