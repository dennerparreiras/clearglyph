#!/usr/bin/env node
const required = [
  'X-Content-Type-Options',
  'Referrer-Policy',
  'Content-Security-Policy',
  'Cache-Control',
];
const config = JSON.parse(
  await (
    await import('node:fs/promises')
  ).readFile(new URL('../vercel.json', import.meta.url), 'utf8'),
);
const serialized = JSON.stringify(config);
let failed = false;
for (const header of required) {
  if (!serialized.includes(header)) {
    console.error(`missing header ${header}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log('headers config ok');
