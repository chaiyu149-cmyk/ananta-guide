#!/usr/bin/env node
/* Launch-window content refresh for existing guide templates. */

import { LAUNCH_LOCALIZED_COPY } from './launch-locales/index.mjs';

const LAST_VERIFIED = '17 December 2026';

function insertBeforeMain(html, section) {
  if (/data-launch-refresh=/.test(html)) return html;
  return html.replace(/<\/main>/i, `\n${section}\n</main>`);
}

function insertBeforeFaqOrMain(html, section) {
  if (/id="verification-policy"/.test(html)) return html;
  if (/<section\b[^>]*id="faq-preview"/i.test(html)) {
    return html.replace(/<section\b[^>]*id="faq-preview"/i, `${section}\n$&`);
  }
  return insertBeforeMain(html, section);
}

function refreshVisibleDate(html) {
  return html
    .replace(/Updated 13 Dec 2026/g, 'Updated 17 Dec 2026')
    .replace(/Last updated 13 December 2026\./g, `Last updated ${LAST_VERIFIED}.`);
}

function faqSection(title, subtitle, items) {
  return `<section id="faq-preview" class="catblock seo-faq" data-launch-refresh="faq">
  <div class="wrap">
    <div class="sec-head rv"><div><h2>${title}</h2><p>${subtitle}</p></div></div>
    <div class="answers">
      ${items.map((item) => `<div class="ans rv"><h3>${item.q}</h3><p>${item.a}</p></div>`).join('')}
    </div>
  </div>
</section>`;
}

function sourceLinks(links) {
  return `<p class="launch-sources"><strong>Primary references:</strong> ${links
    .map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`)
    .join(' · ')}</p>`;
}

function releaseRefresh() {
  const timeRows = [
    ['Los Angeles', 'Thu 14 Jan, 6:00 PM PST'],
    ['New York', 'Thu 14 Jan, 9:00 PM EST'],
    ['London', 'Fri 15 Jan, 2:00 AM GMT'],
    ['Berlin / Paris', 'Fri 15 Jan, 3:00 AM CET'],
    ['Beijing', 'Fri 15 Jan, 10:00 AM CST'],
    ['Tokyo / Seoul', 'Fri 15 Jan, 11:00 AM JST/KST'],
    ['Sydney', 'Fri 15 Jan, 1:00 PM AEDT']
  ];

  return `
<section class="catblock launch-refresh" data-launch-refresh="release-time">
  <div class="wrap">
    <div class="prose">
      <h2 id="launch-time">Release time, preload and download-size status</h2>
      <div class="note warn"><span class="ntitle">Store time is not necessarily server unlock time</span>The PlayStation Store page checked on 17 December 2026 displayed 15 January 2027 at 02:00 UTC. Other storefronts and regional pages can show a different local default, and NetEase had not published a final server-open schedule. Treat the table below as a conversion of the current PlayStation listing, not a guaranteed unlock announcement.</div>
      <div class="tblwrap">
        <table class="dt">
          <thead><tr><th>Time zone</th><th>Current 02:00 UTC conversion</th></tr></thead>
          <tbody>${timeRows.map(([zone, time]) => `<tr><td><strong>${zone}</strong></td><td>${time}</td></tr>`).join('')}</tbody>
        </table>
      </div>

      <h3 id="preload">Preload and install size</h3>
      <div class="tblwrap">
        <table class="dt">
          <thead><tr><th>Platform</th><th>Preload status</th><th>Download / storage information</th></tr></thead>
          <tbody>
            <tr><td><strong>Steam / official PC launcher</strong></td><td>No official preload date found in the checked Steam listing.</td><td>Steam still showed TBD processor and graphics fields. Third-party/TapTap reference material lists 40 GB minimum and 100 GB recommended storage; leave extra room for day-one patches.</td></tr>
            <tr><td><strong>PS5</strong></td><td>Preload timing had not been announced in the checked PlayStation page.</td><td>The base game is free; the paid supply pack is optional. The page lists PS5 Pro enhancement and online play required, but not the final install size.</td></tr>
            <tr><td><strong>iPhone / iPad</strong></td><td>App Store pre-order availability can vary by region.</td><td>The store package is roughly 1.3–1.4 GB before additional in-game assets or patches; it is not the final complete PC-scale install size.</td></tr>
            <tr><td><strong>Android</strong></td><td>Pre-registration was available in supported regions; preload timing was not confirmed.</td><td>Final device, Android version and download-size requirements remain to be published.</td></tr>
          </tbody>
        </table>
      </div>
      <p>For hardware planning, use the separate <a href="pc-requirements.html">PC requirements and settings guide</a>. For account and progress questions, check the <a href="crossplay-cross-save.html">cross-save tracker</a>; launch rewards are tracked on the <a href="../codes.html">codes page</a>.</p>
      ${sourceLinks([
        ['PlayStation Store listing', 'https://www.playstation.com/zh-hans-cn/games/ananta/'],
        ['Steam page', 'https://store.steampowered.com/app/4814120/ANANTA/'],
        ['Official ANANTA site', 'https://www.anantagame.com/']
      ])}
    </div>
  </div>
