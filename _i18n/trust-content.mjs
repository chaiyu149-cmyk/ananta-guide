/* Build-time visible source/evidence panels for high-priority ANANTA pages. */

const REVIEW_DATE = '2026-12-19';
const OFFICIAL_SITE = 'https://www.anantagame.com/';
const PS_BLOG_DEC_7 = 'https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/';
const NVIDIA_DLSS = 'https://ananta.163.com/news/official/20260827/41313_1312457.html';
const XHS_OFFICIAL = 'https://www.xiaohongshu.com/user/profile/64a3d742000000000a023f5b';

const COPY = {
  en: {
    eyebrow: 'Evidence & sources',
    updated: `Last reviewed: ${REVIEW_DATE}`,
    policy: 'We separate official announcements, platform-store text, directly observed gameplay and community reports. Mechanics, redemption paths or map markers not verified in an official release or playable client are marked as pending rather than presented as tested facts.',
    codes: 'The exact redemption menu and code-entry path have not been verified in a launch client. Treat individual codes and rewards as pending until an official redemption page, in-game mail flow or live client confirms them.',
    map: 'Official material distinguishes the broader Chongxiao region from the smaller Lingyun city within it. The 7 December 2026 PlayStation.Blog update is a recent signed source; detailed interactive markers remain unverified until the map data can be checked in-game.',
    links: 'Primary sources:',
    official: 'Official ANANTA website',
    psblog: 'PlayStation.Blog, 7 Dec 2026',
    nvidia: 'Official DLSS 4.5 announcement',
    xhs: 'Official ANANTA Xiaohongshu'
  },
  ja: {
    eyebrow: '証拠と出典',
    updated: `最終確認日: ${REVIEW_DATE}`,
    policy: '公式発表、プラットフォームストアの記載、映像で直接確認できる内容、コミュニティ報告を分けています。公式リリースやプレイ可能クライアントで確認できない仕様・交換手順・マップ情報は、検証済みの事実としてではなく未確認として扱います。',
    codes: 'コード入力メニューと交換導線は、ローンチクライアントで確認されていません。公式の交換ページ、ゲーム内メール、または実際のクライアントで確認できるまで、各コードと報酬は未確認として扱ってください。',
    map: '公式資料では、広域の重霄地域と、その中にある小さな凌雲の街が区別されています。2026年12月7日のPlayStation.Blog更新は最近の署名付き出典です。詳細なインタラクティブマーカーは、ゲーム内で確認できるまで未検証です。',
    links: '主な出典:',
    official: 'ANANTA公式サイト',
    psblog: 'PlayStation.Blog（2026年12月7日）',
    nvidia: '公式DLSS 4.5発表',
    xhs: 'ANANTA公式小紅書'
  },
  ko: {
    eyebrow: '근거 및 출처',
    updated: `최종 검토일: ${REVIEW_DATE}`,
    policy: '공식 발표, 플랫폼 스토어 문구, 영상에서 직접 확인한 내용, 커뮤니티 제보를 구분합니다. 정식 릴리스나 플레이 가능한 클라이언트에서 확인되지 않은 시스템, 코드 입력 경로, 지도 마커는 검증된 사실이 아니라 미확인으로 표시합니다.',
    codes: '정확한 코드 입력 메뉴와 교환 경로는 출시 클라이언트에서 검증되지 않았습니다. 공식 교환 페이지, 인게임 우편 흐름 또는 실제 클라이언트에서 확인되기 전까지 개별 코드와 보상을 미확인으로 취급하세요.',
    map: '공식 자료는 더 넓은 중소 지역과 그 안의 작은 능운 도시를 구분합니다. 2026년 12월 7일 PlayStation.Blog 업데이트가 최근의 공식 출처이며, 상세 인터랙티브 마커는 인게임 확인 전까지 미검증입니다.',
    links: '주요 출처:',
    official: 'ANANTA 공식 사이트',
    psblog: 'PlayStation.Blog, 2026년 12월 7일',
    nvidia: '공식 DLSS 4.5 발표',
    xhs: 'ANANTA 공식 샤오홍슈'
  },
  de: {
    eyebrow: 'Belege & Quellen',
    updated: `Zuletzt geprüft: ${REVIEW_DATE}`,
    policy: 'Wir trennen offizielle Ankündigungen, Store-Texte, direkt beobachtetes Gameplay und Community-Berichte. Mechaniken, Einlösewege oder Kartenmarkierungen ohne offizielle oder spielbare Bestätigung werden als offen markiert, nicht als getestete Fakten dargestellt.',
    codes: 'Der genaue Einlösemenü- und Code-Eingabepfad wurde nicht in einem Launch-Client verifiziert. Behandle einzelne Codes und Belohnungen als vorläufig, bis eine offizielle Einlöseseite, ein In-Game-Postfach oder der Live-Client sie bestätigt.',
    map: 'Offizielles Material unterscheidet die größere Region Chongxiao von der kleineren Stadt Lingyun darin. Das PlayStation.Blog-Update vom 7. Dezember 2026 ist eine aktuelle gezeichnete Quelle; detaillierte interaktive Marker bleiben bis zur In-Game-Prüfung unverifiziert.',
    links: 'Primärquellen:',
    official: 'Offizielle ANANTA-Website',
    psblog: 'PlayStation.Blog, 7. Dez. 2026',
    nvidia: 'Offizielle DLSS-4.5-Ankündigung',
    xhs: 'Offizielles ANANTA-Xiaohongshu'
  },
  fr: {
    eyebrow: 'Preuves et sources',
    updated: `Dernière vérification : ${REVIEW_DATE}`,
    policy: 'Nous séparons annonces officielles, textes des boutiques, gameplay directement observé et rapports communautaires. Les mécaniques, parcours d’échange ou marqueurs non vérifiés dans une version officielle ou un client jouable sont signalés comme en attente plutôt que présentés comme des faits testés.',
    codes: 'Le menu exact et le chemin de saisie des codes n’ont pas été vérifiés dans un client de lancement. Considérez les codes et récompenses comme provisoires tant qu’une page officielle, le courrier en jeu ou le client en direct ne les confirme pas.',
    map: 'Les documents officiels distinguent la grande région de Chongxiao de la ville plus petite de Lingyun qui s’y trouve. L’article PlayStation.Blog du 7 décembre 2026 est une source signée récente ; les marqueurs interactifs détaillés restent à vérifier en jeu.',
    links: 'Sources principales :',
    official: 'Site officiel ANANTA',
    psblog: 'PlayStation.Blog, 7 déc. 2026',
    nvidia: 'Annonce officielle DLSS 4.5',
    xhs: 'Xiaohongshu officiel ANANTA'
  },
  es: {
    eyebrow: 'Evidencia y fuentes',
    updated: `Última revisión: ${REVIEW_DATE}`,
    policy: 'Separamos anuncios oficiales, textos de tiendas, jugabilidad observada directamente e informes comunitarios. Las mecánicas, rutas de canje o marcadores no verificados en una versión oficial o cliente jugable se marcan como pendientes, no como hechos probados.',
    codes: 'El menú exacto de canje y la ruta para introducir códigos no se han verificado en un cliente de lanzamiento. Trata los códigos y recompensas como pendientes hasta que una página oficial, el correo dentro del juego o el cliente en vivo los confirmen.',
    map: 'El material oficial distingue la región más amplia de Chongxiao de la ciudad más pequeña de Lingyun dentro de ella. La actualización de PlayStation.Blog del 7 de diciembre de 2026 es una fuente firmada reciente; los marcadores interactivos detallados siguen sin verificarse hasta comprobarlos en el juego.',
    links: 'Fuentes principales:',
    official: 'Sitio oficial de ANANTA',
    psblog: 'PlayStation.Blog, 7 dic. 2026',
    nvidia: 'Anuncio oficial de DLSS 4.5',
    xhs: 'Xiaohongshu oficial de ANANTA'
  },
  'pt-BR': {
    eyebrow: 'Evidências e fontes',
    updated: `Última revisão: ${REVIEW_DATE}`,
    policy: 'Separamos anúncios oficiais, textos das lojas, gameplay observado diretamente e relatos da comunidade. Mecânicas, caminhos de resgate ou marcadores não verificados em uma versão oficial ou cliente jogável são marcados como pendentes, e não como fatos testados.',
    codes: 'O menu exato de resgate e o caminho para inserir códigos não foram verificados em um cliente de lançamento. Trate códigos e recompensas como pendentes até que uma página oficial, o correio no jogo ou o cliente ao vivo os confirmem.',
    map: 'O material oficial distingue a região maior de Chongxiao da cidade menor de Lingyun dentro dela. A atualização da PlayStation.Blog de 7 de dezembro de 2026 é uma fonte assinada recente; marcadores interativos detalhados seguem não verificados até conferência no jogo.',
    links: 'Fontes principais:',
    official: 'Site oficial de ANANTA',
    psblog: 'PlayStation.Blog, 7 dez. 2026',
    nvidia: 'Anúncio oficial do DLSS 4.5',
    xhs: 'Xiaohongshu oficial de ANANTA'
  },
  'zh-Hant': {
    eyebrow: '證據與來源',
    updated: `最後核查：${REVIEW_DATE}`,
    policy: '我們區分官方公告、平台商店文字、可直接觀察的實機內容與社群回報。未在官方版本或可遊玩客戶端驗證的機制、兌換路徑或地圖標記，會標示為待確認，不會寫成已實測事實。',
    codes: '目前尚未在上市客戶端驗證確切的兌換選單與輸入路徑。在官方兌換頁、遊戲內郵件流程或正式客戶端確認前，個別兌換碼與獎勵都應視為待確認。',
    map: '官方資料區分範圍較大的重霄地區，以及其中較小的凌雲城。2026 年 12 月 7 日 PlayStation.Blog 更新是近期具名來源；詳細互動標記仍需進入遊戲核查，目前不作為已驗證地圖資料。',
    links: '主要來源：',
    official: 'ANANTA 官方網站',
    psblog: 'PlayStation.Blog（2026 年 12 月 7 日）',
    nvidia: '官方 DLSS 4.5 公告',
    xhs: 'ANANTA 官方小紅書'
  }
};

