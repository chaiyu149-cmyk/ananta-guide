#!/usr/bin/env node
/* Generate sitemap.xml from indexable canonical HTML pages. */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { applyInternalLinksToSite } from './internal-links.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const sitemapPath = path.join(root, 'sitemap.xml');
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const internalLinkResult = applyInternalLinksToSite();
console.log(`internal links: enriched ${internalLinkResult.updated} page(s).`);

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
  return tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'))?.[1] || null;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeDate(value) {
  const match = String(value || '').match(/(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
}

function metaContent(html, key) {
  const patterns = [
    new RegExp(`<meta\\b[^>]+(?:name|property)=["']${key}["'][^>]+content=["']([^"']*)`, 'i'),
    new RegExp(`<meta\\b[^>]+content=["']([^"']*)["'][^>]+(?:name|property)=["']${key}["']`, 'i')
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) return match[1];
  }
  return null;
}

function extractJsonLdModifiedDates(html) {
  const dates = [];
  const blocks = html.matchAll(/<script\b[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);

  const visit = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    const modified = normalizeDate(node.dateModified);
    if (modified) dates.push(modified);
    for (const value of Object.values(node)) {
      if (value && typeof value === 'object') visit(value);
    }
  };

  for (const block of blocks) {
    try {
      visit(JSON.parse(block[1]));
    } catch {
      // Ignore malformed JSON-LD here; validation elsewhere reports structured data errors.
    }
  }
  return dates.sort().at(-1) || null;
}

function extractContentLastmod(html) {
  const metaDate = normalizeDate(
    metaContent(html, 'article:modified_time')
      || metaContent(html, 'dateModified')
      || metaContent(html, 'last-modified')
  );
  if (metaDate) return metaDate;

  const jsonLdDate = extractJsonLdModifiedDates(html);
  if (jsonLdDate) return jsonLdDate;

  const visibleDate = html.match(/(?:Last reviewed|Updated)\s*:?\s*(\d{4}-\d{2}-\d{2})/i)?.[1];
  return normalizeDate(visibleDate);
}

function gitLastmod(file) {
  try {
    const relativeFile = path.relative(root, file);
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', relativeFile], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
    return normalizeDate(date);
  } catch {
    return null;
  }
}

function parsePage(file) {
  const html = fs.readFileSync(file, 'utf8');
  const robots = html.match(/<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i)?.[1] || '';
  if (/\bnoindex\b/i.test(robots)) return null;

  const canonicalTag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0]
    || html.match(/<link\b[^>]*\bhref=["'][^"']+["'][^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
  const loc = canonicalTag ? attr(canonicalTag, 'href') : null;
  if (!loc || !/^https:\/\//.test(loc)) {
    throw new Error(`${path.relative(root, file)}: missing absolute canonical`);
  }

  const alternates = [];
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    if (!/\brel=["']alternate["']/i.test(tag) || !/\bhreflang=/i.test(tag)) continue;
    const hreflang = attr(tag, 'hreflang');
    const href = attr(tag, 'href');
    if (hreflang && href) alternates.push({ hreflang, href });
  }

  const lastmod = extractContentLastmod(html);
  return { file, loc, alternates, lastmod };
}

const previousLastmod = new Map();
if (fs.existsSync(sitemapPath)) {
  const oldXml = fs.readFileSync(sitemapPath, 'utf8');
  for (const block of oldXml.match(/<url>[\s\S]*?<\/url>/g) || []) {
    const loc = block.match(/<loc>([\s\S]*?)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/)?.[1]?.trim();
    if (loc && lastmod) previousLastmod.set(loc, lastmod);
  }
}

const pages = walkHtml(root)
  .map(parsePage)
  .filter(Boolean)
  .sort((a, b) => a.loc.localeCompare(b.loc));

const seen = new Set();
for (const page of pages) {
  if (seen.has(page.loc)) throw new Error(`Duplicate canonical URL: ${page.loc}`);
  seen.add(page.loc);
}

const urlBlocks = pages.map((page) => {
  const lastmod = page.lastmod
    || previousLastmod.get(page.loc)
    || gitLastmod(page.file)
    || BUILD_DATE;

  const links = page.alternates
    .map((alt) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}"/>`)
    .join('\n');

  return [
    '  <url>',
    `    <loc>${escapeXml(page.loc)}</loc>`,
    ...(links ? [links] : []),
    `    <lastmod>${lastmod}</lastmod>`,
    '  </url>'
  ].join('\n');
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlBlocks.join('\n')}\n</urlset>\n`;
fs.writeFileSync(sitemapPath, xml, 'utf8');

const clusteredUrls = pages.filter((page) => page.alternates.length).length;
console.log(`Wrote ${path.relative(root, sitemapPath)} with ${pages.length} URLs.`);
console.log(`${clusteredUrls} generated pages declare hreflang clusters; xhtml annotations included.`);
