#!/usr/bin/env node
/* Generates the six world database index pages (searchable, filterable, modal details) and wires them into database.html. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories } from './world-db/index.mjs';
import { ui, A, P } from './world-db/shared.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const pagesDir = path.join(__dirname, 'translations', 'pages');
const templateDir = path.join(__dirname, 'templates');
const locales = ['en', 'ja', 'ko', 'de', 'fr', 'es', 'pt-BR', 'zh-Hant'];

function esc(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(pagesDir, `${file}.json`), 'utf8'));
}

function monogramFor(entry) {
  return (entry.monogram || entry.name.en.trim().charAt(0) || '?').toUpperCase();
}

function mediaFor(entry, cls) {
  if (entry.img) {
    return `<span class="${cls}"><img src="${esc(entry.img)}" alt="" loading="lazy" style="object-position:${esc(entry.position || 'center')}"></span>`;
  }
  return `<span class="${cls} is-placeholder"><span class="dbx-monogram" aria-hidden="true">${esc(monogramFor(entry))}</span></span>`;
}

/* Plain-JS behavior kept inline so localized sub-directories need no extra path handling. */
const clientScript = `(function(){
  var root = document.querySelector('.dbx-page[data-dbx-cat]');
  if (!root) return;
  var grid = root.querySelector('[data-dbx-grid]');
  var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-dbx-entry]'));
  var search = root.querySelector('[data-dbx-search]');
  var typeBtns = Array.prototype.slice.call(root.querySelectorAll('[data-dbx-type]'));
  var areaBtns = Array.prototype.slice.call(root.querySelectorAll('[data-dbx-area]'));
  var shownEl = root.querySelector('[data-dbx-shown]');
  var totalEl = root.querySelector('[data-dbx-total]');
  var emptyEl = root.querySelector('[data-dbx-empty]');
  var moreBtn = root.querySelector('[data-dbx-more]');
  var dialog = root.querySelector('[data-dbx-modal]');
  var modalContent = root.querySelector('[data-dbx-modal-content]');
  var closeBtn = root.querySelector('[data-dbx-close]');
  var BATCH = 15;
  var type = 'all', area = 'all', query = '', limit = BATCH, matched = [], lastFocus = null;
  cards.forEach(function(c){
    var btn = c.querySelector('.dbx-entry-btn');
    c._hay = ((c.getAttribute('data-search') || '') + ' ' + (btn ? btn.textContent : '')).toLowerCase();
  });
  function apply(){
    var q = query.trim().toLowerCase();
    matched = cards.filter(function(c){
      if (type !== 'all' && c.getAttribute('data-type') !== type) return false;
      if (area !== 'all' && c.getAttribute('data-area') !== area) return false;
      if (q && c._hay.indexOf(q) === -1) return false;
      return true;
    });
    var visible = matched.slice(0, limit);
    cards.forEach(function(c){ c.hidden = visible.indexOf(c) === -1; });
    totalEl.textContent = String(matched.length);
    shownEl.textContent = String(visible.length);
    emptyEl.hidden = matched.length !== 0;
    moreBtn.hidden = matched.length <= limit;
  }
  typeBtns.forEach(function(b){
    b.addEventListener('click', function(){
      type = b.getAttribute('data-dbx-type');
      limit = BATCH;
      typeBtns.forEach(function(x){
        var on = x === b;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });
  areaBtns.forEach(function(b){
    b.addEventListener('click', function(){
      area = b.getAttribute('data-dbx-area');
      limit = BATCH;
      areaBtns.forEach(function(x){
        var on = x === b;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });
  search.addEventListener('input', function(){ query = search.value; limit = BATCH; apply(); });
  moreBtn.addEventListener('click', function(){ limit += BATCH; apply(); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      if (entries.some(function(e){ return e.isIntersecting; }) && !moreBtn.hidden) { limit += BATCH; apply(); }
    }, { rootMargin: '360px 0px' });
    io.observe(moreBtn);
  }
  function openFrom(anchor){
    var card = anchor.closest('[data-dbx-entry]');
    if (!card) return;
    var detail = card.querySelector('.dbx-entry-detail');
    modalContent.innerHTML = '';
    var clone = detail.cloneNode(true);
    clone.hidden = false;
    clone.removeAttribute('id');
    modalContent.appendChild(clone);
    lastFocus = anchor;
    if (typeof dialog.showModal === 'function') { dialog.showModal(); } else { dialog.setAttribute('open', ''); }
    document.documentElement.classList.add('dbx-modal-open');
    closeBtn.focus();
  }
  grid.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('[data-dbx-open]') : null;
    if (!a) return;
    e.preventDefault();
    openFrom(a);
  });
  function closeModal(){
    if (dialog.open) { dialog.close(); } else { dialog.removeAttribute('open'); }
    document.documentElement.classList.remove('dbx-modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  closeBtn.addEventListener('click', closeModal);
  dialog.addEventListener('click', function(e){ if (e.target === dialog) closeModal(); });
  dialog.addEventListener('close', function(){ document.documentElement.classList.remove('dbx-modal-open'); });
  root.setAttribute('data-dbx-ready', '');
  apply();
})();`;