const REDEEM_COPY = {
  en: {
    title: 'Redemption status: not verified',
    faqQ: 'Where do I enter a code?',
    faqA: 'The exact redemption entry has not been verified in a live ANANTA client. Do not treat profile, settings or gift-center paths as confirmed until NetEase or the launch game provides an official flow.'
  },
  ja: {
    title: '交換手順の状況：未検証',
    faqQ: 'コードはどこで入力しますか？',
    faqA: '実際のANANTAクライアントで交換導線は確認されていません。NetEaseまたはローンチ版が正式な手順を示すまで、プロフィール・設定・ギフトセンターの経路を確定として扱わないでください。'
  },
  ko: {
    title: '교환 경로 상태: 미검증',
    faqQ: '코드는 어디에 입력하나요?',
    faqA: '실제 ANANTA 클라이언트에서 정확한 교환 경로가 확인되지 않았습니다. NetEase 또는 출시 게임이 공식 흐름을 제공하기 전까지 프로필, 설정, 선물 센터 경로를 확정으로 취급하지 마세요.'
  },
  de: {
    title: 'Einlösestatus: nicht verifiziert',
    faqQ: 'Wo gebe ich einen Code ein?',
    faqA: 'Der genaue Einlöseweg wurde nicht in einem Live-Client von ANANTA verifiziert. Profil-, Einstellungs- oder Geschenkcenter-Pfade sind nicht bestätigt, bis NetEase oder die Launch-Version einen offiziellen Ablauf zeigt.'
  },
  fr: {
    title: 'Statut de redemption : non vérifié',
    faqQ: 'Où saisir un code ?',
    faqA: 'Le parcours exact n’a pas été vérifié dans un client ANANTA en direct. Ne considérez pas les chemins profil, paramètres ou centre de cadeaux comme confirmés avant une procédure officielle de NetEase ou du jeu final.'
  },
  es: {
    title: 'Estado del canje: no verificado',
    faqQ: '¿Dónde introduzco un código?',
    faqA: 'La ruta exacta de canje no se ha verificado en un cliente activo de ANANTA. No des por confirmados los accesos de perfil, ajustes o centro de regalos hasta que NetEase o el juego de lanzamiento muestren un flujo oficial.'
  },
  'pt-BR': {
    title: 'Status do resgate: não verificado',
    faqQ: 'Onde inserir um código?',
    faqA: 'O caminho exato de resgate não foi verificado em um cliente ao vivo de ANANTA. Não trate perfil, configurações ou central de presentes como confirmados até a NetEase ou o jogo de lançamento apresentarem um fluxo oficial.'
  },
  'zh-Hant': {
    title: '兌換路徑狀態：尚未驗證',
    faqQ: '兌換碼要在哪裡輸入？',
    faqA: '目前尚未在 ANANTA 正式客戶端驗證確切兌換入口。在網易或上市版本提供官方流程前，請勿把個人檔案、設定或禮包中心路徑視為已確認。'
  }
};

