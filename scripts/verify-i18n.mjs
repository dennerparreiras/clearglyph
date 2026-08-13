#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const locales = ['en', 'pt-BR', 'es'];
const keys = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? keys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );

const maps = Object.fromEntries(
  locales.map((locale) => {
    const json = JSON.parse(
      fs.readFileSync(
        path.join(ROOT, 'apps/web/src/i18n/locales', locale, 'translation.json'),
        'utf8',
      ),
    );
    return [locale, new Set(keys(json))];
  }),
);
const english = maps.en;
let failed = false;
for (const locale of locales.slice(1)) {
  for (const key of english) {
    if (!maps[locale].has(key)) {
      console.error(`Missing ${locale} key ${key}`);
      failed = true;
    }
  }
  for (const key of maps[locale]) {
    if (!english.has(key)) {
      console.error(`Extra ${locale} key ${key}`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log('i18n:verify ok');