</section>
${faqSection('Release-time FAQ', 'Answers separated from store-default timestamps and unofficial predictions.', [
  {
    q: 'What time does ANANTA unlock?',
    a: 'The checked PlayStation Store page displayed 02:00 UTC on 15 January 2027, but the final server-open time had not been separately confirmed. Steam and mobile stores may display a different regional date before launch.'
  },
  {
    q: 'When does preload start?',
    a: 'No official preload date had been announced in the sources checked for this update. Predictions based on other NetEase launches are estimates, not ANANTA-specific confirmation.'
  },
  {
    q: 'How large is the download?',
    a: 'Final PC, PS5 and Android sizes were not confirmed. The iOS store package is only the initial application size, while the PC reference table lists 40 GB to 100 GB of storage headroom and day-one patches may increase the requirement.'
  },
  {
    q: 'Is 15 January a global simultaneous launch?',
    a: 'Official materials describe a global 15 January launch across PC, PS5, iOS and Android, but local store dates can appear as 14 January in western time zones because of the unlock hour.'
  },
  {
    q: 'Do I need to buy the PS5 supply pack to play?',
    a: 'No. The base game is free to download. The listed supply pack and other in-game purchases are optional and should not be treated as access to the game.'
  }
])}`;
}

function pcRefresh() {
  return `
<section class="catblock launch-refresh" data-launch-refresh="pc-launch-checklist">
  <div class="wrap">
    <div class="prose">
      <h2 id="launch-week-check">Launch-week compatibility checklist</h2>
      <p>The existing specification table is a reference point, not a final benchmark. Use the following status matrix before upgrading hardware or claiming Steam Deck support.</p>
      <div class="tblwrap">
        <table class="dt">
          <thead><tr><th>Question</th><th>Status on 17 December 2026</th><th>What to verify at launch</th></tr></thead>
          <tbody>
            <tr><td><strong>Final Steam PC specs</strong></td><td>Steam listed Windows 10/11 64-bit but still showed processor and graphics fields as TBD.</td><td>The launch-day Steam system-requirements block, driver notes and actual patch size.</td></tr>
            <tr><td><strong>TapTap/test specs</strong></td><td>Reference listings circulated a GTX 1060/16 GB/40 GB minimum and RTX 3080/32 GB/100 GB recommended configuration.</td><td>Whether the final global client matches those targets and whether SSD storage is explicitly required.</td></tr>
            <tr><td><strong>DLSS and ray tracing</strong></td><td>Official Gamescom material named DLSS 4.5 features and a ray-traced presentation.</td><td>The exact DLSS model list, frame-generation multipliers and whether dynamic multi frame generation is available without an NVIDIA App override.</td></tr>
            <tr><td><strong>Controllers</strong></td><td>Steam listed partial controller support, including Xbox controllers and USB DualShock/DualSense support.</td><td>Wireless support, button prompts, vibration, adaptive triggers and mobile controller compatibility.</td></tr>
            <tr><td><strong>Steam Deck / Linux</strong></td><td>No Steam Deck compatibility rating or native Linux version was confirmed.</td><td>Proton compatibility, anti-cheat behavior, storage space and Valve’s Verified/Playable rating.</td></tr>
          </tbody>
        </table>
      </div>
      <p>For unlock and preload planning, return to the <a href="release-date-platforms.html">release-time tracker</a>. Account transfer uncertainty is covered in the <a href="crossplay-cross-save.html">cross-save guide</a>.</p>
      ${sourceLinks([
        ['Steam page', 'https://store.steampowered.com/app/4814120/ANANTA/'],
        ['NVIDIA DLSS 4.5 announcement', 'https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/']
      ])}
    </div>
  </div>
