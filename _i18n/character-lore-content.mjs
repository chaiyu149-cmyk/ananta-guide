#!/usr/bin/env node
/* Official character introduction/relationship transcription and source-aware community notes. */

import en from './character-lore/en.mjs';
import ja from './character-lore/ja.mjs';
import ko from './character-lore/ko.mjs';
import de from './character-lore/de.mjs';
import fr from './character-lore/fr.mjs';
import es from './character-lore/es.mjs';
import ptBR from './character-lore/pt-BR.mjs';
import zhHant from './character-lore/zh-Hant.mjs';
import { ensureMetaTag, SITE_BRAND } from './seo-shared.mjs';

const LOCALES = {
  en,
  ja,
  ko,
  de,
  fr,
  es,
  'pt-BR': ptBR,
  'zh-Hant': zhHant
};

export const XHS_NOTES = {
  taffy: '6b1805920000000013005c9e',
  richie: '6b19769b000000001b02b9d0',
  seymour: '6b1aa2a0000000001203e1d2',
  mimiko: '6b1d43fa000000001b0285d4',
  ringo: '6b2010bd000000001203ea3c',
  enomi: '6b21436b000000000c00f9e5',
  garm: '6b22ae7b000000000a03e4d6',
  mechanika: '6b23f1e5000000000f02a3d3',
  alan: '6b2672980000000004019b64',
  hendrick: '6b292bb9000000000401b377',
  lykaia: '6b2a8c700000000013004b70',
  'bai-jing': '6b2be72c000000001300575e'
};

