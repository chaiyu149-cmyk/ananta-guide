#!/usr/bin/env node
/* Official December character dossiers and platform store offer blocks. */

import {
  applySocialSeo,
  renderLoreIntro,
  renderSocialRelations
} from './character-lore-content.mjs';

const ASSET_BASE = '../assets/launch-2026-12';

const XHS_NOTES = {
  taffy: '6b1805920000000013005c9e',
  richie: '6b19769b000000001b02b9d0',
  seymour: '6b1aa2a0000000001203e1d2',
  mimiko: '6b1d43fa000000001b0285d4',
  ringo: '6b2010bd000000001203ea3c',
  enomi: '6b21436b000000000c00f9e5',
  garm: '6b22ae7b000000000a03e4d6',
  mechanika: '6b23f1e5000000000f02a3d3'
};

const DOSSIERS = {
  taffy: { birthday: [1, 7], age: 18 },
  richie: { birthday: [11, 3], age: 20 },
  seymour: { birthday: [10, 10], age: 18 },
  mimiko: { birthday: [6, 3], age: 19 },
  ringo: { birthday: [7, 17], age: 18 },
  enomi: { birthday: [6, 1], age: 24 },
  garm: { birthday: [3, 23], age: 21 },
  mechanika: { birthday: [5, 1], age: 18 }
};

const CHARACTER_COPY = {
  en: {
    heading: 'Official December profile data',
    intro: 'The official December character post lists the following fields. Combat role, playable status and launch-version content remain subject to the final game.',
    birthday: 'Birthday',
    age: 'Age',
    birthplace: 'Birthplace',
    source: 'Source',
    sourceName: 'Official ANANTA Xiaohongshu post',
    cardCaption: 'Official character card published in December 2026.',
    relationCaption: 'Official relationship chart published in December 2026.'
  },
  ja: {
    heading: '12月の公式プロフィール情報',
    intro: '12月の公式キャラクター投稿に記載された項目です。戦闘での役割、プレイアブル状況、リリース版の内容は最終版を確認してください。',
    birthday: '誕生日',
    age: '年齢',
    birthplace: '出身地',
    source: '出典',
    sourceName: 'ANANTA公式小紅書の投稿',
    cardCaption: '2026年12月に公開された公式キャラクターカード。',
    relationCaption: '2026年12月に公開された公式相関図。'
  },
  ko: {
    heading: '12월 공식 프로필 정보',
    intro: '12월 공식 캐릭터 게시물에 적힌 정보입니다. 전투 역할, 플레이 가능 여부와 출시 버전 콘텐츠는 최종 게임에서 다시 확인해야 합니다.',
    birthday: '생일',
    age: '나이',
    birthplace: '출생지',
    source: '출처',
    sourceName: 'ANANTA 공식 샤오홍슈 게시물',
    cardCaption: '2026년 12월 공개 공식 캐릭터 카드.',
    relationCaption: '2026년 12월 공개 공식 관계도.'
  },
  de: {
    heading: 'Offizielle Profilangaben aus dem Dezember',
    intro: 'Die offiziellen Dezember-Beiträge nennen die folgenden Felder. Kampfrolle, Spielbarkeit und Inhalte der Release-Version bleiben dem finalen Spiel vorbehalten.',
    birthday: 'Geburtstag',
    age: 'Alter',
    birthplace: 'Geburtsort',
    source: 'Quelle',
    sourceName: 'Offizieller ANANTA-Xiaohongshu-Beitrag',
    cardCaption: 'Im Dezember 2026 veröffentlichte offizielle Charakterkarte.',
    relationCaption: 'Im Dezember 2026 veröffentlichte offizielle Beziehungskarte.'
  },
  fr: {
    heading: 'Données de profil officielles de décembre',
    intro: 'Les publications officielles de décembre indiquent les champs ci-dessous. Le rôle au combat, la jouabilité et le contenu de la version finale restent soumis au jeu définitif.',
    birthday: 'Anniversaire',
    age: 'Âge',
    birthplace: 'Lieu de naissance',
    source: 'Source',
    sourceName: 'Publication Xiaohongshu officielle d’ANANTA',
    cardCaption: 'Carte de personnage officielle publiée en décembre 2026.',
    relationCaption: 'Carte relationnelle officielle publiée en décembre 2026.'
  },
  es: {
    heading: 'Datos oficiales del perfil de diciembre',
    intro: 'Las publicaciones oficiales de diciembre incluyen los siguientes campos. El rol de combate, la disponibilidad como personaje jugable y el contenido de la versión final deben confirmarse en el lanzamiento.',
    birthday: 'Cumpleaños',
    age: 'Edad',
    birthplace: 'Lugar de nacimiento',
    source: 'Fuente',
    sourceName: 'Publicación oficial de ANANTA en Xiaohongshu',
    cardCaption: 'Ficha oficial del personaje publicada en diciembre de 2026.',
    relationCaption: 'Mapa de relaciones oficial publicado en diciembre de 2026.'
  },
  'pt-BR': {
    heading: 'Dados oficiais de perfil de dezembro',
    intro: 'As publicações oficiais de dezembro listam os campos abaixo. Papel em combate, status de personagem jogável e conteúdo da versão final dependem do jogo no lançamento.',
    birthday: 'Aniversário',
    age: 'Idade',
    birthplace: 'Local de nascimento',
    source: 'Fonte',
    sourceName: 'Publicação oficial da ANANTA no Xiaohongshu',
    cardCaption: 'Card oficial da personagem publicado em dezembro de 2026.',
    relationCaption: 'Mapa de relações oficial publicado em dezembro de 2026.'
  },
  'zh-Hant': {
    heading: '12 月官方角色資料',
    intro: '官方 12 月角色貼文列出以下欄位；戰鬥定位、是否可遊玩與上市版本內容，仍以正式遊戲為準。',
    birthday: '生日',
    age: '年齡',
    birthplace: '出生地',
    source: '來源',
    sourceName: 'ANANTA 官方小紅書筆記',
    cardCaption: '2026 年 12 月發布的官方角色資料卡。',
    relationCaption: '2026 年 12 月發布的官方關係圖。'
  }
};

