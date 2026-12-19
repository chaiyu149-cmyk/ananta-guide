#!/usr/bin/env node
/* Launch-window content refresh for existing guide templates. */

import { LAUNCH_LOCALIZED_COPY } from './launch-locales/index.mjs';

const LAST_VERIFIED = '19 December 2026';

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
    .replace(/Updated (?:13|17) Dec 2026/g, 'Updated 19 Dec 2026')
    .replace(/Last updated (?:13|17) December 2026\./g, `Last updated ${LAST_VERIFIED}.`)
    .replace(/\b17 December 2026\b/g, LAST_VERIFIED);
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
      <div class="note warn"><span class="ntitle">Store time is not necessarily server unlock time</span>The PlayStation Store page checked on 19 December 2026 displayed 15 January 2027 at 02:00 UTC. Other storefronts and regional pages can show a different local default, and NetEase had not published a final server-open schedule. Treat the table below as a conversion of the current PlayStation listing, not a guaranteed unlock announcement.</div>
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
            <tr><td><strong>iPhone / iPad</strong></td><td>App Store pre-order availability can vary by region.</td><td>The App Store listing may show an initial application package, but first-launch assets and updates can increase the final download size. No final iOS size was officially confirmed.</td></tr>
            <tr><td><strong>Android</strong></td><td>Pre-registration was available in supported regions; preload timing was not confirmed.</td><td>Final device, Android version and download-size requirements remain to be published.</td></tr>
          </tbody>
        </table>
      </div>
      <p>For hardware planning, use the separate <a href="pc-requirements.html">PC requirements and settings guide</a>. For account and progress questions, check the <a href="crossplay-cross-save.html">cross-save tracker</a>; launch rewards are tracked on the <a href="../codes.html">codes page</a>.</p>
      ${sourceLinks([
        ['PlayStation Store listing', 'https://store.playstation.com/en-us/product/HP7588-PPSA18051_00-0779737801174498'],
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
          <thead><tr><th>Question</th><th>Status on 19 December 2026</th><th>What to verify at launch</th></tr></thead>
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
        ['PlayStation Store listing', 'https://store.playstation.com/en-us/product/HP7588-PPSA18051_00-0779737801174498']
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
  ja: '2026年12月19日',
  ko: '2026년 12월 19일',
  de: '19. Dez. 2026',
  fr: '19 déc. 2026',
  es: '19 dic. 2026',
  'pt-BR': '19 de dez. de 2026',
  'zh-Hant': '2026年12月19日'
};

function replaceLocalizedDates(html, localeCode) {
  const replacement = LOCALE_DATES[localeCode];
  if (!replacement) return html;
  const patterns = [
    /(?:13|17)\s+Dec(?:ember)?\s+2026/gi,
    /2026\s*年\s*12\s*月\s*(?:13|17)\s*日/g,
    /2026\s*년\s*12\s*월\s*(?:13|17)\s*일/g,
    /(?:13|17)\.\s*(?:Dezember|Dez\.)\s*2026/g,
    /(?:13|17)\s+(?:décembre|déc\.)\s+2026/gi,
    /(?:13|17)\s+(?:de\s+diciembre\s+de|dic\.?)\s*2026/gi,
    /(?:13|17)\s+de\s+(?:dezembro|dez\.)(?:\s+de)?\s+2026/gi
  ];
  return patterns.reduce((next, pattern) => next.replace(pattern, replacement), html);
}

const LAUNCH_CHECKLIST = {
  en: {
    title: 'Launch-week preparation checklist',
    description: 'A conservative checklist for accounts, storage, drivers, preload and launch-day troubleshooting.',
    steps: [
      'Confirm your platform account email, password, region and two-factor recovery options.',
      'Finish pre-registration or wishlisting through official stores and enable official launch notifications.',
      'Reserve enough free storage and wait for the official preload instead of using unverified APKs or launcher files.',
      'On PC, compare the final Steam requirements, update GPU drivers and leave room for the day-one patch; on PS5, check storage and online requirements.',
      'If servers are unstable, check official maintenance and patch notices before reinstalling or spending currency.',
      'Start with the beginner guide and treat pre-launch rankings, reroll advice and cross-save claims as provisional until the live client confirms them.'
    ]
  },
  ja: {
    title: 'ローンチ週の準備チェックリスト',
    description: 'アカウント、容量、ドライバー、プリロード、障害時の確認をまとめた保守的な手順です。',
    steps: [
      'プラットフォームアカウントのメールアドレス、パスワード、地域、2段階認証の復旧手段を確認する。',
      '公式ストアで事前登録またはウィッシュリスト登録を完了し、公式のリリース通知を有効にする。',
      '十分な空き容量を確保し、未検証のAPKやランチャーファイルを使わず、公式プリロードを待つ。',
      'PCでは最終的なSteam要件とGPUドライバーを確認し、初日パッチ用の容量を残す。PS5では容量とオンライン要件を確認する。',
      'サーバーが不安定な場合は、再インストールや課金の前に公式のメンテナンス・パッチ情報を確認する。',
      '初心者ガイドから始め、ライブクライアントで確認されるまで、事前ランキング、リセマラ助言、クロスセーブ情報を暫定的なものとして扱う。'
    ]
  },
  ko: {
    title: '출시 주간 준비 체크리스트',
    description: '계정, 저장 공간, 드라이버, 사전 다운로드와 출시일 문제 대응을 위한 보수적인 절차입니다.',
    steps: [
      '플랫폼 계정 이메일, 비밀번호, 지역과 2단계 인증 복구 수단을 확인하세요.',
      '공식 스토어에서 사전등록 또는 찜하기를 완료하고 공식 출시 알림을 켜세요.',
      '충분한 저장 공간을 확보하고 검증되지 않은 APK나 런처 파일 대신 공식 사전 다운로드를 기다리세요.',
      'PC는 최종 Steam 요구 사항과 GPU 드라이버를 확인하고 첫날 패치 공간을 남겨두세요. PS5는 저장 공간과 온라인 요구 사항을 확인하세요.',
      '서버가 불안정하면 재설치나 결제 전에 공식 점검 및 패치 공지를 확인하세요.',
      '초보자 가이드부터 시작하고 실제 클라이언트에서 확인되기 전까지 출시 전 티어, 리세마라 조언, 크로스 세이브 주장을 임시 정보로 취급하세요.'
    ]
  },
  de: {
    title: 'Checkliste für die Startwoche',
    description: 'Eine zurückhaltende Checkliste für Konten, Speicherplatz, Treiber, Preload und Probleme am Starttag.',
    steps: [
      'Prüfe E-Mail, Passwort, Region und die Wiederherstellungsoptionen der Zwei-Faktor-Absicherung deines Plattformkontos.',
      'Schließe Vorregistrierung oder Wunschliste in offiziellen Stores ab und aktiviere offizielle Startbenachrichtigungen.',
      'Reserviere genügend freien Speicher und warte auf den offiziellen Preload, statt unbestätigte APK- oder Launcher-Dateien zu verwenden.',
      'Vergleiche auf dem PC die finalen Steam-Anforderungen, aktualisiere die GPU-Treiber und lasse Platz für den Day-One-Patch; prüfe auf PS5 Speicher- und Online-Anforderungen.',
      'Prüfe bei Serverproblemen zuerst offizielle Wartungs- und Patch-Hinweise, bevor du neu installierst oder Währung kaufst.',
      'Beginne mit dem Einsteiger-Guide und behandle Vorab-Rankings, Reroll-Empfehlungen und Cross-Save-Aussagen bis zur Bestätigung im Live-Client als vorläufig.'
    ]
  },
  fr: {
    title: 'Check-list de préparation pour la semaine de lancement',
    description: 'Une liste prudente pour les comptes, l’espace de stockage, les pilotes, le préchargement et les problèmes du jour J.',
    steps: [
      'Vérifiez l’e-mail, le mot de passe, la région et les options de récupération à deux facteurs de votre compte de plateforme.',
      'Terminez la préinscription ou l’ajout à la liste de souhaits dans les boutiques officielles et activez les notifications officielles.',
      'Réservez assez d’espace libre et attendez le préchargement officiel plutôt que d’utiliser des APK ou lanceurs non vérifiés.',
      'Sur PC, comparez les configuration Steam finales, mettez à jour les pilotes graphiques et laissez de la place pour le patch du premier jour ; sur PS5, vérifiez le stockage et les exigences en ligne.',
      'En cas d’instabilité des serveurs, consultez les annonces officielles de maintenance et de patch avant de réinstaller ou de dépenser de la monnaie.',
      'Commencez par le guide du débutant et considérez les classements, conseils de reroll et affirmations sur la sauvegarde croisée comme provisoires tant que le client en direct ne les confirme pas.'
    ]
  },
  es: {
    title: 'Lista de comprobación para la semana de lanzamiento',
    description: 'Una lista conservadora para cuentas, almacenamiento, controladores, precarga y problemas del día de lanzamiento.',
    steps: [
      'Confirma el correo, la contraseña, la región y las opciones de recuperación en dos pasos de tu cuenta de plataforma.',
      'Completa el preregistro o la lista de deseos en tiendas oficiales y activa los avisos oficiales de lanzamiento.',
      'Reserva suficiente espacio libre y espera la precarga oficial en lugar de usar APK o archivos de lanzador no verificados.',
      'En PC, compara los requisitos finales de Steam, actualiza los controladores de GPU y deja espacio para el parche del primer día; en PS5, revisa el almacenamiento y los requisitos en línea.',
      'Si los servidores son inestables, consulta los avisos oficiales de mantenimiento y parches antes de reinstalar o gastar moneda.',
      'Empieza por la guía para principiantes y trata las clasificaciones previas, los consejos de reroll y las afirmaciones sobre guardado cruzado como provisionales hasta que el cliente activo los confirme.'
    ]
  },
  'pt-BR': {
    title: 'Checklist de preparação para a semana de lançamento',
    description: 'Uma lista conservadora para contas, armazenamento, drivers, pré-download e problemas no dia do lançamento.',
    steps: [
      'Confirme o e-mail, a senha, a região e as opções de recuperação em duas etapas da sua conta de plataforma.',
      'Conclua o pré-registro ou a lista de desejos nas lojas oficiais e ative as notificações oficiais de lançamento.',
      'Reserve espaço livre suficiente e aguarde o pré-download oficial em vez de usar APKs ou arquivos de inicializador não verificados.',
      'No PC, compare os requisitos finais da Steam, atualize os drivers da GPU e deixe espaço para o patch do primeiro dia; no PS5, verifique armazenamento e requisitos online.',
      'Se os servidores ficarem instáveis, confira os avisos oficiais de manutenção e patch antes de reinstalar ou gastar moeda.',
      'Comece pelo guia para iniciantes e trate rankings pré-lançamento, conselhos de reroll e afirmações sobre progresso cruzado como provisórios até o cliente ao vivo confirmá-los.'
    ]
  },
  'zh-Hant': {
    title: '上市週準備清單',
    description: '涵蓋帳號、儲存空間、驅動程式、預載與開服異常排查的保守檢查清單。',
    steps: [
      '確認平台帳號的信箱、密碼、地區與兩步驟驗證復原方式。',
      '在官方商店完成預先註冊或加入願望清單，並開啟官方上市通知。',
      '保留足夠儲存空間，等待官方預載，不要使用未經驗證的 APK 或啟動器檔案。',
      'PC 請對照最終 Steam 需求、更新顯卡驅動程式，並預留首日更新空間；PS5 請檢查主機儲存空間與連線需求。',
      '伺服器不穩時，先查看官方維護與更新公告，不要貿然重裝或消費。',
      '從新手指南開始；在正式客戶端確認前，將上市前排行榜、首抽重刷建議與進度互通說法視為暫時資訊。'
    ]
  }
};

function launchChecklistHtml(localeCode) {
  const copy = LAUNCH_CHECKLIST[localeCode] || LAUNCH_CHECKLIST.en;
  const items = copy.steps.map((step) => `<li>${step}</li>`).join('');
  return `<h3 id="launch-checklist">${copy.title}</h3>
      <ol data-howto="${copy.title}" data-howto-description="${copy.description}">${items}</ol>`;
}

function injectReleaseChecklist(html, localeCode) {
  if (html.includes('id="launch-checklist"')) return html;
  const sectionPattern = /(<section\b[^>]*data-launch-refresh="release-time"[\s\S]*?)(<p class="launch-sources">)/i;
  if (!sectionPattern.test(html)) return html;
  return html.replace(sectionPattern, `$1${launchChecklistHtml(localeCode)}\n      $2`);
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

  if (sourcePath === 'guides/release-date-platforms.html') {
    next = injectReleaseChecklist(next, locale.code);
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
    next = injectReleaseChecklist(next, 'en');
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
    next = refreshVisibleDate(next);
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