const NAMES = {
  captain: { en: 'Captain', ja: 'キャプテン', ko: '캡틴', de: 'Captain', fr: 'Captain', es: 'Capitán', 'pt-BR': 'Capitão', 'zh-Hant': '隊長' },
  taffy: { en: 'Taffy', ja: 'タフィー', ko: '타피', de: 'Taffy', fr: 'Taffy', es: 'Taffy', 'pt-BR': 'Taffy', 'zh-Hant': '塔菲' },
  richie: { en: 'Richie', ja: 'リキ', ko: '리키', de: 'Richie', fr: 'Richie', es: 'Richie', 'pt-BR': 'Richie', 'zh-Hant': '里希' },
  seymour: { en: 'Seymour', ja: 'セモア', ko: '세이머', de: 'Seymour', fr: 'Seymour', es: 'Seymour', 'pt-BR': 'Seymour', 'zh-Hant': '賽默' },
  mimiko: { en: 'Mimiko', ja: 'ミミコ', ko: '미미코', de: 'Mimiko', fr: 'Mimiko', es: 'Mimiko', 'pt-BR': 'Mimiko', 'zh-Hant': '彌彌古' },
  ringo: { en: 'Ringo', ja: 'リンゴ', ko: '링고', de: 'Ringo', fr: 'Ringo', es: 'Ringo', 'pt-BR': 'Ringo', 'zh-Hant': '林檎' },
  enomi: { en: 'Enomi', ja: 'Enomi', ko: 'Enomi', de: 'Enomi', fr: 'Enomi', es: 'Enomi', 'pt-BR': 'Enomi', 'zh-Hant': '艾諾米' },
  garm: { en: 'Garm', ja: 'Garm', ko: 'Garm', de: 'Garm', fr: 'Garm', es: 'Garm', 'pt-BR': 'Garm', 'zh-Hant': '嘉姆' },
  mechanika: { en: 'Mechanika', ja: 'Mechanika', ko: 'Mechanika', de: 'Mechanika', fr: 'Mechanika', es: 'Mechanika', 'pt-BR': 'Mechanika', 'zh-Hant': '梅卡妮卡' },
  alan: { en: 'Alan', ja: 'Alan', ko: 'Alan', de: 'Alan', fr: 'Alan', es: 'Alan', 'pt-BR': 'Alan', 'zh-Hant': '亞蘭' },
  hendrick: { en: 'Hendrick', ja: 'Hendrick', ko: 'Hendrick', de: 'Hendrick', fr: 'Hendrick', es: 'Hendrick', 'pt-BR': 'Hendrick', 'zh-Hant': '亨德里克' },
  lykaia: { en: 'Lykaia', ja: 'Lykaia', ko: 'Lykaia', de: 'Lykaia', fr: 'Lykaia', es: 'Lykaia', 'pt-BR': 'Lykaia', 'zh-Hant': '萊卡婭' },
  'bai-jing': { en: 'Bai Jing', ja: 'Bai Jing', ko: 'Bai Jing', de: 'Bai Jing', fr: 'Bai Jing', es: 'Bai Jing', 'pt-BR': 'Bai Jing', 'zh-Hant': '白靖' },
  'fang-ye': { en: 'Fang Ye', ja: 'Fang Ye', ko: 'Fang Ye', de: 'Fang Ye', fr: 'Fang Ye', es: 'Fang Ye', 'pt-BR': 'Fang Ye', 'zh-Hant': '方野' },
  'you-zhi': { en: 'You Zhi', ja: 'You Zhi', ko: 'You Zhi', de: 'You Zhi', fr: 'You Zhi', es: 'You Zhi', 'pt-BR': 'You Zhi', 'zh-Hant': '柚枝' },
  baijing: { en: 'Bai Jing', ja: 'Bai Jing', ko: 'Bai Jing', de: 'Bai Jing', fr: 'Bai Jing', es: 'Bai Jing', 'pt-BR': 'Bai Jing', 'zh-Hant': '白靖' },
  jianghu: { en: 'Jiang Hu', ja: '江虎', ko: '장후', de: 'Jiang Hu', fr: 'Jiang Hu', es: 'Jiang Hu', 'pt-BR': 'Jiang Hu', 'zh-Hant': '江虎' },
  jiyueqing: { en: 'Ji Yueqing', ja: '季月青', ko: '지웨칭', de: 'Ji Yueqing', fr: 'Ji Yueqing', es: 'Ji Yueqing', 'pt-BR': 'Ji Yueqing', 'zh-Hant': '季月青' },
  yinglong: { en: 'Yinglong', ja: '瓔瓏', ko: '잉룽', de: 'Yinglong', fr: 'Yinglong', es: 'Yinglong', 'pt-BR': 'Yinglong', 'zh-Hant': '瓔瓏' },
  ames: { en: 'Ames', ja: 'Ames', ko: 'Ames', de: 'Ames', fr: 'Ames', es: 'Ames', 'pt-BR': 'Ames', 'zh-Hant': '阿姆斯' },
  lily: { en: 'Lily', ja: 'Lily', ko: 'Lily', de: 'Lily', fr: 'Lily', es: 'Lily', 'pt-BR': 'Lily', 'zh-Hant': '莉莉' },
  harry: { en: 'Harry', ja: 'Harry', ko: 'Harry', de: 'Harry', fr: 'Harry', es: 'Harry', 'pt-BR': 'Harry', 'zh-Hant': '哈利' },
  gwen: { en: 'Gwen', ja: 'Gwen', ko: 'Gwen', de: 'Gwen', fr: 'Gwen', es: 'Gwen', 'pt-BR': 'Gwen', 'zh-Hant': '格溫' },
  kratt: { en: 'Kratt', ja: 'Kratt', ko: 'Kratt', de: 'Kratt', fr: 'Kratt', es: 'Kratt', 'pt-BR': 'Kratt', 'zh-Hant': '克拉特' },
  huanma: { en: 'Huanma', ja: 'Huanma', ko: 'Huanma', de: 'Huanma', fr: 'Huanma', es: 'Huanma', 'pt-BR': 'Huanma', 'zh-Hant': '幻碼' },
  bolo: { en: 'Bolo', ja: 'Bolo', ko: 'Bolo', de: 'Bolo', fr: 'Bolo', es: 'Bolo', 'pt-BR': 'Bolo', 'zh-Hant': '菠蘿' },
  haru: { en: 'Haru', ja: 'Haru', ko: 'Haru', de: 'Haru', fr: 'Haru', es: 'Haru', 'pt-BR': 'Haru', 'zh-Hant': '晴' },
  yuji: { en: 'Yuji', ja: 'Yuji', ko: 'Yuji', de: 'Yuji', fr: 'Yuji', es: 'Yuji', 'pt-BR': 'Yuji', 'zh-Hant': '勇次' },
  gai: { en: 'Gai', ja: 'Gai', ko: 'Gai', de: 'Gai', fr: 'Gai', es: 'Gai', 'pt-BR': 'Gai', 'zh-Hant': '蓋斯' },
  shiye: { en: 'Shiye', ja: 'Shiye', ko: 'Shiye', de: 'Shiye', fr: 'Shiye', es: 'Shiye', 'pt-BR': 'Shiye', 'zh-Hant': '時夜' },
  chengnian: { en: 'Chengniang', ja: 'Chengniang', ko: 'Chengniang', de: 'Chengniang', fr: 'Chengniang', es: 'Chengniang', 'pt-BR': 'Chengniang', 'zh-Hant': '程釀' },
  fangye: { en: 'Fang Ye', ja: 'Fang Ye', ko: 'Fang Ye', de: 'Fang Ye', fr: 'Fang Ye', es: 'Fang Ye', 'pt-BR': 'Fang Ye', 'zh-Hant': '方野' },
  youzhi: { en: 'You Zhi', ja: 'You Zhi', ko: 'You Zhi', de: 'You Zhi', fr: 'You Zhi', es: 'You Zhi', 'pt-BR': 'You Zhi', 'zh-Hant': '柚枝' },
  jeffrey: { en: 'Jeffrey', ja: 'Jeffrey', ko: 'Jeffrey', de: 'Jeffrey', fr: 'Jeffrey', es: 'Jeffrey', 'pt-BR': 'Jeffrey', 'zh-Hant': '傑弗瑞' },
  gentlemanHat: { en: 'Gentleman Hat', ja: 'ジェントルマンハット', ko: '젠틀맨 햇', de: 'Gentleman-Hut', fr: 'Chapeau gentleman', es: 'Sombrero de caballero', 'pt-BR': 'Chapéu de cavalheiro', 'zh-Hant': '紳士帽' },
  electronicEye: { en: 'Electronic Eye', ja: '電子アイ', ko: '일렉트로닉 아이', de: 'Elektronisches Auge', fr: 'Œil électronique', es: 'Ojo electrónico', 'pt-BR': 'Olho eletrônico', 'zh-Hant': '電子眼' },
  planeHead: { en: 'Plane Head', ja: 'プレーンヘッド', ko: '플레인 헤드', de: 'Fliegerkopf', fr: 'Tête d’avion', es: 'Cabeza de avión', 'pt-BR': 'Cabeça de avião', 'zh-Hant': '飛機頭' },
  propeller: { en: 'Propeller', ja: 'プロペラ', ko: '프로펠러', de: 'Propeller', fr: 'Hélice', es: 'Hélice', 'pt-BR': 'Hélice', 'zh-Hant': '螺旋槳' }
};

