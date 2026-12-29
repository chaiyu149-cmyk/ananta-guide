#!/usr/bin/env node
/* Build static localized homepage pages and browser i18n dictionaries. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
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
import { replaceSiteNav } from './site-nav.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const i18nDir = __dirname;
const config = JSON.parse(fs.readFileSync(path.join(i18nDir, 'locales.json'), 'utf8'));
const metaByLocale = JSON.parse(fs.readFileSync(path.join(i18nDir, 'translations', 'home-meta.json'), 'utf8'));
const runtimeByLocale = JSON.parse(fs.readFileSync(path.join(i18nDir, 'translations', 'home-runtime.json'), 'utf8'));
const toolsByLocale = JSON.parse(fs.readFileSync(path.join(i18nDir, 'translations', 'tools.json'), 'utf8'));
const template = fs.readFileSync(path.join(i18nDir, 'templates', 'index.html'), 'utf8');

const rowFiles = [
  'home-rows-1.json',
  'home-rows-2.json',
  'home-rows-3.json',
  'home-rows-4.json',
  'home-rows-5.json'
];
const rawRows = rowFiles.flatMap((file) =>
  JSON.parse(fs.readFileSync(path.join(i18nDir, 'translations', file), 'utf8'))
);
const rowMap = new Map();
for (const row of rawRows) {
  if (!rowMap.has(row.en)) rowMap.set(row.en, row);
}
// Longer blocks must be replaced before short words that may occur inside them.
const rows = [...rowMap.values()].sort((a, b) => b.en.length - a.en.length);

for (const row of rows) {
  // searchOnly rows only feed localized search-result names; they are not page copy.
  if (row.searchOnly) continue;
  if (!template.includes(row.en)) {
    throw new Error(`English source not found in template: ${row.en.slice(0, 160)}`);
  }
}

const BASE_URL = config.baseUrl.replace(/\/$/, '');
const EN_HOME_URL = `${BASE_URL}/`;
const pagesDir = path.join(__dirname, 'translations', 'pages');
const localizedSitePaths = new Set(['index.html', 'tools.html', 'team-builder.html', 'tier-list.html']);
const searchPages = new Map();
for (const file of fs.readdirSync(pagesDir).filter((name) => name.endsWith('.json') && !name.startsWith('_'))) {
  const page = JSON.parse(fs.readFileSync(path.join(pagesDir, file), 'utf8'));
  if (page.source) {
    const source = page.source.replace(/\\/g, '/');
    localizedSitePaths.add(source);
    searchPages.set(source, page);
  }
}

const sharedSearchRows = ['_shared.json', '_database.json'].flatMap((file) => {
  const sharedPath = path.join(pagesDir, file);
  return fs.existsSync(sharedPath) ? JSON.parse(fs.readFileSync(sharedPath, 'utf8')) : [];
});
const searchIndexSandbox = { window: {} };
vm.runInNewContext(
  fs.readFileSync(path.join(root, 'js', 'search-index.js'), 'utf8'),
  searchIndexSandbox
);
const englishSearchIndex = searchIndexSandbox.window.ANANTA_SEARCH;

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

function stripSearchHtml(value) {
  const namedEntities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return String(value ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&([a-zA-Z]+);/g, (entity, name) => namedEntities[name.toLowerCase()] || entity)
    .replace(/\s+/g, ' ')
    .trim();
}

function pageUrl(locale) {
  return cleanAbsolutePageUrl(locale.dir ? `${BASE_URL}/${locale.dir}/index.html` : EN_HOME_URL);
}

function switcherHref(current, target) {
  if (current.dir === target.dir) return 'index.html';
  if (!current.dir) return target.dir ? `${target.dir}/index.html` : 'index.html';
  if (!target.dir) return '../index.html';
  return `../${target.dir}/index.html`;
}

function replaceTitle(html, value) {
  if (!/<title>[\s\S]*?<\/title>/.test(html)) throw new Error('Missing title tag');
  return html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(value)}</title>`);
}

function replaceMeta(html, name, value) {
  const re = new RegExp(`(<meta\\b[^>]*\\b(?:name|property)="${escapeRegExp(name)}"[^>]*content=")[^"]*(")`, 'i');
  if (!re.test(html)) throw new Error(`Missing meta tag: ${name}`);
  return html.replace(re, `$1${escapeHtml(value)}$2`);
}

function setAnchorText(html, href, text) {
  const re = new RegExp(
    `(<a\\b[^>]*href="${escapeRegExp(href)}"[^>]*>)[\\s\\S]*?(</a>)`,
    'g'
  );
  return html.replace(re, `$1${escapeHtml(text)}$2`);
}

function setAttribute(html, tagPattern, attribute, value) {
  return html.replace(tagPattern, (tag) => {
    const attrRe = new RegExp(`(\\s)${attribute}="[^"]*"`);
    if (attrRe.test(tag)) return tag.replace(attrRe, `$1${attribute}="${escapeHtml(value)}"`);
    return tag.replace(/^<([a-zA-Z0-9]+)/, `<$1 ${attribute}="${escapeHtml(value)}"`);
  });
}

function localizeJsonLd(html, locale, meta) {
  return html.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (match, open, json, close) => {
      const nodes = strengthenStructuredData(JSON.parse(json));
      for (const node of nodes) {
        if (node['@type'] === 'WebSite') {
          node.description = meta.jsonDescription;
          node.inLanguage = locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code;
        }
        if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
          const first = node.mainEntity[0];
          if (first) {
            first.name = meta.faq1q;
            if (first.acceptedAnswer) first.acceptedAnswer.text = meta.faq1a;
          }
        }
      }
      return `${open}${JSON.stringify(nodes)}${close}`;
    }
  );
}

function applyChrome(html, locale, t, runtime) {
  html = setAttribute(
    html,
    /<a class="brand"[\s\S]*?>/,
    'aria-label',
    t['brand.aria']
  );
  html = html.replace(
    /(<span class="brand-txt">ANANTA<small>)[\s\S]*?(<\/small><\/span>)/,
    `$1${escapeHtml(t['brand.sub'])}$2`
  );
  html = setAttribute(html, /<button class="menubtn"[\s\S]*?>/, 'aria-label', t['nav.menu']);

  const localizeLinksInSection = (source, sectionPattern, linkMap) => {
    const match = source.match(sectionPattern);
    if (!match) return source;
    let section = match[0];
    for (const [href, key] of Object.entries(linkMap)) {
      section = setAnchorText(section, href, t[key]);
    }
    return source.replace(match[0], section);
  };

  html = replaceSiteNav(html, t);

  html = localizeLinksInSection(html, /<footer>[\s\S]*?<\/footer>/, {
    'guides.html': 'footer.guides',
    'characters.html': 'footer.characters',
    'map.html': 'footer.map',
    'videos.html': 'footer.videos',
    'vehicles.html': 'footer.vehicles',
    'weapons.html': 'footer.weapons',
    'news.html': 'footer.news',
    'index.html#faq': 'footer.faq',
    'index.html': 'footer.home',
    'corrections-sources.html': 'footer.corrections',
    'privacy-policy.html': 'footer.privacy',
    'terms-of-service.html': 'footer.terms',
    'contact.html': 'footer.contact',
    'https://www.anantagame.com/': 'footer.official'
  });

  html = html.replace('<h4>About this site</h4>', `<h4>${escapeHtml(t['footer.aboutTitle'])}</h4>`);
  html = html.replace('<h4>Explore</h4>', `<h4>${escapeHtml(t['footer.exploreTitle'])}</h4>`);
  html = html.replace('<h4>Site</h4>', `<h4>${escapeHtml(t['footer.siteTitle'])}</h4>`);
  html = html.split(toolsByLocale.en['footer.aboutBody']).join(t['footer.aboutBody']);
  html = html.replace(/Contact:\s*(<a href="mailto:)/, `${escapeHtml(t['footer.contactLabel'])} $1`);
  html = ensureAboutFooterLink(html, t['footer.aboutTitle']);

  html = setAttribute(html, /<input id="siteSearch"[\s\S]*?>/, 'placeholder', t['search.placeholder']);
  html = setAttribute(html, /<input id="siteSearch"[\s\S]*?>/, 'aria-label', t['search.aria']);
  html = setAttribute(html, /<button class="tbtn" id="themeBtn"[\s\S]*?>/, 'aria-label', t['theme.day']);
  html = setAttribute(html, /<button class="tbtn" id="themeBtn"[\s\S]*?>/, 'title', t['theme.day']);

  html = html.replace(
    /<dialog class="vm" id="videoModal"[\s\S]*?aria-label="[^"]*"/,
    (tag) => tag.replace(/aria-label="[^"]*"/, `aria-label="${escapeHtml(t['video.dialog'] || 'Video player')}"`)
  );
  html = setAnchorText(html, 'https://www.youtube.com/', runtime['video.watchYouTube']);
  html = html.replace(
    /(<h3>)ANANTA Squad Builder(<\/h3>)/,
    `$1${escapeHtml(t['builder.h2'])}$2`
  );
  return normalizeSemanticHtml(html);
}

function applyRows(html, locale) {
  const missing = [];
  for (const row of rows) {
    const source = row.en;
    const value = row[locale.code];
    if (typeof value !== 'string') {
      missing.push(`missing translation for ${locale.code}: ${source.slice(0, 80)}`);
      continue;
    }
    // A shorter source may already have been translated as part of a longer block.
    if (!html.includes(source)) continue;
    html = html.split(source).join(value);
  }
  if (missing.length) {
    throw new Error(`${locale.code} row errors:\n${missing.slice(0, 30).join('\n')}`);
  }
  return html;
}

function prefixLocalUrls(html, prefix, currentDir) {
  if (!prefix) return html;
  const rewrite = (attr, url) => {
    if (
      !url ||
      url.startsWith('#') ||
      url.startsWith('//') ||
      /^[a-z][a-z0-9+.-]*:/i.test(url) ||
      url.startsWith('../') ||
      url.startsWith(prefix)
    ) {
      return `${attr}="${url}"`;
    }

    const splitAt = [url.indexOf('#'), url.indexOf('?')].filter((value) => value >= 0);
    const cut = splitAt.length ? Math.min(...splitAt) : -1;
    const pathPart = cut >= 0 ? url.slice(0, cut) : url;
    const normalizedPath = path.posix.normalize(pathPart);
    const isLocalizedPage = /\.html?$/i.test(pathPart) && localizedSitePaths.has(normalizedPath);
    const next = isLocalizedPage ? url : `${prefix}${url}`;
    return `${attr}="${next}"`;
  };

  html = html.replace(/\b(href|src)="([^"]*)"/g, (match, attr, url) => rewrite(attr, url));
  html = html.replace(/\bdata-local="([^"]*)"/g, (match, url) => {
    if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\.\.\/)/i.test(url)) return match;
    return `data-local="${prefix}${url}"`;
  });
  return html;
}

function buildHreflang() {
  const lines = [];
  for (const locale of locales) {
    lines.push(`<link rel="alternate" hreflang="${locale.hreflang}" href="${pageUrl(locale)}">`);
    for (const extra of locale.additionalHreflang || []) {
      lines.push(`<link rel="alternate" hreflang="${extra}" href="${pageUrl(locale)}">`);
    }
  }
  lines.push(`<link rel="alternate" hreflang="x-default" href="${EN_HOME_URL}">`);
  return lines.join('\n');
}

function buildSwitcher(current) {
  const items = locales.map((locale) => {
    const currentAttr = locale.code === current.code ? ' aria-current="page"' : '';
    return `<a href="${switcherHref(current, locale)}" hreflang="${locale.hreflang}"${currentAttr}>${escapeHtml(locale.label)}</a>`;
  }).join('');
  return `<details><summary>${escapeHtml(current.label)}</summary><div class="lang-list">${items}</div></details>`;
}

function buildSearchIndexData(code) {
  const mergedPageRows = new Map();

  function mergedRows(source) {
    if (mergedPageRows.has(source)) return mergedPageRows.get(source);
    const merged = new Map();
    for (const row of sharedSearchRows) merged.set(row.en, row);
    for (const row of searchPages.get(source)?.rows || []) merged.set(row.en, row);
    mergedPageRows.set(source, merged);
    return merged;
  }

  function translatedExact(text, source) {
    if (!text) return '';
    const row = source === 'index.html'
      ? rowMap.get(text)
      : mergedRows(source).get(text);
    return stripSearchHtml(row?.[code] || '');
  }

  function translatedMeta(meta, source) {
    const parts = String(meta || '')
      .split(/\s*[·•|]\s*/)
      .map((part) => {
        const typeKey = {
          Character: 'search.type.character', Guide: 'search.type.guide', City: 'search.type.city',
          Faction: 'search.type.faction', FAQ: 'search.type.faq', Vehicle: 'search.type.vehicle',
          Weapon: 'search.type.weapon', Video: 'search.type.video', News: 'search.type.news',
          Page: 'search.type.page'
        }[part];
        if (typeKey) return runtimeByLocale[code]?.[typeKey] || part;
        return translatedExact(part, source) || stripSearchHtml(part);
      })
      .filter(Boolean);
    return parts.join(' ');
  }

  const names = {};
  const metas = {};
  for (const [type, entries] of Object.entries(englishSearchIndex)) {
    entries.forEach((entry, rowIndex) => {
      const id = `${type}:${rowIndex}`;
      const source = String(entry[2] || '').split('#')[0];

      const name = translatedExact(entry[0], source);
      if (name && name !== stripSearchHtml(entry[0])) names[id] = name;

      const meta = translatedMeta(entry[1], source);
      if (meta && meta !== stripSearchHtml(entry[1])) metas[id] = meta;
    });
  }

  return { version: 5, names, metas };
}

