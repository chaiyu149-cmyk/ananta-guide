#!/usr/bin/env node
/* Build localized nested inner pages from JSON row dictionaries. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  applySeoHead,
  cleanAbsolutePageUrl,
  cleanInternalPageLinks,
  ensureAboutFooterLink,
  ensureMetaTag,
  injectImageDimensions,
  normalizeSemanticHtml,
  strengthenStructuredData
} from './seo-shared.mjs';
import { enhanceSeoContent } from './seo-content.mjs';
import { enhanceLaunchRefresh } from './launch-refresh-content.mjs';
import { enhanceGuideDepth } from './guide-depth-content.mjs';
import { enhanceGameplayDepth } from './gameplay-depth-content.mjs';
import { enhanceMonetizationDepth } from './monetization-depth-content.mjs';
import { enhanceRerollDepth } from './reroll-depth-content.mjs';
import { enhanceBetaDepth } from './beta-depth-content.mjs';
import { enhancePreRegistrationDepth, enhanceGlossaryDepth } from './remaining-guides-depth.mjs';
import { enhanceCharacterDossier, enhanceStoreOffer } from './launch-dossier-content.mjs';
import { enhanceTrustSignals } from './trust-content.mjs';
import { applyNewsJsonLd, applyNewsMetaOverrides, enhanceNewsArticle } from './news-content.mjs';
import { replaceSiteNav } from './site-nav.mjs';
import { enhanceNovaFactions } from './nova-factions-content.mjs';
import { enhanceRoamingGuide } from './roaming-guide-content.mjs';
import { enhanceLingyunPages, LINGYUN_OG_IMAGES } from './lingyun-guides-content.mjs';
import { enhanceChaosArchive } from './chaos-archive-content.mjs';
import { enhanceFactionsHub } from './factions-hub-content.mjs';
import { enhanceLaunchUpdateBlocks } from './launch-update-20261224.mjs';
import { enhanceDecemberCharacterProfiles } from './december-character-profiles.mjs';
import {
  applyCharacterTitleHead,
  buildCharacterTitle,
  characterSlugFromSource,
  getCharacterAlternateNames,
  getSocialPersonEntities
} from './character-lore-content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'locales.json'), 'utf8'));
const toolsByLocale = JSON.parse(fs.readFileSync(path.join(__dirname, 'translations', 'tools.json'), 'utf8'));

const BASE_URL = config.baseUrl.replace(/\/$/, '');
const PAGE_OG_IMAGES = {
  ...LINGYUN_OG_IMAGES,
  'factions.html': { url: 'assets/factions/factions-hub-cover.jpg', width: 1080, height: 680 },
  'characters/fang-ye.html': { url: 'assets/launch-2026-12/fang-ye-official-20261228.jpg', width: 1100, height: 1957 },
  'characters/you-zhi.html': { url: 'assets/launch-2026-12/you-zhi-official-20261229.jpg', width: 1100, height: 1957 }
};
const pagesDir = path.join(__dirname, 'translations', 'pages');
const templateDir = path.join(__dirname, 'templates');
const localizedSitePaths = new Set(['index.html', 'tools.html', 'team-builder.html', 'tier-list.html']);
const imageDimensionWarnings = new Set();

const locales = [
  { code: 'en', hreflang: 'en', dir: '', label: 'English' },
  ...config.locales.map((locale) => ({
    code: locale.code,
    hreflang: locale.hreflang,
    dir: locale.dir,
    label: locale.label,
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

function posixDir(sourcePath) {
  return path.posix.dirname(sourcePath.replace(/\\/g, '/'));
}

function outputDirectory(sourcePath, locale) {
  const sourceDir = posixDir(sourcePath);
  return locale.dir ? path.posix.join(locale.dir, sourceDir) : sourceDir;
}

function rootPrefix(sourcePath, locale) {
  const outDir = outputDirectory(sourcePath, locale);
  return path.posix.relative(outDir, '.') || '.';
}

function pageUrl(sourcePath, locale) {
  const normalized = sourcePath.replace(/\\/g, '/');
  const absolute = locale.dir
    ? `${BASE_URL}/${locale.dir}/${normalized}`
    : `${BASE_URL}/${normalized}`;
  return cleanAbsolutePageUrl(absolute);
}

function switcherHref(sourcePath, current, target) {
  const outDir = outputDirectory(sourcePath, current);
  const targetPath = target.dir
    ? path.posix.join(target.dir, sourcePath.replace(/\\/g, '/'))
    : sourcePath.replace(/\\/g, '/');
  return path.posix.relative(outDir, targetPath);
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

function setAttribute(html, tagPattern, attribute, value) {
  return html.replace(tagPattern, (tag) => {
    const attrRe = new RegExp(`(\\s)${attribute}="[^"]*"`);
    if (attrRe.test(tag)) return tag.replace(attrRe, `$1${attribute}="${escapeHtml(value)}"`);
    return tag.replace(/^<([a-zA-Z0-9]+)/, `<$1 ${attribute}="${escapeHtml(value)}"`);
  });
}

function replaceInSection(html, sectionPattern, transform) {
  const match = html.match(sectionPattern);
  if (!match) return html;
  const replacement = transform(match[0]);
  return html.replace(match[0], replacement);
}

function setAnchorByHrefSuffix(section, hrefSuffix, text) {
  const suffix = escapeRegExp(hrefSuffix);
  const re = new RegExp(
    `(<a\\b[^>]*href="(?:\\.\\./)*${suffix}"[^>]*>)[\\s\\S]*?(</a>)`,
    'g'
  );
  return section.replace(re, `$1${escapeHtml(text)}$2`);
}

function plainTextFromHtml(value) {
  let text = String(value || '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

  text = text
    .replace(/\s+([。、，；：？！）」』】])/g, '$1')
    .replace(/([（「『【])\s+/g, '$1')
    .replace(/([\u3400-\u9FFF\u3040-\u30FF])\s+(?=[\u3400-\u9FFF\u3040-\u30FF])/g, '$1');

  return text;
}

function extractFaqNodes(html) {
  const sectionMatch = html.match(/<section\b[^>]*id=["']faq-preview["'][^>]*>([\s\S]*?)<\/section>/i);
  if (!sectionMatch) return [];

  const items = [];
  const answerPattern = /<div\b[^>]*class=["'][^"']*\bans\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi;
  let answerMatch;
  while ((answerMatch = answerPattern.exec(sectionMatch[0]))) {
    const block = answerMatch[1];
    const question = block.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    const answer = block.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    if (question && answer) {
      items.push({
        '@type': 'Question',
        name: plainTextFromHtml(question[1]),
        acceptedAnswer: {
          '@type': 'Answer',
          text: plainTextFromHtml(answer[1]),
        },
      });
    }
  }

  return items.length ? [{ '@type': 'FAQPage', mainEntity: items }] : [];
}

function extractBeginnerHowTo(html, sourcePath, meta) {
  if (sourcePath !== 'guides/beginner-guide.html') return null;

  const sectionMatch = html.match(
    /<h3\b[^>]*id=["']checklist["'][^>]*>([\s\S]*?)<\/h3>\s*(?:<p[^>]*>([\s\S]*?)<\/p>)?\s*<ol\b([^>]*)>([\s\S]*?)<\/ol>/i
  );
  if (!sectionMatch) return null;

  const heading = plainTextFromHtml(sectionMatch[1]);
  const description = plainTextFromHtml(sectionMatch[2] || '') || meta?.description || '';
  const attributes = sectionMatch[3] || '';
  const listHtml = sectionMatch[4] || '';
  const nameMatch = attributes.match(/aria-label=["']([^"']+)["']/i);
  const name = nameMatch ? plainTextFromHtml(nameMatch[1]) : heading;
  const steps = [...listHtml.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((match) => plainTextFromHtml(match[1]))
    .filter(Boolean);

  if (!name || !steps.length) return null;

  return {
    '@type': 'HowTo',
    name,
    ...(description ? { description } : {}),
    step: steps.map((text) => ({ '@type': 'HowToStep', text }))
  };
}

function markChecklistForSchema(html, headingId) {
  const pattern = new RegExp(`(<h2\\b[^>]*id="${headingId}"[^>]*>([\\s\\S]*?)<\\/h2>)([\\s\\S]*?<(?:ol|ul))([^>]*)>`, 'i');
  return html.replace(pattern, (match, heading, headingHtml, beforeList, attrs) => {
    if (/\bdata-howto\b/i.test(attrs)) return match;
    const name = plainTextFromHtml(headingHtml).replace(/"/g, '&quot;');
    return `${heading}${beforeList}${attrs} data-howto="${name}">`;
  });
}

function extractMarkedHowTo(html, meta) {
  const listMatch = html.match(/<(?:ol|ul)\b([^>]*\bdata-howto(?:="[^"]*")?[^>]*)>([\s\S]*?)<\/(?:ol|ul)>/i);
  if (!listMatch) return null;

  const attributes = listMatch[1] || '';
  const listHtml = listMatch[2] || '';
  const nameMatch = attributes.match(/\bdata-howto="([^"]+)"/i);
  const descriptionMatch = attributes.match(/\bdata-howto-description="([^"]+)"/i);
  const headingMatch = html.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>(?=\s*<ol\b[^>]*\bdata-howto)/i);
  const name = nameMatch?.[1]
    || (headingMatch ? plainTextFromHtml(headingMatch[1]) : '')
    || meta?.headline
    || meta?.title
    || 'How to complete this task';
  const description = descriptionMatch?.[1]
    || (headingMatch ? '' : meta?.description)
    || meta?.description
    || '';
  const steps = [...listHtml.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((match) => plainTextFromHtml(match[1]))
    .filter(Boolean);

  if (!name || steps.length < 2) return null;

  return {
    '@type': 'HowTo',
    name,
    ...(description ? { description } : {}),
    step: steps.map((text) => ({ '@type': 'HowToStep', text }))
  };
}

function breadcrumbNode(locale, meta, canonical, sourcePath = '') {
  if (!canonical) return null;
  const t = toolsByLocale[locale.code] || {};
  const homeName = t['footer.home'] || 'Home';
  const homeUrl = `${BASE_URL}${locale.dir ? `/${locale.dir}/` : '/'}`;
  const items = [
    { '@type': 'ListItem', position: 1, name: homeName, item: homeUrl }
  ];

  if (sourcePath.startsWith('characters/')) {
    const charactersName = t['nav.characters'] || 'Characters';
    const charactersPath = locale.dir ? `/${locale.dir}/characters` : '/characters';
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: charactersName,
      item: cleanAbsolutePageUrl(`${BASE_URL}${charactersPath}`)
    });
    items.push({ '@type': 'ListItem', position: 3, name: meta.headline || meta.title, item: canonical });
  } else {
    items.push({ '@type': 'ListItem', position: 2, name: meta.headline || meta.title, item: canonical });
  }

  return { '@type': 'BreadcrumbList', itemListElement: items };
}

function extractVisibleBreadcrumb(html, locale, meta, canonical, sourcePath) {
  const navMatch = html.match(/<nav\b[^>]*class="[^"]*\bcrumb\b[^"]*"[^>]*>([\s\S]*?)<\/nav>/i);
  if (!navMatch || !canonical) return null;

  const basePath = [BASE_URL, locale.dir, sourcePath].filter(Boolean).join('/');
  const items = [];
  const anchorPattern = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = anchorPattern.exec(navMatch[1]))) {
    const href = match[1];
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(href)) continue;

    let item;
    try {
      const url = new URL(href, basePath);
      url.hash = '';
      url.search = '';
      item = cleanAbsolutePageUrl(url.href);
    } catch {
      continue;
    }

    const name = plainTextFromHtml(match[2]);
    if (name && item) items.push({ name, item });
  }

  if (!items.length) return null;
  items.push({ name: meta.headline || meta.title, item: canonical });

  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: entry.item
    }))
  };
}

function extractGuideItemList(html, canonical, meta) {
  if (!canonical || !/class="[^"]*\bguidegrid\b/.test(html)) return null;

  const cards = [];
  const cardPattern = /<a\b[^>]*class="[^"]*\bgcard\b[^"]*"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = cardPattern.exec(html))) {
    const href = match[1];
    const body = match[2];
    const title = body.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    if (!title) continue;

    let url;
    try {
      url = cleanAbsolutePageUrl(new URL(href, canonical).href);
    } catch {
      continue;
    }

    cards.push({
      '@type': 'ListItem',
      position: cards.length + 1,
      url,
      name: plainTextFromHtml(title[1])
    });
  }

  if (!cards.length) return null;
  return {
    '@type': 'ItemList',
    name: meta?.headline || 'ANANTA Guides',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: cards.length,
    itemListElement: cards
  };
}

function extractListingItemList(html, locale, meta, canonical, sourcePath) {
  const configs = {
    'characters.html': { href: /^characters\/[^/]+\.html(?:[?#]|$)/i, heading: /<h3[^>]*>([\s\S]*?)<\/h3>/i },
    'database.html': { href: /^(?:characters|vehicles|weapons|factions|chaos-archive)\.html(?:[?#]|$)/i, heading: /<h3[^>]*>([\s\S]*?)<\/h3>/i },
    'nova-factions.html': { href: /^(?:nova-factions\.html)?#[^"']+$/i, heading: /<h3[^>]*>([\s\S]*?)<\/h3>/i, preserveHash: true },
    'roaming-guide.html': { href: /^(?:roaming-guide\.html)?#[^"']+$/i, heading: /<h3[^>]*>([\s\S]*?)<\/h3>/i, preserveHash: true },
    'chaos-archive.html': { href: /^(?:chaos-archive\.html)?#[^"']+$/i, heading: /<h3[^>]*>([\s\S]*?)<\/h3>/i, preserveHash: true },
    'news.html': { href: /^news\/[^/]+\.html(?:[?#]|$)/i, heading: /<h[23][^>]*>([\s\S]*?)<\/h[23]>/i }
  };
  const config = configs[sourcePath];
  if (!config || !canonical) return null;

  const basePath = [BASE_URL, locale.dir, sourcePath].filter(Boolean).join('/');
  const items = [];
  const seen = new Set();
  const anchorPattern = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = anchorPattern.exec(html))) {
    const rawHref = config.preserveHash
      ? match[1].split('?')[0]
      : match[1].split('#')[0].split('?')[0];
    if (!config.href.test(rawHref)) continue;

    let url;
    try {
      url = cleanAbsolutePageUrl(new URL(match[1], basePath).href);
    } catch {
      continue;
    }
    const dedupeKey = sourcePath === 'database.html'
      ? url.split('#')[0]
      : (config.preserveHash ? url : url.split('#')[0]);
    if (seen.has(dedupeKey)) continue;

    const heading = match[2].match(config.heading);
    const nameSource = heading?.[1]
      || (['database.html', 'nova-factions.html', 'roaming-guide.html', 'chaos-archive.html'].includes(sourcePath) ? match[2] : '');
    const markedName = nameSource.match(/class="[^"]*\bnf-name\b[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
    const name = plainTextFromHtml(markedName?.[1] || nameSource);
    if (!name) continue;

    seen.add(dedupeKey);
    items.push({ '@type': 'ListItem', position: items.length + 1, url, name });
  }

  if (items.length < 3) return null;
  return {
    '@type': 'ItemList',
    name: meta?.headline || meta?.title || sourcePath,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: items.length,
    itemListElement: items
  };
}

function extractLingyunItemList(html, meta, canonical, sourcePath) {
  if (!canonical || !(LINGYUN_OG_IMAGES[sourcePath] || sourcePath === 'factions.html')) return null;

  const items = [];
  const cardPattern = /<article\b[^>]*class="[^"]*\bnf-card\b[^"]*"[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/gi;
  let match;
  while ((match = cardPattern.exec(html))) {
    const id = match[1];
    const body = match[2];
    const nameSource = body.match(/class="[^"]*\bnf-name\b[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
      || body.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    const name = plainTextFromHtml(nameSource?.[1] || '');
    if (!id || !name) continue;

    const desc = plainTextFromHtml(body.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] || '');
    const imgSrc = body.match(/<img\b[^>]*\bsrc="([^"]+)"/i)?.[1] || '';
    let image = '';
    if (imgSrc) {
      try {
        image = new URL(imgSrc, `${BASE_URL}/`).href;
      } catch {
        image = '';
      }
    }

    items.push({
      '@type': 'ListItem',
      position: items.length + 1,
      url: `${canonical}#${id}`,
      name,
      ...(desc ? { description: desc } : {}),
      ...(image ? { image } : {})
    });
  }

  if (items.length < 3) return null;
  return {
    '@type': 'ItemList',
    '@id': `${canonical}#itemlist`,
    name: meta?.headline || meta?.title || 'Lingyun',
    numberOfItems: items.length,
    itemListElement: items
  };
}

function extractCharacterPerson(html, meta, canonical, sourcePath, locale) {
  if (!canonical || !/\/characters\//.test(canonical)) return null;

  const slug = path.basename(sourcePath || '', '.html');
  const localImage = slug ? path.join(root, 'assets', `${slug}.webp`) : '';
  const image = meta.image || (localImage && fs.existsSync(localImage)
    ? `${BASE_URL}/assets/${slug}.webp`
    : undefined);

  const knows = getSocialPersonEntities(slug, locale.code, canonical);
  const alternateNames = getCharacterAlternateNames(slug);

  return {
    '@type': 'Person',
    '@id': `${canonical}#person`,
    name: meta.headline || meta.title,
    ...(alternateNames.length ? { alternateName: alternateNames } : {}),
    description: meta.description,
    url: canonical,
    ...(image ? { image } : {}),
    ...(knows.length ? { knows } : {}),
    knowsAbout: ['ANANTA']
  };
}

function localizeJsonLd(html, locale, meta, canonical, sourcePath = '') {
  const websiteDescription = toolsByLocale[locale.code]['json.websiteDescription'];
  return html.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (match, open, json, close) => {
      const nodes = strengthenStructuredData(JSON.parse(json));
      const ogImage = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1]
        || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1];
      for (const node of nodes) {
        if (node['@type'] === 'WebSite') {
          node.description = websiteDescription;
          node.inLanguage = locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code;
        }
        if (['Article', 'CollectionPage', 'Place', 'ProfilePage', 'WebPage', 'AboutPage'].includes(node['@type'])) {
          node.name = meta.headline;
          node.headline = meta.headline;
          node.description = meta.description;
          node.inLanguage = locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code;
          node.url = canonical;
          node.datePublished = node.datePublished || meta.datePublished || node.dateModified || '2026-12-20';
          node.dateModified = meta.dateModified || node.dateModified || node.datePublished;
          if (ogImage && (!node.image || PAGE_OG_IMAGES[sourcePath])) node.image = ogImage;
        }
        applyNewsJsonLd(node, sourcePath);
      }
      const faqNodes = extractFaqNodes(html);
      nodes.push(...faqNodes);

      let howToSource = html;
      if (sourcePath === 'guides/pc-requirements.html') howToSource = markChecklistForSchema(howToSource, 'check');
      if (sourcePath === 'guides/crossplay-cross-save.html') howToSource = markChecklistForSchema(howToSource, 'checklist');
      const howToNode = extractBeginnerHowTo(html, sourcePath, meta)
        || extractMarkedHowTo(howToSource, meta);
      if (howToNode) nodes.push(howToNode);

      const guideList = extractGuideItemList(html, canonical, meta);
      if (guideList) nodes.push(guideList);

      const listingList = extractListingItemList(html, locale, meta, canonical, sourcePath);
      if (listingList) nodes.push(listingList);

      const lingyunList = extractLingyunItemList(html, meta, canonical, sourcePath);
      if (lingyunList) {
        nodes.push(lingyunList);
        const collectionPage = nodes.find((node) => node?.['@type'] === 'CollectionPage');
        if (collectionPage) collectionPage.mainEntity = { '@id': lingyunList['@id'] };
      }

      if (sourcePath === 'contact.html') {
        for (const node of nodes) {
          if (node?.['@type'] === 'WebPage') node['@type'] = 'ContactPage';
        }
      }

      const person = extractCharacterPerson(html, meta, canonical, sourcePath, locale);
      if (person) {
        nodes.push(person);
        const profilePage = nodes.find((node) => node?.['@type'] === 'ProfilePage');
        if (profilePage) profilePage.mainEntity = { '@id': person['@id'] };
      }

      const hasBreadcrumb = nodes.some((node) => node?.['@type'] === 'BreadcrumbList');
      if (!hasBreadcrumb) {
        const visibleBreadcrumb = extractVisibleBreadcrumb(html, locale, meta, canonical, sourcePath);
        const fallbackBreadcrumb = (faqNodes.length || sourcePath === 'about.html' || sourcePath.startsWith('characters/'))
          ? breadcrumbNode(locale, meta, canonical, sourcePath)
          : null;
        const breadcrumb = visibleBreadcrumb || fallbackBreadcrumb;
        if (breadcrumb) nodes.push(breadcrumb);
      }
      return `${open}${JSON.stringify(nodes)}${close}`;
    }
  );
}

function applyChrome(html, locale) {
  const t = toolsByLocale[locale.code];
  if (!t) throw new Error(`Missing shared tools dictionary: ${locale.code}`);

  html = setAttribute(html, /<a class="brand"[\s\S]*?>/, 'aria-label', t['brand.aria']);
  html = html.replace(
    /(<span class="brand-txt">ANANTA<small>)[\s\S]*?(<\/small><\/span>)/,
    `$1${escapeHtml(t['brand.sub'])}$2`
  );
  html = setAttribute(html, /<button class="menubtn"[\s\S]*?>/, 'aria-label', t['nav.menu']);

  html = replaceSiteNav(html, t);

  const footerLinks = {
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
  };
  html = replaceInSection(html, /<footer>[\s\S]*?<\/footer>/, (section) => {
    let next = section;
    for (const [href, key] of Object.entries(footerLinks)) {
      if (href.startsWith('http')) {
        const re = new RegExp(
          `(<a\\b[^>]*href="${escapeRegExp(href)}"[^>]*>)[\\s\\S]*?(</a>)`,
          'g'
        );
        next = next.replace(re, `$1${escapeHtml(t[key])}$2`);
      } else {
        next = setAnchorByHrefSuffix(next, href, t[key]);
      }
    }
    return next;
  });

  const crumbLinks = {
    'index.html': 'crumb.home',
    'guides.html': 'nav.guides',
    'database.html': 'nav.database',
    'characters.html': 'nav.characters',
    'map.html': 'nav.world',
    'vehicles.html': 'nav.vehicles',
    'weapons.html': 'nav.weapons',
    'tools.html': 'nav.tools',
    'codes.html': 'nav.codes',
    'news.html': 'nav.news'
  };
  html = replaceInSection(html, /<nav\b[^>]*class="[^"]*\bcrumb\b[^"]*"[^>]*>[\s\S]*?<\/nav>/i, (section) => {
    let next = section;
    for (const [href, key] of Object.entries(crumbLinks)) {
      next = setAnchorByHrefSuffix(next, href, t[key]);
    }
    return next;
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

  return normalizeSemanticHtml(html);
}

function applyRows(html, rows, locale) {
  const sorted = [...rows].sort((a, b) => b.en.length - a.en.length);
  for (const row of sorted) {
    const value = row[locale.code];
    if (typeof value !== 'string') {
      throw new Error(`Missing ${locale.code} translation for: ${row.en.slice(0, 120)}`);
    }
    if (!html.includes(row.en)) continue;
    html = html.split(row.en).join(value);
  }
  return html;
}

function rewriteRelativeUrls(html, sourcePath, locale) {
  const sourceDir = posixDir(sourcePath);
  const outDir = outputDirectory(sourcePath, locale);

  function mapUrl(rawUrl) {
    if (
      !rawUrl ||
      rawUrl.startsWith('#') ||
      rawUrl.startsWith('//') ||
      /^[a-z][a-z0-9+.-]*:/i.test(rawUrl)
    ) {
      return rawUrl;
    }

    const hashAt = rawUrl.indexOf('#');
    const queryAt = rawUrl.indexOf('?');
    let splitAt = -1;
    if (hashAt >= 0 && queryAt >= 0) splitAt = Math.min(hashAt, queryAt);
    else splitAt = Math.max(hashAt, queryAt);

    const pathPart = splitAt >= 0 ? rawUrl.slice(0, splitAt) : rawUrl;
    const suffix = splitAt >= 0 ? rawUrl.slice(splitAt) : '';
    if (!pathPart) return rawUrl;

    const resolved = path.posix.normalize(path.posix.join(sourceDir, pathPart));
    let targetPath = resolved;
    if (
      locale.dir &&
      /\.html?$/i.test(resolved) &&
      localizedSitePaths.has(resolved)
    ) {
      targetPath = path.posix.join(locale.dir, resolved);
    }
    let relative = path.posix.relative(outDir, targetPath);
    if (!relative) relative = path.posix.basename(targetPath);
    return `${relative}${suffix}`;
  }

  html = html.replace(/\b(href|src)="([^"]*)"/g, (match, attr, url) => {
    if (attr === 'href' && /^(?:https?:|mailto:|tel:|data:|#)/i.test(url)) return match;
    return `${attr}="${mapUrl(url)}"`;
  });
  html = html.replace(/\bdata-local="([^"]*)"/g, (match, url) => `data-local="${mapUrl(url)}"`);
  return html;
}

function buildHreflang(sourcePath) {
  const lines = [];
  for (const locale of locales) {
    lines.push(`<link rel="alternate" hreflang="${locale.hreflang}" href="${pageUrl(sourcePath, locale)}">`);
    for (const extra of locale.additionalHreflang || []) {
      lines.push(`<link rel="alternate" hreflang="${extra}" href="${pageUrl(sourcePath, locale)}">`);
    }
  }
  lines.push(`<link rel="alternate" hreflang="x-default" href="${pageUrl(sourcePath, locales[0])}">`);
  return lines.join('\n');
}

function buildSwitcher(sourcePath, current) {
  const items = locales.map((target) => {
    const currentAttr = target.code === current.code ? ' aria-current="page"' : '';
    return `<a href="${switcherHref(sourcePath, current, target)}" hreflang="${target.hreflang}"${currentAttr}>${escapeHtml(target.label)}</a>`;
  }).join('');
  return `<details><summary>${escapeHtml(current.label)}</summary><div class="lang-list">${items}</div></details>`;
}

function buildPage(page, template, locale) {
  const sourcePath = page.source.replace(/\\/g, '/');
  const meta = page.meta[locale.code];
  if (!meta) throw new Error(`Missing meta.${locale.code} for ${sourcePath}`);
  applyNewsMetaOverrides(meta, sourcePath, locale.code);

  const characterSlug = characterSlugFromSource(sourcePath);
  if (characterSlug) {
    const characterTitle = buildCharacterTitle(characterSlug, locale.code);
    meta.title = characterTitle;
    meta.ogTitle = characterTitle;
  }

  let html = template;
  const prefix = rootPrefix(sourcePath, locale);
  const lang = locale.code === 'zh-Hant' ? 'zh-Hant' : locale.code;

  html = html.replace('<html lang="en"', `<html lang="${lang}"`);
  html = html.replace(/<meta name="site-root" content="[^"]*">/, `<meta name="site-root" content="${prefix}/">`);

  // Protect all inline scripts from global body-string replacement. This keeps
  // JSON-LD values and JavaScript identifiers/method names intact. Visible
  // strings used by inline JS must be read from data-* attributes in HTML.
  const inlineScriptBlocks = [];
  html = html.replace(
    /<script\b(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/gi,
    (block) => {
      const token = `@@ANANTA_INLINE_SCRIPT_BLOCK_${inlineScriptBlocks.length}@@`;
      inlineScriptBlocks.push(block);
      return token;
    }
  );

  // Translate source body rows before writing localized metadata/JSON-LD.
  // Otherwise short body words such as "Guide" can rewrite metadata strings.
  html = applyRows(html, page.rows, locale);
  html = applyChrome(html, locale);

  html = replaceTitle(html, meta.title);
  html = replaceMeta(html, 'description', meta.description);
  html = replaceMeta(html, 'og:title', meta.ogTitle);
  html = replaceMeta(html, 'og:description', meta.ogDescription);
  const ogImage = PAGE_OG_IMAGES[sourcePath];
  html = replaceMeta(html, 'og:image', ogImage ? `${BASE_URL}/${ogImage.url}` : `${BASE_URL}/assets/kv.webp`);
  if (ogImage) {
    html = ensureMetaTag(html, 'property', 'og:image:width', String(ogImage.width));
    html = ensureMetaTag(html, 'property', 'og:image:height', String(ogImage.height));
  }
  html = html.replace(/@@ANANTA_INLINE_SCRIPT_BLOCK_(\d+)@@/g, (match, index) => {
    const block = inlineScriptBlocks[Number(index)];
    if (!block) throw new Error(`Missing protected inline script block: ${index}`);
    return block;
  });

  html = enhanceSeoContent(html, {
    sourcePath,
    locale,
    meta,
    homeLabel: toolsByLocale[locale.code]?.['crumb.home'] || 'Home'
  });
  html = enhanceNewsArticle(html, { sourcePath, locale });
  html = enhanceLaunchRefresh(html, { sourcePath, locale, meta });
  html = enhanceGuideDepth(html, { sourcePath, locale, meta });
  html = enhanceGameplayDepth(html, sourcePath, locale);
  html = enhanceMonetizationDepth(html, sourcePath, locale);
  html = enhanceRerollDepth(html, sourcePath, locale);
  html = enhanceBetaDepth(html, sourcePath, locale);
  html = enhancePreRegistrationDepth(html, sourcePath, locale);
  html = enhanceGlossaryDepth(html, sourcePath, locale);
  html = enhanceStoreOffer(html, { sourcePath, locale });
  html = enhanceCharacterDossier(html, { sourcePath, locale, meta });
  html = enhanceDecemberCharacterProfiles(html, { sourcePath, locale, meta });
  html = enhanceTrustSignals(html, { sourcePath, locale, meta });
  html = enhanceFactionsHub(html, { sourcePath, locale });
  html = enhanceNovaFactions(html, { sourcePath, locale });
  html = enhanceRoamingGuide(html, { sourcePath, locale });
  html = enhanceLingyunPages(html, { sourcePath, locale });
  html = enhanceChaosArchive(html, { sourcePath, locale });
  html = enhanceLaunchUpdateBlocks(html, { sourcePath, locale, meta });

  const canonical = pageUrl(sourcePath, locale);
  html = localizeJsonLd(html, locale, meta, canonical, sourcePath);

  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${canonical}">\n${buildHreflang(sourcePath)}`
  );

  html = rewriteRelativeUrls(html, sourcePath, locale);

  html = html.replace(
    /(<link\b[^>]*href="[^"]*css\/base\.css"[^>]*>)/,
    `$1\n<link rel="stylesheet" href="${prefix}/css/i18n.css">`
  );

  if (!html.includes('id="langSwitcher"')) {
    html = html.replace(
      /<div class="htools">/,
      `<div class="htools">\n      <div id="langSwitcher" class="lang-switch">${buildSwitcher(sourcePath, locale)}</div>`
    );
  }

  const dictionarySrc = `${prefix}/js/i18n/home.${locale.code}.js`;
  html = html.replace(
    /<script\b[^>]*src="(?:\.\.\/)*js\/data\.js"[^>]*><\/script>/,
    `<script src="${dictionarySrc}"></script>\n<script src="${prefix}/js/data.js"></script>`
  );

  const assetVersion = '20261229-internal-links-v1';
  html = html.replace(
    /\b(href|src)="((?:\.\.\/)*css\/base\.css)(?:\?[^"]*)?"/g,
    `$1="$2?v=${assetVersion}"`
  );
  html = html.replace(
    /\b(href|src)="((?:\.\.\/)*(?:css|js)\/interactive-map\.(?:css|js))(?:\?[^"]*)?"/g,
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
    ? path.join(root, locale.dir, sourcePath)
    : path.join(root, sourcePath);

  html = applySeoHead(html, canonical);
  if (characterSlug) {
    html = applyCharacterTitleHead(html, buildCharacterTitle(characterSlug, locale.code));
  }
  const imageResult = injectImageDimensions(html, path.dirname(outputPath));
  html = imageResult.html;
  for (const src of imageResult.missing) {
    imageDimensionWarnings.add(`${path.relative(root, outputPath)}: ${src}`);
  }

  html = cleanInternalPageLinks(html);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, 'utf8');
  return outputPath;
}

const sharedRowFiles = ['_shared.json', '_database.json'];
const sharedRows = sharedRowFiles.flatMap((file) => {
  const sharedPath = path.join(pagesDir, file);
  return fs.existsSync(sharedPath)
    ? JSON.parse(fs.readFileSync(sharedPath, 'utf8'))
    : [];
});
const pageFiles = fs.readdirSync(pagesDir)
  .filter((file) => file.endsWith('.json') && !file.startsWith('_'))
  .sort();
if (!pageFiles.length) throw new Error('No inner page dictionaries found.');
for (const file of pageFiles) {
  const planned = JSON.parse(fs.readFileSync(path.join(pagesDir, file), 'utf8'));
  if (planned.source) localizedSitePaths.add(planned.source.replace(/\\/g, '/'));
}

for (const file of pageFiles) {
  const page = JSON.parse(fs.readFileSync(path.join(pagesDir, file), 'utf8'));
  const sourceRows = page.rows || [];
  const rowMap = new Map();
  for (const row of sharedRows) rowMap.set(row.en, row);
  for (const row of sourceRows) rowMap.set(row.en, row);
  page.rows = [...rowMap.values()];

  const sourcePath = page.source.replace(/\\/g, '/');
  const templatePath = path.join(templateDir, sourcePath);
  if (!fs.existsSync(templatePath)) throw new Error(`Missing template: ${templatePath}`);
  const template = fs.readFileSync(templatePath, 'utf8');

  if (!Array.isArray(sourceRows)) throw new Error(`${file}: rows must be an array`);
  if (!sourceRows.length && !['factions.html', 'nova-factions.html', 'roaming-guide.html', 'chaos-archive.html', 'lingyun-roaming-guide.html', 'lingyun-food-guide.html', 'lingyun-factions.html', 'characters/fang-ye.html', 'characters/you-zhi.html'].includes(sourcePath)) {
    throw new Error(`${file}: rows must be a non-empty array`);
  }
  for (const row of sourceRows) {
    if (!template.includes(row.en)) {
      throw new Error(`${file}: English source not found: ${row.en.slice(0, 180)}`);
    }
  }
  for (const row of page.rows) {
    for (const locale of locales) {
      if (locale.code === 'en') continue;
      if (typeof row[locale.code] !== 'string' || !row[locale.code].trim()) {
        throw new Error(`${file}: missing ${locale.code} row: ${row.en.slice(0, 100)}`);
      }
    }
  }

  for (const locale of locales) {
    const output = buildPage(page, template, locale);
    console.log(`built ${path.relative(root, output)}`);
  }
}

if (imageDimensionWarnings.size) {
  console.warn(`Image dimensions skipped for ${imageDimensionWarnings.size} local image references:`);
  for (const warning of [...imageDimensionWarnings].slice(0, 20)) console.warn(`  ${warning}`);
}