const PARTIES = {
  taffy: [
    ['ringo', 'mimiko'],
    [],
    ['richie', 'captain', 'seymour'],
    ['jeffrey'],
    ['ames']
  ],
  richie: [
    ['taffy', 'captain', 'seymour'],
    ['kratt', 'harry', 'gwen', 'lykaia'],
    []
  ],
  seymour: [
    ['huanma', 'bolo'],
    ['taffy', 'captain', 'richie'],
    []
  ],
  mimiko: [
    ['ringo', 'taffy'],
    ['captain']
  ],
  ringo: [
    ['mimiko', 'taffy'],
    ['captain']
  ],
  enomi: [
    ['taffy', 'captain']
  ],
  garm: [
    ['haru', 'yuji', 'gai'],
    ['captain', 'richie'],
    [],
    ['lykaia']
  ],
  mechanika: [
    ['gentlemanHat', 'electronicEye', 'planeHead', 'propeller'],
    ['taffy', 'captain']
  ],
  alan: [
    ['captain'],
    []
  ],
  hendrick: [
    ['lily'],
    ['captain']
  ],
  lykaia: [
    ['harry', 'gwen', 'kratt', 'richie'],
    ['captain'],
    []
  ],
  'bai-jing': [
    ['captain', 'shiye', 'chengnian', 'fangye', 'youzhi'],
    [],
    []
  ],
  'fang-ye': [
    ['baijing', 'shiye', 'chengnian', 'captain', 'youzhi'],
    ['jianghu'],
    ['jiyueqing']
  ],
  'you-zhi': [
    ['baijing', 'shiye', 'chengnian', 'captain', 'fangye'],
    ['yinglong']
  ]
};

const SOCIAL_HEADINGS = {
  en: 'Social connections',
  ja: '社会関係',
  ko: '사회적 관계',
  de: 'Soziale Beziehungen',
  fr: 'Relations sociales',
  es: 'Relaciones sociales',
  'pt-BR': 'Relações sociais',
  'zh-Hant': '社會關係'
};

const CATEGORY_LABELS = {
  en: {
    squad: 'Yeet Squad', family: 'Family', patrol: 'NCCA', rival: 'Rival',
    basketball: 'Basketball', radio: 'Radio Command', demon: 'Demon Canine',
    gang: 'Gang leaders', sisters: 'Break-time besties', hacker: 'Hacker partners',
    enemy: 'Enemies', pseudo: 'Pseudo-humans', partner: 'Partners', catExpress: 'Cat Express',
    filmCrew: 'Film crew', village: 'Longqi Village friends & family'
  },
  ja: {
    squad: 'Yeet Squad', family: '家族', patrol: 'NCCA', rival: 'ライバル',
    basketball: 'バスケットボール', radio: 'Radio Command', demon: 'Demon Canine',
    gang: 'ギャングのボス', sisters: 'ブレイクタイムの親友', hacker: 'ハッカー仲間',
    enemy: '敵', pseudo: '偽人', partner: '協力者', catExpress: 'Cat Express',
    filmCrew: '映画の撮影班', village: '龍棲村の友人・家族'
  },
  ko: {
    squad: 'Yeet Squad', family: '가족', patrol: 'NCCA', rival: '라이벌',
    basketball: '농구', radio: 'Radio Command', demon: 'Demon Canine',
    gang: '갱단 두목', sisters: '휴식 중인 절친', hacker: '해커 동료',
    enemy: '적', pseudo: 'Pseudo-humans', partner: '협력 관계', catExpress: 'Cat Express',
    filmCrew: '영화 촬영팀', village: '룽치 마을 친지'
  },
  de: {
    squad: 'Yeet Squad', family: 'Familie', patrol: 'NCCA', rival: 'Rivalen',
    basketball: 'Basketball', radio: 'Radio Command', demon: 'Demon Canine',
    gang: 'Gangbosse', sisters: 'Auszeit-Besties', hacker: 'Hacker-Partner',
    enemy: 'Feinde', pseudo: 'Pseudomenschen', partner: 'Partner', catExpress: 'Cat Express',
    filmCrew: 'Filmteam', village: 'Freunde & Familie im Dorf Longqi'
  },
  fr: {
    squad: 'Yeet Squad', family: 'Famille', patrol: 'NCCA', rival: 'Rivaux',
    basketball: 'Basketball', radio: 'Radio Command', demon: 'Demon Canine',
    gang: 'Chefs de gang', sisters: 'Meilleures amies en pause', hacker: 'Partenaires hackers',
    enemy: 'Ennemis', pseudo: 'Pseudo-humains', partner: 'Partenaires', catExpress: 'Cat Express',
    filmCrew: 'Équipe de tournage', village: 'Proches du village de Longqi'
  },
  es: {
    squad: 'Yeet Squad', family: 'Familia', patrol: 'NCCA', rival: 'Rivales',
    basketball: 'Baloncesto', radio: 'Radio Command', demon: 'Demon Canine',
    gang: 'Líderes de banda', sisters: 'Mejores amigas en pausa', hacker: 'Compañeros hackers',
    enemy: 'Enemigos', pseudo: 'Pseudohumanos', partner: 'Colaboradores', catExpress: 'Cat Express',
    filmCrew: 'Equipo de rodaje', village: 'Allegados de la aldea Longqi'
  },
  'pt-BR': {
    squad: 'Yeet Squad', family: 'Família', patrol: 'NCCA', rival: 'Rivais',
    basketball: 'Basquete', radio: 'Radio Command', demon: 'Demon Canine',
    gang: 'Líderes de gangue', sisters: 'Melhores amigas em pausa', hacker: 'Parceiros hackers',
    enemy: 'Inimigos', pseudo: 'Pseudo-humanos', partner: 'Parceiros', catExpress: 'Cat Express',
    filmCrew: 'Equipe de cinema', village: 'Pessoas queridas da Vila Longqi'
  },
  'zh-Hant': {
    squad: '蹦飛小隊', family: '家人', patrol: '巡衛署', rival: '競爭對手',
    basketball: '籃球', radio: '電台司令', demon: '犬魔社', gang: '幫派首領',
    sisters: '脫產姐妹', hacker: '黑客伙伴', enemy: '敵人', pseudo: '偽人',
    partner: '合作伙伴', catExpress: '藍貓物流',
    filmCrew: '劇組', village: '龍棲村的親友'
  }
};

