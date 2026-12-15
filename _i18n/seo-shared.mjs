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

export function ensureAboutFooterLink(html, label = 'About this site', href = 'corrections-sources.html#about') {
  const aboutHrefPattern = /(?:\.\.\/)*corrections-sources\.html#about/i;
  if (new RegExp(`<a\\b[^>]*href=["']${aboutHrefPattern.source}["'][^>]*>`, 'i').test(html)) {
    return html;
  }

  const correctionsLink = new RegExp(
    `(<a\\b[^>]*href=["']((?:\\.\\./)*corrections-sources\\.html)(?:#[^"']*)?["'][^>]*>[\\s\\S]*?</a>)\\s*(?:<br\\s*/?>)?`,
    'i'
  );

  if (!correctionsLink.test(html)) return html;

  return html.replace(correctionsLink, (_match, anchor, correctionsPath) => {
    const aboutHref = `${correctionsPath}#about`;
    return `${anchor}<br><a href="${aboutHref}">${escapeHtml(label)}</a><br>`;
  });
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

const GA_CONSENT_STORAGE_KEY = 'ananta_ga_consent_v1';
const GA_CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
  'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES',
  'SE', 'IS', 'LI', 'NO', 'GB', 'CH'
];

const GA_CONSENT_COPY = {
  en: {
    title: 'Analytics preferences',
    body: 'We use Google Analytics 4 to understand which guides and tools are useful. Where analytics storage requires consent, it stays disabled until you accept. You can change this choice at any time.',
    accept: 'Accept analytics',
    decline: 'Decline',
    settings: 'Cookie settings',
    privacy: 'Privacy policy'
  },
  ja: {
    title: '分析設定',
    body: 'どのガイドやツールが役立つかを把握するため Google アナリティクス 4 を使用します。分析用ストレージに同意が必要な地域では、同意前は無効です。設定はいつでも変更できます。',
    accept: '分析を許可',
    decline: '拒否',
    settings: 'Cookie設定',
    privacy: 'プライバシーポリシー'
  },
  ko: {
    title: '분석 설정',
    body: '어떤 가이드와 도구가 유용한지 파악하기 위해 Google 애널리틱스 4를 사용합니다. 분석 저장소 동의가 필요한 지역에서는 동의 전까지 비활성화됩니다. 선택은 언제든 변경할 수 있습니다.',
    accept: '분석 허용',
    decline: '거부',
    settings: '쿠키 설정',
    privacy: '개인정보 처리방침'
  },
  de: {
    title: 'Analytics-Einstellungen',
    body: 'Wir verwenden Google Analytics 4, um zu verstehen, welche Anleitungen und Tools hilfreich sind. Wo Analytics-Speicher eine Einwilligung erfordert, bleibt diese bis zur Zustimmung deaktiviert. Du kannst deine Wahl jederzeit ändern.',
    accept: 'Analytics akzeptieren',
    decline: 'Ablehnen',
    settings: 'Cookie-Einstellungen',
    privacy: 'Datenschutzerklärung'
  },
  fr: {
    title: 'Préférences d’analyse',
    body: 'Nous utilisons Google Analytics 4 pour identifier les guides et outils utiles. Lorsque le stockage analytique nécessite un consentement, il reste désactivé jusqu’à votre accord. Vous pouvez modifier ce choix à tout moment.',
    accept: 'Accepter Analytics',
    decline: 'Refuser',
    settings: 'Paramètres des cookies',
    privacy: 'Politique de confidentialité'
  },
  es: {
    title: 'Preferencias de análisis',
    body: 'Usamos Google Analytics 4 para entender qué guías y herramientas son útiles. Cuando el almacenamiento analítico requiere consentimiento, permanece desactivado hasta que aceptes. Puedes cambiar esta elección en cualquier momento.',
    accept: 'Aceptar analítica',
    decline: 'Rechazar',
    settings: 'Configuración de cookies',
    privacy: 'Política de privacidad'
  },
  'pt-BR': {
    title: 'Preferências de análise',
    body: 'Usamos o Google Analytics 4 para entender quais guias e ferramentas são úteis. Quando o armazenamento analítico exige consentimento, ele permanece desativado até você aceitar. Você pode mudar esta escolha a qualquer momento.',
    accept: 'Aceitar analytics',
    decline: 'Recusar',
    settings: 'Configurações de cookies',
    privacy: 'Política de Privacidade'
  },
  'zh-Hant': {
    title: '分析偏好設定',
    body: '我們使用 Google Analytics 4 瞭解哪些攻略與工具對你有幫助。在分析儲存需要同意的地區，未取得同意前會保持停用。你可以隨時變更這項選擇。',
    accept: '同意分析',
    decline: '拒絕',
    settings: 'Cookie 設定',
    privacy: '隱私權政策'
  }
};

function gaLocaleCode(lang) {
  const value = String(lang || 'en').toLowerCase();
  if (value.startsWith('ja')) return 'ja';
  if (value.startsWith('ko')) return 'ko';
  if (value.startsWith('de')) return 'de';
  if (value.startsWith('fr')) return 'fr';
  if (value.startsWith('es')) return 'es';
  if (value.startsWith('pt')) return 'pt-BR';
  if (value.includes('hant') || value.startsWith('zh-tw') || value.startsWith('zh-hk')) return 'zh-Hant';
  return 'en';
}