</section>
${faqSection('PC requirements FAQ', 'Short answers to the hardware questions most likely to drive launch-week searches.', [
  {
    q: 'Are the listed ANANTA PC requirements final?',
    a: 'No. The Steam fields were still incomplete, while the TapTap/test-era figures should be treated as reference targets. Final launch patches, drivers and asset quality options can change real performance.'
  },
  {
    q: 'Is an SSD required?',
    a: 'The reference listing summarized on this page did not explicitly state SSD or HDD. An SSD is still a practical choice for a dense streamed city, but “SSD required” should wait for final official wording.'
  },
  {
    q: 'Can a GTX 1060 use DLSS 4.5?',
    a: 'NVIDIA describes DLSS Super Resolution as an RTX feature, so a GTX 1060 should not be expected to provide DLSS upscaling. Frame-generation features have additional hardware and implementation requirements.'
  },
  {
    q: 'Will ANANTA be playable on Steam Deck?',
    a: 'Steam Deck support had not been officially rated. Check Valve’s compatibility label, Proton behavior and anti-cheat status near launch rather than assuming Windows support means Verified status.'
  },
  {
    q: 'What settings should I change first?',
    a: 'After launch, establish a stable baseline, then test upscaling, shadow quality, crowd density, draw distance, reflections and frame generation one at a time. No reliable FPS benchmark exists before the final client and driver tests.'
  }
])}`;
}

function crossplayRefresh() {
  return `
<section class="catblock launch-refresh" data-launch-refresh="evidence-matrix">
  <div class="wrap">
    <div class="prose">
      <h2 id="evidence">Evidence matrix before launch</h2>
      <div class="tblwrap">
        <table class="dt">
          <thead><tr><th>Feature</th><th>Current evidence</th><th>What would actually confirm it</th></tr></thead>
          <tbody>
            <tr><td><strong>Cross-save / cross-progression</strong></td><td>No clear publisher statement had established that PC, PS5, iOS and Android share one save and collection.</td><td>An official account-linking FAQ, launch login flow, platform transfer page or first-party store announcement.</td></tr>
            <tr><td><strong>Cross-platform multiplayer</strong></td><td>The Steam listing included a Cross-Platform Multiplayer feature label, but it did not specify platform combinations, modes or whether multiplayer is available at launch.</td><td>In-game matchmaking options, official multiplayer documentation or a platform feature comparison.</td></tr>
            <tr><td><strong>PS5 account linking</strong></td><td>PSN account and entitlement rules can differ from PC and mobile, but no ANANTA-specific linking process had been published.</td><td>A NetEase account-linking guide explaining PSN connection, unlinking, regions and save ownership.</td></tr>
            <tr><td><strong>Purchased items and currency</strong></td><td>Platform store terms may separate console wallet purchases from PC/mobile purchases; cross-store entitlement sharing was not confirmed.</td><td>Official purchase-sharing, refund and platform-entitlement terms.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="note warn"><span class="ntitle">Do not confuse a store tag with save transfer</span>A Steam multiplayer category can indicate online functionality without proving that your story progress, characters, cosmetics or paid currency move between devices.</div>
      <p>Check the <a href="release-date-platforms.html">release tracker</a> before choosing a launch platform and the <a href="../codes.html">codes page</a> for rewards that may be platform- or region-limited.</p>
      ${sourceLinks([
        ['Steam page', 'https://store.steampowered.com/app/4814120/ANANTA/'],
        ['PlayStation Store listing', 'https://www.playstation.com/zh-hans-cn/games/ananta/']
      ])}
    </div>
  </div>
