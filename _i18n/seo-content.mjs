#!/usr/bin/env node
/* Localized build-time SEO/GEO content injections. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.join(__dirname, 'translations', 'seo-content');
const cache = new Map();

function loadContent(locale) {
  const code = typeof locale === 'string' ? locale : (locale?.code || 'en');
  if (cache.has(code)) return cache.get(code);

  const read = (name) => {
    const file = path.join(contentDir, `${name}.json`);
    return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
  };

  const content = read(code) || read('en');
  if (code !== 'en') {
    const english = read('en');
    for (const group of Object.keys(english)) {
      content[group] = { ...english[group], ...(content[group] || {}) };
    }
  }
  cache.set(code, content);
  return content;
}

function fill(value, vars = {}) {
  if (typeof value !== 'string') return value;
  return value.replace(/\{(\w+)\}/g, (_match, key) => (
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`
  ));
}

function fillDeep(value, vars) {
  if (typeof value === 'string') return fill(value, vars);
  if (Array.isArray(value)) return value.map((item) => fillDeep(item, vars));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, fillDeep(item, vars)]));
  }
  return value;
}

function stripHtml(value) {
  return String(value || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function listItems(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
}

function faqSection(title, subtitle, faqs) {
  return `<section id="faq-preview" class="catblock seo-faq">
  <div class="wrap">
    <div class="sec-head rv"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div></div>
    <div class="answers">
      ${faqs.map((item) => `<div class="ans rv"><h3>${item.q}</h3><p>${item.a}</p></div>`).join('')}
    </div>
  </div>
</section>`;
}

function injectBeforeMainEnd(html, section) {
  if (/id="faq-preview"/i.test(html)) return html;
  return html.replace(/<\/main>/i, `\n${section}\n</main>`);
}

function extractLede(html) {
  const match = html.match(/<p\b[^>]*class="[^"]*\blede\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
  return match ? stripHtml(match[1]) : '';
}

function extractStatusNote(html) {
  const match = html.match(/<div\b[^>]*class="[^"]*\bnote\b[^"]*\bwarn\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  if (!match) return '';
  return stripHtml(match[1].replace(/<span\b[^>]*class="[^"]*\bntitle\b[^"]*"[^>]*>[\s\S]*?<\/span>/i, ''));
}

function extractFirstChip(html) {
  const chips = html.match(/<div\b[^>]*class="[^"]*\bchips\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  if (!chips) return '';
  const chip = chips[1].match(/<span\b[^>]*class="[^"]*\bchip2\b[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
  return chip ? stripHtml(chip[1]) : '';
}

function enhanceMap(html, copy) {
  if (!copy?.facts?.length || /class="quick-facts"/.test(html)) return html;
  const facts = `<ul class="quick-facts">${copy.facts.map((fact) => `<li>${fact}</li>`).join('')}</ul>`;
  return html.replace(
    /(<div\b[^>]*class="[^"]*\bqbox\b[^"]*"[^>]*>[\s\S]*?)(\s*<\/div>)/i,
    `$1${facts}$2`
  );
}

function enhanceGuides(html, copy) {
  if (!copy) return html;
  let next = html;

  if (copy.orientationTitle && !next.includes('data-seo-guide-orientation')) {
    const orientation = `<section class="catblock seo-orientation" data-seo-guide-orientation>
  <div class="wrap">
    <div class="prose">
      <h2>${copy.orientationTitle}</h2>
      <p>${copy.orientationBody}</p>
      <h3>${copy.pathTitle}</h3>
      ${listItems(copy.paths)}
    </div>
  </div>
</section>`;
    if (/<section\b[^>]*class="[^"]*\bcatblock\b/i.test(next)) {
      next = next.replace(/<section\b[^>]*class="[^"]*\bcatblock\b/i, `${orientation}\n$&`);
    } else {
      next = next.replace(/<\/main>/i, `${orientation}\n</main>`);
    }
  }

  if (copy.faqs?.length) {
    next = injectBeforeMainEnd(next, faqSection(copy.faqTitle, copy.faqSubtitle, copy.faqs));
  }
  return next;
}

function enhanceCharacter(html, copy, meta) {
  if (!copy || !meta?.headline) return html;
  const vars = { name: meta.headline };
  const c = fillDeep(copy, vars);
  const lede = extractLede(html) || meta.description || '';
  const statusNote = extractStatusNote(html);
  const chip = extractFirstChip(html);
  const statusAnswer = statusNote
    || (chip ? fill(c.statusFallback, { status: chip }) : meta.description || '');

  const faqs = [
    { q: c.whoQ, a: lede },
    { q: c.statusQ, a: statusAnswer },
    { q: c.sourcesQ, a: c.sourcesA }
  ].filter((item) => item.q && item.a);

  return injectBeforeMainEnd(html, faqSection(c.faqTitle, c.faqSubtitle, faqs));
}

function renderAbout(copy, homeLabel = 'Home', currentLabel = '') {
  const toc = copy.toc.map((item) => `<a href="#${item.id}">${item.label}</a>`).join('');
  const sections = [
    `<h2 id="mission">${copy.missionTitle}</h2>`,
    ...copy.missionParagraphs.map((p) => `<p>${p}</p>`),
    `<h2 id="editorial">${copy.editorialTitle}</h2>`,
    `<p>${copy.editorialIntro}</p>`,
    listItems(copy.editorialItems),
    `<h2 id="independence">${copy.independenceTitle}</h2>`,
    ...copy.independenceParagraphs.map((p) => `<p>${p}</p>`),
    `<h2 id="corrections">${copy.correctionsTitle}</h2>`,
    ...copy.correctionsParagraphs.map((p) => `<p>${p}</p>`)
  ].join('\n');

  return `<main>
<section class="pagehead">
  <div class="wrap">
    <nav class="crumb"><a href="index.html">${homeLabel}</a><span>›</span><span>${currentLabel || copy.h1}</span></nav>
    <div class="kicker">${copy.kicker}</div>
    <h1>${copy.h1}</h1>
    <p class="lede">${copy.lede}</p>
    <div class="chips">${copy.chips.map((chip) => `<span class="chip2 hi">${chip}</span>`).join('')}</div>
  </div>
</section>
<section>
  <div class="wrap article">
    <aside class="aside">
      <div class="card"><h2 class="aside-title">${copy.tocTitle}</h2><div class="toc">${toc}</div></div>
    </aside>
    <article class="prose">${sections}</article>
  </div>
</section>
${faqSection(copy.faqTitle, '', copy.faqs)}
</main>`;
}

function enhanceAbout(html, copy, homeLabel, currentLabel) {
  if (!copy) return html;
  const main = renderAbout(copy, homeLabel, currentLabel);
  if (/<main\b[\s\S]*?<\/main>/i.test(html)) {
    return html.replace(/<main\b[\s\S]*?<\/main>/i, main);
  }
  return html.replace(/<\/body>/i, `${main}\n</body>`);
}

export function enhanceSeoContent(html, options = {}) {
  const { sourcePath = '', locale = { code: 'en' }, meta = {}, homeLabel = 'Home' } = options;
  const content = loadContent(locale.code);
  let next = String(html);

  if (sourcePath === 'map.html') next = enhanceMap(next, content.map);
  if (sourcePath === 'guides.html') next = enhanceGuides(next, content.guide);
  if (sourcePath.startsWith('characters/')) next = enhanceCharacter(next, content.character, meta);
  if (sourcePath === 'about.html') {
    next = enhanceAbout(next, content.about, homeLabel, meta.headline || '');
  }

  return next;
}
