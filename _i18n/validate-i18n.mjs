#!/usr/bin/env node
/* Zero-dependency hreflang/canonical validator for the static ANANTA site. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'locales.json'), 'utf8'));
const allowedHreflang = new Set(['en', 'x-default']);

for (const locale of config.locales) {
  allowedHreflang.add(locale.hreflang);
  for (const extra of locale.additionalHreflang || []) allowedHreflang.add(extra);
}

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || ['node_modules', '_i18n', 'backups', 'dist', 'ui-design-runs'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'));
  return match ? match[1] : null;
}

function parsePage(file) {
  const html = fs.readFileSync(file, 'utf8');
  const lang = html.match(/<html[^>]*\blang=["']([^"']+)["']/i)?.[1] || null;
  const canonicalTag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0]
    || html.match(/<link\b[^>]*\bhref=["'][^"']+["'][^>]*\brel=["']canonical["'][^>]*>/i)?.[0]
    || null;
  const canonical = canonicalTag ? attr(canonicalTag, 'href') : null;
  const alternates = [];
  const linkTags = html.match(/<link\b[^>]*>/gi) || [];

  for (const tag of linkTags) {
    if (!/\brel=["']alternate["']/i.test(tag) || !/\bhreflang=/i.test(tag)) continue;
    const hreflang = attr(tag, 'hreflang');
    const href = attr(tag, 'href');
    if (hreflang && href) alternates.push({ hreflang, href });
  }

  return { file, lang, canonical, alternates };
}

function urlToFile(url) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(url).pathname);
  } catch {
    return null;
  }
  if (pathname.endsWith('/')) {
    pathname += 'index.html';
  } else if (!path.extname(pathname)) {
    pathname += '.html';
  }
  const relative = pathname.replace(/^\/+/, '');
  return path.join(root, relative);
}

const pages = walkHtml(root).map(parsePage);
const byCanonical = new Map();
const errors = [];
const warnings = [];
let clusterCount = 0;

for (const page of pages) {
  if (!page.canonical) {
    warnings.push(`${path.relative(root, page.file)}: missing canonical`);
    continue;
  }
  byCanonical.set(page.canonical, page);
}

for (const page of pages) {
  if (page.alternates.length === 0) continue;
  clusterCount += 1;
  const rel = path.relative(root, page.file);

  if (!page.canonical) {
    errors.push(`${rel}: has hreflang alternates but no canonical`);
    continue;
  }

  if (!page.alternates.some(a => a.href === page.canonical)) {
    errors.push(`${rel}: hreflang cluster does not include self canonical ${page.canonical}`);
  }

  if (!page.alternates.some(a => a.hreflang === 'x-default')) {
    warnings.push(`${rel}: missing x-default alternate`);
  }

  const seen = new Set();
  for (const alt of page.alternates) {
    const key = `${alt.hreflang} ${alt.href}`;
    if (seen.has(key)) errors.push(`${rel}: duplicate alternate ${key}`);
    seen.add(key);

    if (!allowedHreflang.has(alt.hreflang)) {
      errors.push(`${rel}: unsupported hreflang code ${alt.hreflang}`);
    }

    if (!/^https:\/\//.test(alt.href)) {
      errors.push(`${rel}: alternate must be an absolute HTTPS URL: ${alt.href}`);
    }

    const targetFile = urlToFile(alt.href);
    if (!targetFile || !fs.existsSync(targetFile)) {
      errors.push(`${rel}: alternate file does not exist for ${alt.href}`);
      continue;
    }

    const target = parsePage(targetFile);
    if (alt.hreflang !== 'x-default' && target.lang) {
      const expectedLang = alt.hreflang === 'zh-TW' || alt.hreflang === 'zh-HK' ? 'zh-Hant' : alt.hreflang;
      if (target.lang !== expectedLang) {
        errors.push(`${rel}: ${alt.hreflang} target has lang="${target.lang}", expected "${expectedLang}"`);
      }
    }

    if (alt.hreflang !== 'x-default') {
      const back = target.alternates.some(a => a.href === page.canonical);
      if (!back) {
        errors.push(`${rel}: reciprocal hreflang missing from ${path.relative(root, targetFile)} -> ${page.canonical}`);
      }
    }
  }
}

console.log(`Scanned ${pages.length} HTML files; ${clusterCount} page(s) currently declare hreflang clusters.`);
for (const warning of warnings) console.warn(`WARN  ${warning}`);
for (const error of errors) console.error(`ERROR ${error}`);

if (errors.length) {
  console.error(`\n${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}

console.log(`Validation passed with ${warnings.length} warning(s).`);
