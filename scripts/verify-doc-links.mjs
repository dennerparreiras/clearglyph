#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SKIP = new Set(['node_modules', 'dist', '.git', '.venv', 'coverage', 'storybook-static']);

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdc')) acc.push(full);
  }
  return acc;
}

const files = walk(ROOT);
let broken = 0;
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const links = [...text.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);
  for (const link of links) {
    if (link.startsWith('http') || link.startsWith('#') || link.startsWith('mailto:')) continue;
    const [pathname] = link.split('#');
    const target = path.resolve(path.dirname(file), pathname);
    if (!fs.existsSync(target)) {
      console.error(`Broken link in ${path.relative(ROOT, file)}: ${link}`);
      broken += 1;
    }
  }
}
if (broken > 0) process.exit(1);
console.log(`docs:verify ok (${files.length} files)`);
