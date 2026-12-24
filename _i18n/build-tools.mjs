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
import { TOOLS_P0_COPY } from './tools-p0-copy.mjs';
import { TIER_CARD_COPY, TIER_NAME_COPY, TIER_ROWS, TIER_TABLE_I18N } from './tier-table-content.mjs';
import { replaceSiteNav } from './site-nav.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'locales.json'), 'utf8'));
const toolsStrings = JSON.parse(fs.readFileSync(path.join(__dirname, 'translations', 'tools.json'), 'utf8'));

const BASE_URL = config.baseUrl.replace(/\/$/, '');
const pagesDir = path.join(__dirname, 'translations', 'pages');
const localizedSitePaths = new Set(['index.html', 'tools.html', 'team-builder.html', 'tier-list.html']);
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

const PAGES = [
  {
    key: 'hub',
    file: 'tools.html',
    template: 'tools.html',
    jsonType: 'CollectionPage',
    injectSquadGuide: false
  },
  {
    key: 'team',
    file: 'team-builder.html',
    template: 'team-builder.html',
    jsonType: 'WebApplication',
    injectSquadGuide: true
  },
  {
    key: 'tier',
    file: 'tier-list.html',
    template: 'tier-list.html',
    jsonType: 'WebApplication',
    injectSquadGuide: false
  }
];

const templates = Object.fromEntries(
  PAGES.map((page) => [page.key, fs.readFileSync(path.join(__dirname, 'templates', page.template), 'utf8')])
);

const TIER_GROUPS = {
  verified: ['captain', 'taffy', 'richie', 'seymour'],
  dossier: ['ringo', 'mechanika', 'mimiko', 'garm', 'enomi'],
  reveal: ['shi-ye', 'wei-yinglong', 'aileen', 'alan', 'bansy', 'dila', 'lykaia']
};

const TIER_IMAGES = {
  'wei-yinglong': 'assets/yinglong.webp',
  'shi-ye': 'assets/shiye.webp',
  garm: 'assets/launch-2026-12/garm-card.webp',
  enomi: 'assets/launch-2026-12/enomi-card.webp',
  mimiko: 'assets/launch-2026-12/mimiko-card.webp'
};