const STORE_COPY = {
  en: {
    heading: 'PS5 pre-order supply pack',
    lead: 'ANANTA itself is free to download. The supply pack is an optional paid add-on; it is not an entry ticket, early-access key or confirmed character unlock.',
    caption: 'Official PlayStation pre-order supply pack artwork and item list.',
    item: 'Item',
    qty: 'Quantity',
    price: 'Regional store reporting at launch planning time listed US$9.99, HK$84, JP¥1,580 and CN¥68. Prices, languages and entitlements are controlled by the local PlayStation Store listing at purchase.',
    source: 'PlayStation Store listing'
  },
  ja: {
    heading: 'PS5予約購入サプライパック',
    lead: 'ANANTA本体は無料でダウンロードできます。サプライパックは任意の有料追加コンテンツであり、ゲームへの入場権、アーリーアクセス、キャラクター解放ではありません。',
    caption: 'PlayStation公式の予約購入サプライパック画像とアイテム一覧。',
    item: 'アイテム',
    qty: '数量',
    price: '確認された地域別価格は米国$9.99、香港HK$84、日本1,580円、中国68元です。購入時の価格・言語・権利は各地域のPlayStation Storeページが優先されます。',
    source: 'PlayStation Storeのページ'
  },
  ko: {
    heading: 'PS5 사전 예약 보급 팩',
    lead: 'ANANTA 본체는 무료로 다운로드할 수 있습니다. 보급 팩은 선택형 유료 추가 콘텐츠이며 게임 입장권, 앞서 해보기 권한 또는 캐릭터 해금이 아닙니다.',
    caption: '공식 PlayStation 사전 예약 보급 팩 아트와 구성품 목록.',
    item: '아이템',
    qty: '수량',
    price: '확인된 지역 가격은 미국 US$9.99, 홍콩 HK$84, 일본 1,580엔, 중국 68위안입니다. 구매 시점의 가격, 언어 및 권리는 현지 PlayStation Store 페이지가 우선합니다.',
    source: 'PlayStation Store 페이지'
  },
  de: {
    heading: 'PS5-Vorbesteller-Versorgungspaket',
    lead: 'ANANTA selbst ist kostenlos. Das Versorgungspaket ist ein optionaler kostenpflichtiger Zusatzinhalt und kein Spielzugang, Early-Access-Schlüssel oder bestätigter Charakterfreischaltcode.',
    caption: 'Offizielles PlayStation-Motiv und Artikelverzeichnis des Vorbestellerpakets.',
    item: 'Artikel',
    qty: 'Menge',
    price: 'Geprüfte regionale Angaben waren 9,99 US-Dollar, 84 HK-Dollar, 1.580 Yen und 68 Yuan. Maßgeblich sind Preis, Sprache und Rechte beim Kauf im jeweiligen PlayStation Store.',
    source: 'PlayStation-Store-Eintrag'
  },
  fr: {
    heading: 'Pack de fournitures de précommande PS5',
    lead: 'ANANTA est téléchargeable gratuitement. Ce pack est un contenu payant optionnel : il ne constitue ni un accès au jeu, ni un accès anticipé, ni un déblocage de personnage confirmé.',
    caption: 'Visuel officiel et liste des objets du pack de précommande PlayStation.',
    item: 'Objet',
    qty: 'Quantité',
    price: 'Les prix régionaux relevés étaient de 9,99 $ US, 84 HK$, 1 580 JPY et 68 CNY. La page locale du PlayStation Store fait foi au moment de l’achat.',
    source: 'Fiche PlayStation Store'
  },
  es: {
    heading: 'Paquete de suministros por reserva en PS5',
    lead: 'ANANTA se puede descargar gratis. El paquete es un complemento de pago opcional; no es un pase de entrada, acceso anticipado ni un desbloqueo confirmado de personaje.',
    caption: 'Imagen oficial y lista de objetos del paquete de reserva de PlayStation.',
    item: 'Objeto',
    qty: 'Cantidad',
    price: 'Los precios regionales consultados fueron 9,99 USD, 84 HKD, 1580 JPY y 68 CNY. La ficha local de PlayStation Store manda en el momento de la compra.',
    source: 'Ficha de PlayStation Store'
  },
  'pt-BR': {
    heading: 'Pacote de suprimentos de pré-venda para PS5',
    lead: 'O ANANTA é gratuito para baixar. O pacote é um conteúdo pago opcional; não é acesso ao jogo, acesso antecipado nem desbloqueio confirmado de personagem.',
    caption: 'Arte oficial e lista de itens do pacote de pré-venda da PlayStation.',
    item: 'Item',
    qty: 'Quantidade',
    price: 'Os preços regionais verificados foram US$ 9,99, HK$ 84, JP¥ 1.580 e CN¥ 68. A página local da PlayStation Store prevalece na compra.',
    source: 'Página na PlayStation Store'
  },
  'zh-Hant': {
    heading: 'PS5 預購補給包',
    lead: '《ANANTA》遊戲本體可免費下載。補給包是選購的付費追加內容，不是遊戲入場資格、搶先遊玩權限，也不是已確認的角色解鎖。',
    caption: 'PlayStation 官方預購補給包宣傳圖與道具清單。',
    item: '道具',
    qty: '數量',
    price: '已查到的地區價格包含美服 9.99 美元、港服 84 港幣、日服 1,580 日圓與國服 68 元人民幣；實際價格、語言與權益以購買時當地 PlayStation Store 頁面為準。',
    source: 'PlayStation Store 頁面'
  }
};

