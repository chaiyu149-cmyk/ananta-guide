// Unified Factions & Organizations page for ANANTA Guide Hub.
// Combines the 13 organizations from the official Nova Faction Handbook
// and the 5 organizations from the official Lingyun Faction Handbook.
import { ORGS as NOVA_ORGS } from './nova-factions-content.mjs';
import { FACTIONS as LINGYUN_FACTIONS } from './lingyun-guides-content.mjs';

const SUPPORTED = ['en', 'ja', 'ko', 'de', 'fr', 'es', 'pt-BR', 'zh-Hant'];
const ASC = (code, o) => (code === 'zh-Hant' ? (o['zh-Hant'] || o.zh || o.en) : (o[code] || o.en));

const UI = {
  en: {
    home: 'Home', database: 'Database', back: 'Back to Database', relatedTitle: 'Related pages', updated: ' · Last updated 29 December 2026.',
    kicker: 'Official handbook archive', h1: 'Factions & Organizations',
    intro1: 'Nova City and Lingyun are shaped by far more than the people in the spotlight. Public agencies, companies, neighborhood shops, street networks and public-safety bodies all leave their mark on daily life.',
    intro2: 'This archive collects 18 organizations from the official Nova Faction Handbook and Lingyun Faction Handbook in one place. Each entry keeps the handbook wording, card image and city grouping, so you can compare who does what in both cities.',
    chips: ['18 organizations', 'Nova City · Lingyun', 'Official handbook cards'],
    coverAlt: 'Covers of the official Nova Faction Handbook and Lingyun Faction Handbook',
    coverNote: 'Left: Nova Faction Handbook. Right: Lingyun Faction Handbook.',
    jumpTitle: 'Jump to a city', jumpNova: 'Nova City · 13 organizations', jumpLingyun: 'Lingyun · 5 organizations',
    source: 'Source: the official 《Nova Faction Handbook》 and 《Lingyun Faction Handbook》 published by ANANTA. Development material; the release version may differ.',
    groups: {
      'nova-public': ['Nova City · Public agencies', 'Agencies named in the public-force section of the Nova handbook.'],
      'nova-business': ['Nova City · Businesses & services', 'Commercial organizations, shops and service providers from the Nova handbook.'],
      'nova-network': ['Nova City · Networks & street groups', 'Networks, workshops, entertainment and street-level groups from the Nova handbook.'],
      'lingyun-public': ['Lingyun · Public institutions', 'Public institutions introduced in the Lingyun Faction Handbook.'],
      'lingyun-business': ['Lingyun · Commercial organizations', 'Companies shaping Lingyun’s technology and entertainment scenes.'],
      'lingyun-safety': ['Lingyun · Public safety', 'The public-safety agency introduced in the Lingyun Faction Handbook.']
    },
    pageLabel: 'Handbook p.',
    faqKicker: 'Factions FAQ', faqTitle: 'Questions about the organizations',
    faqs: [
      ['Is this page official?', 'The names, descriptions and card images are organized from the official Nova Faction Handbook and Lingyun Faction Handbook published on ANANTA’s social channels. This is an independent fan archive, not an official NetEase or Naked Rain page.'],
      ['Are all 18 organizations playable factions?', 'No. The handbooks introduce public agencies, companies, shops, networks and public-safety bodies connected to Nova City and Lingyun. They do not confirm joinable factions, reputation systems, quests or rewards in the release version.'],
      ['Why are the organizations grouped by city and category?', 'Each city keeps the grouping used by its own handbook: public agencies, businesses, networks and street groups in Nova; public institutions, commercial organizations and public safety in Lingyun. Where names overlap but the English wording is unconfirmed, entries are kept separate rather than merged.']
    ],
    related: [['locations.html', 'Locations database'], ['cities/nova-city.html', 'Nova City overview'], ['cities/chongxiao.html', 'Chongxiao & Lingyun overview'], ['characters.html', 'Characters & factions'], ['chaos-archive.html', 'Chaos explained']]
  },
  ja: {
    home: 'ホーム', database: 'データベース', back: 'データベースに戻る', relatedTitle: '関連ページ', updated: ' · 最終更新：2026年12月29日。',
    kicker: '公式ハンドブック・アーカイブ', h1: '勢力と組織',
    intro1: '新啓と凌雲を形作るのは、スポットライトを浴びる人物だけではない。公共機関、企業、街角の店、ストリートのネットワーク、治安機関が、それぞれ日々の暮らしに影を落としている。',
    intro2: 'このアーカイブは、公式「新啓勢力ハンドブック」と「凌雲勢力ハンドブック」の18組織を一か所にまとめたもの。ハンドブックの文章、カード画像、都市ごとの分類を保ち、二つの都市で誰が何を担うかを比べられる。',
    chips: ['18組織', '新啓・凌雲', '公式ハンドブックカード'],
    coverAlt: '公式「新啓勢力ハンドブック」と「凌雲勢力ハンドブック」の表紙',
    coverNote: '左：新啓勢力ハンドブック。右：凌雲勢力ハンドブック。',
    jumpTitle: '都市から探す', jumpNova: '新啓・13組織', jumpLingyun: '凌雲・5組織',
    source: '出典はANANTA公式の《新啓勢力ハンドブック》《凌雲勢力ハンドブック》。開発中素材であり、正式版と異なる可能性があります。',
    groups: {
      'nova-public': ['新啓・公共勢力', '新啓ハンドブックの公共勢力セクションに掲載された機関。'],
      'nova-business': ['新啓・企業とサービス', '新啓ハンドブックに登場する商業組織、店舗、サービス業。'],
      'nova-network': ['新啓・ネットワークと街の組織', '新啓ハンドブックに登場するネットワーク、工房、娯楽、ストリート組織。'],
      'lingyun-public': ['凌雲・公共機関', '凌雲勢力ハンドブックで紹介された公共機関。'],
      'lingyun-business': ['凌雲・商業組織', '凌雲のテクノロジーと芸能の風景を形作る企業。'],
      'lingyun-safety': ['凌雲・公共安全', '凌雲勢力ハンドブックで紹介された治安機関。']
    },
    pageLabel: 'ハンドブック p.',
    faqKicker: '勢力FAQ', faqTitle: '組織に関する質問',
    faqs: [
      ['このページは公式ですか？', '公式「新啓勢力ハンドブック」「凌雲勢力ハンドブック」の名称・説明・カード画像を整理した独立ファンアーカイブであり、NetEaseやNaked Rainの公式ページではありません。'],
      ['18組織はすべてプレイ可能な勢力ですか？', 'いいえ。ハンドブックが紹介するのは、新啓と凌雲に関わる公共機関、企業、店舗、ネットワーク、治安機関です。正式版で加入できる勢力や評判システム、任務、報酬は確認されていません。'],
      ['なぜ都市と分類ごとに分けているのですか？', '各都市のハンドブックの分類をそのまま残しています。新啓は公共勢力・企業・ネットワークと街の組織、凌雲は公共機関・商業組織・公共安全です。英語名の重なりが未確認の場合は、統合せず別項目として扱います。']
    ],
    related: [['locations.html', 'ロケーション一覧'], ['cities/nova-city.html', '新啓概要'], ['cities/chongxiao.html', '重霄・凌雲概要'], ['characters.html', 'キャラクターと勢力'], ['chaos-archive.html', '混厄とは']]
  },
  ko: {
    home: '홈', database: '데이터베이스', back: '데이터베이스로 돌아가기', relatedTitle: '관련 페이지', updated: ' · 최종 업데이트: 2026년 12월 29일.',
    kicker: '공식 핸드북 아카이브', h1: '세력과 조직',
    intro1: '신계와 링윈을 만드는 것은 조명을 받는 인물만이 아니다. 공공 기관, 기업, 동네 가게, 거리 네트워크, 치안 기관이 모두 일상에 각자의 흔적을 남긴다.',
    intro2: '이 아카이브는 공식 신계 세력 핸드북과 링윈 세력 핸드북의 18개 조직을 한곳에 모았다. 핸드북 문구와 카드 이미지, 도시별 분류를 유지해 두 도시에서 누가 어떤 역할을 맡는지 비교할 수 있다.',
    chips: ['조직 18곳', '신계·링윈', '공식 핸드북 카드'],
    coverAlt: '공식 신계 세력 핸드북과 링윈 세력 핸드북 표지',
    coverNote: '왼쪽: 신계 세력 핸드북. 오른쪽: 링윈 세력 핸드북.',
    jumpTitle: '도시별로 보기', jumpNova: '신계 · 조직 13곳', jumpLingyun: '링윈 · 조직 5곳',
    source: '출처는 ANANTA 공식 《신계 세력 핸드북》《링윈 세력 핸드북》입니다. 개발 중 자료이며 정식 버전과 다를 수 있습니다.',
    groups: {
      'nova-public': ['신계 · 공공 기관', '신계 핸드북 공공 세력 섹션에 소개된 기관.'],
      'nova-business': ['신계 · 기업과 서비스', '신계 핸드북에 등장하는 상업 조직, 상점, 서비스 업체.'],
      'nova-network': ['신계 · 네트워크와 거리 조직', '신계 핸드북에 등장하는 네트워크, 공방, 엔터테인먼트, 거리 조직.'],
      'lingyun-public': ['링윈 · 공공 기관', '링윈 세력 핸드북에서 소개한 공공 기관.'],
      'lingyun-business': ['링윈 · 상업 조직', '링윈의 기술과 엔터테인먼트 풍경을 만드는 기업.'],
      'lingyun-safety': ['링윈 · 공공 안전', '링윈 세력 핸드북에서 소개한 치안 기관.']
    },
    pageLabel: '핸드북 p.',
    faqKicker: '세력 FAQ', faqTitle: '조직 관련 질문',
    faqs: [
      ['이 페이지는 공식인가요?', '공식 신계 세력 핸드북과 링윈 세력 핸드북의 이름, 설명, 카드 이미지를 정리한 독립 팬 아카이브이며 NetEase 또는 Naked Rain의 공식 페이지가 아닙니다.'],
      ['18개 조직이 모두 플레이 가능한 세력인가요?', '아니요. 핸드북은 신계와 링윈에 연결된 공공 기관, 기업, 상점, 네트워크, 치안 기관을 소개합니다. 정식 버전의 가입 세력, 평판 시스템, 임무, 보상은 확인되지 않았습니다.'],
      ['왜 도시와 분류별로 나누었나요?', '각 도시 핸드북의 분류를 그대로 유지했습니다. 신계는 공공 세력·기업·네트워크와 거리 조직, 링윈은 공공 기관·상업 조직·공공 안전입니다. 영문 명칭의 일치가 확인되지 않으면 합치지 않고 별도 항목으로 두었습니다.']
    ],
    related: [['locations.html', '로케이션 데이터베이스'], ['cities/nova-city.html', '신계 개요'], ['cities/chongxiao.html', '충샤오·링윈 개요'], ['characters.html', '캐릭터와 세력'], ['chaos-archive.html', '혼액 설명']]
  },
  de: {
    home: 'Start', database: 'Datenbank', back: 'Zurück zur Datenbank', relatedTitle: 'Verwandte Seiten', updated: ' · Zuletzt aktualisiert am 29. Dezember 2026.',
    kicker: 'Offizielles Handbuch-Archiv', h1: 'Fraktionen & Organisationen',
    intro1: 'Nova City und Lingyun werden von weit mehr als den Figuren im Rampenlicht geprägt. Behörden, Unternehmen, Nachbarschaftsläden, Straßennetzwerke und Sicherheitsorgane hinterlassen alle Spuren im Alltag.',
    intro2: 'Dieses Archiv versammelt 18 Organisationen aus dem offiziellen Nova Faction Handbook und Lingyun Faction Handbook an einem Ort. Jeder Eintrag behält Handbuchtext, Kartenbild und Stadtgruppierung, damit du vergleichen kannst, wer in beiden Städten welche Rolle spielt.',
    chips: ['18 Organisationen', 'Nova City · Lingyun', 'Offizielle Handbuchkarten'],
    coverAlt: 'Cover des offiziellen Nova Faction Handbook und Lingyun Faction Handbook',
    coverNote: 'Links: Nova Faction Handbook. Rechts: Lingyun Faction Handbook.',
    jumpTitle: 'Nach Stadt springen', jumpNova: 'Nova City · 13 Organisationen', jumpLingyun: 'Lingyun · 5 Organisationen',
    source: 'Quelle: die offiziellen 《Nova Faction Handbook》 und 《Lingyun Faction Handbook》, veröffentlicht von ANANTA. Entwicklungsmaterial; die Release-Version kann abweichen.',
    groups: {
      'nova-public': ['Nova City · Öffentliche Behörden', 'Behörden aus dem Abschnitt „public force“ des Nova-Handbuchs.'],
      'nova-business': ['Nova City · Unternehmen & Dienste', 'Unternehmen, Läden und Dienstleister aus dem Nova-Handbuch.'],
      'nova-network': ['Nova City · Netzwerke & Straßengruppen', 'Netzwerke, Werkstätten, Unterhaltung und Straßengruppen aus dem Nova-Handbuch.'],
      'lingyun-public': ['Lingyun · Öffentliche Einrichtungen', 'Öffentliche Einrichtungen aus dem Lingyun-Faktionen-Handbuch.'],
      'lingyun-business': ['Lingyun · Unternehmen', 'Firmen, die Lingyuns Technologie- und Unterhaltungsszene prägen.'],
      'lingyun-safety': ['Lingyun · Öffentliche Sicherheit', 'Die Sicherheitsbehörde aus dem Lingyun-Faktionen-Handbuch.']
    },
    pageLabel: 'Handbuch S.',
    faqKicker: 'Fraktionen-FAQ', faqTitle: 'Fragen zu den Organisationen',
    faqs: [
      ['Ist diese Seite offiziell?', 'Namen, Beschreibungen und Kartenbilder stammen aus dem offiziellen Nova Faction Handbook und Lingyun Faction Handbook, die ANANTA auf seinen Social-Kanälen veröffentlicht hat. Dies ist ein unabhängiges Fan-Archiv, keine offizielle Seite von NetEase oder Naked Rain.'],
      ['Sind alle 18 Organisationen spielbare Fraktionen?', 'Nein. Die Handbücher stellen Behörden, Unternehmen, Läden, Netzwerke und Sicherheitsorgane rund um Nova City und Lingyun vor. Beitretbare Fraktionen, Rufsysteme, Quests oder Belohnungen der Release-Version werden nicht bestätigt.'],
      ['Warum sind die Organisationen nach Stadt und Kategorie gruppiert?', 'Jede Stadt behält die Gruppierung ihres Handbuchs: öffentliche Behörden, Unternehmen, Netzwerke und Straßengruppen in Nova; öffentliche Einrichtungen, Unternehmen und öffentliche Sicherheit in Lingyun. Bei unbestätigten englischen Namensüberschneidungen bleiben Einträge getrennt.']
    ],
    related: [['locations.html', 'Ortsdatenbank'], ['cities/nova-city.html', 'Nova City im Überblick'], ['cities/chongxiao.html', 'Chongxiao & Lingyun im Überblick'], ['characters.html', 'Charaktere & Fraktionen'], ['chaos-archive.html', 'Chaos erklärt']]
  },
  fr: {
    home: 'Accueil', database: 'Base de données', back: 'Retour à la base', relatedTitle: 'Pages liées', updated: ' · Dernière mise à jour le 29 décembre 2026.',
    kicker: 'Archives officielles des manuels', h1: 'Factions et organisations',
    intro1: 'Nova City et Lingyun sont façonnées par bien plus que les personnages sous les projecteurs. Agences publiques, entreprises, boutiques de quartier, réseaux de rue et organismes de sécurité laissent tous leur empreinte au quotidien.',
    intro2: 'Cette archive réunit 18 organisations issues des manuels officiels Nova Faction Handbook et Lingyun Faction Handbook. Chaque fiche conserve le texte du manuel, l’image de carte et le groupe de sa ville, pour comparer le rôle de chacun dans les deux cités.',
    chips: ['18 organisations', 'Nova City · Lingyun', 'Cartes officielles des manuels'],
    coverAlt: 'Couvertures des manuels officiels Nova Faction Handbook et Lingyun Faction Handbook',
    coverNote: 'À gauche : Nova Faction Handbook. À droite : Lingyun Faction Handbook.',
    jumpTitle: 'Aller à une ville', jumpNova: 'Nova City · 13 organisations', jumpLingyun: 'Lingyun · 5 organisations',
    source: 'Source : les manuels officiels 《Nova Faction Handbook》 et 《Lingyun Faction Handbook》 publiés par ANANTA. Contenu de développement susceptible de changer.',
    groups: {
      'nova-public': ['Nova City · Agences publiques', 'Agences présentées dans la section des forces publiques du manuel de Nova.'],
      'nova-business': ['Nova City · Entreprises et services', 'Organisations commerciales, boutiques et prestataires du manuel de Nova.'],
      'nova-network': ['Nova City · Réseaux et groupes de rue', 'Réseaux, ateliers, divertissement et groupes de rue du manuel de Nova.'],
      'lingyun-public': ['Lingyun · Établissements publics', 'Établissements publics présentés dans le manuel des factions de Lingyun.'],
      'lingyun-business': ['Lingyun · Entreprises', 'Entreprises qui façonnent la technologie et le divertissement à Lingyun.'],
      'lingyun-safety': ['Lingyun · Sécurité publique', 'L’agence de sécurité publique présentée dans le manuel des factions de Lingyun.']
    },
    pageLabel: 'Manuel p.',
    faqKicker: 'FAQ des factions', faqTitle: 'Questions sur les organisations',
    faqs: [
      ['Cette page est-elle officielle ?', 'Les noms, descriptions et cartes sont organisés à partir des manuels officiels Nova et Lingyun publiés par ANANTA. Il s’agit d’une archive de fan indépendante, non d’une page officielle de NetEase ou Naked Rain.'],
      ['Les 18 organisations sont-elles des factions jouables ?', 'Non. Les manuels présentent des agences, entreprises, boutiques, réseaux et organismes de sécurité liés à Nova City et Lingyun. Ils ne confirment ni factions rejoignables, ni réputation, quêtes ou récompenses dans la version finale.'],
      ['Pourquoi les organisations sont-elles classées par ville et catégorie ?', 'Chaque ville conserve la classification de son manuel : agences publiques, entreprises, réseaux et groupes de rue à Nova ; établissements publics, entreprises et sécurité publique à Lingyun. En cas de nom anglais non confirmé, les fiches restent séparées.']
    ],
    related: [['locations.html', 'Base des lieux'], ['cities/nova-city.html', 'Aperçu de Nova City'], ['cities/chongxiao.html', 'Aperçu de Chongxiao et Lingyun'], ['characters.html', 'Personnages et factions'], ['chaos-archive.html', 'Comprendre le Chaos']]
  },
  es: {
    home: 'Inicio', database: 'Base de datos', back: 'Volver a la base', relatedTitle: 'Páginas relacionadas', updated: ' · Última actualización: 29 de diciembre de 2026.',
    kicker: 'Archivo oficial de manuales', h1: 'Facciones y organizaciones',
    intro1: 'Nova City y Lingyun están moldeadas por mucho más que los personajes bajo los focos. Agencias públicas, empresas, comercios de barrio, redes callejeras y organismos de seguridad dejan huella en la vida diaria.',
    intro2: 'Este archivo reúne 18 organizaciones de los manuales oficiales Nova Faction Handbook y Lingyun Faction Handbook. Cada ficha conserva el texto, la imagen de tarjeta y el grupo de su ciudad para comparar quién hace qué en ambas ciudades.',
    chips: ['18 organizaciones', 'Nova City · Lingyun', 'Tarjetas oficiales de los manuales'],
    coverAlt: 'Portadas de los manuales oficiales Nova Faction Handbook y Lingyun Faction Handbook',
    coverNote: 'Izquierda: Nova Faction Handbook. Derecha: Lingyun Faction Handbook.',
    jumpTitle: 'Ir a una ciudad', jumpNova: 'Nova City · 13 organizaciones', jumpLingyun: 'Lingyun · 5 organizaciones',
    source: 'Fuente: los manuales oficiales 《Nova Faction Handbook》 y 《Lingyun Faction Handbook》 publicados por ANANTA. Material en desarrollo sujeto a cambios.',
    groups: {
      'nova-public': ['Nova City · Agencias públicas', 'Agencias de la sección de fuerzas públicas del manual de Nova.'],
      'nova-business': ['Nova City · Empresas y servicios', 'Organizaciones comerciales, tiendas y servicios del manual de Nova.'],
      'nova-network': ['Nova City · Redes y grupos callejeros', 'Redes, talleres, entretenimiento y grupos callejeros del manual de Nova.'],
      'lingyun-public': ['Lingyun · Instituciones públicas', 'Instituciones públicas presentadas en el manual de facciones de Lingyun.'],
      'lingyun-business': ['Lingyun · Empresas', 'Empresas que dan forma a la tecnología y el entretenimiento de Lingyun.'],
      'lingyun-safety': ['Lingyun · Seguridad pública', 'El organismo de seguridad pública presentado en el manual de facciones de Lingyun.']
    },
    pageLabel: 'Manual p.',
    faqKicker: 'FAQ de facciones', faqTitle: 'Preguntas sobre las organizaciones',
    faqs: [
      ['¿Esta página es oficial?', 'Los nombres, descripciones y cartas se organizan a partir de los manuales oficiales Nova y Lingyun publicados por ANANTA. Es un archivo de fans independiente, no una página oficial de NetEase o Naked Rain.'],
      ['¿Las 18 organizaciones son facciones jugables?', 'No. Los manuales presentan agencias, empresas, tiendas, redes y organismos de seguridad vinculados a Nova City y Lingyun. No confirman facciones a las que unirse, sistemas de reputación, misiones ni recompensas en la versión final.'],
      ['¿Por qué se agrupan por ciudad y categoría?', 'Cada ciudad conserva la clasificación de su manual: agencias públicas, empresas, redes y grupos callejeros en Nova; instituciones públicas, empresas y seguridad pública en Lingyun. Cuando el nombre inglés no está confirmado, las fichas se mantienen separadas.']
    ],
    related: [['locations.html', 'Base de lugares'], ['cities/nova-city.html', 'Resumen de Nova City'], ['cities/chongxiao.html', 'Resumen de Chongxiao y Lingyun'], ['characters.html', 'Personajes y facciones'], ['chaos-archive.html', 'Qué es el Caos']]
  },
  'pt-BR': {
    home: 'Início', database: 'Banco de dados', back: 'Voltar ao banco de dados', relatedTitle: 'Páginas relacionadas', updated: ' · Última atualização em 29 de dezembro de 2026.',
    kicker: 'Arquivo oficial dos manuais', h1: 'Facções e organizações',
    intro1: 'Nova City e Lingyun são moldadas por muito mais do que os personagens sob os holofotes. Agências públicas, empresas, lojas de bairro, redes de rua e órgãos de segurança deixam marcas no cotidiano.',
    intro2: 'Este arquivo reúne 18 organizações dos manuais oficiais Nova Faction Handbook e Lingyun Faction Handbook. Cada ficha mantém o texto, a imagem do cartão e o grupo de sua cidade para comparar quem faz o quê nas duas cidades.',
    chips: ['18 organizações', 'Nova City · Lingyun', 'Cartões oficiais dos manuais'],
    coverAlt: 'Capas dos manuais oficiais Nova Faction Handbook e Lingyun Faction Handbook',
    coverNote: 'Esquerda: Nova Faction Handbook. Direita: Lingyun Faction Handbook.',
    jumpTitle: 'Ir para uma cidade', jumpNova: 'Nova City · 13 organizações', jumpLingyun: 'Lingyun · 5 organizações',
    source: 'Fonte: os manuais oficiais 《Nova Faction Handbook》 e 《Lingyun Faction Handbook》 publicados pela ANANTA. Material em desenvolvimento, sujeito a alterações.',
    groups: {
      'nova-public': ['Nova City · Agências públicas', 'Agências da seção de forças públicas do manual de Nova.'],
      'nova-business': ['Nova City · Empresas e serviços', 'Organizações comerciais, lojas e prestadores de serviço do manual de Nova.'],
      'nova-network': ['Nova City · Redes e grupos de rua', 'Redes, oficinas, entretenimento e grupos de rua do manual de Nova.'],
      'lingyun-public': ['Lingyun · Instituições públicas', 'Instituições públicas apresentadas no manual de facções de Lingyun.'],
      'lingyun-business': ['Lingyun · Empresas', 'Empresas que moldam a tecnologia e o entretenimento de Lingyun.'],
      'lingyun-safety': ['Lingyun · Segurança pública', 'O órgão de segurança pública apresentado no manual de facções de Lingyun.']
    },
    pageLabel: 'Manual p.',
    faqKicker: 'FAQ de facções', faqTitle: 'Perguntas sobre as organizações',
    faqs: [
      ['Esta página é oficial?', 'Os nomes, descrições e cartões são organizados a partir dos manuais oficiais Nova e Lingyun publicados pela ANANTA. Este é um arquivo de fã independente, não uma página oficial da NetEase ou da Naked Rain.'],
      ['As 18 organizações são facções jogáveis?', 'Não. Os manuais apresentam agências, empresas, lojas, redes e órgãos de segurança ligados a Nova City e Lingyun. Não confirmam facções para entrar, sistemas de reputação, missões ou recompensas na versão final.'],
      ['Por que as organizações estão agrupadas por cidade e categoria?', 'Cada cidade mantém a classificação do seu manual: agências públicas, empresas, redes e grupos de rua em Nova; instituições públicas, empresas e segurança pública em Lingyun. Quando o nome em inglês não está confirmado, as fichas ficam separadas.']
    ],
    related: [['locations.html', 'Banco de locais'], ['cities/nova-city.html', 'Visão geral de Nova City'], ['cities/chongxiao.html', 'Visão geral de Chongxiao e Lingyun'], ['characters.html', 'Personagens e facções'], ['chaos-archive.html', 'Entenda o Caos']]
  },
  'zh-Hant': {
    home: '首頁', database: '資料庫', back: '返回資料庫', relatedTitle: '相關頁面', updated: ' · 最後更新：2026年12月29日。',
    kicker: '官方手冊檔案', h1: '勢力與組織',
    intro1: '新啟與凌雲不只由聚光燈下的人物塑造。公共機關、企業商戶、街區店鋪、街頭網絡與治安機構，都在日常生活裡留下各自的痕跡。',
    intro2: '本頁彙整官方《新啟勢力手冊》與《凌雲勢力手冊》的 18 個組織，保留手冊原文、卡片配圖與城市分類，方便對照兩座城市裡各自承擔什麼角色。',
    chips: ['18 個組織', '新啟 · 凌雲', '官方手冊卡片'],
    coverAlt: '官方《新啟勢力手冊》與《凌雲勢力手冊》封面',
    coverNote: '左：新啟勢力手冊。右：凌雲勢力手冊。',
    jumpTitle: '按城市查看', jumpNova: '新啟 · 13 個組織', jumpLingyun: '凌雲 · 5 個組織',
    source: '來源為 ANANTA 官方發布的《新啟勢力手冊》《凌雲勢力手冊》，屬於開發中內容，正式版本可能調整。',
    groups: {
      'nova-public': ['新啟 · 公共勢力', '新啟勢力手冊公共勢力分組收錄的機構。'],
      'nova-business': ['新啟 · 企業與服務', '新啟勢力手冊中的商業組織、店鋪與服務商戶。'],
      'nova-network': ['新啟 · 網絡與街頭組織', '新啟勢力手冊中的網絡、工坊、娛樂與街頭團體。'],
      'lingyun-public': ['凌雲 · 公共機構', '凌雲勢力手冊介紹的公共機構。'],
      'lingyun-business': ['凌雲 · 商業組織', '塑造凌雲科技與娛樂面貌的企業。'],
      'lingyun-safety': ['凌雲 · 公共安全', '凌雲勢力手冊介紹的治安機構。']
    },
    pageLabel: '手冊第',
    faqKicker: '勢力常見問題', faqTitle: '關於這些組織',
    faqs: [
      ['這個頁面是官方頁面嗎？', '名稱、說明與卡片圖片整理自 ANANTA 官方發布的《新啟勢力手冊》與《凌雲勢力手冊》；本站為獨立粉絲資料站，並非 NetEase 或 Naked Rain 官方頁面。'],
      ['18 個組織都是可加入的遊戲勢力嗎？', '不是。手冊介紹的是與新啟、凌雲相關的公共機關、企業、店鋪、網絡與治安機構，並未確認正式版中可加入的勢力、聲望系統、任務或獎勵。'],
      ['為什麼要按城市和分類分組？', '兩座城市各自保留原手冊的分法：新啟分公共勢力、企業、網絡與街頭組織；凌雲分公共機構、商業組織與公共安全。英文名稱無法確認重疊者時，寧可分別保留，也不逕行合併。']
    ],
    related: [['locations.html', '地點資料庫'], ['cities/nova-city.html', '新啟總覽'], ['cities/chongxiao.html', '重霄與凌雲總覽'], ['characters.html', '角色與勢力'], ['chaos-archive.html', '混厄是什麼']]
  }
};

