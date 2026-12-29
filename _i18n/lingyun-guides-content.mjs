import { locations } from './world-db/locations.mjs';

export const LINGYUN_LAST_UPDATED = '2026-12-29';
export const LINGYUN_OG_IMAGES = {};

const LOC_BY_ID = new Map(locations.map((loc) => [loc.id, loc]));
const CODES = ['en', 'ja', 'ko', 'de', 'fr', 'es', 'pt-BR', 'zh-Hant'];

const ROAMING_IDS = [
  'weilan', 'bachong', 'diurnal-port', 'n-8', 'tabletop-game-corner',
  'red-panda-workshop', 'smart-salon', 'riptide-hotel', 'wutong-building', 'melodic'
];
const FOOD_IDS = [
  'tea-time', 'fuli-milk-tea', 'serene-cloud', 'gather-inn', 'boreas-restaurant',
  'jade-essence', 'tides-edge', 'zhiwei-house', 'ayus-noodle-shop', 'old-stove-hot-pot'
];

export const FACTIONS = [
  { id: 'jinghu', img: 'assets/lingyun/factions-jinghu.jpg', group: 'public', w: 1328, h: 850,
    name: { en: 'Jinghu Institute', ja: '鏡湖学院', ko: '징후 학원', de: 'Jinghu-Institut', fr: 'Institut Jinghu', es: 'Instituto Jinghu', 'pt-BR': 'Instituto Jinghu', 'zh-Hant': '鏡湖學院' },
    desc: {
      en: 'A well-known comprehensive higher-education institution on the shore of Weilan Lake, combining teaching, research and an open campus atmosphere. Lake views and a scholarly air go hand in hand here, making it an important place for Lingyun’s young people to study and explore the future.',
      ja: '未瀾湖のほとりに位置する総合学府。教育、研究、開かれたキャンパスの雰囲気を兼ね備える。湖の景色と書香が寄り添い、凌雲の若者が学び未来を探る重要な場所となっている。',
      ko: '웨이란호 기슭에 자리한 종합 학부로 교육, 연구, 개방된 캠퍼스 분위기를 아우른다. 호수 풍경과 학문의 향기가 함께하며, 링윈의 젊은이들이 배우고 미래를 탐색하는 중요한 공간이다.',
      de: 'Eine bekannte umfassende Hochschule am Ufer des Weilan-Sees, die Lehre, Forschung und eine offene Campus-Atmosphäre verbindet. Seeblick und gelehrter Geist gehören hier zusammen; ein wichtiger Ort für Lingyuns Jugend, zu lernen und die Zukunft zu erkunden.',
      fr: 'Un établissement d’enseignement supérieur réputé au bord du lac Weilan, alliant enseignement, recherche et ambiance de campus ouverte. Paysage lacustre et esprit savant s’y accompagnent : un lieu clé pour les jeunes de Lingyun qui étudient et explorent l’avenir.',
      es: 'Una conocida institución de educación superior junto al lago Weilan, que combina docencia, investigación y un ambiente de campus abierto. El paisaje del lago y el aire académico van de la mano: un lugar clave para que los jóvenes de Lingyun estudien y exploren el futuro.',
      'pt-BR': 'Uma instituição de ensino superior reconhecida às margens do Lago Weilan, que reúne ensino, pesquisa e um clima de campus aberto. A vista do lago e o ar acadêmico caminham juntos, tornando-a um ponto importante para os jovens de Lingyun estudarem e explorarem o futuro.',
      'zh-Hant': '坐落於未瀾湖畔的知名綜合類學府，兼具教學、科研與開放的校園氛圍。湖光與書卷氣相伴，是凌雲年輕人求學與探索未來的重要去處。'
    } },
  { id: 'bureau', img: 'assets/lingyun/factions-bureau.jpg', group: 'public', w: 1328, h: 778,
    name: { en: 'Lingjing Administration', ja: '霊境管理局', ko: '영경 관리국', de: 'Lingjing-Verwaltung', fr: 'Administration du Lingjing', es: 'Administración del Lingjing', 'pt-BR': 'Administração do Lingjing', 'zh-Hant': '靈境管理局' },
    desc: {
      en: 'Lingyun’s official agency for Chaos-related affairs. It mainly handles Chaos incident response and Lingjing registration and management, and provides citizens with superpower certification and safety guidance.',
      ja: '凌雲市で混厄（カオス）関連事務を担う公式機関。混厄事件への対応、霊境の登録・管理を主務とし、市民に特異能力の認定と安全案内を提供する。',
      ko: '링윈시에서 혼액(카오스) 관련 업무를 담당하는 공식 기관. 혼액 사건 대응과 영경 등록·관리를 주로 맡으며, 시민에게 특이능력 인증과 안전 안내를 제공한다.',
      de: 'Lingyuns offizielle Behörde für Chaos-Angelegenheiten. Sie ist vor allem für die Bewältigung von Chaos-Vorfällen sowie Registrierung und Verwaltung von Lingjing zuständig und bietet Bürgern Bescheinigungen für außergewöhnliche Fähigkeiten sowie Sicherheitshinweise.',
      fr: 'L’agence officielle de Lingyun chargée des affaires liées au Chaos. Elle gère surtout les interventions sur les incidents de Chaos ainsi que l’enregistrement et la gestion des Lingjing, et fournit aux citoyens la certification des capacités spéciales et des consignes de sécurité.',
      es: 'La agencia oficial de Lingyun para asuntos relacionados con el Caos. Se encarga principalmente de responder a incidentes de Caos, del registro y gestión de los Lingjing, y de ofrecer a la ciudadanía certificación de habilidades especiales y orientación de seguridad.',
      'pt-BR': 'A agência oficial de Lingyun para assuntos relacionados ao Caos. Cuida principalmente da resposta a incidentes de Caos, do registro e gestão dos Lingjing e de fornecer à população certificação de habilidades especiais e orientações de segurança.',
      'zh-Hant': '凌雲市負責混厄相關事務的官方機構，主要承擔混厄事件處置、靈境登記管理，並為市民提供特異功能認證與安全指引。'
    } },
  { id: 'zenith', img: 'assets/lingyun/factions-zenith.jpg', group: 'business', w: 508, h: 252,
    name: { en: 'Zenith Project', ja: 'Zenith Project', ko: 'Zenith Project', de: 'Zenith Project', fr: 'Zenith Project', es: 'Zenith Project', 'pt-BR': 'Zenith Project', 'zh-Hant': '雲宙計劃' },
    desc: {
      en: 'A tech company known for developing and manufacturing robots, drones and other smart devices. Its products are everywhere on Lingyun’s streets and are an important source of the city’s futuristic feel.',
      ja: 'ロボットやドローンなどスマート機器の研究開発・製造で知られるテック企業。製品は凌雲の街の至るところにあり、この都市の「未来感」の重要な源となっている。',
      ko: '로봇, 드론 등 스마트 기기의 연구개발과 제조로 알려진 기술 기업. 제품이 링윈 거리 곳곳에 있어 이 도시의 ‘미래감’을 만드는 중요한 원천이다.',
      de: 'Ein Tech-Unternehmen, bekannt für Entwicklung und Fertigung von Robotern, Drohnen und anderen intelligenten Geräten. Seine Produkte sind überall in Lingyuns Straßen präsent und eine wichtige Quelle für das Zukunftsgefühl der Stadt.',
      fr: 'Une entreprise technologique connue pour la conception et la fabrication de robots, de drones et d’autres appareils intelligents. Ses produits sont partout dans les rues de Lingyun et constituent une source majeure de l’impression futuriste de la ville.',
      es: 'Una empresa tecnológica conocida por desarrollar y fabricar robots, drones y otros dispositivos inteligentes. Sus productos están por todas las calles de Lingyun y son una fuente importante de la sensación futurista de la ciudad.',
      'pt-BR': 'Uma empresa de tecnologia conhecida por desenvolver e fabricar robôs, drones e outros dispositivos inteligentes. Seus produtos estão por todas as ruas de Lingyun e são uma fonte importante da sensação futurista da cidade.',
      'zh-Hant': '以機器人、無人機等智能設備研發製造為代表的科技企業，產品遍布凌雲街頭，是這座城市「未來感」的重要來源。'
    } },
  { id: 'nb', img: 'assets/lingyun/factions-nb.jpg', group: 'business', w: 508, h: 252,
    name: { en: 'N.B. Studios', ja: 'N.B. Studios', ko: 'N.B. Studios', de: 'N.B. Studios', fr: 'N.B. Studios', es: 'N.B. Studios', 'pt-BR': 'N.B. Studios', 'zh-Hant': '北方兄弟影業' },
    desc: {
      en: 'A film and television company with its own production base and contracted talent. It takes part in Lingyun’s film and television creation and performances, and is a familiar name for movie fans tracing screen stories and star footprints. Fang Ye is one of its artists.',
      ja: '撮影拠点と所属タレントを擁する映像企業。凌雲の映画・ドラマ制作や芸能活動に携わり、スクリーンの物語やスターの足跡を追うファンにはおなじみの名前。方野も同社所属の俳優だ。',
      ko: '촬영 기지와 소속 연예인을 보유한 영상 기업. 링윈의 영화·드라마 제작과 공연 활동에 참여하며, 스크린 이야기와 스타의 발자취를 좇는 팬들에게 친숙한 이름이다. 팡예도 이곳 소속 배우다.',
      de: 'Ein Film- und TV-Unternehmen mit eigenem Drehgelände und unter Vertrag stehenden Talenten. Es beteiligt sich an Lingyuns Film- und Fernsehproduktionen und ist Filmfans ein bekannter Name. Fang Ye ist einer seiner Künstler.',
      fr: 'Une société de cinéma et de télévision dotée de son propre studio et de talents sous contrat. Elle participe à la création audiovisuelle et aux spectacles de Lingyun, et son nom est familier aux fans. Fang Ye est l’un de ses artistes.',
      es: 'Una empresa de cine y televisión con su propio estudio de producción y talentos contratados. Participa en la creación audiovisual y los espectáculos de Lingyun, y es un nombre familiar para los aficionados. Fang Ye es uno de sus artistas.',
      'pt-BR': 'Uma produtora de cinema e TV com base de filmagem própria e artistas contratados. Participa da criação audiovisual e das apresentações de Lingyun, sendo um nome familiar para os fãs. Fang Ye é um de seus artistas.',
      'zh-Hant': '擁有影視基地與旗下藝人的影視企業，參與凌雲的影視創作與演藝活動，也是影迷追尋銀幕故事與明星足跡的熟悉名字。方野為其旗下藝人。'
    } },
  { id: 'sentinels', img: 'assets/lingyun/factions-sentinels.jpg', group: 'safety', w: 508, h: 252,
    name: { en: 'Lingyun Sentinels', ja: 'Lingyun Sentinels', ko: 'Lingyun Sentinels', de: 'Lingyun Sentinels', fr: 'Lingyun Sentinels', es: 'Lingyun Sentinels', 'pt-BR': 'Lingyun Sentinels', 'zh-Hant': '凌雲城安' },
    desc: {
      en: 'As written on the official card: “Chongxiao’s official agency responsible for public safety, mainly handling public order, traffic management, citizen dispute resolution and response to minor Chaos incidents, dedicated to maintaining the peace and stability of Chongxiao.”',
      ja: '公式カードの表記：重霄の公共安全を担う公式機関。主に治安維持、交通管理、市民間トラブルの処理、軽度の混厄事件への対応を担当し、重霄の平安と安定を守ることに尽力する。',
      ko: '공식 카드 문구: 충샤오의 공공 안전을 담당하는 공식 기관으로, 주로 치안 유지, 교통 관리, 시민 갈등 처리, 경미한 혼액 사건 대응을 맡아 충샤오의 평안과 안정을 유지하는 데 힘쓴다.',
      de: 'Laut offizieller Karte: „Chongxiao offizielle Behörde für öffentliche Sicherheit, die vor allem für Ordnung, Verkehrsmanagement, die Bearbeitung von Bürgerkonflikten und die Reaktion auf leichte Chaos-Vorfälle zuständig ist und sich für Frieden und Stabilität in Chongxiao einsetzt.“',
      fr: 'Selon la carte officielle : « l’agence officielle de Chongxiao chargée de la sécurité publique, responsable notamment de l’ordre public, de la circulation, du règlement des conflits entre citoyens et des incidents de Chaos mineurs, afin de maintenir la paix et la stabilité de Chongxiao. »',
      es: 'Según la tarjeta oficial: «la agencia oficial de Chongxiao encargada de la seguridad pública, sobre todo del orden público, la gestión del tráfico, la resolución de conflictos ciudadanos y la respuesta a incidentes de Caos leves, dedicada a mantener la paz y estabilidad de Chongxiao».',
      'pt-BR': 'Conforme o cartão oficial: “a agência oficial de Chongxiao responsável pela segurança pública, cuidando principalmente da ordem pública, do trânsito, da resolução de conflitos entre cidadãos e da resposta a incidentes leves de Caos, dedicada a manter a paz e a estabilidade de Chongxiao”.',
      'zh-Hant': '官方卡片文字：「重霄負責公共安全的官方機構，主要承擔治安維護、交通管理、市民衝突處理、輕度混厄事件應對等工作，致力於維護重霄的平安穩定。」'
    } }
];