</section>
${faqSection('Cross-save and crossplay FAQ', 'The account questions that remain unresolved before launch.', [
  {
    q: 'Is ANANTA cross-save confirmed?',
    a: 'Not by a clear official statement reviewed for this update. Do not assume that PC, PS5 and mobile progress will sync until the account-linking system is documented or visible in the launch client.'
  },
  {
    q: 'Does the Steam Cross-Platform Multiplayer tag mean cross-save?',
    a: 'No. It concerns multiplayer functionality and does not establish shared saves, character collections, purchases or account progression.'
  },
  {
    q: 'Can PS5 progress move to PC or mobile?',
    a: 'This remains unconfirmed. Console account systems and platform purchase rules can impose separate linking or entitlement restrictions.'
  },
  {
    q: 'What should I do before cross-save is announced?',
    a: 'Use a long-term email account, avoid creating multiple regional accounts by accident, and choose the platform where you can play consistently. Be cautious with platform-specific paid currency until purchase sharing is clear.'
  }
])}`;
}

function codesVerification() {
  return `
<section class="catblock launch-refresh" id="verification-policy" data-launch-refresh="codes-policy">
  <div class="wrap">
    <div class="prose">
      <h2>Launch verification policy</h2>
      <div class="note warn"><span class="ntitle">No in-game redemption test before launch</span>As of ${LAST_VERIFIED}, the redemption client was not available in the public launch build. Codes reported on third-party channels cannot be marked confirmed merely because a page lists a reward. Entries above should be treated as report-tracking data until an official post or a successful in-game redemption is available.</div>
      <p>At launch, a code moves to <strong>Verified</strong> only when it can be redeemed through the live game or is published by an official ANANTA channel. Expired, region-limited, already-used and platform-limited attempts remain common, so failed redemption does not always mean the code was fabricated.</p>
      <p>For release timing and preload updates, see the <a href="guides/release-date-platforms.html">release tracker</a>. Pre-registration route safety is covered in the <a href="guides/pre-registration.html">pre-registration guide</a>.</p>
    </div>
  </div>
</section>`;
}

const LOCALE_DATES = {
  ja: '2026年12月17日',
  ko: '2026년 12월 17일',
  de: '17. Dez. 2026',
  fr: '17 déc. 2026',
  es: '17 dic. 2026',
  'pt-BR': '17 de dez. de 2026',
  'zh-Hant': '2026年12月17日'
};

function replaceLocalizedDates(html, localeCode) {
  const replacement = LOCALE_DATES[localeCode];
  if (!replacement) return html;
  const patterns = [
    /13\s+Dec(?:ember)?\s+2026/gi,
    /2026\s*年\s*12\s*月\s*13\s*日/g,
    /2026\s*년\s*12\s*월\s*13\s*일/g,
    /13\.\s*Dezember\s*2026/g,
    /13\s+décembre\s+2026/gi,
    /13\s+de\s+diciembre\s+de\s+2026/gi,
    /13\s+de\s+dezembro\s+de\s+2026/gi
  ];
  return patterns.reduce((next, pattern) => next.replace(pattern, replacement), html);
}

function setLocalizedMeta(html, meta, seo) {
  if (!seo) return html;
  const metaMap = {
    description: { attr: 'name', key: 'description' },
    ogTitle: { attr: 'property', key: 'og:title' },
    ogDescription: { attr: 'property', key: 'og:description' }
  };

  let next = html;
  if (seo.title) {
    meta.title = seo.title;
    next = next.replace(/<title>[\s\S]*?<\/title>/, `<title>${seo.title}</title>`);
  }
  for (const [field, selector] of Object.entries(metaMap)) {
    if (!seo[field]) continue;
    meta[field] = seo[field];
    const re = new RegExp(`(<meta\\b[^>]*${selector.attr}="${selector.key}"[^>]*content=")[^"]*(")`, 'i');
    next = next.replace(re, `$1${seo[field]}$2`);
  }
  return next;
}