const EXTRAS = {
  en: {
    facts: [
      '18 organizations: 13 in Nova City and 5 in Lingyun.',
      'Nova City handbook groups: public agencies, businesses, networks and street groups.',
      'Lingyun handbook groups: public institutions, commercial organizations and public safety.'
    ],
    faqs: [
      ['How many organizations are in the ANANTA faction handbooks?', 'The official Nova Faction Handbook and Lingyun Faction Handbook introduce 18 organizations in total: 13 in Nova City and 5 in Lingyun. All 18 are catalogued on this page with their official cards.'],
      ['Which organizations are in Nova City?', 'Nova City’s 13 organizations are {novaNames}.'],
      ['Which organizations are in Lingyun?', 'Lingyun’s 5 organizations are {lingyunNames}.']
    ],
    explore: 'These organizations appear throughout city life. Browse the {map}, {activities}, {jobs}, {residents} and {news} to see where their names come up.',
    exploreLabels: { map: 'interactive map', activities: 'activities database', jobs: 'jobs database', residents: 'residents database', news: 'latest ANANTA news' },
    related: [['guides/gameplay-systems.html', 'Gameplay systems'], ['guides/glossary.html', 'ANANTA glossary'], ['news/overview-trailer.html', 'Overview trailer breakdown']]
  },
  ja: {
    facts: ['全18組織：新啓13組織、凌雲5組織。', '新啓ハンドブックの分類：公共勢力、企業、ネットワークと街の組織。', '凌雲ハンドブックの分類：公共機関、商業組織、公共安全。'],
    faqs: [
      ['ANANTAの勢力ハンドブックには何組織が掲載されていますか？', '公式「新啓勢力ハンドブック」と「凌雲勢力ハンドブック」には合計18組織が掲載されています。新啓に13組織、凌雲に5組織で、このページでは公式カードと説明付きで全18組織を整理しています。'],
      ['新啓にはどのような組織がありますか？', '新啓の13組織は、{novaNames}です。'],
      ['凌雲にはどのような組織がありますか？', '凌雲の5組織は、{lingyunNames}です。']
    ],
    explore: 'これらの組織は街の暮らしの随所に登場します。{map}、{activities}、{jobs}、{residents}、{news}から関連する場面を探せます。',
    exploreLabels: { map: 'インタラクティブマップ', activities: 'アクティビティ一覧', jobs: '仕事一覧', residents: '住民一覧', news: '最新ニュース' },
    related: [['guides/gameplay-systems.html', 'ゲームシステム'], ['guides/glossary.html', '用語集'], ['news/overview-trailer.html', '概要トレーラー解説']]
  },
  ko: {
    facts: ['총 18개 조직: 신계 13곳, 링윈 5곳.', '신계 핸드북 분류: 공공 기관, 기업, 네트워크와 거리 조직.', '링윈 핸드북 분류: 공공 기관, 상업 조직, 공공 안전.'],
    faqs: [
      ['ANANTA 세력 핸드북에는 몇 개의 조직이 있나요?', '공식 신계 세력 핸드북과 링윈 세력 핸드북에는 모두 18개 조직이 소개됩니다. 신계 13곳, 링윈 5곳이며, 이 페이지에서 공식 카드와 함께 18곳을 모두 정리했습니다.'],
      ['신계에는 어떤 조직이 있나요?', '신계의 13개 조직은 {novaNames}입니다.'],
      ['링윈에는 어떤 조직이 있나요?', '링윈의 5개 조직은 {lingyunNames}입니다.']
    ],
    explore: '이 조직들은 도시 생활 곳곳에 등장합니다. {map}, {activities}, {jobs}, {residents}, {news}에서 관련 장면을 찾아보세요.',
    exploreLabels: { map: '인터랙티브 지도', activities: '액티비티 데이터베이스', jobs: '직업 데이터베이스', residents: '주민 데이터베이스', news: '최신 ANANTA 뉴스' },
    related: [['guides/gameplay-systems.html', '게임플레이 시스템'], ['guides/glossary.html', '용어집'], ['news/overview-trailer.html', '개요 트레일러 분석']]
  },
  de: {
    facts: ['18 Organisationen: 13 in Nova City und 5 in Lingyun.', 'Nova-Handbuch: Behörden, Unternehmen, Netzwerke und Straßengruppen.', 'Lingyun-Handbuch: öffentliche Einrichtungen, Unternehmen und öffentliche Sicherheit.'],
    faqs: [
      ['Wie viele Organisationen stehen in den ANANTA-Fraktionshandbüchern?', 'Die offiziellen Handbücher Nova Faction Handbook und Lingyun Faction Handbook stellen insgesamt 18 Organisationen vor: 13 in Nova City und 5 in Lingyun. Alle 18 sind auf dieser Seite mit ihren offiziellen Karten verzeichnet.'],
      ['Welche Organisationen gibt es in Nova City?', 'Zu den 13 Organisationen in Nova City gehören {novaNames}.'],
      ['Welche Organisationen gibt es in Lingyun?', 'Die 5 Organisationen in Lingyun sind {lingyunNames}.']
    ],
    explore: 'Diese Organisationen tauchen im ganzen Stadtalltag auf. Durchsuche die {map}, die {activities}, die {jobs}, die {residents} und die {news}, um zu sehen, wo ihre Namen auftauchen.',
    exploreLabels: { map: 'interaktive Karte', activities: 'Aktivitätsdatenbank', jobs: 'Jobdatenbank', residents: 'Bewohnerdatenbank', news: 'aktuelle ANANTA-News' },
    related: [['guides/gameplay-systems.html', 'Gameplay-Systeme'], ['guides/glossary.html', 'ANANTA-Glossar'], ['news/overview-trailer.html', 'Overview-Trailer-Analyse']]
  },
  fr: {
    facts: ['18 organisations : 13 à Nova City et 5 à Lingyun.', 'Manuel de Nova : agences publiques, entreprises, réseaux et groupes de rue.', 'Manuel de Lingyun : établissements publics, entreprises et sécurité publique.'],
    faqs: [
      ['Combien d’organisations figurent dans les manuels de factions d’ANANTA ?', 'Les manuels officiels Nova Faction Handbook et Lingyun Faction Handbook présentent 18 organisations au total : 13 à Nova City et 5 à Lingyun. Les 18 sont répertoriées sur cette page avec leurs cartes officielles.'],
      ['Quelles organisations se trouvent à Nova City ?', 'Les 13 organisations de Nova City sont {novaNames}.'],
      ['Quelles organisations se trouvent à Lingyun ?', 'Les 5 organisations de Lingyun sont {lingyunNames}.']
    ],
    explore: 'Ces organisations apparaissent dans toute la vie urbaine. Parcourez la {map}, les {activities}, les {jobs}, les {residents} et les {news} pour voir où leurs noms reviennent.',
    exploreLabels: { map: 'carte interactive', activities: 'base des activités', jobs: 'base des métiers', residents: 'base des habitants', news: 'dernières actualités ANANTA' },
    related: [['guides/gameplay-systems.html', 'Systèmes de jeu'], ['guides/glossary.html', 'Glossaire ANANTA'], ['news/overview-trailer.html', 'Analyse du trailer de présentation']]
  },
  es: {
    facts: ['18 organizaciones: 13 en Nova City y 5 en Lingyun.', 'Manual de Nova: agencias públicas, empresas, redes y grupos callejeros.', 'Manual de Lingyun: instituciones públicas, empresas y seguridad pública.'],
    faqs: [
      ['¿Cuántas organizaciones aparecen en los manuales de facciones de ANANTA?', 'Los manuales oficiales Nova Faction Handbook y Lingyun Faction Handbook presentan 18 organizaciones en total: 13 en Nova City y 5 en Lingyun. Las 18 están recogidas en esta página con sus tarjetas oficiales.'],
      ['¿Qué organizaciones hay en Nova City?', 'Las 13 organizaciones de Nova City son {novaNames}.'],
      ['¿Qué organizaciones hay en Lingyun?', 'Las 5 organizaciones de Lingyun son {lingyunNames}.']
    ],
    explore: 'Estas organizaciones aparecen por toda la vida urbana. Consulta el {map}, las {activities}, los {jobs}, los {residents} y las {news} para ver dónde aparecen sus nombres.',
    exploreLabels: { map: 'mapa interactivo', activities: 'base de actividades', jobs: 'base de oficios', residents: 'base de residentes', news: 'últimas noticias de ANANTA' },
    related: [['guides/gameplay-systems.html', 'Sistemas de juego'], ['guides/glossary.html', 'Glosario de ANANTA'], ['news/overview-trailer.html', 'Análisis del tráiler general']]
  },
  'pt-BR': {
    facts: ['18 organizações: 13 em Nova City e 5 em Lingyun.', 'Manual de Nova: agências públicas, empresas, redes e grupos de rua.', 'Manual de Lingyun: instituições públicas, empresas e segurança pública.'],
    faqs: [
      ['Quantas organizações aparecem nos manuais de facções de ANANTA?', 'Os manuais oficiais Nova Faction Handbook e Lingyun Faction Handbook apresentam 18 organizações no total: 13 em Nova City e 5 em Lingyun. Todas as 18 estão reunidas nesta página com seus cartões oficiais.'],
      ['Quais organizações existem em Nova City?', 'As 13 organizações de Nova City são {novaNames}.'],
      ['Quais organizações existem em Lingyun?', 'As 5 organizações de Lingyun são {lingyunNames}.']
    ],
    explore: 'Essas organizações aparecem por toda a vida urbana. Navegue pelo {map}, pelas {activities}, pelos {jobs}, pelos {residents} e pelas {news} para ver onde seus nomes surgem.',
    exploreLabels: { map: 'mapa interativo', activities: 'banco de atividades', jobs: 'banco de empregos', residents: 'banco de moradores', news: 'últimas notícias de ANANTA' },
    related: [['guides/gameplay-systems.html', 'Sistemas de jogo'], ['guides/glossary.html', 'Glossário de ANANTA'], ['news/overview-trailer.html', 'Análise do trailer geral']]
  },
  'zh-Hant': {
    facts: ['共 18 個組織：新啟 13 個、凌雲 5 個。', '新啟手冊分組：公共勢力、企業、網絡與街頭組織。', '凌雲手冊分組：公共機構、商業組織與公共安全。'],
    faqs: [
      ['ANANTA 勢力手冊收錄了多少個組織？', '官方《新啟勢力手冊》與《凌雲勢力手冊》共收錄 18 個組織：新啟 13 個、凌雲 5 個。本頁已附官方卡片與說明整理全部 18 個組織。'],
      ['新啟有哪些組織？', '新啟的 13 個組織包括 {novaNames}。'],
      ['凌雲有哪些組織？', '凌雲的 5 個組織包括 {lingyunNames}。']
    ],
    explore: '這些組織的身影遍佈城市日常。可從{map}、{activities}、{jobs}、{residents}與{news}查看相關場景與最新消息。',
    exploreLabels: { map: '互動地圖', activities: '活動資料', jobs: '職業資料', residents: '居民資料', news: '最新消息' },
    related: [['guides/gameplay-systems.html', '玩法系統'], ['guides/glossary.html', 'ANANTA 詞彙表'], ['news/overview-trailer.html', '總覽預告片解析']]
  }
};