function buildBrowserDictionary(locale) {
  const t = toolsByLocale[locale.code];
  const runtime = runtimeByLocale[locale.code] || {};
  return {
    'theme.day': t['theme.day'],
    'theme.night': t['theme.night'],
    ...runtime,
    searchIndex: locale.code === 'en' ? null : buildSearchIndexData(locale.code)
  };
}

function buildPage(locale) {
  const meta = metaByLocale[locale.code];
  if (!meta) throw new Error(`Missing meta for ${locale.code}`);
  const tools = toolsByLocale[locale.code];
  if (!tools) throw new Error(`Missing tools dictionary for ${locale.code}`);

  let html = template;
  html = html.replace('<html lang="en"', `<html lang="${locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code}"`);
  html = html.replace('<meta name="site-root" content="">', `<meta name="site-root" content="${locale.prefix}">`);
  html = html.replace('<meta property="og:image" content="kv.webp">', `<meta property="og:image" content="${BASE_URL}/kv.webp">`);

  html = replaceTitle(html, meta.title);
  html = replaceMeta(html, 'description', meta.description);
  html = replaceMeta(html, 'og:title', meta.ogTitle);
  html = replaceMeta(html, 'og:description', meta.ogDescription);
  html = localizeJsonLd(html, locale, meta);

  html = applyChrome(html, locale, tools, runtimeByLocale[locale.code] || {});
  html = applyRows(html, locale);

  if (!html.includes('css/i18n.css')) {
    html = html.replace(
      '<link rel="stylesheet" href="css/base.css">',
      '<link rel="stylesheet" href="css/base.css">\n<link rel="stylesheet" href="css/i18n.css">'
    );
  }

  if (!html.includes('id="langSwitcher"')) {
    html = html.replace(
      /<div class="htools">/,
      `<div class="htools">\n      <div id="langSwitcher" class="lang-switch">${buildSwitcher(locale)}</div>`
    );
  }

  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${pageUrl(locale)}">\n${buildHreflang()}`
  );

  const assetVersion = '20261229-internal-links-v1';
  const dictionarySrc = `js/i18n/home.${locale.code}.js?v=${assetVersion}`;
  if (!html.includes(`js/i18n/home.${locale.code}.js`)) {
    html = html.replace(
      '<script src="js/data.js"></script>',
      `<script src="${dictionarySrc}"></script>\n<script src="js/data.js"></script>`
    );
  }

  html = prefixLocalUrls(html, locale.prefix, locale.dir);

  html = html.replace(
    /\b(href|src)="((?:\.\.\/)*css\/base\.css)(?:\?[^"]*)?"/g,
    `$1="$2?v=${assetVersion}"`
  );
  html = html.replace(
    /\b(href)="((?:\.\.\/)*css\/home\.css)(?:\?[^"]*)?"/g,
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
    ? path.join(root, locale.dir, 'index.html')
    : path.join(root, 'index.html');

  html = applySeoHead(html, pageUrl(locale));
  const imageResult = injectImageDimensions(html, path.dirname(outputPath));
  html = imageResult.html;
  if (imageResult.missing.length) {
    console.warn(`Image dimensions skipped for ${path.relative(root, outputPath)}: ${imageResult.missing.slice(0, 10).join(', ')}`);
  }

  html = cleanInternalPageLinks(html);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, 'utf8');

  fs.mkdirSync(path.join(root, 'js', 'i18n'), { recursive: true });
  fs.writeFileSync(
    path.join(root, 'js', 'i18n', `home.${locale.code}.js`),
    `window.ANANTA_HOME_I18N = ${JSON.stringify(buildBrowserDictionary(locale), null, 2)};\n`,
    'utf8'
  );

  return outputPath;
}

for (const locale of locales) {
  const output = buildPage(locale);
  console.log(`built ${path.relative(root, output)}`);
}
console.log(`built ${locales.length} homepage browser dictionaries`);