const CATEGORIES = {
  taffy: ['sisters', 'family', 'squad', 'catExpress', 'partner'],
  richie: ['squad', 'patrol', 'pseudo'],
  seymour: ['hacker', 'squad', 'enemy'],
  mimiko: ['sisters', 'squad'],
  ringo: ['sisters', 'squad'],
  enomi: ['squad'],
  garm: ['demon', 'squad', 'gang', 'patrol'],
  mechanika: ['radio', 'squad'],
  alan: ['squad', 'basketball'],
  hendrick: ['family', 'squad'],
  lykaia: ['patrol', 'squad', 'family'],
  'bai-jing': ['squad', 'family', 'rival'],
  'fang-ye': ['squad', 'filmCrew', 'family'],
  'you-zhi': ['squad', 'village']
};

const META_RELATION_COPY = {
  en: 'Official relationship groups in the chart include {groups}.',
  ja: '公式相関図の関係グループには{groups}があります。',
  ko: '공식 관계도의 관계 그룹은 {groups}입니다.',
  de: 'Die offiziellen Beziehungsgruppen umfassen {groups}.',
  fr: 'Les groupes de relations officiels incluent {groups}.',
  es: 'Los grupos de relaciones oficiales incluyen {groups}.',
  'pt-BR': 'Os grupos de relações oficiais incluem {groups}.',
  'zh-Hant': '官方關係圖包含{groups}等關係分組。'
};

const CHARACTER_PAGE_KEYS = new Set([
  'taffy', 'richie', 'seymour', 'mimiko', 'ringo', 'enomi',
  'garm', 'mechanika', 'alan', 'hendrick', 'lykaia', 'bai-jing',
  'fang-ye', 'you-zhi'
]);

const KEY_TO_CHARACTER_SLUG = {
  captain: 'captain',
  shiye: 'shi-ye',
  baijing: 'bai-jing',
  fangye: 'fang-ye',
  youzhi: 'you-zhi',
  yinglong: 'wei-yinglong'
};

const CHARACTER_TITLE_COPY = {
  en: '{name} Character Profile & Relationship Chart',
  ja: '{name} キャラクタープロフィール・相関図',
  ko: '{name} 캐릭터 프로필 및 관계도',
  de: '{name}: Charakterprofil & Beziehungskarte',
  fr: '{name} : profil du personnage et carte des relations',
  es: '{name}: perfil del personaje y mapa de relaciones',
  'pt-BR': '{name}: perfil do personagem e mapa de relacionamentos',
  'zh-Hant': '{name}角色檔案與關係圖'
};