const EXPLORE_HREFS = {
  map: 'map.html', activities: 'activities.html', jobs: 'jobs.html', residents: 'residents.html', news: 'news.html'
};

const GROUP_ORDER = [
  { id: 'nova-public', city: 'nova', orgs: NOVA_ORGS.filter((o) => o.group === 'public') },
  { id: 'nova-business', city: 'nova', orgs: NOVA_ORGS.filter((o) => o.group === 'business') },
  { id: 'nova-network', city: 'nova', orgs: NOVA_ORGS.filter((o) => o.group === 'network') },
  { id: 'lingyun-public', city: 'lingyun', orgs: LINGYUN_FACTIONS.filter((o) => o.group === 'public') },
  { id: 'lingyun-business', city: 'lingyun', orgs: LINGYUN_FACTIONS.filter((o) => o.group === 'business') },
  { id: 'lingyun-safety', city: 'lingyun', orgs: LINGYUN_FACTIONS.filter((o) => o.group === 'safety') }
];

function esc(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function getFactionsHubCounts() {
  return { total: NOVA_ORGS.length + LINGYUN_FACTIONS.length, nova: NOVA_ORGS.length, lingyun: LINGYUN_FACTIONS.length };
}

export function renderFactionsHub(locale = 'en') {
  const code = SUPPORTED.includes(locale) ? locale : 'en';
  const t = UI[code] || UI.en;
  const extra = EXTRAS[code] || EXTRAS.en;
  let listFormat;
  try {
    listFormat = new Intl.ListFormat(code, { style: 'long', type: 'conjunction' });
  } catch {
    listFormat = { format: (items) => items.join(', ') };
  }
  const joinNames = (items) => listFormat.format(items);
  const novaNames = joinNames(NOVA_ORGS.map((o) => ASC(code, o.name)));
  const lingyunNames = joinNames(LINGYUN_FACTIONS.map((o) => ASC(code, o.name)));
  const orgCard = (org) => {
    const name = ASC(code, org.name);
    const desc = ASC(code, org.desc);
    const w = org.w || 380;
    const h = org.h || 238;
    return `
        <article class="nf-card" id="${esc(org.id)}">
          <a class="nf-media" href="${esc(org.img)}" target="_blank" rel="noopener" aria-label="${esc(name)}">
            <img src="${esc(org.img)}" alt="${esc(name)}" width="${w}" height="${h}" loading="lazy" decoding="async">
          </a>
          <div class="nf-body">
            <span class="nf-city-tag">${esc(org.page || '')}</span>
            <h3><span class="nf-name">${esc(name)}</span></h3>
            <p>${desc}</p>
          </div>
        </article>`;
  };
  const groups = GROUP_ORDER.map((group) => {
    const [title, note] = t.groups[group.id] || [group.id, ''];
    return `
      <section class="nf-group" id="${group.id}">
        <div class="nf-group-head"><h2>${esc(title)}</h2><span>${group.orgs.length} ${code === 'zh-Hant' ? '個組織' : ''}</span></div>
        <p class="nf-source-note">${esc(note)}</p>
        <div class="nf-list">${group.orgs.map(orgCard).join('')}
        </div>
      </section>`;
  }).join('');

  const allFaqs = [...t.faqs, ...extra.faqs].map(([q, a]) => [
    q,
    a.replace(/\{novaNames\}/g, novaNames).replace(/\{lingyunNames\}/g, lingyunNames)
  ]);
  const faqs = allFaqs.map(([q, a], index) => `<div class="ans rv"><span class="idx">${String(index + 1).padStart(2, '0')}</span><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('\n          ');
  const facts = extra.facts.map((fact) => `<li>${esc(fact)}</li>`).join('');
  const exploreHtml = esc(extra.explore).replace(/\{(map|activities|jobs|residents|news)\}/g, (_match, key) => {
    const label = extra.exploreLabels[key] || key;
    return `<a class="inline" href="${esc(EXPLORE_HREFS[key])}">${esc(label)}</a>`;
  });
  const relatedItems = [...t.related, ...extra.related];
  const related = relatedItems.map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`).join('\n        ');

  return `
<main id="factionsHubRoot">
  <section class="pagehead">
    <div class="wrap">
      <div class="kicker">${esc(t.kicker)}</div>
      <h1>${esc(t.h1)}</h1>
      <div class="chips">${t.chips.map((c) => `<span class="chip2 hi">${esc(c)}</span>`).join('')}</div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="nf-intro-grid">
        <div class="nf-intro-copy">
          <p>${esc(t.intro1)}</p>
          <p>${esc(t.intro2)}</p>
          <ul class="quick-facts nf-quick-facts">${facts}</ul>
          <p class="nf-explore">${exploreHtml}</p>
          <p class="nf-source-note">${esc(t.source)}</p>
          <div class="db-related-links" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:18px">
            <a href="#nova-public">${esc(t.jumpNova)}</a>
            <a href="#lingyun-public">${esc(t.jumpLingyun)}</a>
          </div>
        </div>
        <figure class="nf-cover-card">
          <img src="assets/factions/factions-hub-cover.jpg" alt="${esc(t.coverAlt)}" width="1080" height="680" loading="eager" decoding="async">
        </figure>
      </div>
      <p class="nf-source-note">${esc(t.coverNote)}</p>
    </div>
  </section>

  <section>
    <div class="wrap">${groups}
    </div>
  </section>

  <section id="faq-preview">
    <div class="wrap">
      <div class="sec-head rv"><div><div class="kicker">${esc(t.faqKicker)}</div><h2>${esc(t.faqTitle)}</h2></div></div>
      <div class="answers">
          ${faqs}
      </div>
      <div class="sec-head rv" style="margin-top:39px"><div><div class="kicker">${esc(t.database)}</div><h2>${esc(t.relatedTitle)}</h2></div></div>
      <div class="db-related-links" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
        ${related}
      </div>
      <p style="margin-top:24px"><a class="btn btn-ghost" href="database.html">${esc(t.back)}</a></p>
    </div>
  </section>
</main>`;
}

export function enhanceFactionsHub(html, options = {}) {
  const { sourcePath = '', locale = 'en' } = options;
  if (sourcePath !== 'factions.html') return html;
  const code = typeof locale === 'string' ? locale : (locale.code || 'en');
  return html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i, renderFactionsHub(code).trim());
}