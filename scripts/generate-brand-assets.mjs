#!/usr/bin/env node
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import path from 'node:path';

import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const sourceDir = path.join(ROOT, 'apps/web/src/assets/brand/source');
const iconSource = path.join(sourceDir, 'clearglyph-pwa-icon-v2.png');
const heroSource = path.join(sourceDir, 'clearglyph-hero-v2.png');
const emptySource = path.join(sourceDir, 'clearglyph-empty-state-v2.png');
const publicDir = path.join(ROOT, 'apps/web/public');
const iconDir = path.join(publicDir, 'icons');
const brandDir = path.join(publicDir, 'brand');
const manifestPath = path.join(ROOT, 'apps/web/src/assets/brand/generated-manifest.json');
const expectedSources = [
  {
    file: 'apps/web/src/assets/brand/source/clearglyph-pwa-icon-v2.png',
    sha256: '39ABDA2B54854488C61C5B9DF5971094B0458AD56466990817DFCDCB7E395AD1',
  },
  {
    file: 'apps/web/src/assets/brand/source/clearglyph-hero-v2.png',
    sha256: 'C19E4C884179232F383D0AD05E5AA1653A2A428671CB5BF53A2E7A75697C026A',
  },
  {
    file: 'apps/web/src/assets/brand/source/clearglyph-empty-state-v2.png',
    sha256: '54DEA175093AEE43378F04F2EEBF646E058E53B2460A20BCC1E00A618BD1BD1D',
  },
];
const outputFiles = [
  'apps/web/public/icons/favicon.png',
  'apps/web/public/icons/icon-192.png',
  'apps/web/public/icons/icon-512.png',
  'apps/web/public/icons/icon-maskable-512.png',
  'apps/web/public/brand/clearglyph-hero-960.avif',
  'apps/web/public/brand/clearglyph-hero-960.webp',
  'apps/web/public/brand/clearglyph-empty-480.avif',
  'apps/web/public/brand/clearglyph-empty-480.webp',
  'apps/web/public/brand/clearglyph-social-card.webp',
];

await Promise.all([
  fs.mkdir(iconDir, { recursive: true }),
  fs.mkdir(brandDir, { recursive: true }),
]);

/**
 * Writes a square PNG icon from the versioned purple master.
 *
 * @param {number} size - Output width and height in CSS-independent pixels.
 * @param {string} filename - Filename below the public icon directory.
 * @returns {Promise<void>} Completion after Sharp flushes the output.
 */
async function writeIcon(size, filename) {
  await sharp(iconSource)
    .resize(size, size, { fit: 'cover', position: 'centre' })
    .png({ compressionLevel: 9, palette: true, quality: 100 })
    .toFile(path.join(iconDir, filename));
}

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

/**
 * Describes one raster for deterministic drift verification.
 *
 * @param {string} relativeFile - Repository-relative raster path.
 * @returns {Promise<{file: string, width: number, height: number, bytes: number, sha256: string}>} Asset record.
 */
async function describeAsset(relativeFile) {
  const absoluteFile = path.join(ROOT, relativeFile);
  const [metadata, stat, digest] = await Promise.all([
    sharp(absoluteFile).metadata(),
    fs.stat(absoluteFile),
    sha256(relativeFile),
  ]);
  if (metadata.width === undefined || metadata.height === undefined) {
    throw new Error(`missing raster dimensions for ${relativeFile}`);
  }
  return {
    file: relativeFile,
    width: metadata.width,
    height: metadata.height,
    bytes: stat.size,
    sha256: digest,
  };
}

for (const source of expectedSources) {
  const actualHash = await sha256(source.file);
  if (actualHash !== source.sha256) {
    throw new Error(`source asset hash mismatch for ${source.file}`);
  }
}

await Promise.all([
  writeIcon(64, 'favicon.png'),
  writeIcon(192, 'icon-192.png'),
  writeIcon(512, 'icon-512.png'),
  sharp(iconSource)
    .resize(384, 384, { fit: 'contain' })
    .extend({ top: 64, right: 64, bottom: 64, left: 64, background: '#1b1033' })
    .png({ compressionLevel: 9, palette: true, quality: 100 })
    .toFile(path.join(iconDir, 'icon-maskable-512.png')),
  sharp(heroSource)
    .resize({ width: 960, withoutEnlargement: true })
    .avif({ quality: 67, effort: 6 })
    .toFile(path.join(brandDir, 'clearglyph-hero-960.avif')),
  sharp(heroSource)
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 84, effort: 6 })
    .toFile(path.join(brandDir, 'clearglyph-hero-960.webp')),
  sharp(emptySource)
    .resize({ width: 480, withoutEnlargement: true })
    .avif({ quality: 65, effort: 6 })
    .toFile(path.join(brandDir, 'clearglyph-empty-480.avif')),
  sharp(emptySource)
    .resize({ width: 480, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(brandDir, 'clearglyph-empty-480.webp')),
  sharp(heroSource)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .webp({ quality: 84, effort: 6 })
    .toFile(path.join(brandDir, 'clearglyph-social-card.webp')),
]);

const manifest = {
  schemaVersion: 1,
  generator: 'scripts/generate-brand-assets.mjs',
  sharpVersion: sharp.versions?.sharp ?? null,
  sources: await Promise.all(expectedSources.map(({ file }) => describeAsset(file))),
  outputs: await Promise.all(outputFiles.map(describeAsset)),
};
await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

console.log('brand assets generated from versioned purple masters');