const UI = {
  en: {
    introHeading: 'Official character introduction',
    relationsHeading: 'Relationship chart notes',
    relationCaption: 'Official relationship chart from the December 2026 character post. The chart is marked as a development version.',
    communityHeading: 'Community discussion and unverified claims',
    communityVerified: 'The official cards and relationship charts confirm only the published profile and relationship text. They do not confirm combat skills, rarity, banners, release version or whether a character is playable at launch.',
    communitySpeculation: 'Third-party guide sites, videos and player forums contain predicted kits and story speculation. In particular, ability descriptions for Taffy, Alan, Lykaia or Mechanika should be treated as unverified predictions unless supported by official gameplay footage or patch notes.',
    communityReporting: 'Some media reports cite developer interviews stating that playable characters are acquired without character gacha, while other outlets caution that the exact unlock path and launch roster have not been fully detailed. Treat acquisition and banner claims as provisional until official launch documentation confirms them.',
    sourcesHeading: 'Sources',
    officialPost: 'Official Xiaohongshu character post',
    nameNote: 'Names of recently revealed or supporting characters are transcribed from Simplified Chinese images. Romanizations and descriptive group labels may change when official English/localized names are published.',
    sourceIconEra: 'IconEra report on monetization and the Famitsu interview',
    sourceAllThings: 'All Things How playable-roster caveat',
    source9game: 'Example of a third-party ability prediction (9game)'
  },
  ja: {
    introHeading: '公式キャラクター紹介',
    relationsHeading: '相関図のテキスト',
    relationCaption: '2026年12月の公式キャラクター投稿にある相関図。開発中バージョンとして公開されています。',
    communityHeading: 'コミュニティの議論と未確認の情報',
    communityVerified: '公式カードと相関図で確認できるのは、公開されたプロフィールと人間関係の文章です。戦闘スキル、レアリティ、ガチャ・バナー、リリース版の内容、ローンチ時のプレイアブル状況を確定するものではありません。',
    communitySpeculation: '第三者の攻略サイト、動画、プレイヤーフォーラムには、スキル予想や物語の推測が含まれます。特にタフィー、Alan、Lykaia、Mechanikaに関する能力説明は、公式の実機映像やパッチノートがない限り未確認の予想として扱ってください。',
    communityReporting: '一部メディアは、プレイアブルキャラクターはキャラガチャでは取得しないという開発者インタビューを報じています。一方で、具体的な解放方法やローンチ時の名簿は未公開とする注意喚起もあります。正式なリリース資料が出るまで、取得方法やバナーに関する主張は暫定的に扱ってください。',
    sourcesHeading: '出典',
    officialPost: '公式Xiaohongshuキャラクター投稿',
    nameNote: '最近公開されたキャラクターや脇役の名前は、簡体字の画像から書き起こしています。ローマ字表記や集団の説明的ラベルは、公式ローカライズ公開後に変更される可能性があります。',
    sourceIconEra: 'IconEraの課金・Famitsuインタビュー報道',
    sourceAllThings: 'All Things Howのプレイアブル名簿に関する注意',
    source9game: '第三者による能力予想の例（9game）'
  },
  ko: {
    introHeading: '공식 캐릭터 소개',
    relationsHeading: '관계도 문구',
    relationCaption: '2026년 12월 공식 캐릭터 게시물의 관계도이며, 개발 중 버전으로 표시되어 있습니다.',
    communityHeading: '커뮤니티 논의와 미확인 주장',
    communityVerified: '공식 카드와 관계도는 공개된 프로필 및 관계 문구만 확인해 줍니다. 전투 스킬, 희귀도, 배너, 출시 버전 콘텐츠, 출시 시점 플레이 가능 여부를 확정하지 않습니다.',
    communitySpeculation: '제3자 공략 사이트, 영상, 플레이어 포럼에는 스킬 예측과 스토리 추측이 있습니다. 특히 타피, Alan, Lykaia, Mechanika의 능력 설명은 공식 실제 게임플레이 영상이나 패치 노트가 없다면 미확인 예측으로 보아야 합니다.',
    communityReporting: '일부 매체는 개발자 인터뷰를 인용해 캐릭터 가챠 없이 플레이 가능 캐릭터를 획득한다고 보도했지만, 다른 매체는 정확한 해금 경로와 출시 명단이 완전히 공개되지 않았다고 주의를 당부합니다. 정식 출시 문서가 나오기 전까지 획득 및 배너 관련 주장은 잠정적으로 취급하세요.',
    sourcesHeading: '출처',
    officialPost: '공식 샤오홍슈 캐릭터 게시물',
    nameNote: '최근 공개된 캐릭터와 조연 이름은 간체자 이미지에서 옮겨 적었습니다. 로마자 표기와 집단 설명 라벨은 공식 현지화 이름이 공개되면 바뀔 수 있습니다.',
    sourceIconEra: 'IconEra의 과금 및 Famitsu 인터뷰 보도',
    sourceAllThings: 'All Things How의 플레이 가능 명단 주의사항',
    source9game: '제3자 능력 예측 사례(9game)'
  },
  de: {
    introHeading: 'Offizielle Charaktervorstellung',
    relationsHeading: 'Hinweise aus der Beziehungskarte',
    relationCaption: 'Offizielle Beziehungskarte aus dem Charakterbeitrag vom Dezember 2026. Die Karte ist als Entwicklungsversion markiert.',
    communityHeading: 'Community-Diskussion und unbestätigte Angaben',
    communityVerified: 'Die offiziellen Karten und Beziehungsdiagramme bestätigen nur die veröffentlichten Profil- und Beziehungstexte. Sie bestätigen keine Kampffähigkeiten, Seltenheit, Banner, Release-Inhalte oder die Spielbarkeit zum Launch.',
    communitySpeculation: 'Drittanbieter-Ratgeber, Videos und Spielerforen enthalten vorhergesagte Kits und Spekulationen. Fähigkeitsbeschreibungen zu Taffy, Alan, Lykaia oder Mechanika sollten ohne offizielles Gameplay oder Patchnotes als unbestätigte Prognosen gelten.',
    communityReporting: 'Einige Medien berufen sich auf Entwicklerinterviews, wonach spielbare Charaktere ohne Charakter-Gacha erworben werden; andere weisen darauf hin, dass genauer Freischaltweg und Launch-Kader noch nicht vollständig beschrieben wurden. Erwerbs- und Bannerangaben bleiben vor offiziellen Launch-Dokumenten vorläufig.',
    sourcesHeading: 'Quellen',
    officialPost: 'Offizieller Xiaohongshu-Charakterbeitrag',
    nameNote: 'Namen kürzlich enthüllter oder unterstützender Figuren wurden aus vereinfachten chinesischen Bildern übertragen. Romanisierungen und beschreibende Gruppenlabels können sich durch offizielle Lokalisierung ändern.',
    sourceIconEra: 'IconEra-Bericht zu Monetarisierung und Famitsu-Interview',
    sourceAllThings: 'All-Things-How-Hinweis zum spielbaren Kader',
    source9game: 'Beispiel einer Drittanbieter-Fähigkeitsprognose (9game)'
  },
  fr: {
    introHeading: 'Présentation officielle du personnage',
    relationsHeading: 'Notes de la carte relationnelle',
    relationCaption: 'Carte relationnelle officielle de la publication de décembre 2026. La carte est indiquée comme une version en développement.',
    communityHeading: 'Discussions communautaires et affirmations non vérifiées',
    communityVerified: 'Les cartes et diagrammes officiels confirment uniquement les textes de profil et de relation publiés. Ils ne confirment ni capacités de combat, rareté, bannières, contenu de sortie ni jouabilité au lancement.',
    communitySpeculation: 'Des sites tiers, vidéos et forums contiennent des kits prédits et des spéculations. Les descriptions de capacités de Taffy, Alan, Lykaia ou Mechanika doivent rester des prédictions non vérifiées sans séquence de jeu officielle ou notes de mise à jour.',
    communityReporting: 'Certains médias citent des entretiens développeurs indiquant que les personnages jouables s’obtiennent sans gacha de personnages, tandis que d’autres rappellent que la méthode exacte de déblocage et la liste de lancement ne sont pas entièrement détaillées. Les affirmations sur l’acquisition ou les bannières restent provisoires.',
    sourcesHeading: 'Sources',
    officialPost: 'Publication Xiaohongshu officielle du personnage',
    nameNote: 'Les noms des personnages récents ou secondaires sont transcrits depuis des images en chinois simplifié. Les romanisations et étiquettes descriptives peuvent changer avec les noms localisés officiels.',
    sourceIconEra: 'Article IconEra sur la monétisation et l’entretien Famitsu',
    sourceAllThings: 'Mise en garde d’All Things How sur les personnages jouables',
    source9game: 'Exemple de prédiction tierce (9game)'
  },
  es: {
    introHeading: 'Presentación oficial del personaje',
    relationsHeading: 'Notas del mapa de relaciones',
    relationCaption: 'Mapa de relaciones oficial de la publicación de diciembre de 2026. El mapa aparece marcado como versión en desarrollo.',
    communityHeading: 'Debate comunitario e información no verificada',
    communityVerified: 'Las fichas y mapas oficiales solo confirman los textos de perfil y relaciones publicados. No confirman habilidades de combate, rareza, banners, contenido de la versión final ni disponibilidad jugable en el lanzamiento.',
    communitySpeculation: 'Guías de terceros, vídeos y foros incluyen kits predichos y especulación narrativa. Las descripciones de habilidades de Taffy, Alan, Lykaia o Mechanika deben tratarse como predicciones no verificadas sin gameplay oficial o notas de parche.',
    communityReporting: 'Algunos medios citan entrevistas con desarrolladores que indican que los personajes jugables se obtienen sin gacha de personajes, mientras otros advierten que la ruta exacta de desbloqueo y la plantilla de lanzamiento no se han detallado por completo. Las afirmaciones sobre obtención o banners son provisionales.',
    sourcesHeading: 'Fuentes',
    officialPost: 'Publicación oficial de Xiaohongshu',
    nameNote: 'Los nombres de personajes recientes o secundarios se transcriben de imágenes en chino simplificado. Las romanizaciones y etiquetas descriptivas pueden cambiar cuando se publiquen nombres localizados oficiales.',
    sourceIconEra: 'Informe de IconEra sobre monetización y entrevista de Famitsu',
    sourceAllThings: 'Advertencia de All Things How sobre el elenco jugable',
    source9game: 'Ejemplo de predicción de habilidades de terceros (9game)'
  },
  'pt-BR': {
    introHeading: 'Apresentação oficial da personagem',
    relationsHeading: 'Notas do mapa de relações',
    relationCaption: 'Mapa de relações oficial da publicação de dezembro de 2026. O mapa é marcado como versão em desenvolvimento.',
    communityHeading: 'Discussão da comunidade e alegações não verificadas',
    communityVerified: 'Os cards e mapas oficiais confirmam apenas os textos de perfil e relacionamento publicados. Eles não confirmam habilidades de combate, raridade, banners, conteúdo da versão final ou jogabilidade no lançamento.',
    communitySpeculation: 'Guias de terceiros, vídeos e fóruns contêm kits previstos e especulações. Descrições de habilidades de Taffy, Alan, Lykaia ou Mechanika devem ser tratadas como previsões não verificadas sem gameplay oficial ou notas de patch.',
    communityReporting: 'Parte da mídia cita entrevistas com desenvolvedores afirmando que personagens jogáveis são obtidos sem gacha de personagens; outros veículos alertam que o caminho exato de desbloqueio e o elenco de lançamento não foram totalmente detalhados. Alegações sobre obtenção ou banners permanecem provisórias.',
    sourcesHeading: 'Fontes',
    officialPost: 'Publicação oficial no Xiaohongshu',
    nameNote: 'Nomes de personagens recentes ou de apoio são transcritos de imagens em chinês simplificado. Romanizações e rótulos descritivos podem mudar quando nomes localizados oficiais forem publicados.',
    sourceIconEra: 'Relatório da IconEra sobre monetização e entrevista à Famitsu',
    sourceAllThings: 'Ressalva da All Things How sobre elenco jogável',
    source9game: 'Exemplo de previsão de habilidades de terceiros (9game)'
  },
  'zh-Hant': {
    introHeading: '官方角色簡介',
    relationsHeading: '關係圖文字整理',
    relationCaption: '2026 年 12 月官方角色筆記中的關係圖；原圖標註為開發中版本，請以正式上線版本為準。',
    communityHeading: '社群討論與未經證實的傳聞',
    communityVerified: '官方角色卡與關係圖目前只能確認已公開的簡介、生日資料與關係文案；不能證實技能、稀有度、卡池、上線版本內容或首發是否可操作。',
    communitySpeculation: '第三方攻略站、影片與玩家論壇包含技能預測和劇情推測。尤其塔菲、亞蘭、萊卡婭、梅卡妮卡的技能描述，在沒有官方實機展示或更新說明前，都應視為未經證實的預測，而非正式技能。',
    communityReporting: '部分媒體引用開發者訪談，稱可操作角色不通過角色卡池抽取；但也有媒體提醒，具體解鎖方式與首發名單尚未完整公布。在官方上線資料確認前，取得方式與卡池說法都應保留修正空間。',
    sourcesHeading: '資料來源',
    officialPost: '官方小紅書角色筆記',
    nameNote: '近期公布角色與配角名稱依簡體中文圖片轉錄；未經官方本地化確認的羅馬拼音、群體關係標籤可能在正式譯名公布後調整。',
    sourceIconEra: 'IconEra 關於付費內容與 Famitsu 訪談的報導',
    sourceAllThings: 'All Things How 對可操作名單的保守說明',
    source9game: '第三方技能預測示例（九游）'
  }
};

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function dataFor(code) {
  return LOCALES[code] || LOCALES.en;
}