function appendTocLinksAfterHref(html, href, links) {
  if (links.some((link) => html.includes(`href="#${link.id}"`))) return html;
  const re = new RegExp(`(<li[^>]*>\\s*<a[^>]*href="${href}"[\\s\\S]*?</a>\\s*</li>)`, 'i');
  const addition = links.map((link) => `<li><a href="#${link.id}">${link.label}</a></li>`).join('');
  return html.replace(re, `$1${addition}`);
}

function insertCodesTocLink(html, label) {
  if (html.includes('href="#verification-policy"')) return html;
  const link = `<a href="#verification-policy">${label}</a>`;
  return html.replace(/(<a\b[^>]*href="#faq-preview"[\s\S]*?<\/a>)/i, `${link}$1`);
}

function updateWuxiandaRow(html, status, note) {
  const codeIndex = html.indexOf('WUXIANDA');
  if (codeIndex < 0) return html;
  const rowStart = html.lastIndexOf('<tr', codeIndex);
  const rowEnd = html.indexOf('</tr>', codeIndex);
  if (rowStart < 0 || rowEnd < 0) return html;

  let row = html.slice(rowStart, rowEnd);
  row = row.replace(
    /(<span class="chip2 )hi(">)[\s\S]*?(<\/span>)/,
    `$1warn$2${status}$3`
  );
  const lastTdStart = row.lastIndexOf('<td');
  const lastTdEnd = row.lastIndexOf('</td>');
  if (lastTdStart >= 0 && lastTdEnd > lastTdStart) {
    row = `${row.slice(0, lastTdStart)}<td>${note}</td>${row.slice(lastTdEnd + 5)}`;
  }
  return html.slice(0, rowStart) + row + html.slice(rowEnd);
}

function replaceFirstParagraphAfterHeading(html, headingId, paragraph) {
  const heading = html.search(new RegExp(`<h2[^>]*id="${headingId}"`, 'i'));
  if (heading < 0) return html;
  const start = html.indexOf('<p', heading);
  const end = html.indexOf('</p>', start);
  if (start < 0 || end < 0) return html;
  return html.slice(0, start) + `<p>${paragraph}</p>` + html.slice(end + 4);
}

function replaceLastWatchListItem(html, itemHtml) {
  const heading = html.search(/<h2[^>]*id="watch"/i);
  if (heading < 0) return html;
  const listStart = html.indexOf('<ol', heading);
  const listEnd = html.indexOf('</ol>', listStart);
  if (listStart < 0 || listEnd < 0) return html;
  const lastItemStart = html.lastIndexOf('<li', listEnd);
  const lastItemEnd = html.indexOf('</li>', lastItemStart);
  if (lastItemStart < 0 || lastItemEnd < 0 || lastItemStart < listStart) return html;
  return html.slice(0, lastItemStart) + `<li>${itemHtml}</li>` + html.slice(lastItemEnd + 5);
}

const LAUNCH_TARGET_PATHS = new Set([
  'guides/release-date-platforms.html',
  'guides/pc-requirements.html',
  'guides/crossplay-cross-save.html',
  'codes.html'
]);

