#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const required = [
  'shared/unicode/character-policy.v17.json',
  'shared/unicode/unicode-version.json',
  'shared/contracts/limits.json',
  'apps/web/src/assets/brand/source/clearglyph-pwa-icon-source.png',
];
let failed = false;
for (const rel of required) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    console.error(`missing ${rel}`);
    failed = true;
  }
}
if (failed) process.exit(1);
if (!process.argv.includes('--quiet')) console.log('generated:check ok');