const OPTIONAL_LABEL = {
  en: 'Optional purchase',
  ja: '任意購入コンテンツ',
  ko: '선택 구매 콘텐츠',
  de: 'Optionaler Kauf',
  fr: 'Achat optionnel',
  es: 'Compra opcional',
  'pt-BR': 'Compra opcional',
  'zh-Hant': '選購內容'
};

const BEGINNER_JOB_GUIDE_SLUGS = new Set(['taffy', 'richie', 'seymour']);
const BEGINNER_JOB_GUIDE_COPY = {
  en: 'See how {name}’s demonstrated job loop fits the first-session checklist in the <a href="../guides/beginner-guide.html#jobs">beginner guide</a>.',
  ja: '<a href="../guides/beginner-guide.html#jobs">初心者ガイド</a>の初回プレイチェックリストで、{name}の職業ループを確認できます。',
  ko: '<a href="../guides/beginner-guide.html#jobs">초보자 가이드</a>의 첫 플레이 체크리스트에서 {name}의 직업 루프를 확인하세요.',
  de: 'Im <a href="../guides/beginner-guide.html#jobs">Einsteiger-Guide</a> siehst du, wie der gezeigte Berufsloop von {name} in die Checkliste für die erste Sitzung passt.',
  fr: 'Le <a href="../guides/beginner-guide.html#jobs">guide débutant</a> replace la boucle de métier montrée pour {name} dans la checklist de première session.',
  es: 'La <a href="../guides/beginner-guide.html#jobs">guía para principiantes</a> sitúa el ciclo de trabajo mostrado de {name} en la lista de la primera sesión.',
  'pt-BR': 'O <a href="../guides/beginner-guide.html#jobs">guia para iniciantes</a> relaciona o ciclo de trabalho demonstrado de {name} com a checklist da primeira sessão.',
  'zh-Hant': '可在<a href="../guides/beginner-guide.html#jobs">新手指南</a>的首次遊玩檢查清單中，對照{name}已展示的職業循環。'
};

