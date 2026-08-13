#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const files = ['AGENTS.md', 'docs/policy/development-rules.md', '.cursor/rules/Project-Rules.mdc'];
let failed = false;
for (const rel of files) {
  const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  if (!text.includes('docs/policy/development-rules.md')) {
    console.error(`policy sync missing in ${rel}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log('policy-sync ok');
