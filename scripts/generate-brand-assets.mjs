#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const source = path.join(ROOT, 'apps/web/src/assets/brand/source/clearglyph-pwa-icon-source.png');
const destDir = path.join(ROOT, 'apps/web/public/icons');
fs.mkdirSync(destDir, { recursive: true });
for (const name of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'favicon.ico']) {
  const dest = path.join(destDir, name === 'favicon.ico' ? 'favicon.png' : name);
  fs.copyFileSync(source, dest);
}
const publicFavicon = path.join(ROOT, 'apps/web/public/favicon.ico');
fs.copyFileSync(source, path.join(ROOT, 'apps/web/public/icons/icon-192.png'));
console.log('brand assets copied (deterministic placeholder until sharp resize)');
