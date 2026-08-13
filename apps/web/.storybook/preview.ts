import type { Preview } from '@storybook/react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../src/i18n/locales/en/translation.json';

await i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  resources: { en: { translation: en } },
  interpolation: { escapeValue: true },
});

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i } },
  },
};

export default preview;