const SUPPLY_ITEMS = {
  en: [
    ['Spotlight Invitation', '×2'],
    ['Energy Recharge Brick', '×2'],
    ['Advanced Combat Guide', '×5'],
    ['Whetstone', '×5'],
    ['Golvent', '×100,000']
  ],
  ja: [
    ['スペシャル招待状', '×2'],
    ['リチャージブロック', '×2'],
    ['上級戦闘ガイド', '×5'],
    ['砥石', '×5'],
    ['ハブリットコイン', '×100,000']
  ],
  ko: [
    ['스페셜 초대장', '×2'],
    ['대형 활력 에너지바', '×2'],
    ['상급 전투 가이드', '×5'],
    ['연마석', '×5'],
    ['골벤', '×100,000']
  ],
  de: [
    ['Spotlight-Einladung', '×2'],
    ['Energieladeblock', '×2'],
    ['Kampf-Guide: Fortgeschritten', '×5'],
    ['Wetzstein', '×5'],
    ['Golvent', '×100,000']
  ],
  fr: [
    ['Invitation « Sous les projecteurs »', '×2'],
    ['Brique de recharge d’énergie', '×2'],
    ['Guide de combat avancé', '×5'],
    ['Pierre à aiguiser', '×5'],
    ['Golvent', '×100,000']
  ],
  es: [
    ['Invitación destacada', '×2'],
    ['Recarga de vitalidad', '×2'],
    ['Guía de combate avanzada', '×5'],
    ['Piedra de afilar', '×5'],
    ['Golvent', '×100,000']
  ],
  'pt-BR': [
    ['Convite Destaque', '×2'],
    ['Bloco de Recarga de Energia', '×2'],
    ['Guia de combate avançado', '×5'],
    ['Pedra de Amolar', '×5'],
    ['Golvents', '×100,000']
  ],
  'zh-Hant': [
    ['特輯請柬', '×2'],
    ['活力充能磚', '×2'],
    ['進階作戰指南', '×5'],
    ['磨刀石', '×5'],
    ['金約幣', '×100,000']
  ]
};

function localeCode(locale) {
  return locale?.code || 'en';
}

const BIRTHPLACES = {
  ja: '新啓',
  ko: '신계',
  'zh-Hant': '新啟'
};

function formatBirthday(birthday, code) {
  const [month, day] = birthday;
  const formatLocale = code === 'zh-Hant' ? 'zh-TW' : code;
  return new Intl.DateTimeFormat(formatLocale, { month: 'long', day: 'numeric' })
    .format(new Date(2000, month - 1, day));
}

function sourceUrl(noteId) {
  return `https://www.xiaohongshu.com/explore/${noteId}`;
}