const COMMON = {
  en: { home: 'Home', database: 'Database', back: 'Back to Database', view: 'View in Locations database', relatedTitle: 'Related pages', updated: ' · Last updated 29 December 2026.',
    related: [['locations.html', 'Locations database'], ['factions.html', 'Factions & Organizations'], ['cities/chongxiao.html', 'Chongxiao & Lingyun overview'], ['chaos-archive.html', 'Chaos explained']] },
  ja: { home: 'ホーム', database: 'データベース', back: 'データベースに戻る', view: 'ロケーションDBで見る', relatedTitle: '関連ページ', updated: ' · 最終更新：2026年12月29日。',
    related: [['locations.html', 'ロケーション一覧'], ['factions.html', '勢力と組織'], ['cities/chongxiao.html', '重霄・凌雲概要'], ['chaos-archive.html', '混厄とは']] },
  ko: { home: '홈', database: '데이터베이스', back: '데이터베이스로 돌아가기', view: '로케이션 DB에서 보기', relatedTitle: '관련 페이지', updated: ' · 최종 업데이트: 2026년 12월 29일.',
    related: [['locations.html', '로케이션 데이터베이스'], ['factions.html', '세력과 조직'], ['cities/chongxiao.html', '충샤오·링윈 개요'], ['chaos-archive.html', '혼액 설명']] },
  de: { home: 'Start', database: 'Datenbank', back: 'Zurück zur Datenbank', view: 'In der Ortsdatenbank ansehen', relatedTitle: 'Verwandte Seiten', updated: ' · Zuletzt aktualisiert am 29. Dezember 2026.',
    related: [['locations.html', 'Ortsdatenbank'], ['factions.html', 'Fraktionen & Organisationen'], ['cities/chongxiao.html', 'Chongxiao & Lingyun im Überblick'], ['chaos-archive.html', 'Chaos erklärt']] },
  fr: { home: 'Accueil', database: 'Base de données', back: 'Retour à la base', view: 'Voir dans la base des lieux', relatedTitle: 'Pages liées', updated: ' · Dernière mise à jour le 29 décembre 2026.',
    related: [['locations.html', 'Base des lieux'], ['factions.html', 'Factions et organisations'], ['cities/chongxiao.html', 'Aperçu de Chongxiao et Lingyun'], ['chaos-archive.html', 'Comprendre le Chaos']] },
  es: { home: 'Inicio', database: 'Base de datos', back: 'Volver a la base', view: 'Ver en la base de lugares', relatedTitle: 'Páginas relacionadas', updated: ' · Última actualización: 29 de diciembre de 2026.',
    related: [['locations.html', 'Base de lugares'], ['factions.html', 'Facciones y organizaciones'], ['cities/chongxiao.html', 'Resumen de Chongxiao y Lingyun'], ['chaos-archive.html', 'Qué es el Caos']] },
  'pt-BR': { home: 'Início', database: 'Banco de dados', back: 'Voltar ao banco de dados', view: 'Ver no banco de locais', relatedTitle: 'Páginas relacionadas', updated: ' · Última atualização em 29 de dezembro de 2026.',
    related: [['locations.html', 'Banco de locais'], ['factions.html', 'Facções e organizações'], ['cities/chongxiao.html', 'Visão geral de Chongxiao e Lingyun'], ['chaos-archive.html', 'Entenda o Caos']] },
  'zh-Hant': { home: '首頁', database: '資料庫', back: '返回資料庫', view: '在地點資料庫查看', relatedTitle: '相關頁面', updated: ' · 最後更新：2026年12月29日。',
    related: [['locations.html', '地點資料庫'], ['factions.html', '勢力與組織'], ['cities/chongxiao.html', '重霄與凌雲總覽'], ['chaos-archive.html', '混厄是什麼']] }
};

