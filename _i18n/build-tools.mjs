#!/usr/bin/env node
/* Build static localized Tools pages and browser i18n dictionaries. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  applySeoHead,
  cleanAbsolutePageUrl,
  cleanInternalPageLinks,
  ensureAboutFooterLink,
  injectImageDimensions,
  normalizeSemanticHtml,
  strengthenStructuredData
} from './seo-shared.mjs';
import { enhanceToolsContent } from './tools-content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'locales.json'), 'utf8'));
const strings = JSON.parse(fs.readFileSync(path.join(__dirname, 'translations', 'tools.json'), 'utf8'));
const templatePath = path.join(__dirname, 'templates', 'tools.html');
const template = fs.readFileSync(templatePath, 'utf8');

const BASE_URL = config.baseUrl.replace(/\/$/, '');
const EN_PAGE_URL = cleanAbsolutePageUrl(`${BASE_URL}/tools.html`);
const pagesDir = path.join(__dirname, 'translations', 'pages');
const localizedSitePaths = new Set(['index.html', 'tools.html']);
for (const file of fs.readdirSync(pagesDir).filter((name) => name.endsWith('.json') && !name.startsWith('_'))) {
  const page = JSON.parse(fs.readFileSync(path.join(pagesDir, file), 'utf8'));
  if (page.source) localizedSitePaths.add(page.source.replace(/\\/g, '/'));
}

const locales = [
  { code: 'en', hreflang: 'en', dir: '', label: 'English', prefix: '' },
  ...config.locales.map((locale) => ({
    code: locale.code,
    hreflang: locale.hreflang,
    dir: locale.dir,
    label: locale.label,
    prefix: '../',
    additionalHreflang: locale.additionalHreflang || []
  }))
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function pageUrl(locale) {
  return cleanAbsolutePageUrl(locale.dir ? `${BASE_URL}/${locale.dir}/tools.html` : EN_PAGE_URL);
}

function localHref(locale, targetLocale) {
  if (locale.dir === targetLocale.dir) return 'tools.html';
  if (!locale.dir) return `${targetLocale.dir}/tools.html`;
  if (!targetLocale.dir) return '../tools.html';
  return `../${targetLocale.dir}/tools.html`;
}

function applyText(html, key, value) {
  const pattern = new RegExp(
    `(<[a-zA-Z0-9]+\\b[^>]*\\bdata-i18n="${escapeRegExp(key)}"[^>]*>)[\\s\\S]*?(</[a-zA-Z0-9]+>)`,
    'g'
  );
  return html.replace(pattern, `$1${escapeHtml(value)}$2`);
}

function applyAttribute(html, attribute, dataAttribute, key, value) {
  const tagPattern = new RegExp(`<[^>]*\\bdata-i18n-${dataAttribute}="${escapeRegExp(key)}"[^>]*>`, 'g');
  return html.replace(tagPattern, (tag) => {
    const attrPattern = new RegExp(`(\\s)${attribute}="[^"]*"`);
    if (attrPattern.test(tag)) {
      return tag.replace(attrPattern, `$1${attribute}="${escapeHtml(value)}"`);
    }
    return tag.replace(/^<([a-zA-Z0-9]+)/, `<$1 ${attribute}="${escapeHtml(value)}"`);
  });
}

function prefixLocalUrls(html, prefix) {
  if (!prefix) return html;
  return html.replace(/\b(href|src)="([^"]*)"/g, (match, attr, url) => {
    if (
      !url ||
      url.startsWith('#') ||
      url.startsWith('//') ||
      /^[a-z][a-z0-9+.-]*:/i.test(url) ||
      url.startsWith('../') ||
      url.startsWith(prefix)
    ) {
      return match;
    }

    const splitAt = [url.indexOf('#'), url.indexOf('?')].filter((value) => value >= 0);
    const cut = splitAt.length ? Math.min(...splitAt) : -1;
    const pathPart = cut >= 0 ? url.slice(0, cut) : url;
    const normalizedPath = path.posix.normalize(pathPart);
    if (/\.html?$/i.test(pathPart) && localizedSitePaths.has(normalizedPath)) {
      return match;
    }
    return `${attr}="${prefix}${url}"`;
  });
}

function buildHreflang(currentLocale) {
  const lines = [];
  for (const locale of locales) {
    lines.push(`<link rel="alternate" hreflang="${locale.hreflang}" href="${pageUrl(locale)}">`);
    for (const extra of (locale.additionalHreflang || [])) {
      lines.push(`<link rel="alternate" hreflang="${extra}" href="${pageUrl(locale)}">`);
    }
  }
  lines.push(`<link rel="alternate" hreflang="x-default" href="${EN_PAGE_URL}">`);
  return lines.join('\n');
}

function buildLanguageSwitcher(currentLocale) {
  const items = locales.map((locale) => {
    const current = locale.code === currentLocale.code ? ' aria-current="page"' : '';
    return `<a href="${localHref(currentLocale, locale)}" hreflang="${locale.hreflang}"${current}>${escapeHtml(locale.label)}</a>`;
  }).join('');
  return `<details><summary>${escapeHtml(currentLocale.label)}</summary><div class="lang-list">${items}</div></details>`;
}

function localizeJsonLd(html, locale, dictionary) {
  return html.replace(
    /(<script type="application\/ld\+json"[^>]*data-i18n-json="tools"[^>]*>)([\s\S]*?)(<\/script>)/,
    (match, open, json, close) => {
      const nodes = strengthenStructuredData(JSON.parse(json));
      for (const node of nodes) {
        if (node['@type'] === 'WebSite') {
          node.description = dictionary['json.websiteDescription'];
          node.inLanguage = locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code;
        }
        if (node['@type'] === 'CollectionPage') {
          node.name = dictionary['json.collectionName'];
          node.description = dictionary['json.collectionDescription'];
        }
      }
      return `${open}${JSON.stringify(nodes)}${close}`;
    }
  );
}

function buildPage(locale) {
  const fallback = strings.en;
  const dictionary = { ...fallback, ...(strings[locale.code] || {}) };
  const missing = Object.keys(fallback).filter((key) => !(locale.code in strings && key in strings[locale.code]));
  if (missing.length) {
    throw new Error(`${locale.code}: missing translations: ${missing.join(', ')}`);
  }

  let html = template;
  html = html.replace('<html lang="en"', `<html lang="${locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code}"`);
  html = html.replace('<meta name="site-root" content="">', `<meta name="site-root" content="${locale.prefix}">`);
  html = html.replace('js/i18n/tools.__LOCALE__.js', `js/i18n/tools.${locale.code}.js`);

  for (const [key, value] of Object.entries(dictionary)) {
    html = applyText(html, key, value);
    html = applyAttribute(html, 'content', 'content', key, value);
    html = applyAttribute(html, 'aria-label', 'aria', key, value);
    html = applyAttribute(html, 'placeholder', 'placeholder', key, value);
    html = applyAttribute(html, 'title', 'title', key, value);
  }

  html = localizeJsonLd(html, locale, dictionary);
  html = ensureAboutFooterLink(html, dictionary['footer.aboutTitle']);
  html = normalizeSemanticHtml(html);
  html = enhanceToolsContent(html, { locale });
  html = html.replace(/\s+data-i18n(?:-[a-z]+)?="[^"]*"/g, '');

  const canonical = pageUrl(locale);
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${canonical}">\n${buildHreflang(locale)}`
  );

  html = prefixLocalUrls(html, locale.prefix);
  html = html.replace(
    /<div id="langSwitcher" class="lang-switch"><\/div>/,
    `<div id="langSwitcher" class="lang-switch">${buildLanguageSwitcher(locale)}</div>`
  );

  const assetVersion = '20261217-seo-semantic-2';
  html = html.replace(
    /\b(href|src)="((?:\.\.\/)*css\/base\.css)(?:\?[^"]*)?"/g,
    `$1="$2?v=${assetVersion}"`
  );
  html = html.replace(
    /\b(src)="((?:\.\.\/)*js\/main\.js)(?:\?[^"]*)?"/g,
    `$1="$2?v=${assetVersion}"`
  );
  html = html.replace(
    /\b(src)="((?:\.\.\/)*js\/search\.js)(?:\?[^"]*)?"/g,
    `$1="$2?v=${assetVersion}"`
  );

  const outputPath = locale.dir
    ? path.join(root, locale.dir, 'tools.html')
    : path.join(root, 'tools.html');

  html = applySeoHead(html, canonical);
  const imageResult = injectImageDimensions(html, path.dirname(outputPath));
  html = imageResult.html;
  if (imageResult.missing.length) {
    console.warn(`Image dimensions skipped for ${path.relative(root, outputPath)}: ${imageResult.missing.slice(0, 10).join(', ')}`);
  }

  html = cleanInternalPageLinks(html);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, 'utf8');
  return outputPath;
}

const templateKeys = new Set();
for (const match of template.matchAll(/data-i18n(?:-(?:content|aria|placeholder))?="([^"]+)"/g)) templateKeys.add(match[1]);
const missingTemplateKeys = [...templateKeys].filter((key) => !(key in strings.en));
if (missingTemplateKeys.length) {
  throw new Error(`Template references missing English keys: ${missingTemplateKeys.join(', ')}`);
}

const i18nDir = path.join(root, 'js', 'i18n');
fs.mkdirSync(i18nDir, { recursive: true });
for (const locale of locales) {
  const outputPath = buildPage(locale);
  fs.writeFileSync(
    path.join(i18nDir, `tools.${locale.code}.js`),
    `window.ANANTA_TOOLS_I18N = ${JSON.stringify(strings[locale.code], null, 2)};\n`,
    'utf8'
  );
  console.log(`built ${path.relative(root, outputPath)}`);
}
console.log(`built ${locales.length} browser dictionaries in js/i18n/`);