export function googleAnalyticsSnippet(measurementId = GA_MEASUREMENT_ID) {
  if (!measurementId) return '';

  return `<script>
(function () {
  var productionHosts = ${JSON.stringify(GA_PRODUCTION_HOSTS)};
  if (productionHosts.indexOf(window.location.hostname) === -1) return;

  var measurementId = ${JSON.stringify(measurementId)};
  var storageKey = ${JSON.stringify(GA_CONSENT_STORAGE_KEY)};
  var consentRegions = ${JSON.stringify(GA_CONSENT_REGIONS)};
  var copyByLocale = ${JSON.stringify(GA_CONSENT_COPY)};
  var localeCode = ${gaLocaleCode.toString()}((document.documentElement && document.documentElement.lang) || 'en');
  var copy = copyByLocale[localeCode] || copyByLocale.en;
  var privacyDirs = { ja: '/ja', ko: '/ko', de: '/de', fr: '/fr', es: '/es', 'pt-BR': '/pt-br', 'zh-Hant': '/zh-hant' };

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };

  function consentState(granted) {
    return {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: granted ? 'granted' : 'denied'
    };
  }

  var storedChoice = null;
  try { storedChoice = window.localStorage.getItem(storageKey); } catch (error) {}

  if (storedChoice === 'granted' || storedChoice === 'denied') {
    window.gtag('consent', 'default', consentState(storedChoice === 'granted'));
  } else {
    window.gtag('consent', 'default', Object.assign({ region: consentRegions }, consentState(false)));
    window.gtag('consent', 'default', consentState(true));
  }

  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  var gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(gaScript);

  function privacyUrl() {
    return (privacyDirs[localeCode] || '') + '/privacy-policy';
  }

  function persistChoice(granted) {
    var value = granted ? 'granted' : 'denied';
    try { window.localStorage.setItem(storageKey, value); } catch (error) {}
    window.gtag('consent', 'update', consentState(granted));
  }

  function removeBanner() {
    var existing = document.getElementById('ananta-consent-banner');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
  }

  function addSettingsControl() {
    var host = document.querySelector('footer .fbot') || document.querySelector('footer');
    if (!host || document.getElementById('ananta-cookie-settings')) return;

    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'ananta-cookie-settings';
    button.className = 'ananta-consent-settings';
    button.textContent = copy.settings;
    button.addEventListener('click', openBanner);
    host.appendChild(button);
  }

  function openBanner() {
    removeBanner();

    var style = document.createElement('style');
    style.textContent = [
      '#ananta-consent-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:1000;max-width:520px;margin:0 auto;border:1px solid var(--glass-brd,rgba(150,170,255,.28));border-radius:16px;background:var(--surface-solid,#141630);color:var(--ink,#eef2ff);box-shadow:var(--shadow,0 24px 60px -28px rgba(0,0,0,.85));padding:18px}',
      '#ananta-consent-banner h2{font-family:"Oxanium",system-ui,sans-serif;font-size:16px;line-height:1.3;margin:0 0 8px}',
      '#ananta-consent-banner p{font-size:13px;line-height:1.65;color:var(--ink2,#c5cef2);margin:0 0 14px}',
      '#ananta-consent-banner a{color:var(--accent,#809fff);text-decoration:underline}',
      '#ananta-consent-banner .acb-actions{display:flex;gap:10px;flex-wrap:wrap}',
      '#ananta-consent-banner button{min-height:38px;padding:0 15px;border-radius:8px;font:700 13px/1 "Manrope",system-ui,sans-serif;cursor:pointer}',
      '#ananta-consent-banner .acb-accept{border:1px solid transparent;background:var(--accent,#4a7dff);color:var(--accent-ink,#fff)}',
      '#ananta-consent-banner .acb-decline{border:1px solid var(--line2,rgba(255,255,255,.12));background:var(--chip,rgba(255,255,255,.07));color:var(--ink,#eef2ff)}',
      '.ananta-consent-settings{border:0;background:none;color:var(--muted,#9ea9d0);font:600 12px/1.4 "Manrope",system-ui,sans-serif;text-decoration:underline;cursor:pointer;padding:4px}'
    ].join('');
    document.head.appendChild(style);

    var banner = document.createElement('section');
    banner.id = 'ananta-consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', copy.title);
    banner.innerHTML =
      '<h2></h2><p><span class="acb-body"></span> <a class="acb-privacy"></a></p>' +
      '<div class="acb-actions">' +
      '<button type="button" class="acb-accept" data-consent="granted"></button>' +
      '<button type="button" class="acb-decline" data-consent="denied"></button>' +
      '</div>';
    banner.querySelector('h2').textContent = copy.title;
    banner.querySelector('.acb-body').textContent = copy.body;
    banner.querySelector('.acb-privacy').textContent = copy.privacy;
    banner.querySelector('.acb-privacy').href = privacyUrl();
    banner.querySelector('.acb-accept').textContent = copy.accept;
    banner.querySelector('.acb-decline').textContent = copy.decline;
    banner.addEventListener('click', function (event) {
      var button = event.target.closest ? event.target.closest('[data-consent]') : null;
      if (!button || !banner.contains(button)) return;
      persistChoice(button.getAttribute('data-consent') === 'granted');
      removeBanner();
      addSettingsControl();
    });

    document.body.appendChild(banner);
  }

  function initConsentUi() {
    if (storedChoice === 'granted' || storedChoice === 'denied') {
      addSettingsControl();
    } else {
      openBanner();
    }
  }

  window.anantaOpenConsentSettings = openBanner;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initConsentUi);
  } else {
    initConsentUi();
  }
})();
</script>`;
}

export function injectGoogleAnalytics(html, measurementId = GA_MEASUREMENT_ID) {
  if (!measurementId) return html;
  if (/googletagmanager\.com\/gtag\/js\?id=/.test(html)) return html;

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