const CITY_UPDATE = {
  en: { kicker: '2026 official update', title: 'Explore Lingyun: places, factions and characters', lead: 'The official Lingyun Roaming Guide, Popular Dining Special and Faction Handbook are now indexed in the Locations database and the unified Factions & Organizations page, alongside Fang Ye and You Zhi profiles.', fangYe: 'Fang Ye', youZhi: 'You Zhi', footerOld: 'Last updated 13 December 2026.', footerNew: 'Last updated 29 December 2026.' },
  ja: { kicker: '2026年公式更新', title: '凌雲を知る：スポット・勢力・キャラクター', lead: '公式「凌雲漫遊ガイド」「人気グルメ特集」「凌雲勢力ハンドブック」の20スポットと5組織をロケーションDBと勢力・組織ページに整理し、Fang YeとYou Zhiのプロフィールも追加しました。', fangYe: 'Fang Ye', youZhi: 'You Zhi', footerOld: '最終更新：2026年12月13日。', footerNew: '最終更新：2026年12月29日。' },
  ko: { kicker: '2026 공식 업데이트', title: '링윈을 알아보기: 장소, 세력, 캐릭터', lead: '공식 링윈 로밍 가이드, 인기 미식 특집, 세력 핸드북의 20곳과 5개 조직을 로케이션 DB와 통합 세력·조직 페이지에 정리하고 Fang Ye, You Zhi 프로필도 추가했습니다.', fangYe: 'Fang Ye', youZhi: 'You Zhi', footerOld: '최종 업데이트: 2026년 12월 13일.', footerNew: '최종 업데이트: 2026년 12월 29일.' },
  de: { kicker: 'Offizielles Update 2026', title: 'Lingyun entdecken: Orte, Fraktionen und Figuren', lead: 'Die 20 Orte und 5 Organisationen aus dem offiziellen Lingyun-Roaming-Guide, Gastrospecial und Fraktionen-Handbuch sind jetzt in der Ortsdatenbank und der Seite „Fraktionen & Organisationen“ gebündelt; dazu kommen Fang Ye und You Zhi.', fangYe: 'Fang Ye', youZhi: 'You Zhi', footerOld: 'Zuletzt aktualisiert am 13. Dezember 2026.', footerNew: 'Zuletzt aktualisiert am 29. Dezember 2026.' },
  fr: { kicker: 'Mise à jour officielle 2026', title: 'Découvrir Lingyun : lieux, factions et personnages', lead: 'Les 20 lieux et 5 organisations des guides officiels de Lingyun sont désormais réunis dans la base des lieux et la page « Factions et organisations », avec les profils de Fang Ye et You Zhi.', fangYe: 'Fang Ye', youZhi: 'You Zhi', footerOld: 'Dernière mise à jour le 13 décembre 2026.', footerNew: 'Dernière mise à jour le 29 décembre 2026.' },
  es: { kicker: 'Actualización oficial 2026', title: 'Descubre Lingyun: lugares, facciones y personajes', lead: 'Los 20 lugares y 5 organizaciones de las guías oficiales de Lingyun ya están reunidos en la base de lugares y la página «Facciones y organizaciones», junto a los perfiles de Fang Ye y You Zhi.', fangYe: 'Fang Ye', youZhi: 'You Zhi', footerOld: 'Última actualización: 13 de diciembre de 2026.', footerNew: 'Última actualización: 29 de diciembre de 2026.' },
  'pt-BR': { kicker: 'Atualização oficial 2026', title: 'Conheça Lingyun: locais, facções e personagens', lead: 'Os 20 locais e 5 organizações dos guias oficiais de Lingyun agora estão no banco de locais e na página “Facções e organizações”, ao lado dos perfis de Fang Ye e You Zhi.', fangYe: 'Fang Ye', youZhi: 'You Zhi', footerOld: 'Última atualização em 13 de dezembro de 2026.', footerNew: 'Última atualização em 29 de dezembro de 2026.' },
  'zh-Hant': { kicker: '2026 官方更新', title: '走進凌雲：地點、勢力與角色', lead: '官方《凌雲漫遊指南》《人氣餐飲特輯》與《凌雲勢力手冊》的 20 處地點與 5 個組織，已整理進地點資料庫與「勢力與組織」頁，並收錄方野、柚枝角色檔案。', fangYe: '方野', youZhi: '柚枝', footerOld: '最後更新：2026年12月13日。', footerNew: '最後更新：2026年12月29日。' }
};
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function localize(obj, code) {
  if (!obj) return '';
  return obj[code] || obj.en || '';
}

