import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { afterEach } from 'vitest';

import en from '../i18n/locales/en/translation.json';

await i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'pt-BR', 'es'],
  resources: { en: { translation: en } },
  interpolation: { escapeValue: true },
});

Object.defineProperty(window.URL, 'createObjectURL', {
  writable: true,
  value: () => 'blob:clearglyph-test',
});
Object.defineProperty(window.URL, 'revokeObjectURL', {
  writable: true,
  value: () => undefined,
});

HTMLAnchorElement.prototype.click = function click(): void {
  // jsdom cannot navigate; downloads are asserted via service mocks.
};

afterEach(() => {
  cleanup();
});