function uiFor(code) {
  return UI[code] || UI.en;
}

export function getLoreIntro(slug, code) {
  return dataFor(code).intro?.[slug] || LOCALES.en.intro?.[slug] || '';
}

export function getLoreDescription(slug, code, maxLength = 170) {
  const intro = getLoreIntro(slug, code);
  if (!intro) return '';
  const first = intro.split(/[。.!?！？]/)[0] || intro;
  return first.length > maxLength ? `${first.slice(0, maxLength - 1)}…` : first;
}

function nameFor(key, code) {
  return NAMES[key]?.[code] || NAMES[key]?.en || key;
}

export function getCharacterAlternateNames(slug) {
  const names = NAMES[slug];
  if (!names) return [];
  const english = names.en || '';
  return [...new Set(Object.values(names).filter((value) => value && value !== english))];
}

function sourceUrl(slug) {
  return XHS_NOTES[slug] ? `https://www.xiaohongshu.com/explore/${XHS_NOTES[slug]}` : '';
}

function linkedCharacterSlug(key, currentSlug) {
  if (key === currentSlug) return null;
  const mapped = KEY_TO_CHARACTER_SLUG[key];
  if (mapped) return mapped;
  return CHARACTER_PAGE_KEYS.has(key) ? key : null;
}

function listFormatter(code) {
  try {
    return new Intl.ListFormat(code === 'zh-Hant' ? 'zh-Hant' : code, { type: 'conjunction' });
  } catch {
    return new Intl.ListFormat('en', { type: 'conjunction' });
  }
}