const characterMetaCache = new Map();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function decodeEntities(value) {
  return String(value)
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function pageUrl(locale, file) {
  const englishUrl = cleanAbsolutePageUrl(`${BASE_URL}/${file}`);
  return locale.dir
    ? cleanAbsolutePageUrl(`${BASE_URL}/${locale.dir}/${file}`)
    : englishUrl;
}

function localHref(currentLocale, targetLocale, file) {
  if (currentLocale.dir === targetLocale.dir) return file;
  if (!currentLocale.dir) return `${targetLocale.dir}/${file}`;
  if (!targetLocale.dir) return `../${file}`;
  return `../${targetLocale.dir}/${file}`;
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

function buildHreflang(currentLocale, file) {
  const lines = [];
  for (const locale of locales) {
    lines.push(`<link rel="alternate" hreflang="${locale.hreflang}" href="${pageUrl(locale, file)}">`);
    for (const extra of (locale.additionalHreflang || [])) {
      lines.push(`<link rel="alternate" hreflang="${extra}" href="${pageUrl(locale, file)}">`);
    }
  }
  lines.push(`<link rel="alternate" hreflang="x-default" href="${pageUrl(locales[0], file)}">`);
  return lines.join('\n');
}

function buildLanguageSwitcher(currentLocale, file) {
  const items = locales.map((locale) => {
    const current = locale.code === currentLocale.code ? ' aria-current="page"' : '';
    return `<a href="${localHref(currentLocale, locale, file)}" hreflang="${locale.hreflang}"${current}>${escapeHtml(locale.label)}</a>`;
  }).join('');
  return `<details><summary>${escapeHtml(currentLocale.label)}</summary><div class="lang-list">${items}</div></details>`;
}

function getCharacterName(id, localeCode) {
  if (!characterMetaCache.has(id)) {
    const file = path.join(pagesDir, `${id}.json`);
    if (!fs.existsSync(file)) return id;
    const page = JSON.parse(fs.readFileSync(file, 'utf8'));
    characterMetaCache.set(id, page.meta || {});
  }
  const meta = characterMetaCache.get(id);
  return meta[localeCode]?.headline || meta.en?.headline || id;
}

function renderTierTable(locale) {
  const copy = { ...TIER_TABLE_I18N.en, ...(TIER_TABLE_I18N[locale.code] || {}) };
  const tierOptions = ['T0', 'T1', 'T2', 'T3']
    .map((tier) => `<option value="${tier}">${tier}</option>`)
    .join('');

  const rows = TIER_ROWS.map((row) => {
    const localizedNames = TIER_NAME_COPY[locale.code] || {};
    const name = escapeHtml(localizedNames[row.id] || getCharacterName(row.id, locale.code));
    const image = TIER_IMAGES[row.id] || `assets/${row.id}.webp`;
    const roleKey = `role${row.role.charAt(0).toUpperCase()}${row.role.slice(1)}`;
    const factionKey = `faction${row.faction.charAt(0).toUpperCase()}${row.faction.slice(1)}`;
    const weapon = row.weapon[locale.code] || row.weapon.en;
    const stars = [1, 2, 3, 4, 5]
      .map((index) => `<span class="${index <= row.difficulty ? 'on' : 'off'}">★</span>`)
      .join('');

    return `<tr data-tier="${row.tier}" data-difficulty="${row.difficulty}" data-name="${name}">
      <td>
        <a class="tier-character" href="characters/${row.id}.html">
          <span class="tier-avatar"><img src="${image}" alt="${name}" loading="eager" decoding="async" width="92" height="92"></span>
          <span class="tier-character-name">${name}</span>
        </a>
      </td>
      <td class="tier-cell-tier"><span class="tier-badge ${row.tier.toLowerCase()}">${row.tier}</span></td>
      <td data-label="${escapeHtml(copy.colRole)}">${escapeHtml(copy[roleKey] || row.role)}</td>
      <td data-label="${escapeHtml(copy.colDifficulty)}"><span class="tier-stars" role="img" aria-label="${row.difficulty}/5">${stars}</span></td>
      <td data-label="${escapeHtml(copy.colFaction)}">${escapeHtml(copy[factionKey] || row.faction)}</td>
      <td data-label="${escapeHtml(copy.colWeapon)}">${escapeHtml(weapon)}</td>
      <td class="tier-cell-guide"><a class="tier-guide-link" href="characters/${row.id}.html">${escapeHtml(copy.profile)} ↗</a></td>
    </tr>`;
  }).join('');

  return `<div class="tier-table-shell">
      <div class="tier-toolbar">
        <div class="tier-controls">
          <label class="tier-control" for="tierFilter">${escapeHtml(copy.filterTier)}
            <select id="tierFilter">
              <option value="all">${escapeHtml(copy.allTiers)}</option>
              ${tierOptions}
            </select>
          </label>
          <label class="tier-control" for="tierSort">${escapeHtml(copy.sortLabel)}
            <select id="tierSort">
              <option value="tier">${escapeHtml(copy.sortTier)}</option>
              <option value="name">${escapeHtml(copy.sortName)}</option>
              <option value="difficulty">${escapeHtml(copy.sortDifficulty)}</option>
            </select>
          </label>
        </div>
      </div>
      <p class="tier-source">${escapeHtml(copy.source)}</p>
      <div class="tier-scroll">
        <table class="tier-grid" data-tier-table>
          <thead>
            <tr>
              <th>${escapeHtml(copy.colCharacter)}</th>
              <th>${escapeHtml(copy.colTier)}</th>
              <th>${escapeHtml(copy.colRole)}</th>
              <th>${escapeHtml(copy.colDifficulty)}</th>
              <th>${escapeHtml(copy.colFaction)}</th>
              <th>${escapeHtml(copy.colWeapon)}</th>
              <th>${escapeHtml(copy.colGuide)}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function extractFaqEntities(html) {
  return [...html.matchAll(/<div class="ans">[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>[\s\S]*?<\/div>/g)]
    .map((match) => ({
      '@type': 'Question',
      name: decodeEntities(match[1]),
      acceptedAnswer: { '@type': 'Answer', text: decodeEntities(match[2]) }
    }));
}

function breadcrumbNodes(page, locale, dictionary) {
  const homeUrl = locale.dir ? `${BASE_URL}/${locale.dir}/` : `${BASE_URL}/`;
  const toolsUrl = pageUrl(locale, 'tools.html');
  const currentUrl = pageUrl(locale, page.file);
  const toolsName = dictionary['crumb.tools'] || 'Tools';
  const currentName = page.key === 'team'
    ? (dictionary['crumb.team'] || 'Squad Builder')
    : page.key === 'tier'
      ? (dictionary['crumb.tier'] || 'Evidence Board')
      : toolsName;

  const items = [
    { '@type': 'ListItem', position: 1, name: dictionary['crumb.home'] || 'Home', item: homeUrl },
    { '@type': 'ListItem', position: 2, name: toolsName, item: toolsUrl }
  ];
  if (page.key !== 'hub') {
    items.push({ '@type': 'ListItem', position: 3, name: currentName, item: currentUrl });
  }
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}

function localizeJsonLd(html, page, locale, dictionary) {
  const faqEntities = extractFaqEntities(html);
  const breadcrumb = breadcrumbNodes(page, locale, dictionary);

  return html.replace(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    (match, json) => {
      let nodes;
      try {
        nodes = strengthenStructuredData(JSON.parse(json));
      } catch {
        return match;
      }

      if (!Array.isArray(nodes)) nodes = [nodes];
      let hasBreadcrumb = false;

      for (const node of nodes) {
        if (node['@type'] === 'WebSite') {
          if (dictionary['json.websiteDescription']) node.description = dictionary['json.websiteDescription'];
          node.inLanguage = locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code;
        }

        if (node['@type'] === 'CollectionPage' || node['@type'] === 'WebApplication') {
          if (page.jsonType === 'WebApplication') node['@type'] = 'WebApplication';
          if (page.key === 'team') {
            node.name = dictionary['team.meta.title'];
            node.description = dictionary['team.meta.description'];
            node.url = pageUrl(locale, page.file);
            node.applicationCategory = 'GameApplication';
            node.operatingSystem = 'Web';
          } else if (page.key === 'tier') {
            node.name = dictionary['tier.meta.title'];
            node.description = dictionary['tier.meta.description'];
            node.url = pageUrl(locale, page.file);
            node.applicationCategory = 'GameApplication';
            node.operatingSystem = 'Web';
          } else {
            node.name = dictionary['json.collectionName'];
            node.description = dictionary['json.collectionDescription'];
            node.url = pageUrl(locale, page.file);
          }
        }

        if (node['@type'] === 'FAQPage' && faqEntities.length) {
          node.mainEntity = faqEntities;
        }

        if (node['@type'] === 'BreadcrumbList') {
          hasBreadcrumb = true;
          Object.assign(node, breadcrumb);
        }
      }

      if (!hasBreadcrumb) nodes.push(breadcrumb);
      return match.replace(json, JSON.stringify(nodes));
    }
  );
}

function buildPage(page, locale) {
  const p0 = TOOLS_P0_COPY[locale.code] || TOOLS_P0_COPY.en;
  const tierCopy = { ...TIER_TABLE_I18N.en, ...(TIER_TABLE_I18N[locale.code] || {}) };
  const tierShortTitle = tierCopy.tableTitle.replace(/^ANANTA\s*/i, '');
  const toolNameList = [p0['hub.squad.title'], tierShortTitle, p0['hub.map.title']].join(' · ');
  const hubMetaTitle = `${p0['page.h1']} — ${toolNameList}`;
  const dictionary = {
    ...TOOLS_P0_COPY.en,
    ...toolsStrings.en,
    'meta.title': hubMetaTitle,
    'meta.description': p0['page.lede'],
    'meta.ogTitle': hubMetaTitle,
    'meta.ogDescription': p0['page.lede'],
    ...(toolsStrings[locale.code] || {}),
    ...p0,
    'meta.title': hubMetaTitle,
    'meta.description': p0['page.lede'],
    'meta.ogTitle': hubMetaTitle,
    'meta.ogDescription': p0['page.lede'],
    'tier.kicker': tierCopy.tableKicker,
    'tier.h1': tierCopy.tableTitle,
    'tier.lede': tierCopy.tableBody,
    'hub.tier.title': tierCopy.tableTitle.replace(/^ANANTA\s*/i, ''),
    'hub.tier.body': TIER_CARD_COPY[locale.code] || TIER_CARD_COPY.en,
    'hub.faq3.a': tierCopy.faq3a,
    'crumb.tier': tierCopy.tableTitle.replace(/^ANANTA\s*/i, ''),
    'tier.meta.title': `${tierCopy.tableTitle} — ANANTA`,
    'tier.meta.description': tierCopy.tableBody,
    'tier.meta.ogTitle': tierCopy.tableTitle,
    'tier.meta.ogDescription': tierCopy.tableBody,
    'tier.faq1.q': tierCopy.faq1q,
    'tier.faq1.a': tierCopy.faq1a,
    'tier.faq2.q': tierCopy.faq2q,
    'tier.faq2.a': tierCopy.faq2a,
    'tier.faq3.q': tierCopy.faq3q,
    'tier.faq3.a': tierCopy.faq3a
  };
  const missingOldKeys = Object.keys(toolsStrings.en).filter(
    (key) => !(locale.code in toolsStrings && key in toolsStrings[locale.code])
  );
  if (missingOldKeys.length) {
    throw new Error(`${locale.code}: missing tools translations: ${missingOldKeys.join(', ')}`);
  }

  let html = templates[page.key];
  html = html.replace('<html lang="en"', `<html lang="${locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code}"`);
  html = html.replace('<meta name="site-root" content="">', `<meta name="site-root" content="${locale.prefix}">`);
  html = html.replace('js/i18n/tools.__LOCALE__.js', `js/i18n/tools.${locale.code}.js`);

  if (page.key === 'tier') html = html.replace('__TIER_TABLE__', renderTierTable(locale));

  for (const [key, value] of Object.entries(dictionary)) {
    html = applyText(html, key, value);
    html = applyAttribute(html, 'content', 'content', key, value);
    html = applyAttribute(html, 'aria-label', 'aria', key, value);
    html = applyAttribute(html, 'placeholder', 'placeholder', key, value);
    html = applyAttribute(html, 'title', 'title', key, value);
  }
  html = replaceSiteNav(html, dictionary);

  html = localizeJsonLd(html, page, locale, dictionary);
  html = ensureAboutFooterLink(html, dictionary['footer.aboutTitle']);
  html = normalizeSemanticHtml(html);
  if (page.injectSquadGuide) html = enhanceToolsContent(html, { locale });
  html = html.replace(/\s+data-i18n(?:-[a-z]+)?="[^"]*"/g, '');

  const canonical = pageUrl(locale, page.file);
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${canonical}">\n${buildHreflang(locale, page.file)}`
  );

  html = prefixLocalUrls(html, locale.prefix);
  html = html.replace(
    /<div id="langSwitcher" class="lang-switch"><\/div>/,
    `<div id="langSwitcher" class="lang-switch">${buildLanguageSwitcher(locale, page.file)}</div>`
  );

  const assetVersion = '20261225-map-dark-controls';
  html = html.replace(
    /\b(href|src)="((?:\.\.\/)*css\/(?:base|squad)\.css)(?:\?[^"]*)?"/g,
    `$1="$2?v=${assetVersion}"`
  );
  html = html.replace(
    /\b(src)="((?:\.\.\/)*js\/(?:main|search)\.js)(?:\?[^"]*)?"/g,
    `$1="$2?v=${assetVersion}"`
  );

  const outputPath = locale.dir
    ? path.join(root, locale.dir, page.file)
    : path.join(root, page.file);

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