const pageUiKeys = ['hubKicker', 'browse', 'evidenceTitle', 'evidenceBody', 'database'];
const commonRows = pageUiKeys.map((key) => ui[key]);
const generated = [];

for (const category of categories) {
  const rowMap = new Map();
  /* Rows are matched against escaped template HTML, so store escaped English keys and values. */
  /* Normalize English proper names inside CJK locales to the established game terms. */
  const termRules = {
    ja: [
      [/\bNova City\b/g, '新啓'], [/\bChongxiao\s*&\s*Lingyun\b/g, '重霄・凌雲'],
      [/\bChongxiao\b/g, '重霄'], [/\bLingyun\b/g, '凌雲'], [/\bWeilan Lake\b/g, '未瀾湖'],
      [/\bLongqi Village\b/g, '龍棲村'], [/\bDowntown\b/g, '城中区'], [/\bVeluxity Zone\b/g, '夕速区'],
      [/\bMingpu District\b/g, '明浦区'], [/\bCaptain\b/g, 'キャプテン'], [/\bTaffy\b/g, 'タフィー'],
      [/\bRichie\b/g, 'リキ'], [/\bSeymour\b/g, 'セモア'], [/\bWei Yinglong\b|\bYinglong\b/g, '瓔瓏'],
      [/\bAileen\b/g, 'アイリン'], [/\bRingo\b/g, 'リンゴ'], [/\bShi Ye\b/g, '時夜']
    ],
    ko: [
      [/\bNova City\b/g, '신계'], [/\bChongxiao\s*&\s*Lingyun\b/g, '중소·능운'],
      [/\bChongxiao\b/g, '중소'], [/\bLingyun\b/g, '능운'], [/\bCaptain\b/g, '캡틴'],
      [/\bTaffy\b/g, '타피'], [/\bRichie\b/g, '리키'], [/\bSeymour\b/g, '세이머'],
      [/룽치 마을/g, 'Longqi Village'], [/다운타운/g, 'Downtown']
    ],
    'zh-Hant': [
      [/\bNova City\b/g, '新啟'], [/\bChongxiao\s*&\s*Lingyun\b/g, '重霄與凌雲'],
      [/\bChongxiao\b/g, '重霄'], [/\bLingyun\b/g, '凌雲'], [/\bWeilan Lake\b/g, '未瀾湖'],
      [/\bLongqi Village\b/g, '龍棲村'], [/\bDowntown\b/g, '城中區'], [/\bVeluxity Zone\b/g, '夕速區'],
      [/\bMingpu District\b/g, '明浦區'], [/\bCaptain\b/g, '隊長'], [/\bTaffy\b/g, '塔菲'],
      [/\bRichie\b/g, '里希'], [/\bSeymour\b/g, '賽默'], [/\bWei Yinglong\b|\bYinglong\b/g, '瓔瓏'],
      [/\bAileen\b/g, '愛琳'], [/\bRingo\b/g, '林檎'], [/\bShi Ye\b/g, '時夜'],
      [/\bCat Express\b/g, '藍貓物流'], [/反混沌局（ACD）/g, '混厄對策局（A.C.D.）']
    ]
  };
  const normalizeTerm = (text, locale) => {
    if (typeof text !== 'string') return text;
    let out = text;
    for (const [pattern, replacement] of termRules[locale] || []) out = out.replace(pattern, replacement);
    return out;
  };
  const escRow = (value) => {
    const out = {};
    for (const locale of locales) {
      const raw = typeof value[locale] === 'string' ? value[locale] : value.en;
      out[locale] = esc(locale === 'en' ? raw : normalizeTerm(raw, locale));
    }
    return out;
  };
  const addRow = (value) => {
    if (!value || !value.en) return;
    const key = esc(value.en);
    if (!rowMap.has(key)) rowMap.set(key, escRow(value));
  };
  commonRows.forEach(addRow);
  [ui.relatedPages, ui.searchPlaceholder, ui.all, ui.viewDetails, ui.close, ui.noResults, ui.showMore, ui.filterType, ui.detailsTitle].forEach(addRow);
  categories.forEach((item) => addRow(item.label));
  addRow(category.label);
  addRow(category.lede);

  const typeCounts = new Map();
  const areaCounts = new Map();
  for (const entry of category.entries) {
    addRow(entry.type);
    addRow(entry.name);
    addRow(entry.desc);
    if (entry.area) addRow(entry.area);
    if (entry.linkedArea) addRow(entry.linkedArea.value);
    if (entry.kind) addRow(entry.kind);
    if (entry.atlas) addRow(entry.atlas);
    if (entry.location) addRow(entry.location);
    if (entry.jobArea) addRow(entry.jobArea);
    if (entry.characters) addRow(entry.characters);
    if (entry.milestone) addRow(entry.milestone);
    (entry.facts || []).forEach((fact) => { addRow(fact.label); addRow(fact.value); });
    (entry.related || []).forEach((link) => addRow(link.label));

    typeCounts.set(entry.type.en, (typeCounts.get(entry.type.en) || 0) + 1);
    if (entry.area) areaCounts.set(entry.area.en, (areaCounts.get(entry.area.en) || 0) + 1);
  }

  /* Facts shown inside the modal. */
  const factsFor = (entry) => {
    const facts = [];
    if (category.slug === 'locations') {
      if (entry.linkedArea) facts.push({ label: entry.linkedArea.label, value: entry.linkedArea.value });
      if (entry.kind) facts.push({ label: ui.factEntry, value: entry.kind });
      if (entry.atlas) facts.push({ label: ui.factAtlas, value: entry.atlas });
    } else if (category.slug === 'residents') {
      (entry.facts || []).forEach((fact) => facts.push(fact));
    } else if (category.slug === 'jobs') {
      (entry.facts || []).forEach((fact) => facts.push(fact));
    } else if (category.slug === 'items') {
      facts.push({ label: ui.factMilestone, value: entry.milestone || ui.none });
      facts.push({ label: ui.factEventQty, value: entry.eventQty || ui.none });
      facts.push({ label: ui.factPS5Qty, value: entry.ps5Qty || ui.none });
    } else if (category.slug === 'activities') {
      facts.push({ label: ui.factLocation, value: entry.location || ui.none });
      facts.push({ label: ui.factEntry, value: entry.kind || ui.none });
    } else if (category.slug === 'quests') {
      facts.push({ label: ui.factJobArea, value: entry.jobArea || ui.none });
      facts.push({ label: ui.factCharacters, value: entry.characters || ui.none });
    }
    return facts;
  };

  const cardsHtml = category.entries.map((entry) => {
    const typeLabel = entry.type.en;
    const areaKey = entry.area ? entry.area.en : '';
    const facts = factsFor(entry);
    facts.forEach((fact) => { addRow(fact.label); addRow(fact.value); });
    const search = [entry.name.en, typeLabel, areaKey, entry.desc.en].join(' ').replace(/\s+/g, ' ').trim();
    const factsHtml = facts.length
      ? `            <dl class="dbx-modal-facts">\n${facts.map((fact) => `              <div><dt>${esc(fact.label.en)}</dt><dd>${esc(fact.value.en)}</dd></div>`).join('\n')}\n            </dl>\n`
      : '';
    const relatedHtml = (entry.related || []).map((link) => `<a href="${esc(link.href)}">${esc(link.label.en)}</a>`).join('');
    const areaTag = entry.area ? `<span class="dbx-entry-area">${esc(entry.area.en)}</span>` : '';
    const media = entry.img
      ? `<img src="${esc(entry.img)}" alt="" loading="lazy" style="object-position:${esc(entry.position || 'center')}">`
      : `<span class="dbx-monogram" aria-hidden="true">${esc(monogramFor(entry))}</span>`;
    const modalMedia = entry.img
      ? `<img src="${esc(entry.img)}" alt="" loading="lazy" style="object-position:${esc(entry.position || 'center')}">`
      : `<span class="dbx-monogram" aria-hidden="true">${esc(monogramFor(entry))}</span>`;
    return `        <article class="dbx-entry" data-dbx-entry id="entry-${esc(entry.id)}" data-type="${esc(typeLabel)}"${areaKey ? ` data-area="${esc(areaKey)}"` : ''} data-search="${esc(search)}">
          <a class="dbx-entry-btn" href="#dbx-${esc(entry.id)}" data-dbx-open aria-haspopup="dialog">
            <span class="dbx-entry-media${entry.img ? '' : ' is-placeholder'}">${media}<span class="dbx-entry-tag">${esc(typeLabel)}</span></span>
            <span class="dbx-entry-body">
              <span class="dbx-entry-name">${esc(entry.name.en)}</span>
              <span class="dbx-entry-desc">${esc(entry.desc.en)}</span>
              <span class="dbx-entry-more">${esc(ui.viewDetails.en)} <span aria-hidden="true">→</span></span>
            </span>
          </a>
          <div class="dbx-entry-detail" id="dbx-${esc(entry.id)}">
            <div class="dbx-modal-grid${entry.img ? '' : ' is-text-only'}">
              <div class="dbx-modal-media${entry.img ? '' : ' is-placeholder'}">${modalMedia}</div>
              <div class="dbx-modal-body">
                <div class="dbx-modal-tags"><span class="dbx-pill is-type">${esc(typeLabel)}</span>${areaTag}</div>
                <h2 class="dbx-modal-title">${esc(entry.name.en)}</h2>
                <p class="dbx-modal-desc">${esc(entry.desc.en)}</p>
${factsHtml}                <div class="dbx-related"><span>${esc(ui.relatedPages.en)}</span><nav>${relatedHtml}</nav></div>
              </div>
            </div>
          </div>
        </article>`;
  }).join('\n');

  const chip = (attr, value, label, count, active) => `        <button type="button" class="dbx-chip${active ? ' is-active' : ''}" ${attr}="${esc(value)}" aria-pressed="${active ? 'true' : 'false'}"><span>${esc(label)}</span><span class="dbx-chip-n">${count}</span></button>`;
  const typeChips = [
    chip('data-dbx-type', 'all', ui.all.en, category.entries.length, true),
    ...[...typeCounts.entries()].map(([key, count]) => chip('data-dbx-type', key, key, count, false))
  ].join('\n');
  const showAreaChips = areaCounts.size > 1;
  if (showAreaChips) addRow(ui.filterArea);
  const areaChips = showAreaChips
    ? `
      <div class="dbx-chips" role="group" aria-label="${esc(ui.filterArea.en)}">
${[
  chip('data-dbx-area', 'all', ui.all.en, category.entries.length, true),
  ...[...areaCounts.entries()].map(([key, count]) => chip('data-dbx-area', key, key, count, false))
].join('\n')}
      </div>`
    : '';

  const tabsHtml = categories.map((item) => {
    const active = item.slug === category.slug ? ' class="active" aria-current="page"' : '';
    return `        <a${active} href="${item.slug}.html">${esc(item.label.en)}</a>`;
  }).join('\n');

  const total = category.entries.length;
  const main = `<main class="dbx-page" data-dbx-cat="${esc(category.slug)}">
  <section class="dbx-hero">
    <div class="dbx-hero-media" aria-hidden="true"><img src="${category.hero}" alt="" style="object-position:${category.position}"><span class="dbx-hero-shade"></span></div>
    <div class="wrap">
      <nav class="crumb"><a href="index.html">Home</a><span>›</span><a href="database.html">Database</a><span>›</span><span>${esc(category.label.en)}</span></nav>
      <div class="kicker">${esc(ui.hubKicker.en)}</div>
      <h1>${esc(category.label.en)}</h1>
      <p class="dbx-hero-lede">${esc(category.lede.en)}</p>
    </div>
  </section>

  <div class="dbx-tabs-bar">
    <div class="wrap">
      <nav class="dbx-tabs" aria-label="${esc(ui.browse.en)}">
${tabsHtml}
      </nav>
    </div>
  </div>

  <div class="wrap dbx-layout">
    <div class="dbx-toolbar">
      <label class="dbx-searchbox"><span class="dbx-sr">${esc(ui.searchPlaceholder.en)}</span><input type="search" placeholder="${esc(ui.searchPlaceholder.en)}" aria-label="${esc(ui.searchPlaceholder.en)}" autocomplete="off" data-dbx-search></label>
      <div class="dbx-count" aria-live="polite"><b data-dbx-shown>${total}</b><span aria-hidden="true"> / </span><span data-dbx-total>${total}</span></div>
    </div>
      <div class="dbx-chips" role="group" aria-label="${esc(ui.filterType.en)}">
${typeChips}
      </div>${areaChips}
    <div class="dbx-grid dbx-grid-cards" data-dbx-grid>
${cardsHtml}
    </div>
    <div class="dbx-more-wrap"><button type="button" class="dbx-more-btn" data-dbx-more hidden>${esc(ui.showMore.en)}</button></div>
    <p class="dbx-empty" data-dbx-empty hidden>${esc(ui.noResults.en)}</p>
    <aside class="dbx-evidence">
      <strong>${esc(ui.evidenceTitle.en)}:</strong> ${esc(ui.evidenceBody.en)}
    </aside>
  </div>

  <dialog class="dbx-modal" data-dbx-modal aria-label="${esc(ui.detailsTitle.en)}">
    <div class="dbx-modal-card">
      <button type="button" class="dbx-modal-close" data-dbx-close aria-label="${esc(ui.close.en)}"><span aria-hidden="true">×</span></button>
      <div class="dbx-modal-content" data-dbx-modal-content></div>
    </div>
  </dialog>
</main>
<script>${clientScript}</script>`;

  let shell = fs.readFileSync(path.join(templateDir, 'database.html'), 'utf8');
  shell = shell.replace(/<title>[\s\S]*?<\/title>/, `<title>ANANTA ${esc(category.label.en)} Database — ANANTA Guide Hub</title>`);
  shell = shell.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(category.lede.en)}">`);
  shell = shell.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="ANANTA ${esc(category.label.en)} Database">`);
  shell = shell.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(category.lede.en)}">`);
  shell = shell.replace(/<main>[\s\S]*?<\/main>/, main);
  fs.writeFileSync(path.join(templateDir, `${category.slug}.html`), shell, 'utf8');

  const shortMeta = (text, max = 155) => {
    if (text.length <= max) return text;
    const head = text.slice(0, max);
    const sentence = Math.max(...['。', '．', '. ', '! ', '? ', '！', '？'].map((p) => head.lastIndexOf(p)));
    if (sentence >= 70) return head.slice(0, sentence + 1).trim();
    const space = head.lastIndexOf(' ');
    if (space >= 60) return `${head.slice(0, space).trim()}…`;
    return `${head.slice(0, max - 1).trim()}…`;
  };
  const meta = {};
  for (const locale of locales) {
    const lede = locale === 'en' ? category.lede[locale] : normalizeTerm(category.lede[locale], locale);
    const description = shortMeta(lede);
    meta[locale] = {
      title: `ANANTA ${category.label[locale]} — ANANTA Guide Hub`,
      description,
      ogTitle: `ANANTA ${category.label[locale]}`,
      ogDescription: description,
      headline: category.label[locale]
    };
  }

  const json = {
    source: `${category.slug}.html`,
    meta,
    rows: [...rowMap.values()]
  };
  fs.writeFileSync(path.join(pagesDir, `${category.slug}.json`), `${JSON.stringify(json, null, 2)}\n`, 'utf8');
  generated.push(`${category.slug} (${total})`);
}