export function buildSocialDescription(slug, code) {
  const entries = relationEntries(slug, code);
  const isCjk = code === 'zh-Hant' || code === 'ja' || code === 'ko';
  const maxLength = isCjk ? 118 : 168;

  if (!entries.length) return getLoreDescription(slug, code, maxLength);

  const labels = CATEGORY_LABELS[code] || CATEGORY_LABELS.en;
  const groups = [...new Set(entries.map((entry) => labels[entry.category] || entry.category))];
  const visibleGroups = groups.length > 4 ? groups.slice(0, 4) : groups;
  const groupList = listFormatter(code).format(visibleGroups);
  const template = META_RELATION_COPY[code] || META_RELATION_COPY.en;
  const relationSentence = template.replace('{groups}', groupList);
  const joiner = code === 'zh-Hant' || code === 'ja' ? '。' : '. ';
  const introBudget = Math.max(42, maxLength - relationSentence.length - joiner.length - 1);
  let intro = getLoreDescription(slug, code, introBudget).replace(/[。.!?！？\s]+$/u, '');
  if (!isCjk && intro.endsWith('…')) {
    intro = intro.slice(0, -1);
    const lastSpace = Math.max(intro.lastIndexOf(' '), intro.lastIndexOf(','), intro.lastIndexOf(';'));
    if (lastSpace > introBudget * 0.55) intro = intro.slice(0, lastSpace).trim();
    while (/\s+(?:a|an|and|for|from|in|of|on|or|the|to|with)$/i.test(intro)) {
      intro = intro.replace(/\s+(?:a|an|and|for|from|in|of|on|or|the|to|with)$/i, '').trim();
    }
    intro = `${intro}…`;
  }

  return `${intro}${joiner}${relationSentence}`;
}

export function applySocialSeo(html, meta, slug, code) {
  const description = buildSocialDescription(slug, code);
  if (meta && typeof meta === 'object') {
    meta.description = description;
    meta.ogDescription = description;
  }

  let next = ensureMetaTag(html, 'name', 'description', description);
  next = ensureMetaTag(next, 'property', 'og:description', description);
  return next;
}

export function isCharacterDetailSource(sourcePath) {
  const normalized = String(sourcePath || '').replaceAll('\\', '/');
  const match = normalized.match(/(?:^|\/)characters\/([^/]+)\.html$/);
  return Boolean(match && CHARACTER_PAGE_KEYS.has(match[1]));
}

export function characterSlugFromSource(sourcePath) {
  const normalized = String(sourcePath || '').replaceAll('\\', '/');
  const match = normalized.match(/(?:^|\/)characters\/([^/]+)\.html$/);
  return match && CHARACTER_PAGE_KEYS.has(match[1]) ? match[1] : '';
}

export function buildCharacterTitle(slug, code) {
  const template = CHARACTER_TITLE_COPY[code] || CHARACTER_TITLE_COPY.en;
  return `${template.replace('{name}', nameFor(slug, code))} — ${SITE_BRAND}`;
}

