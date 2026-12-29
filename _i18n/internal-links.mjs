#!/usr/bin/env node
/* Post-build internal-link enrichment.
 * Adds a localized "More ANANTA guides and pages" block to every indexable page.
 * The block is built from topical candidate lists, skips any target already linked
 * inside <main>, and never repeats a target inside the new block. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const pagesDir = path.join(__dirname, 'translations', 'pages');
const SUPPORTED = ['en', 'ja', 'ko', 'de', 'fr', 'es', 'pt-BR', 'zh-Hant'];
const LOCALE_DIRS = new Map([
  ['', 'en'], ['ja', 'ja'], ['ko', 'ko'], ['de', 'de'],
  ['fr', 'fr'], ['es', 'es'], ['pt-br', 'pt-BR'], ['zh-hant', 'zh-Hant']
]);
const SKIP_DIRS = new Set(['.git', 'node_modules', '_i18n', 'backups', 'dist', 'ui-design-runs', 'assets', 'css', 'js']);
const SKIP_PAGES = new Set(['404.html', 'privacy-policy.html', 'terms-of-service.html']);
const MARKER = 'data-related-pages="1"';

const UI = {
  en: { kicker: 'Keep exploring', title: 'More ANANTA guides and pages' },
  ja: { kicker: 'さらに見る', title: 'ANANTAの関連ガイド・ページ' },
  ko: { kicker: '더 보기', title: '더 많은 ANANTA 가이드와 페이지' },
  de: { kicker: 'Mehr entdecken', title: 'Weitere ANANTA-Guides und Seiten' },
  fr: { kicker: 'Aller plus loin', title: 'Autres guides et pages ANANTA' },
  es: { kicker: 'Seguir explorando', title: 'Más guías y páginas de ANANTA' },
  'pt-BR': { kicker: 'Saiba mais', title: 'Mais guias e páginas da ANANTA' },
  'zh-Hant': { kicker: '繼續探索', title: '更多 ANANTA 攻略與頁面' }
};

const STATIC_LABELS = {
  index: {
    en: 'Home', ja: 'ホーム', ko: '홈', de: 'Startseite', fr: 'Accueil',
    es: 'Inicio', 'pt-BR': 'Início', 'zh-Hant': '首頁'
  },
  tools: {
    en: 'Tools', ja: 'ツール', ko: '도구', de: 'Werkzeuge', fr: 'Outils',
    es: 'Herramientas', 'pt-BR': 'Ferramentas', 'zh-Hant': '工具'
  },
  'team-builder': {
    en: 'Team Builder', ja: 'チームビルダー', ko: '팀 빌더', de: 'Team-Builder', fr: 'Créateur d’équipe',
    es: 'Creador de equipos', 'pt-BR': 'Montador de equipe', 'zh-Hant': '隊伍編成'
  },
  'tier-list': {
    en: 'Tier List', ja: 'ティアリスト', ko: '티어 리스트', de: 'Tier-Liste', fr: 'Tier List',
    es: 'Lista de niveles', 'pt-BR': 'Tier List', 'zh-Hant': '強度榜'
  }
};

function normalizedKey(sourcePath) {
  return sourcePath.replace(/\\/g, '/').replace(/\.html?$/i, '');
}

const LABELS = new Map();
for (const file of fs.readdirSync(pagesDir)) {
  if (!file.endsWith('.json') || file.startsWith('_')) continue;
  const data = JSON.parse(fs.readFileSync(path.join(pagesDir, file), 'utf8'));
  if (!data.source) continue;
  const key = normalizedKey(data.source);
  const labels = {};
  for (const locale of SUPPORTED) labels[locale] = data.meta?.[locale]?.headline || data.meta?.en?.headline || key;
  LABELS.set(key, labels);
}
for (const [key, labels] of Object.entries(STATIC_LABELS)) LABELS.set(key, labels);

const CHARACTERS = [
  'characters/aileen', 'characters/alan', 'characters/bai-jing', 'characters/bansy',
  'characters/captain', 'characters/captain-female', 'characters/dila', 'characters/enomi',
  'characters/fang-ye', 'characters/garm', 'characters/hendrick', 'characters/hound-master',
  'characters/katana-schoolgirl', 'characters/lykaia', 'characters/mechanika', 'characters/mimiko',
  'characters/red-bat-esper', 'characters/richie', 'characters/ringo', 'characters/seymour',
  'characters/shi-ye', 'characters/taffy', 'characters/wei-yinglong', 'characters/you-zhi'
];

const GUIDE_PAGES = [
  'guides/beginner-guide', 'guides/beta-tests', 'guides/character-unlocks',
  'guides/crossplay-cross-save', 'guides/gacha-monetization', 'guides/gameplay-systems',
  'guides/glossary', 'guides/pc-requirements', 'guides/pre-registration',
  'guides/release-date-platforms', 'guides/reroll-guide'
];

const NEWS_PAGES = [
  'news/dlss-4-5', 'news/gamescom-2026', 'news/global-launch-date', 'news/key-visual-city',
  'news/official-character-roster', 'news/overview-trailer', 'news/shanghai-playtest'
];

const DB_CATEGORIES = [
  'activities', 'items', 'jobs', 'quests', 'residents', 'vehicles', 'weapons',
  'locations', 'factions', 'chaos-archive', 'map'
];

const GRAPHS = {
  index: {
    max: 28,
    targets: [
      ...CHARACTERS,
      'database', 'codes', 'items', 'jobs', 'quests', 'residents', 'activities', 'vehicles', 'weapons', 'about'
    ]
  },
  characters: {
    max: 10,
    targets: [
      'factions', 'chaos-archive', 'guides/character-unlocks', 'guides/gacha-monetization',
      'guides/beginner-guide', 'tier-list', 'team-builder', 'news/official-character-roster',
      'cities/nova-city', 'cities/chongxiao', 'guides/gameplay-systems', 'guides/glossary',
      'locations', 'map'
    ]
  },
  factions: {
    max: 10,
    targets: [
      'characters/fang-ye', 'characters/you-zhi', 'characters/bai-jing', 'characters/shi-ye',
      'characters/wei-yinglong', 'characters/taffy', 'characters/richie', 'characters/seymour',
      'characters/captain', 'guides/character-unlocks', 'news/key-visual-city',
      'news/official-character-roster', 'news/global-launch-date', 'tools', 'videos'
    ]
  },
  database: {
    max: 10,
    targets: [
      'guides/glossary', 'guides/character-unlocks', 'guides/gacha-monetization', 'news',
      'cities/nova-city', 'cities/chongxiao', 'map', 'tools', 'videos', 'tier-list', 'team-builder',
      'chaos-archive'
    ]
  },
  guides: {
    max: 10,
    targets: [
      'characters', 'factions', 'locations', 'cities/nova-city', 'cities/chongxiao', 'database',
      'news', 'tools', 'videos', 'map', 'tier-list', 'team-builder', 'chaos-archive',
      'items', 'jobs', 'activities', 'residents', 'quests'
    ]
  },
  news: {
    max: 10,
    targets: [
      'guides', 'characters', 'factions', 'locations', 'cities/nova-city', 'cities/chongxiao',
      'tools', 'videos', 'database', 'map', 'tier-list', 'team-builder', 'chaos-archive'
    ]
  },
  map: {
    max: 8,
    targets: [
      'locations', 'factions', 'characters', 'activities', 'jobs', 'residents', 'quests',
      'database', 'guides/glossary', 'news/overview-trailer', 'tools'
    ]
  },
  tools: {
    max: 8,
    targets: [
      'characters', 'factions', 'guides', 'locations', 'news', 'database', 'videos',
      'guides/character-unlocks', 'guides/gacha-monetization', 'chaos-archive'
    ]
  },
  'team-builder': {
    max: 10,
    targets: [
      'characters/captain', 'characters/taffy', 'characters/richie', 'characters/seymour',
      'characters/wei-yinglong', 'characters/bai-jing', 'characters/fang-ye', 'characters/you-zhi',
      'characters/aileen', 'characters/alan', 'characters/bansy', 'characters/dila',
      'guides/character-unlocks', 'guides/gacha-monetization', 'factions', 'database'
    ]
  },
  'tier-list': {
    max: 12,
    targets: [
      ...CHARACTERS, 'guides/character-unlocks', 'guides/gacha-monetization',
      'guides/beginner-guide', 'factions', 'database', 'team-builder', 'tools'
    ]
  },
  videos: {
    max: 8,
    targets: [
      'guides', 'characters', 'news', 'locations', 'factions', 'map', 'database',
      'cities/nova-city', 'cities/chongxiao', 'tools', 'chaos-archive', 'guides/gameplay-systems'
    ]
  },
  about: {
    max: 6,
    targets: ['guides', 'characters', 'database', 'factions', 'locations', 'news', 'tools']
  },
  contact: {
    max: 4,
    targets: ['about', 'guides', 'characters', 'database', 'factions']
  },
  codes: {
    max: 6,
    targets: ['guides', 'characters', 'factions', 'locations', 'news', 'database', 'tools', 'tier-list', 'about']
  },
  'corrections-sources': {
    max: 5,
    targets: ['about', 'contact', 'guides', 'characters', 'database', 'factions', 'locations']
  }
};

const CHARACTER_CANDIDATES = [
  'factions', 'guides/character-unlocks', 'guides/gacha-monetization', 'tier-list', 'team-builder',
  'guides/beginner-guide', 'guides/gameplay-systems', 'guides/glossary', 'chaos-archive',
  'cities/nova-city', 'cities/chongxiao', 'news/official-character-roster', 'news/overview-trailer',
  'database', 'map', 'tools'
];
const GUIDE_CANDIDATES = [
  'characters', 'factions', 'locations', 'cities/nova-city', 'cities/chongxiao', 'database', 'map',
  'news', 'tools', 'videos', 'tier-list', 'team-builder', 'chaos-archive', 'guides/glossary',
  'items', 'jobs', 'activities', 'residents', 'quests', 'vehicles', 'weapons'
];
const NEWS_CANDIDATES = [
  'characters', 'factions', 'locations', 'cities/nova-city', 'cities/chongxiao', 'guides',
  'guides/beginner-guide', 'guides/gameplay-systems', 'guides/character-unlocks',
  'guides/gacha-monetization', 'tools', 'videos', 'database', 'map', 'tier-list', 'team-builder',
  'chaos-archive', ...NEWS_PAGES
];
const DB_CANDIDATES = [
  'characters', 'factions', 'locations', 'map', 'cities/nova-city', 'cities/chongxiao',
  'guides/gameplay-systems', 'guides/beginner-guide', 'guides/glossary', 'guides/character-unlocks',
  'guides/gacha-monetization', 'news/overview-trailer', 'news/global-launch-date', 'videos',
  'tier-list', 'team-builder', 'database', 'tools'
];

function graphFor(sourceKey) {
  if (GRAPHS[sourceKey]) return GRAPHS[sourceKey];
  if (sourceKey.startsWith('characters/')) return { max: 8, targets: CHARACTER_CANDIDATES };
  if (sourceKey.startsWith('guides/')) return { max: 8, targets: GUIDE_CANDIDATES };
  if (sourceKey.startsWith('news/')) return { max: 8, targets: NEWS_CANDIDATES };
  if (DB_CATEGORIES.includes(sourceKey)) return { max: 8, targets: DB_CANDIDATES };
  if (sourceKey.startsWith('cities/')) return { max: 8, targets: ['characters', 'factions', 'locations', 'map', 'guides/gameplay-systems', 'chaos-archive', 'activities', 'residents', 'jobs', 'news/overview-trailer', 'database'] };
  return null;
}

function walkHtml(dir, rel = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') && entry.name !== '.') continue;
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      out.push(...walkHtml(path.join(dir, entry.name), nextRel));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(nextRel);
    }
  }
  return out;
}

function localePrefix(rel) {
  const first = rel.split('/')[0];
  if (LOCALE_DIRS.has(first) && first !== '') return { dir: first, locale: LOCALE_DIRS.get(first) };
  return { dir: '', locale: 'en' };
}

function sourceKeyFromRel(rel, dir) {
  const withoutLocale = dir ? rel.slice(dir.length + 1) : rel;
  return normalizedKey(withoutLocale);
}

function normalizeHrefToSource(href, pageRel, dir) {
  if (!href) return null;
  href = href.trim();
  if (!href || /^(?:https?:|mailto:|tel:|javascript:|data:|#)/i.test(href)) return null;
  let raw = href.split('#')[0].split('?')[0];
  if (!raw || /\.(?:png|jpe?g|webp|svg|gif|css|js|xml|txt|ico|woff2?)$/i.test(raw)) return null;
  let resolved;
  if (raw.startsWith('/')) resolved = path.posix.normalize(raw.slice(1));
  else resolved = path.posix.normalize(path.posix.join(path.posix.dirname(pageRel), raw));
  if (resolved.startsWith('./')) resolved = resolved.slice(2);
  if (dir && resolved.startsWith(dir + '/')) resolved = resolved.slice(dir.length + 1);
  resolved = resolved.replace(/\/index(?:\.html)?$/i, '/');
  resolved = resolved.replace(/\.html?$/i, '');
  resolved = resolved.replace(/\/+$/, '');
  if (!resolved || resolved === '.' || resolved === './') return 'index';
  if (resolved === 'index') return 'index';
  return resolved;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function relativeHref(pageRel, dir, targetKey) {
  const targetFile = targetKey === 'index'
    ? (dir ? `${dir}/index.html` : 'index.html')
    : (dir ? `${dir}/${targetKey}.html` : `${targetKey}.html`);
  const pageDir = path.posix.dirname(pageRel);
  let relative = path.posix.relative(pageDir, targetFile);
  if (!relative) relative = path.posix.basename(targetFile);
  if (targetKey === 'index') {
    if (relative === 'index.html') return './';
    relative = relative.replace(/index\.html$/, '');
    return relative || './';
  }
  return relative.replace(/\.html$/i, '');
}

function buildBlock(locale, links) {
  const ui = UI[locale] || UI.en;
  const anchors = links.map(({ href, label }) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`).join('\n        ');
  return `
<section class="related-pages" ${MARKER} aria-labelledby="related-pages-title">
  <div class="wrap">
    <div class="sec-head rv"><div><div class="kicker">${escapeHtml(ui.kicker)}</div><h2 id="related-pages-title">${escapeHtml(ui.title)}</h2></div></div>
    <div class="db-related-links related-pages-grid">
        ${anchors}
    </div>
  </div>
</section>
`;
}

let updated = 0;
let skipped = 0;
const report = [];

for (const rel of walkHtml(root)) {
  const normalizedRel = rel.replace(/\\/g, '/');
  const { dir, locale } = localePrefix(normalizedRel);
  const sourceKey = sourceKeyFromRel(normalizedRel, dir);
  const sourcePath = normalizedRel.slice(dir ? dir.length + 1 : 0);
  if (SKIP_PAGES.has(sourcePath)) { skipped += 1; continue; }
  if (!LOCALE_DIRS.has(dir) && dir !== '') continue;

  const file = path.join(root, normalizedRel);
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes(MARKER)) { skipped += 1; continue; }
  const graph = graphFor(sourceKey);
  if (!graph) { skipped += 1; continue; }

  const mainMatch = html.match(/<main\b[\s\S]*?<\/main>/i);
  if (!mainMatch) { skipped += 1; continue; }
  const mainHtml = mainMatch[0];

  const existing = new Set();
  for (const match of mainHtml.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
    const key = normalizeHrefToSource(match[1], normalizedRel, dir);
    if (key) existing.add(key);
  }

  const picked = [];
  const seen = new Set();
  for (const target of graph.targets) {
    if (picked.length >= graph.max) break;
    if (target === sourceKey || seen.has(target) || existing.has(target)) continue;
    const labels = LABELS.get(target);
    if (!labels) throw new Error(`internal-links: missing label for target "${target}"`);
    seen.add(target);
    picked.push({ target, href: relativeHref(normalizedRel, dir, target), label: labels[locale] || labels.en });
  }
  if (!picked.length) { skipped += 1; continue; }

  const block = buildBlock(locale, picked);
  const nextHtml = html.replace(/<\/main>/i, `${block}</main>`);
  if (nextHtml === html) throw new Error(`internal-links: could not inject into ${normalizedRel}`);
  fs.writeFileSync(file, nextHtml, 'utf8');
  updated += 1;
  report.push({ page: normalizedRel, added: picked.length, targets: picked.map((p) => p.target) });
}

export function applyInternalLinksToSite({ verbose = false } = {}) {
  if (verbose) {
    for (const row of report) console.log(`${row.page}: +${row.added} -> ${row.targets.join(', ')}`);
  }
  return { updated, skipped, report };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const result = applyInternalLinksToSite({ verbose: true });
  console.log(`internal links: updated ${result.updated} page(s), skipped ${result.skipped}`);
}