/* Add an idempotent entry grid to database.html. */
const dbTemplatePath = path.join(templateDir, 'database.html');
let dbHtml = fs.readFileSync(dbTemplatePath, 'utf8');
const markerStart = '<!-- WORLD_DATABASE_LINKS_START -->';
const markerEnd = '<!-- WORLD_DATABASE_LINKS_END -->';
const hubCards = categories.map((category) => `
        <article class="db-category-card dbx-database-entry rv" data-db-group="city">
          <a class="db-card-media" href="${category.slug}.html" tabindex="-1" aria-hidden="true">
            <img src="${category.hero}" alt="" loading="lazy">
          </a>
          <div class="db-card-body">
            <div class="db-card-kicker">${esc(ui.hubKicker.en)}</div>
            <h3><a href="${category.slug}.html">${esc(category.label.en)}</a></h3>
            <p>${esc(category.lede.en)}</p>
            <a class="db-card-cta" href="${category.slug}.html">${esc(ui.browse.en)} <span aria-hidden="true">→</span></a>
          </div>
        </article>`).join('\n');

const hubSection = `${markerStart}${hubCards}
        ${markerEnd}`;

if (dbHtml.includes(markerStart)) {
  dbHtml = dbHtml.replace(new RegExp(`${markerStart}[\\s\\S]*?${markerEnd}`), hubSection);
} else {
  dbHtml = dbHtml.replace(/\n  <section style="background:var\(--bg2\);border-block:1px solid var\(--line2\)">\n    <div class="wrap db-info-grid">/, `\n${hubSection}\n\n  <section style="background:var(--bg2);border-block:1px solid var(--line2)">\n    <div class="wrap db-info-grid">`);
}
fs.writeFileSync(dbTemplatePath, dbHtml, 'utf8');

const dbJsonPath = path.join(pagesDir, 'database.json');
const dbJson = readJson('database');
const dbRows = new Map(dbJson.rows.map((row) => [row.en, row]));
const dbAllowedRows = [
  ui.database, ui.hubKicker, ui.browse, ui.hubTitle, ui.hubIntro,
  ...categories.flatMap((c) => [c.label, c.lede])
];
const dbEscRow = (value) => {
  const out = {};
  for (const locale of locales) out[locale] = esc(typeof value[locale] === 'string' ? value[locale] : value.en);
  return out;
};
const dbAllowedEnglish = new Set(dbAllowedRows.map((row) => esc(row.en)));
for (const row of Object.values(ui)) {
  if (!dbAllowedEnglish.has(esc(row.en))) dbRows.delete(esc(row.en));
}
for (const row of dbAllowedRows) {
  dbRows.set(esc(row.en), dbEscRow(row));
}
/* Drop stale rows from earlier world-database builds that no longer appear in the template. */
dbJson.rows = [...dbRows.values()].filter((row) => dbHtml.includes(row.en));
fs.writeFileSync(dbJsonPath, `${JSON.stringify(dbJson, null, 2)}\n`, 'utf8');

console.log(`Generated world database pages: ${generated.join(', ')}`);