export function applyCharacterTitleHead(html, title) {
  let next = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${esc(title)}</title>`
  );
  next = ensureMetaTag(next, 'property', 'og:title', title);
  next = ensureMetaTag(next, 'name', 'twitter:title', title);
  return next;
}

export function getSocialPersonEntities(slug, code, canonical) {
  if (!canonical) return [];

  const keys = new Set();
  for (const entry of relationEntries(slug, code)) {
    for (const key of entry.parties) {
      if (linkedCharacterSlug(key, slug)) keys.add(key);
    }
  }

  return [...keys].map((key) => {
    const targetSlug = linkedCharacterSlug(key, slug);
    return {
      '@type': 'Person',
      name: nameFor(key, code),
      url: new URL(targetSlug, canonical).href
    };
  });
}

function relationEntries(slug, code) {
  const localized = dataFor(code).notes?.[slug] || [];
  const english = LOCALES.en.notes?.[slug] || [];
  const parties = PARTIES[slug] || [];
  const categories = CATEGORIES[slug] || [];

  return english.map((englishText, index) => {
    const category = categories[index];
    if (!category) return null;
    return {
      category,
      text: localized[index] || englishText,
      parties: parties[index] || []
    };
  }).filter(Boolean);
}

export function renderSocialRelations(slug, code, headingLevel = 'h2', options = {}) {
  const { includeNameNote = false } = options;
  const entries = relationEntries(slug, code);
  if (!entries.length) return '';

  const Heading = headingLevel === 'h3' ? 'h3' : 'h2';
  const CardHeading = headingLevel === 'h3' ? 'h4' : 'h3';
  const heading = SOCIAL_HEADINGS[code] || SOCIAL_HEADINGS.en;
  const labels = CATEGORY_LABELS[code] || CATEGORY_LABELS.en;
  const ui = uiFor(code);

  return `<div class="social-relations" data-social-relations aria-labelledby="social-connections">
    <${Heading} id="social-connections">${esc(heading)}</${Heading}>
    <div class="social-relation-grid" style="display:grid;gap:12px;margin:18px 0 24px">
      ${entries.map((entry) => {
        const people = entry.parties.map((key) => {
          const name = esc(nameFor(key, code));
          const targetSlug = linkedCharacterSlug(key, slug);
          const chipStyle = 'display:inline-block;margin:0 6px 6px 0;padding:3px 10px;border:1px solid var(--line2);border-radius:999px;font-size:.86em;color:var(--ink2)';
          return targetSlug
            ? `<a class="social-person social-person-link" href="${esc(targetSlug)}.html" style="${chipStyle};text-decoration:none">${name}</a>`
            : `<span class="social-person" style="${chipStyle}">${name}</span>`;
        }).join('');
        return `<article class="social-relation-card" data-category="${esc(entry.category)}" style="padding:15px 17px;border:1px solid var(--line2);border-radius:14px;background:rgba(255,255,255,.035)">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:7px">
            <${CardHeading} class="social-category" style="display:inline-flex;align-items:center;margin:0;padding:4px 10px;border-radius:7px;background:var(--accent);color:var(--accent-ink);font-size:.82em;font-weight:800;letter-spacing:.03em">${esc(labels[entry.category] || entry.category)}</${CardHeading}>
            ${people}
          </div>
          <p style="margin:0;line-height:1.75">${esc(entry.text)}</p>
        </article>`;
      }).join('')}
    </div>
    ${includeNameNote ? `<p class="social-name-note" style="margin:-8px 0 22px;color:var(--ink3);font-size:.86em;line-height:1.7">${esc(ui.nameNote)}</p>` : ''}
  </div>`;
}

export function renderLoreIntro(slug, code) {
  const intro = getLoreIntro(slug, code);
  if (!intro) return '';
  const ui = uiFor(code);
  return `<div class="official-intro" data-character-intro>
    <h3>${esc(ui.introHeading)}</h3>
    <p>${esc(intro)}</p>
  </div>`;
}

const RELATION_IMAGE_FILES = {
  'fang-ye': 'fang-ye-relations.jpg',
  'you-zhi': 'you-zhi-relations.jpg'
};

export function renderRelationFigure(slug, code, displayName) {
  const ui = uiFor(code);
  const imageFile = RELATION_IMAGE_FILES[slug] || `${slug}-relations.webp`;
  return `<figure style="margin:22px 0">
    <img src="../assets/launch-2026-12/${esc(imageFile)}" alt="${esc(displayName)} — ${esc(ui.relationCaption)}" loading="lazy" width="1080" height="1920" style="width:100%;max-width:720px;height:auto;border-radius:14px;border:1px solid var(--line2)">
    <figcaption>${esc(ui.relationCaption)}</figcaption>
  </figure>`;
}

export function renderCommunityBlock(slug, code) {
  const ui = uiFor(code);
  const xhs = sourceUrl(slug);
  const links = [
    xhs ? `<a href="${xhs}" target="_blank" rel="noopener noreferrer">${esc(ui.officialPost)}</a>` : '',
    `<a href="https://icon-era.com/gaming/neteases-free-to-play-ananta-microtransaction-prices-revealed-ahead-of-launch/" target="_blank" rel="noopener noreferrer">${esc(ui.sourceIconEra)}</a>`,
    `<a href="https://allthings.how/ananta-characters-playable/" target="_blank" rel="noopener noreferrer">${esc(ui.sourceAllThings)}</a>`,
    `<a href="https://www.9game.cn/biji/900715.html" target="_blank" rel="noopener noreferrer">${esc(ui.source9game)}</a>`
  ].filter(Boolean).join(' · ');

  return `<aside class="community-watch" data-community-watch style="margin:24px 0;padding:18px;border:1px solid var(--line2);border-left:3px solid var(--accent);border-radius:14px;background:rgba(255,255,255,.03)">
    <h3>${esc(ui.communityHeading)}</h3>
    <p>${esc(ui.communityVerified)}</p>
    <p>${esc(ui.communitySpeculation)}</p>
    <p>${esc(ui.communityReporting)}</p>
    <p class="launch-sources" style="margin-bottom:8px">${esc(ui.nameNote)}</p>
    <p class="launch-sources"><strong>${esc(ui.sourcesHeading)}:</strong> ${links}</p>
  </aside>`;
}

export function renderLoreSection(slug, code, displayName, options = {}) {
  const { includeIntro = true } = options;
  if (!getLoreIntro(slug, code)) return '';
  return `<section class="catblock character-lore-section" data-character-lore="2026-12">
  <div class="wrap">
    <div class="prose">
      ${includeIntro ? renderLoreIntro(slug, code) : ''}
      ${renderSocialRelations(slug, code, 'h2')}
      ${renderRelationFigure(slug, code, displayName)}
    </div>
  </div>
</section>`;
}
