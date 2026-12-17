#!/usr/bin/env node
/* Shared SEO/GEO post-processing for static ANANTA page builders. */

import fs from 'node:fs';
import path from 'node:path';

export const SITE_BRAND = 'ANANTA Guide Hub';
export const SITE_URL = 'https://anantacompass.com';
export const SITE_LOGO = `${SITE_URL}/assets/logo.png`;
export const GA_MEASUREMENT_ID = 'G-T3FESSK91Y';

const GA_PRODUCTION_HOSTS = ['anantacompass.com', 'www.anantacompass.com'];

export function cleanPagePathname(pathname) {
  let next = String(pathname || '');
  const wasIndex = /(^|\/)index\.html?$/i.test(next);
  next = next.replace(/(^|\/)index\.html?$/i, '$1');
  next = next.replace(/\.html?$/i, '');
  if (wasIndex && next === '') next = './';
  return next;
}

function splitUrlSuffix(value) {
  const match = String(value).match(/^([^?#]*)([?#][\s\S]*)?$/);
  return { pathname: match?.[1] || '', suffix: match?.[2] || '' };
}

export function cleanRelativePageUrl(value) {
  const raw = String(value || '');
  if (
    !raw ||
    /^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(raw) ||
    !/\.html?(?:[?#]|$)/i.test(raw)
  ) {
    return raw;
  }
  const { pathname, suffix } = splitUrlSuffix(raw);
  return `${cleanPagePathname(pathname)}${suffix}`;
}

export function cleanAbsolutePageUrl(value) {
  try {
    const url = new URL(String(value));
    if (url.origin === SITE_URL) url.pathname = cleanPagePathname(url.pathname);
    return url.toString();
  } catch {
    return value;
  }
}

export function cleanInternalPageLinks(html) {
  return String(html).replace(
    /\b(href|action)=(["'])([^"']*)\2/gi,
    (match, attribute, quote, url) => {
      const next = cleanRelativePageUrl(url);
      return next === url ? match : `${attribute}=${quote}${next}${quote}`;
    }
  );
}

function cleanStructuredDataUrls(value) {
  if (typeof value === 'string') {
    if (value.startsWith(SITE_URL) && /\.html?(?:[?#]|$)/i.test(value)) {
      return cleanAbsolutePageUrl(value);
    }
    return value;
  }
  if (Array.isArray(value)) return value.map(cleanStructuredDataUrls);
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      value[key] = cleanStructuredDataUrls(child);
    }
  }
  return value;
}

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

function hasExactBrand(value) {
  return new RegExp(escapeRegExp(SITE_BRAND), 'i').test(String(value || ''));
}

/**
 * Keep the visible page title while ensuring the exact site brand appears.
 * Existing translated suffixes are intentionally retained: removing them would
 * also remove useful page-type keywords such as “Character Profile”.
 */
export function withBrandSuffix(value) {
  let title = String(value || '').trim();
  if (!title) return title;

  const separator = String.raw`\s*(?:—|–|\||-)\s*`;
  const localizedBrandSegment = String.raw`ANANTA(?!\s+Guide\s+Hub\b)[^—–|]*?`;

  // Rebuilds after an earlier pass produced:
  // “Name — Localized ANANTA page type — ANANTA Guide Hub”.
  const redundantBeforeExactTail = new RegExp(
    `${separator}${localizedBrandSegment}(?=${separator}${escapeRegExp(SITE_BRAND)}\\s*$)`,
    'i'
  );
  title = title.replace(redundantBeforeExactTail, '');

  if (hasExactBrand(title)) return title;

  const redundantTail = new RegExp(`${separator}${localizedBrandSegment}$`, 'i');
  title = title.replace(redundantTail, '');

  return `${title} — ${SITE_BRAND}`;
}

export function normalizeBrandTitleTags(html) {
  let next = html.replace(/(<title>)([\s\S]*?)(<\/title>)/i, (match, open, title, close) => {
    return `${open}${withBrandSuffix(title)}${close}`;
  });

  next = next.replace(
    /(<meta\b[^>]*\bproperty=["']og:title["'][^>]*\bcontent=["'])([^"']*)(["'][^>]*>)/gi,
    (match, open, content, close) => `${open}${withBrandSuffix(content)}${close}`
  );

  // Some templates put content before property.
  next = next.replace(
    /(<meta\b[^>]*\bcontent=["'])([^"']*)(["'][^>]*\bproperty=["']og:title["'][^>]*>)/gi,
    (match, open, content, close) => `${open}${withBrandSuffix(content)}${close}`
  );

  return next;
}

export function ensureMetaTag(html, attribute, key, content) {
  const value = escapeHtml(content);
  const selector = new RegExp(
    `<meta\\b[^>]*\\b${escapeRegExp(attribute)}=["']${escapeRegExp(key)}["'][^>]*>`,
    'i'
  );
  const tag = `<meta ${attribute}="${key}" content="${value}">`;

  if (selector.test(html)) {
    return html.replace(selector, (existing) => {
      if (/\bcontent=["'][^"']*["']/i.test(existing)) {
        return existing.replace(/\bcontent=["'][^"']*["']/i, `content="${value}"`);
      }
      return existing.replace(/^<meta/i, `<meta content="${value}"`);
    });
  }

  if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `  ${tag}\n</head>`);
  return `${tag}\n${html}`;
}

export function ensureOgSiteName(html) {
  return ensureMetaTag(html, 'property', 'og:site_name', SITE_BRAND);
}

export function ensureAboutFooterLink(html, label = 'About this site') {
  let next = String(html);

  // Migrate legacy same-page anchors wherever they appear in body copy.
  next = next.replace(
    /<a\b[^>]*href=["']((?:\.\.\/)*)corrections-sources\.html#about["'][^>]*>[\s\S]*?<\/a>/gi,
    (_match, prefix) => `<a href="${prefix}about.html">${escapeHtml(label)}</a>`
  );

  const footerMatch = next.match(/<footer\b[\s\S]*?<\/footer>/i);
  if (!footerMatch) return next;

  const originalFooter = footerMatch[0];
  const aboutHrefPattern = /(?:\.\.\/)*about\.html/i;
  if (new RegExp(`<a\\b[^>]*href=["']${aboutHrefPattern.source}["'][^>]*>`, 'i').test(originalFooter)) {
    return next;
  }

  let footer = originalFooter;
  const correctionsPattern = /(<a\b[^>]*href=["']((?:\.\.\/)*corrections-sources\.html)(?:#[^"']*)?["'][^>]*>[\s\S]*?<\/a>)/i;
  const contactPattern = /(<a\b[^>]*href=["']((?:\.\.\/)*contact\.html)["'][^>]*>[\s\S]*?<\/a>)/i;
  const correctionsMatch = footer.match(correctionsPattern);
  const contactMatch = footer.match(contactPattern);
  const reference = correctionsMatch || contactMatch;

  if (!reference) return next;

  const prefix = reference[2].includes('corrections-sources')
    ? reference[2].replace(/corrections-sources\.html$/i, '')
    : reference[2].replace(/contact\.html$/i, '');
  const aboutAnchor = `<a href="${prefix}about.html">${escapeHtml(label)}</a>`;

  if (correctionsMatch) {
    footer = footer.replace(correctionsPattern, `$1<br>${aboutAnchor}`);
  } else {
    footer = footer.replace(contactPattern, `${aboutAnchor}<br>$1`);
  }

  return next.replace(originalFooter, () => footer);
}

function anchorListFromBlock(block, listClass = '') {
  const anchors = [...String(block).matchAll(/<a\b[\s\S]*?<\/a>/gi)].map((match) => match[0]);
  if (anchors.length < 2) return block;
  const classAttr = listClass ? ` class="${listClass}"` : '';
  return `<ul${classAttr}>${anchors.map((anchor) => `<li>${anchor}</li>`).join('')}</ul>`;
}

export function normalizeSemanticHtml(html) {
  let next = String(html);

  // Footer navigation groups are lists rather than link sequences separated by <br>.
  next = next.replace(/<footer\b[\s\S]*?<\/footer>/gi, (footer) => {
    let normalized = footer.replace(/<h4\b[^>]*>([\s\S]*?)<\/h4>/gi, '<h2 class="f-title">$1</h2>');
    normalized = normalized.replace(
      /<p>\s*(<a\b[\s\S]*?<\/a>(?:\s*<br\s*\/?>\s*<a\b[\s\S]*?<\/a>)+)\s*<\/p>/gi,
      (_match, block) => anchorListFromBlock(block, 'footer-link-list')
    );
    return normalized;
  });

  // Table-of-contents link groups are also navigation lists.
  next = next.replace(
    /<div\b([^>]*\bclass="[^"]*\btoc\b[^"]*"[^>]*)>([\s\S]*?)<\/div>/gi,
    (match, attributes, block) => {
      if (!/<a\b/i.test(block)) return match;
      return `<ul${attributes}>${[...block.matchAll(/<a\b[\s\S]*?<\/a>/gi)]
        .map((anchor) => `<li>${anchor[0]}</li>`)
        .join('')}</ul>`;
    }
  );

  // Sidebar card titles are separate navigation/complementary landmarks.
  next = next.replace(/<aside\b[^>]*>[\s\S]*?<\/aside>/gi, (aside) =>
    aside.replace(/<h4\b[^>]*>([\s\S]*?)<\/h4>/gi, '<h2 class="aside-title">$1</h2>')
  );

  // The answer-first callout can be the first content heading after h1.
  next = next.replace(/<div\b[^>]*class="[^"]*\bqbox\b[^"]*"[^>]*>[\s\S]*?<\/div>/gi, (box) =>
    box.replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi, '<h2 class="q-title">$1</h2>')
  );

  // News index rows are top-level entries when the page has no section h2.
  next = next.replace(/<a\b[^>]*class="[^"]*\bnews-row\b[^"]*"[^>]*>[\s\S]*?<\/a>/gi, (row) =>
    row.replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi, '<h2 class="news-title">$1</h2>')
  );

  // Character profile key/value rows are a description list.
  next = next.replace(
    /<div class="meta">((?:\s*<div class="statline">[\s\S]*?<\/div>\s*)+)<\/div>/gi,
    (_match, rows) => {
      const terms = rows.replace(
        /<div class="statline">\s*<span>([\s\S]*?)<\/span>\s*<span>([\s\S]*?)<\/span>\s*<\/div>/gi,
        '<div class="statline"><dt>$1</dt><dd>$2</dd></div>'
      );
      return `<dl class="meta">${terms}</dl>`;
    }
  );

  return next;
}

export function strengthenStructuredData(nodes) {
  if (!Array.isArray(nodes)) return nodes;

  let organization = nodes.find((node) => node && node['@type'] === 'Organization');
  if (!organization) {
    organization = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_BRAND,
      url: SITE_URL,
      logo: SITE_LOGO
    };
    nodes.push(organization);
  } else {
    organization.name = SITE_BRAND;
    organization.url = SITE_URL;
    organization.logo ||= SITE_LOGO;
  }

  for (const node of nodes) {
    if (!node || typeof node !== 'object') continue;

    if (node['@type'] === 'WebSite') {
      node.name = SITE_BRAND;
      node.url ||= SITE_URL;
      if (!node.publisher || typeof node.publisher !== 'object') {
        node.publisher = { '@type': 'Organization', name: SITE_BRAND, url: SITE_URL };
      } else {
        node.publisher.name = SITE_BRAND;
      }
    }

    const articleTypes = new Set(['Article', 'NewsArticle', 'BlogPosting', 'ReportageNewsArticle']);
    if (articleTypes.has(node['@type'])) {
      if (!node.publisher || typeof node.publisher !== 'object') {
        node.publisher = { '@type': 'Organization', name: SITE_BRAND, url: SITE_URL, logo: SITE_LOGO };
      } else {
        node.publisher.name = SITE_BRAND;
      }
      if (!node.author) {
        node.author = { '@type': 'Organization', name: SITE_BRAND, url: SITE_URL };
      }
    }
  }

  return cleanStructuredDataUrls(nodes);
}

function inferRemoteImageDimensions(src) {
  const youtube = src.match(/^https?:\/\/i\.ytimg\.com\/vi\/[^/]+\/([^/?#]+)/i);
  if (youtube) {
    const variant = youtube[1].toLowerCase();
    const known = {
      'maxresdefault.jpg': { width: 1280, height: 720 },
      'sddefault.jpg': { width: 640, height: 480 },
      'hqdefault.jpg': { width: 480, height: 360 },
      'mqdefault.jpg': { width: 320, height: 180 },
      'default.jpg': { width: 120, height: 90 }
    };
    if (known[variant]) return known[variant];
  }
  return null;
}

function readImageDimensions(file) {
  let buffer;
  try {
    buffer = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (buffer.length < 30) return null;

  // PNG: 8-byte signature, IHDR width/height are big-endian uint32 at 16/20.
  if (
    buffer.length >= 24 &&
    buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47
  ) {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }

  // GIF.
  if (buffer.toString('ascii', 0, 6) === 'GIF87a' || buffer.toString('ascii', 0, 6) === 'GIF89a') {
    return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
  }

  // WebP containers.
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
    const format = buffer.toString('ascii', 12, 16);
    if (format === 'VP8X' && buffer.length >= 30) {
      return {
        width: 1 + buffer.readUIntLE(24, 3),
        height: 1 + buffer.readUIntLE(27, 3)
      };
    }
    if (format === 'VP8 ' && buffer.length >= 30) {
      return {
        width: buffer.readUInt16LE(26) & 0x3fff,
        height: buffer.readUInt16LE(28) & 0x3fff
      };
    }
    if (format === 'VP8L' && buffer.length >= 25 && buffer[20] === 0x2f) {
      const width = 1 + (buffer[21] | ((buffer[22] & 0x3f) << 8));
      const height = 1 + (((buffer[22] >> 6) & 0x03) | (buffer[23] << 2) | ((buffer[24] & 0x0f) << 10));
      return { width, height };
    }
  }

  // JPEG: scan marker segments for a start-of-frame marker.
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      if (marker === 0xd9) break;
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        offset += 2;
        continue;
      }
      const segmentLength = buffer.readUInt16BE(offset + 2);
      if (segmentLength < 2 || offset + 2 + segmentLength > buffer.length) break;
      const isStartOfFrame = marker >= 0xc0 && marker <= 0xcf &&
        ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isStartOfFrame) {
        return {
          height: buffer.readUInt16BE(offset + 5),
          width: buffer.readUInt16BE(offset + 7)
        };
      }
      offset += 2 + segmentLength;
    }
  }

  return null;
}

export function injectImageDimensions(html, htmlDirectory) {
  let sized = 0;
  const missing = [];

  const next = html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\b(?:width|height)\s*=/i.test(tag)) return tag;

    const srcMatch = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    if (!srcMatch) return tag;

    const rawSrc = srcMatch[1].trim();
    if (!rawSrc || /^data:/i.test(rawSrc)) return tag;

    const isRemote = /^(?:https?:|\/\/)/i.test(rawSrc);
    const src = rawSrc.split(/[?#]/, 1)[0];
    const dimensions = isRemote
      ? inferRemoteImageDimensions(src)
      : readImageDimensions(path.resolve(htmlDirectory, decodeURIComponent(src)));

    if (!dimensions || !dimensions.width || !dimensions.height) {
      missing.push(src);
      return tag;
    }

    sized += 1;
    return tag.replace(
      /^<img/i,
      `<img width="${dimensions.width}" height="${dimensions.height}"`
    );
  });

  return { html: next, sized, missing };
}

export function normalizeCopyrightBrand(html) {
  return html.replace(/(©\s*\d{4}\s*)ANANTA[^<]*/gi, `$1${SITE_BRAND}`);
}

export function googleAnalyticsSnippet(measurementId = GA_MEASUREMENT_ID) {
  if (!measurementId) return '';

  return `<script>
(function () {
  var productionHosts = ${JSON.stringify(GA_PRODUCTION_HOSTS)};
  if (productionHosts.indexOf(window.location.hostname) === -1) return;

  var measurementId = ${JSON.stringify(measurementId)};
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId);
})();
</script>`;
}

export function injectGoogleAnalytics(html, measurementId = GA_MEASUREMENT_ID) {
  if (!measurementId || /googletagmanager\.com\/gtag\/js/.test(html)) return html;

  const snippet = googleAnalyticsSnippet(measurementId);
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, `  ${snippet}\n</head>`);
  }
  return `${snippet}\n${html}`;
}

export function applySeoHead(html, canonicalUrl = '') {
  let next = normalizeCopyrightBrand(ensureOgSiteName(normalizeBrandTitleTags(html)));
  if (canonicalUrl) next = ensureMetaTag(next, 'property', 'og:url', canonicalUrl);
  next = injectGoogleAnalytics(next);
  return next;
}
