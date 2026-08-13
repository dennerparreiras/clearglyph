#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const manifestFile = 'apps/web/src/assets/brand/generated-manifest.json';
const required = [
  'shared/unicode/character-policy.v17.json',
  'shared/unicode/unicode-version.json',
  'shared/contracts/limits.json',
  'apps/web/src/assets/brand/source/clearglyph-pwa-icon-source.png',
  'apps/web/src/assets/brand/source/clearglyph-pwa-icon-v2.png',
  'apps/web/src/assets/brand/source/clearglyph-hero-v2.png',
  'apps/web/src/assets/brand/source/clearglyph-empty-state-v2.png',
  manifestFile,
  'apps/web/public/brand/clearglyph-hero-960.avif',
  'apps/web/public/brand/clearglyph-hero-960.webp',
  'apps/web/public/brand/clearglyph-empty-480.avif',
  'apps/web/public/brand/clearglyph-empty-480.webp',
  'apps/web/public/brand/clearglyph-social-card.webp',
  'apps/web/public/icons/favicon.png',
  'apps/web/public/icons/icon-192.png',
  'apps/web/public/icons/icon-512.png',
  'apps/web/public/icons/icon-maskable-512.png',
];
const expectedSourceHashes = new Map([
  [
    'apps/web/src/assets/brand/source/clearglyph-pwa-icon-v2.png',
    '39ABDA2B54854488C61C5B9DF5971094B0458AD56466990817DFCDCB7E395AD1',
  ],
  [
    'apps/web/src/assets/brand/source/clearglyph-hero-v2.png',
    'C19E4C884179232F383D0AD05E5AA1653A2A428671CB5BF53A2E7A75697C026A',
  ],
  [
    'apps/web/src/assets/brand/source/clearglyph-empty-state-v2.png',
    '54DEA175093AEE43378F04F2EEBF646E058E53B2460A20BCC1E00A618BD1BD1D',
  ],
]);

/**
 * Calculates an uppercase SHA-256 digest for one repository-relative file.
 *
 * @param {string} relativeFile - Repository-relative file path.
 * @returns {Promise<string>} Uppercase hexadecimal digest.
 */
async function sha256(relativeFile) {
  const buffer = await fs.readFile(path.join(ROOT, relativeFile));
  return crypto.createHash('sha256').update(buffer).digest('hex').toUpperCase();
}

let failed = false;
for (const relativeFile of required) {
  try {
    await fs.access(path.join(ROOT, relativeFile));
  } catch {
    console.error(`missing ${relativeFile}`);
    failed = true;
  }
}

if (!failed) {
  const manifest = JSON.parse(await fs.readFile(path.join(ROOT, manifestFile), 'utf8'));
  const records = [...manifest.sources, ...manifest.outputs];
  for (const record of records) {
    const absoluteFile = path.join(ROOT, record.file);
    const [digest, metadata, stat] = await Promise.all([
      sha256(record.file),
      sharp(absoluteFile).metadata(),
      fs.stat(absoluteFile),
    ]);
    const pinnedSourceHash = expectedSourceHashes.get(record.file);
    if (
      digest !== record.sha256 ||
      (pinnedSourceHash !== undefined && digest !== pinnedSourceHash) ||
      metadata.width !== record.width ||
      metadata.height !== record.height ||
      stat.size !== record.bytes
    ) {
      console.error(`generated asset drift: ${record.file}`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
if (!process.argv.includes('--quiet')) console.log('generated:check ok');