function renderLocationCard(id, idx, code, common) {
  const loc = LOC_BY_ID.get(id);
  if (!loc) return '';
  const name = localize(loc.name, code);
  const enName = loc.name.en;
  const desc = localize(loc.desc, code);
  const type = localize(loc.type, code);
  const showEnglish = code !== 'en' && name !== enName;
  return `
        <article class="nf-card" id="${loc.id}">
          <a class="nf-media" href="locations.html#entry-${loc.id}">
            <img src="${loc.img}" alt="${escapeHtml(name)}" loading="lazy" width="888" height="502">
          </a>
          <div class="nf-body">
            <div class="nf-type">${escapeHtml(type)} · ${String(idx + 1).padStart(2, '0')}</div>
            <h3><a href="locations.html#entry-${loc.id}"><span class="nf-name">${escapeHtml(name)}</span>${showEnglish ? `<small>${escapeHtml(enName)}</small>` : ''}</a></h3>
            <p>${escapeHtml(desc)}</p>
            <p style="margin-top:12px"><a href="locations.html#entry-${loc.id}" style="color:var(--accent);font-weight:700;font-size:12.5px">${escapeHtml(common.view)} →</a></p>
          </div>
        </article>`;
}

function renderFactionCard(f, code, ui) {
  const name = localize(f.name, code);
  const desc = localize(f.desc, code);
  const enName = f.name.en;
  const showEnglish = code !== 'zh-Hant' && name !== enName;
  return `
        <article class="nf-card" id="${f.id}">
          <div class="nf-media">
            <img src="${f.img}" alt="${escapeHtml(name)}" loading="lazy" width="${f.w}" height="${f.h}" style="aspect-ratio:${f.w}/${f.h}">
          </div>
          <div class="nf-body">
            <div class="nf-type">${escapeHtml(ui.groupTitles[f.group])}</div>
            <h3><span class="nf-name">${escapeHtml(name)}</span>${showEnglish ? `<small>${escapeHtml(enName)}</small>` : ''}</h3>
            <p>${escapeHtml(desc)}</p>
          </div>
        </article>`;
}