for (const page of PAGES) {
  const templateKeys = new Set();
  for (const match of templates[page.key].matchAll(/data-i18n(?:-(?:content|aria|placeholder|title))?="([^"]+)"/g)) {
    templateKeys.add(match[1]);
  }
  const mergedEnglish = { ...TOOLS_P0_COPY.en, ...toolsStrings.en };
  const missingTemplateKeys = [...templateKeys].filter((key) => !(key in mergedEnglish));
  if (missingTemplateKeys.length) {
    throw new Error(`${page.template} references missing English keys: ${missingTemplateKeys.join(', ')}`);
  }
}

const i18nDir = path.join(root, 'js', 'i18n');
fs.mkdirSync(i18nDir, { recursive: true });

for (const locale of locales) {
  for (const page of PAGES) {
    const outputPath = buildPage(page, locale);
    console.log(`built ${path.relative(root, outputPath)}`);
  }

  const browserDictionary = {
    ...TOOLS_P0_COPY.en,
    ...toolsStrings.en,
    ...(toolsStrings[locale.code] || {}),
    ...(TOOLS_P0_COPY[locale.code] || {})
  };
  fs.writeFileSync(
    path.join(i18nDir, `tools.${locale.code}.js`),
    `window.ANANTA_TOOLS_I18N = ${JSON.stringify(browserDictionary, null, 2)};\n`,
    'utf8'
  );
}
console.log(`built ${locales.length} browser dictionaries in js/i18n/`);




