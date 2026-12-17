#!/usr/bin/env node
/* Generate sitemap.xml from indexable canonical HTML pages. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const sitemapPath = path.join(root, 'sitemap.xml');
const TODAY = '2026-12-15';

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

  return { file, loc, alternates };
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
const clusterLocs = new Set();
for (const page of pages) {
  if (seen.has(page.loc)) throw new Error(`Duplicate canonical URL: ${page.loc}`);
  seen.add(page.loc);
  if (page.alternates.length) {
    clusterLocs.add(page.loc);
    for (const alt of page.alternates) clusterLocs.add(alt.href);
  }
}

const urlBlocks = pages.map((page) => {
  const lastmod = clusterLocs.has(page.loc)
    ? TODAY
    : (previousLastmod.get(page.loc) || TODAY);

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