function renderPage(slug, page, code) {
  const ui = page.copy[code] || page.copy.en;
  const common = COMMON[code] || COMMON.en;
  const related = common.related;
  const faqs = ui.faqs.map(([q, a]) => `
        <div class="ans rv">
          <h3>${escapeHtml(q)}</h3>
          <p>${escapeHtml(a)}</p>
        </div>`).join('');
  const relatedLinks = related.map(([href, label]) => `<a href="${href}">${escapeHtml(label)}</a>`).join('\n        ');

  let bodySections = '';
  if (page.type === 'guide') {
    const cards = page.ids.map((id, i) => renderLocationCard(id, i, code, common)).join('\n');
    bodySections = `
      <section class="nf-group" id="stops">
        <div class="nf-group-head">
          <h2>${escapeHtml(ui.allItems)}</h2>
          <span>${page.ids.length}</span>
        </div>
        <div class="nf-list">${cards}
        </div>
      </section>`;
  } else {
    const groups = ['public', 'business', 'safety'];
    bodySections = groups.map((group) => {
      const items = FACTIONS.filter((f) => f.group === group);
      const cards = items.map((f) => renderFactionCard(f, code, ui)).join('\n');
      return `
      <section class="nf-group" id="group-${group}">
        <div class="nf-group-head">
          <h2>${escapeHtml(ui.groupTitles[group])}</h2>
          <span>${items.length}</span>
        </div>
        <div class="nf-list">${cards}
        </div>
      </section>`;
    }).join('');
  }

  return `
<main>
  <section class="pagehead">
    <div class="wrap">
      <nav class="crumb"><a href="index.html">${escapeHtml(common.home)}</a><span>›</span><a href="database.html">${escapeHtml(common.database)}</a><span>›</span><span>${escapeHtml(ui.h1)}</span></nav>
      <div class="kicker">${escapeHtml(ui.kicker)}</div>
      <h1>${escapeHtml(ui.h1)}</h1>
      <div class="chips">${ui.chips.map((chip) => `<span class="chip2 hi">${escapeHtml(chip)}</span>`).join('')}</div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="nf-intro-grid">
        <div class="nf-intro-copy">
          <p>${escapeHtml(ui.intro1)}</p>
          <p>${escapeHtml(ui.intro2)}</p>
          <div class="nf-source-note">${escapeHtml(ui.note)}</div>
        </div>
        <figure class="nf-cover-card">
          <img src="${page.cover}" alt="${escapeHtml(ui.coverAlt)}" fetchpriority="high" width="${page.coverW}" height="${page.coverH}">
        </figure>
      </div>
      ${bodySections}
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="sec-head rv"><div><div class="kicker">${escapeHtml(common.database)}</div><h2>${escapeHtml(common.relatedTitle)}</h2></div></div>
      <div class="db-related-links" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr))">
        ${relatedLinks}
      </div>
    </div>
  </section>

  <section id="faq-preview" style="background:var(--bg2);border-block:1px solid var(--line2)">
    <div class="wrap nf-faq">
      <div class="sec-head rv"><div><div class="kicker">${escapeHtml(ui.faqKicker)}</div><h2>${escapeHtml(ui.faqTitle)}</h2></div></div>
      <div class="answers">${faqs}
      </div>
      <p style="margin-top:24px"><a class="btn btn-ghost" href="database.html">${escapeHtml(common.back)}</a></p>
    </div>
  </section>
</main>`;
}

