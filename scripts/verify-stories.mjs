#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const componentsDir = path.join(ROOT, 'apps/web/src/components');
const required = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name.startsWith('cg'))
  .map((entry) => entry.name);

let failed = false;
for (const name of required) {
  const dir = path.join(componentsDir, name);
  const files = fs.readdirSync(dir);
  const hasStories = files.some((file) => file.endsWith('.stories.tsx'));
  const hasIndex = files.includes('index.ts');
  const hasScss = files.some((file) => file.endsWith('.scss'));
  if (!hasStories) {
    console.error(`missing stories for ${name}`);
    failed = true;
  }
  if (!hasIndex) {
    console.error(`missing index.ts for ${name}`);
    failed = true;
  }
  if (!hasScss) {
    console.error(`missing scss for ${name}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log(`stories:verify ok (${required.length} packages)`);