export function enhanceCharacterDossier(html, options = {}) {
  const { sourcePath = '', locale = {}, meta = {} } = options;
  const slug = sourcePath.startsWith('characters/')
    ? sourcePath.split('/').pop().replace('.html', '')
    : '';
  const data = DOSSIERS[slug];
  if (!data || html.includes('data-official-dossier="2026-12"')) return html;

  const code = localeCode(locale);
  const copy = CHARACTER_COPY[code] || CHARACTER_COPY.en;
  const displayName = meta.headline || slug;
  const birthplace = BIRTHPLACES[code] || 'Nova City';
  const noteId = XHS_NOTES[slug];
  if (meta) {
    meta.image = `https://anantacompass.com/assets/launch-2026-12/${slug}-card.webp`;
  }
  html = applySocialSeo(html, meta, slug, code);

  const guideTemplate = BEGINNER_JOB_GUIDE_COPY[code] || BEGINNER_JOB_GUIDE_COPY.en;
  const loreIntro = renderLoreIntro(slug, code);
  const guideBlock = BEGINNER_JOB_GUIDE_SLUGS.has(slug)
    ? `\n      ${`<p class="profile-guide-link">${guideTemplate.replaceAll('{name}', displayName)}</p>`}`
    : '';

  const section = `
<section class="catblock launch-refresh official-dossier" data-official-dossier="2026-12">
  <div class="wrap">
    <div class="prose">
      <h2 id="official-profile-december-2026">${copy.heading}</h2>
      <p>${copy.intro}</p>
      ${loreIntro}${guideBlock}
      <div class="tblwrap">
        <table class="dt">
          <tbody>
            <tr><th>${copy.birthday}</th><td>${formatBirthday(data.birthday, code)}</td></tr>
            <tr><th>${copy.age}</th><td>${data.age}</td></tr>
            <tr><th>${copy.birthplace}</th><td>${birthplace}</td></tr>
          </tbody>
        </table>
      </div>
      <figure style="margin:22px 0">
        <img src="${ASSET_BASE}/${slug}-card.webp" alt="${displayName} — ${copy.cardCaption}" loading="lazy" width="1080" height="1920" style="width:100%;max-width:720px;height:auto;border-radius:14px;border:1px solid var(--line2)">
        <figcaption>${copy.cardCaption}</figcaption>
      </figure>
      ${renderSocialRelations(slug, code, 'h2', { includeNameNote: true })}
      <figure style="margin:22px 0">
        <img src="${ASSET_BASE}/${slug}-relations.webp" alt="${displayName} — ${copy.relationCaption}" loading="lazy" width="1080" height="1920" style="width:100%;max-width:720px;height:auto;border-radius:14px;border:1px solid var(--line2)">
        <figcaption>${copy.relationCaption}</figcaption>
      </figure>
      <p class="launch-sources"><strong>${copy.source}:</strong> <a href="${sourceUrl(noteId)}" target="_blank" rel="noopener noreferrer">${copy.sourceName}</a></p>
    </div>
  </div>
</section>`;

  const tieband = html.indexOf('<section class="tieband">');
  if (tieband >= 0) return html.slice(0, tieband) + section + html.slice(tieband);
  return html.replace(/<\/main>/i, `${section}\n</main>`);
}

export function enhanceStoreOffer(html, options = {}) {
  const { sourcePath = '', locale = {} } = options;
  if (sourcePath !== 'guides/release-date-platforms.html') return html;
  if (html.includes('data-store-offer="ps5-supply-pack"')) return html;

  const code = localeCode(locale);
  const copy = STORE_COPY[code] || STORE_COPY.en;
  const items = SUPPLY_ITEMS[code] || SUPPLY_ITEMS.en;
  const optionalLabel = OPTIONAL_LABEL[code] || OPTIONAL_LABEL.en;

  const section = `
<section class="catblock launch-refresh store-offer" data-store-offer="ps5-supply-pack">
  <div class="wrap">
    <div class="prose">
      <h2 id="ps5-supply-pack">${copy.heading}</h2>
      <div class="note"><span class="ntitle">${optionalLabel}</span>${copy.lead}</div>
      <figure style="margin:20px 0">
        <img src="${ASSET_BASE}/ps5-supply-pack.webp" alt="${copy.caption}" loading="lazy" width="1920" height="1080" style="width:100%;height:auto;border-radius:14px;border:1px solid var(--line2)">
        <figcaption>${copy.caption}</figcaption>
      </figure>
      <div class="tblwrap">
        <table class="dt">
          <thead><tr><th>${copy.item}</th><th>${copy.qty}</th></tr></thead>
          <tbody>
            ${items.map(([name, qty]) => `<tr><td><strong>${name}</strong></td><td>${qty}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p>${copy.price}</p>
      <p class="launch-sources"><strong>${copy.source}:</strong> <a href="https://store.playstation.com/en-us/product/HP7588-PPSA18051_00-0779737801174498" target="_blank" rel="noopener noreferrer">PlayStation Store</a> · <a href="https://www.xiaohongshu.com/explore/6b16eb190000000014018c6c" target="_blank" rel="noopener noreferrer">Xiaohongshu announcement</a></p>
    </div>
  </div>
</section>`;

  const faqIndex = html.search(/<section\b[^>]*id="faq-preview"/i);
  if (faqIndex >= 0) return html.slice(0, faqIndex) + section + html.slice(faqIndex);
  return html.replace(/<\/main>/i, `${section}\n</main>`);
}