function localizedRefresh(html, options) {
  const { sourcePath, locale, meta, copy } = options;
  if (!copy || !LAUNCH_TARGET_PATHS.has(sourcePath)) return html;

  let next = replaceLocalizedDates(html, locale.code);
  const pageKey = sourcePath === 'codes.html'
    ? 'codes'
    : sourcePath.split('/').pop().replace('.html', '');

  next = setLocalizedMeta(next, meta, copy.seo?.[pageKey]);

  if (sourcePath === 'guides/release-date-platforms.html') {
    next = replaceLastWatchListItem(next, copy.watchPc);
    next = appendTocLinksAfterHref(next, '#watch', [
      { id: 'launch-time', label: copy.toc.releaseTime },
      { id: 'faq-preview', label: copy.toc.releaseFaq }
    ]);
    if (!next.includes('data-launch-refresh="release-time"')) {
      next = insertBeforeMain(next, copy.release);
    }
  }

  if (sourcePath === 'guides/pc-requirements.html' && !next.includes('data-launch-refresh="pc-launch-checklist"')) {
    next = insertBeforeMain(next, copy.pc);
  }

  if (sourcePath === 'guides/crossplay-cross-save.html') {
    next = appendTocLinksAfterHref(next, '#checklist', [
      { id: 'evidence', label: copy.toc.evidence },
      { id: 'faq-preview', label: copy.toc.crossFaq }
    ]);
    if (!next.includes('data-launch-refresh="evidence-matrix"')) {
      next = insertBeforeMain(next, copy.cross);
    }
  }

  if (sourcePath === 'codes.html') {
    next = updateWuxiandaRow(next, copy.codeUnverified, copy.codeNote);
    next = replaceFirstParagraphAfterHeading(next, 'pre-registration', copy.prereg);
    next = insertCodesTocLink(next, copy.toc.verification);
    if (!next.includes('id="verification-policy"')) {
      next = insertBeforeFaqOrMain(next, copy.codes);
    }
  }

  return next;
}

export function enhanceLaunchRefresh(html, options = {}) {
  const { sourcePath = '', locale = { code: 'en' }, meta = {} } = options;

  if (locale.code !== 'en') {
    return localizedRefresh(html, {
      sourcePath,
      locale,
      meta,
      copy: LAUNCH_LOCALIZED_COPY[locale.code]
    });
  }

  let next = String(html);

  if (sourcePath === 'guides/release-date-platforms.html') {
    next = refreshVisibleDate(next);
    next = next.replace(
      '<li>PC requirement details, which have not yet been published in full.</li>',
      '<li>Final Steam PC requirements and preload details; compare the current reference table in the <a href="pc-requirements.html">PC requirements guide</a>.</li>'
    );
    next = next.replace(
      '<li><a href="#watch">What to watch next</a></li>',
      '<li><a href="#watch">What to watch next</a></li><li><a href="#launch-time">Unlock time &amp; preload</a></li><li><a href="#faq-preview">Release FAQ</a></li>'
    );
    if (!next.includes('data-launch-refresh="release-time"')) {
      next = insertBeforeMain(next, releaseRefresh());
    }
  }

  if (sourcePath === 'guides/pc-requirements.html') {
    next = refreshVisibleDate(next);
    if (!next.includes('data-launch-refresh="pc-launch-checklist"')) {
      next = insertBeforeMain(next, pcRefresh());
    }
  }

  if (sourcePath === 'guides/crossplay-cross-save.html') {
    next = refreshVisibleDate(next);
    next = next.replace(
      '<li><a href="#checklist">Before launch day</a></li>',
      '<li><a href="#checklist">Before launch day</a></li><li><a href="#evidence">Evidence matrix</a></li><li><a href="#faq-preview">Cross-save FAQ</a></li>'
    );
    if (!next.includes('data-launch-refresh="evidence-matrix"')) {
      next = insertBeforeMain(next, crossplayRefresh());
    }
  }

  if (sourcePath === 'codes.html') {
    next = next.replace(
      '<span class="chip2 hi">Available</span>',
      '<span class="chip2 warn">Unverified</span>'
    );
    next = next.replace(
      'Listed as a beginner welfare code; verify after the redemption system opens.',
      'Reported by third-party channels only. It cannot be tested until the in-game redemption client is live, so it is not a confirmed active code.'
    );
    next = next.replace(
      'Global pre-registrations passed 30 million in December 2026; the 35 million outfit tier remains the final goal.',
      'The milestone table tracks previously reported campaign targets. Current global totals, rewards and expiry rules should be confirmed on the official pre-registration page because regional campaigns can differ.'
    );
    next = next.replace(
      '<a href="#faq-preview">FAQ</a>',
      '<a href="#verification-policy">Verification</a><a href="#faq-preview">FAQ</a>'
    );
    if (!next.includes('id="verification-policy"')) {
      next = insertBeforeFaqOrMain(next, codesVerification());
    }
  }

  return next;
}
