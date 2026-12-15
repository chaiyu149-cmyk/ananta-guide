#!/usr/bin/env node
/* Build the complete static site and copy only publishable files to dist/. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { injectGoogleAnalytics } from './seo-shared.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');

const steps = [
  'build-home.mjs',
  'build-tools.mjs',
  'build-inner.mjs',
  'build-sitemap.mjs',
  'validate-i18n.mjs'
];

for (const step of steps) {
  console.log(`\n> node _i18n/${step}`);
  const result = spawnSync(process.execPath, [path.join(__dirname, step)], {
    cwd: root,
    stdio: 'inherit'
  });
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

const excludedNames = new Set([
  '.git',
  '_i18n',
  'dist',
  'node_modules'
]);

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (excludedNames.has(entry.name) || entry.name === '.gitignore') continue;
  fs.cpSync(path.join(root, entry.name), path.join(output, entry.name), {
    recursive: true
  });
}

injectAnalyticsIntoHtmlFiles(output);

const htmlCount = countHtml(output);
console.log(`\nCopied publishable site to dist/ (${htmlCount} HTML files).`);

function injectAnalyticsIntoHtmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      injectAnalyticsIntoHtmlFiles(fullPath);
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;

    const original = fs.readFileSync(fullPath, 'utf8');
    const updated = injectGoogleAnalytics(original);
    if (updated !== original) fs.writeFileSync(fullPath, updated);
  }
}

function countHtml(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).reduce((total, entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return total + countHtml(full);
    return total + (entry.isFile() && entry.name.endsWith('.html') ? 1 : 0);
  }, 0);
}