function renderCityUpdate(code) {
  const copy = CITY_UPDATE[code] || CITY_UPDATE.en;
  const common = COMMON[code] || COMMON.en;
  const links = [
    [common.related[0][0], common.related[0][1]],
    [common.related[1][0], common.related[1][1]],
    [common.related[2][0], common.related[2][1]],
    ['characters/fang-ye.html', copy.fangYe],
    ['characters/you-zhi.html', copy.youZhi]
  ].map(([href, label]) => `<a href="../${href}">${escapeHtml(label)}</a>`).join('\n        ');

  return `
<section class="catblock" data-lingyun-update="${LINGYUN_LAST_UPDATED}">
  <div class="wrap">
    <div class="sec-head rv"><div><div class="kicker">${escapeHtml(copy.kicker)}</div><h2>${escapeHtml(copy.title)}</h2></div></div>
    <p>${escapeHtml(copy.lead)}</p>
    <div class="db-related-links" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">
        ${links}
    </div>
  </div>
</section>`;
}

export function enhanceLingyunPages(html, options = {}) {
  const { sourcePath = '', locale = 'en' } = options;
  const code = typeof locale === 'string' ? locale : (locale.code || 'en');
  const common = COMMON[code] || COMMON.en;

  if (sourcePath === 'cities/chongxiao.html') {
    const copy = CITY_UPDATE[code] || CITY_UPDATE.en;
    let next = html;
    if (!next.includes('data-lingyun-update=')) {
      next = next.replace(/<\/main>/i, `${renderCityUpdate(code)}\n</main>`);
    }
    if (copy.footerOld && next.includes(copy.footerOld)) {
      next = next.replace(copy.footerOld, copy.footerNew);
    }
    return next;
  }

  if (sourcePath === 'characters/fang-ye.html' || sourcePath === 'characters/you-zhi.html') {
    const updated = sourcePath.endsWith('fang-ye.html') ? '28 December 2026' : '29 December 2026';
    return html.replace(/Last updated 18 December 2026\./, `Last updated ${updated}.`);
  }

  return html;
}

export const LINGYUN_PAGE_SLUGS = [];