const PAGE_LINKS = {
  'release-date-platforms.html': ['official', 'psblog'],
  'global-launch-date.html': ['official', 'psblog'],
  'shanghai-playtest.html': ['official'],
  'pre-registration.html': ['official'],
  'crossplay-cross-save.html': ['official'],
  'beginner-guide.html': ['official', 'psblog'],
  'pc-requirements.html': ['official', 'nvidia'],
  'dlss-4-5.html': ['official', 'nvidia'],
  codes: ['official'],
  map: ['official', 'psblog'],
  characters: ['official', 'psblog', 'xhs']
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sourceKey(sourcePath) {
  const normalized = String(sourcePath || '').replace(/\\/g, '/');
  const base = normalized.split('/').pop() || normalized;
  if (base === 'codes.html') return 'codes';
  if (base === 'map.html') return 'map';
  if (base === 'characters.html') return 'characters';
  return base;
}

function linkFor(type, copy) {
  const urls = {
    official: OFFICIAL_SITE,
    psblog: PS_BLOG_DEC_7,
    nvidia: NVIDIA_DLSS,
    xhs: XHS_OFFICIAL
  };
  return `<a class="gmore" href="${urls[type]}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy[type])} ↗</a>`;
}

function hardenCodes(html, copy, redeem, links) {
  let next = html.replace(
    /<h2\b[^>]*id=["']redeem["'][^>]*>[\s\S]*?<\/ol>/i,
    `<h2 id="redeem">${escapeHtml(redeem.title)}</h2>
      <div class="note warn">
        <span class="ntitle">${escapeHtml(copy.eyebrow)} · ${escapeHtml(copy.updated)}</span>
        <p style="margin:8px 0 0;line-height:1.7">${escapeHtml(copy.codes)}</p>
        <p style="display:flex;flex-wrap:wrap;gap:8px 16px;margin:10px 0 0">${links}</p>
      </div>`
  );

  let answerIndex = 0;
  next = next.replace(
    /(<div\b[^>]*class="[^"]*\bans\b[^"]*"[^>]*>[\s\S]*?<h3[^>]*>)[\s\S]*?(<\/h3>\s*<p[^>]*>)[\s\S]*?(<\/p>[\s\S]*?<\/div>)/gi,
    (match, opening, middle, closing) => {
      const currentIndex = answerIndex++;
      if (currentIndex !== 1) return match;
      return `${opening}${escapeHtml(redeem.faqQ)}${middle}${escapeHtml(redeem.faqA)}${closing}`;
    }
  );

  return next;
}

export function enhanceTrustSignals(html, options = {}) {
  const key = sourceKey(options.sourcePath);
  const linkTypes = PAGE_LINKS[key];
  if (!linkTypes || html.includes('data-trust-panel="2026-12-19"')) return html;

  const localeCode = options.locale?.code || 'en';
  const copy = COPY[localeCode] || COPY.en;
  const redeem = REDEEM_COPY[localeCode] || REDEEM_COPY.en;
  const body = key === 'codes' ? copy.codes : key === 'map' ? copy.map : copy.policy;
  const links = linkTypes.map((type) => linkFor(type, copy)).join(' ');

  if (key === 'codes') {
    return hardenCodes(html, copy, redeem, links);
  }

  const panel = `<section class="trust-footer" data-trust-panel="2026-12-19" style="padding:8px 0 34px">
    <div class="wrap">
      <aside class="note trust-panel" style="margin:0">
        <span class="ntitle">${escapeHtml(copy.eyebrow)} · ${escapeHtml(copy.updated)}</span>
        <p style="margin:8px 0 0;line-height:1.7">${escapeHtml(body)}</p>
        <p class="trust-links" style="display:flex;flex-wrap:wrap;gap:8px 16px;margin:10px 0 0">
          <span style="font-weight:800">${escapeHtml(copy.links)}</span>
          ${links}
        </p>
      </aside>
    </div>
  </section>`;

  if (/<\/main>/i.test(html)) {
    return html.replace(/<\/main>/i, `${panel}\n</main>`);
  }

  const lastArticleClose = html.lastIndexOf('</article>');
  if (lastArticleClose >= 0) {
    return html.slice(0, lastArticleClose) + panel + '\n    ' + html.slice(lastArticleClose);
  }

  const tiebandIndex = html.search(/<section\b[^>]*class="[^"]*\btieband\b[^"]*"/i);
  if (tiebandIndex >= 0) {
    return html.slice(0, tiebandIndex) + panel + html.slice(tiebandIndex);
  }

  return panel + html;
}
