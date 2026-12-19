/* Pre-launch projected tier table.
   These are editorial/reference classifications, not verified launch power rankings. */

export const TIER_ROWS = [
  { id: 'captain', tier: 'T0', difficulty: 3, role: 'burst', faction: 'acd', weapon: { en: 'Chaos tendrils, martial arts & firearms', 'zh-Hant': '混沌觸手、武術與槍械' } },
  { id: 'taffy', tier: 'T0', difficulty: 3, role: 'aoe', faction: 'acd', weapon: { en: 'Delivery monowheel & hammer gear', 'zh-Hant': '運輸摩托與隨身裝備' } },
  { id: 'richie', tier: 'T1', difficulty: 4, role: 'assassin', faction: 'acd', weapon: { en: 'Sidearm, firearms & tactical claws', 'zh-Hant': '巡邏配槍與戰術手套' } },
  { id: 'seymour', tier: 'T1', difficulty: 4, role: 'ranged', faction: 'acd', weapon: { en: 'Signal-tracking drones & devices', 'zh-Hant': '訊號追蹤裝備' } },
  { id: 'dila', tier: 'T1', difficulty: 5, role: 'single', faction: 'independent', weapon: { en: 'Meteor blade', 'zh-Hant': '流星刃' } },
  { id: 'bansy', tier: 'T2', difficulty: 4, role: 'control', faction: 'independent', weapon: { en: 'Graffiti manifestation', 'zh-Hant': '塗鴉具象化' } },
  { id: 'mechanika', tier: 'T2', difficulty: 3, role: 'tech', faction: 'independent', weapon: { en: 'Mechanical augmentation', 'zh-Hant': '機械改造' } },
  { id: 'alan', tier: 'T3', difficulty: 2, role: 'support', faction: 'independent', weapon: { en: 'Ice yo-yo device', 'zh-Hant': '冰效悠悠球' } },
  { id: 'aileen', tier: 'T2', difficulty: 4, role: 'support', faction: 'dreamGarden', weapon: { en: 'Signature serving tray', 'zh-Hant': '標誌性餐盤' } },
  { id: 'lykaia', tier: 'T1', difficulty: 4, role: 'control', faction: 'xinqi', weapon: { en: 'Command terminal', 'zh-Hant': '指揮終端' } },
  { id: 'ringo', tier: 'T3', difficulty: 2, role: 'support', faction: 'acd', weapon: { en: 'Information terminal', 'zh-Hant': '情報終端' } }
];

const en = {
  tableKicker: 'Pre-launch projected table',
  tableTitle: 'ANANTA Character Strength Tier List',
  tableBody: 'T0–T3, role summaries, weapon labels and difficulty stars are editorial estimates based on public footage and competing pre-launch tables. They are not official balance values or tested launch rankings.',
  filterTier: 'Filter tier',
  sortLabel: 'Sort',
  sortTier: 'By tier',
  sortName: 'By name',
  sortDifficulty: 'By difficulty',
  allTiers: 'All tiers',
  colCharacter: 'Character',
  colTier: 'Tier',
  colRole: 'Role',
  colWeapon: 'Core weapon',
  colFaction: 'Faction',
  colDifficulty: 'Ease of use',
  colGuide: 'Guide',
  profile: 'Profile',
  source: 'Reference: public pre-launch tier estimates and official character materials.',
  faq1q: 'Is this a verified ANANTA strength tier list?',
  faq1a: 'No. It is a pre-launch projection table. Final skills, multipliers, enemy resistance, unlock timing and balance patches have not been fully published, so T0–T3 labels should not be treated as tested meta rankings.',
  faq2q: 'How should the difficulty stars be interpreted?',
  faq2a: 'They are editorial ease-of-use estimates from public demonstrations and reference tables, not measured clear rates or official difficulty ratings.',
  faq3q: 'When will rankings become test-based?',
  faq3a: 'After launch, once characters can be compared at comparable levels and the game version, unlock conditions, builds and combat systems are recorded.',
  roleBurst: 'Mobility burst',
  roleAoe: 'AoE clear',
  roleAssassin: 'Stealth burst',
  roleRanged: 'Ranged firepower',
  roleSingle: 'Single-target DPS',
  roleControl: 'Area control',
  roleTech: 'Tech support',
  roleSupport: 'Intel support',
  factionAcd: 'A.C.D.',
  factionIndependent: 'Independent',
  factionDreamGarden: 'Dream Garden',
  factionXinqi: 'Xinqi'
};

const zhHant = {
  tableKicker: '上市前預測表格',
  tableTitle: 'ANANTA 角色強度排行',
  tableBody: 'T0–T3、定位摘要、武器標籤與上手星級，是依公開實機內容及上市前參考榜整理的編輯預測，不是官方平衡數值，也不是上市後實測排名。',
  filterTier: '篩選梯隊',
  sortLabel: '排序',
  sortTier: '按梯隊',
  sortName: '按名稱',
  sortDifficulty: '按上手難度',
  allTiers: '全部梯隊',
  colCharacter: '角色',
  colTier: '梯隊',
  colRole: '定位',
  colWeapon: '核心武器',
  colFaction: '勢力',
  colDifficulty: '上手難度',
  colGuide: '攻略',
  profile: '角色資料',
  source: '參考公開上市前榜單與官方角色資料整理。',
  faq1q: '這是經過實測的 ANANTA 強度榜嗎？',
  faq1a: '不是。這是上市前預測表；最終技能、倍率、敵人抗性、解鎖時間與平衡補丁尚未完整公布，T0–T3 不應被視為已驗證的版本 Meta 排名。',
  faq2q: '上手難度星級代表什麼？',
  faq2a: '那是依公開展示與參考榜單整理的編輯判斷，不是通關率、使用率或官方難度評級。',
  faq3q: '什麼時候能改成實測排行？',
  faq3a: '上市後在相近等級、同一版本、相同解鎖條件與可複核 Build 下測試，才能形成實測排名。',
  roleBurst: '高機動爆發',
  roleAoe: '範圍清圖',
  roleAssassin: '潛行暗殺',
  roleRanged: '遠端火力',
  roleSingle: '強力單體',
  roleControl: '區域控制',
  roleTech: '技術支援',
  roleSupport: '情報輔助',
  factionAcd: '混厄對策局',
  factionIndependent: '獨立行動',
  factionDreamGarden: '夢花園',
  factionXinqi: '新啟'
};

const ja = {
  tableKicker: 'プレローンチ予測表', tableTitle: 'ANANTA キャラ強さランキング', tableBody: 'T0–T3、役割、武器表記、難易度は公開映像と事前参考表に基づく編集予測であり、公式の平衡数値や実測ランキングではありません。', filterTier: 'ティア絞り込み', sortLabel: '並び替え', sortTier: 'ティア順', sortName: '名前順', sortDifficulty: '難易度順', allTiers: 'すべてのティア', colCharacter: 'キャラ', colTier: 'ティア', colRole: '役割', colWeapon: '主要武器', colFaction: '勢力', colDifficulty: '操作難易度', colGuide: '攻略', profile: 'プロフィール', source: '公開された事前ランキングと公式キャラ資料を参考に整理。', faq1q: 'これは実測済みの強さランキングですか？', faq1a: 'いいえ。ローンチ前の予測表です。最終性能が公開されるまで T0–T3 を確定メタとして扱わないでください。', faq2q: '難易度の星は何ですか？', faq2a: '公開映像と参考表からの編集上の目安であり、公式評価や実測勝率ではありません。', faq3q: '実測ランキングはいつ可能ですか？', faq3a: 'ローンチ後、同条件で検証し、バージョンと解放条件を記録してから可能です。', roleBurst: '機動バースト', roleAoe: '範囲処理', roleAssassin: '潜行バースト', roleRanged: '遠距離火力', roleSingle: '単体DPS', roleControl: '範囲制御', roleTech: '技術支援', roleSupport: '情報支援', factionAcd: 'ACD', factionIndependent: '独立', factionDreamGarden: 'ドリームガーデン', factionXinqi: '新啓' };
const ko = {
  tableKicker: '출시 전 예측표', tableTitle: 'ANANTA 캐릭터 강함 순위', tableBody: 'T0–T3, 역할, 무기 요약과 난이도 별점은 공개 영상과 사전 참고표 기반의 편집 예측이며 공식 밸런스 수치나 실측 순위가 아닙니다.', filterTier: '티어 필터', sortLabel: '정렬', sortTier: '티어순', sortName: '이름순', sortDifficulty: '난이도순', allTiers: '전체 티어', colCharacter: '캐릭터', colTier: '티어', colRole: '역할', colWeapon: '핵심 무기', colFaction: '세력', colDifficulty: '조작 난이도', colGuide: '공략', profile: '프로필', source: '공개된 사전 순위와 공식 캐릭터 자료를 참고했습니다.', faq1q: '검증된 강함 순위인가요?', faq1a: '아니요. 출시 전 예측표입니다. 최종 스킬과 밸런스가 공개되기 전까지 T0–T3를 실측 메타로 취급하지 마세요.', faq2q: '난이도 별점의 의미는?', faq2a: '공개 자료와 참고표 기반의 편집 추정치이며 공식 난이도나 실측 지표가 아닙니다.', faq3q: '실측 순위는 언제 가능한가요?', faq3a: '출시 후 같은 버전과 조건에서 비교 테스트한 뒤 가능합니다.', roleBurst: '기동 폭딜', roleAoe: '광역 정리', roleAssassin: '잠입 암살', roleRanged: '원거리 화력', roleSingle: '단일 딜러', roleControl: '지역 제어', roleTech: '기술 지원', roleSupport: '정보 지원', factionAcd: 'ACD', factionIndependent: '독립', factionDreamGarden: '드림 가든', factionXinqi: '신계' };
const de = {
  tableKicker: 'Pre-Launch-Prognose', tableTitle: 'ANANTA Charakter-Stärkenliste', tableBody: 'T0–T3, Rollen, Waffenlabels und Schwierigkeitssterne sind redaktionelle Schätzungen auf Basis öffentlichen Materials – keine offiziellen Werte oder getesteten Rankings.', filterTier: 'Tier filtern', sortLabel: 'Sortieren', sortTier: 'Nach Tier', sortName: 'Nach Name', sortDifficulty: 'Nach Schwierigkeit', allTiers: 'Alle Tiers', colCharacter: 'Charakter', colTier: 'Tier', colRole: 'Rolle', colWeapon: 'Kernwaffe', colFaction: 'Fraktion', colDifficulty: 'Einstieg', colGuide: 'Guide', profile: 'Profil', source: 'Basierend auf öffentlichen Pre-Launch-Listen und offiziellem Charakter material.', faq1q: 'Ist dies eine getestete Stärkenliste?', faq1a: 'Nein. Es ist eine Pre-Launch-Prognose. T0–T3 sind keine verifizierten Meta-Rankings.', faq2q: 'Was bedeuten die Sterne?', faq2a: 'Redaktionelle Einstiegsschätzungen, keine offiziellen Schwierigkeitswerte.', faq3q: 'Wann gibt es Test-Rankings?', faq3a: 'Nach Launch unter vergleichbaren Level-, Build- und Versionsbedingungen.', roleBurst: 'Mobilitäts-Burst', roleAoe: 'Flächenklärung', roleAssassin: 'Schleich-Attentat', roleRanged: 'Fernkampf', roleSingle: 'Einziel-DPS', roleControl: 'Bereichskontrolle', roleTech: 'Tech-Support', roleSupport: 'Aufklärungs-Support', factionAcd: 'A.C.D.', factionIndependent: 'Unabhängig', factionDreamGarden: 'Dream Garden', factionXinqi: 'Xinqi' };
const fr = {
  tableKicker: 'Projection avant lancement', tableTitle: 'Classement de force ANANTA', tableBody: 'T0–T3, rôles, armes et étoiles de difficulté sont des estimations éditoriales issues de vidéos publiques et de tableaux de référence, pas des valeurs officielles ni un classement testé.', filterTier: 'Filtrer par palier', sortLabel: 'Trier', sortTier: 'Par palier', sortName: 'Par nom', sortDifficulty: 'Par difficulté', allTiers: 'Tous les paliers', colCharacter: 'Personnage', colTier: 'Palier', colRole: 'Rôle', colWeapon: 'Arme principale', colFaction: 'Faction', colDifficulty: 'Prise en main', colGuide: 'Guide', profile: 'Profil', source: 'D’après des classements publics avant lancement et les fiches officielles.', faq1q: 'S’agit-il d’un classement testé ?', faq1a: 'Non. C’est une projection avant lancement ; les T0–T3 ne sont pas une méta vérifiée.', faq2q: 'Que représentent les étoiles ?', faq2a: 'Une estimation éditoriale de prise en main, pas une note officielle.', faq3q: 'Quand un classement testé sera possible ?', faq3a: 'Après la sortie, avec des conditions, versions et builds comparables.', roleBurst: 'Burst mobile', roleAoe: 'Dégâts de zone', roleAssassin: 'Assaut furtif', roleRanged: 'Dégâts à distance', roleSingle: 'DPS mono-cible', roleControl: 'Contrôle de zone', roleTech: 'Support technique', roleSupport: 'Support info', factionAcd: 'A.C.D.', factionIndependent: 'Indépendant', factionDreamGarden: 'Dream Garden', factionXinqi: 'Xinqi' };
const es = {
  tableKicker: 'Proyección previa al lanzamiento', tableTitle: 'Lista de fuerza de personajes ANANTA', tableBody: 'T0–T3, roles, armas y estrellas son estimaciones editoriales basadas en material público y tablas de referencia, no valores oficiales ni rankings probados.', filterTier: 'Filtrar nivel', sortLabel: 'Ordenar', sortTier: 'Por nivel', sortName: 'Por nombre', sortDifficulty: 'Por dificultad', allTiers: 'Todos los niveles', colCharacter: 'Personaje', colTier: 'Nivel', colRole: 'Rol', colWeapon: 'Arma principal', colFaction: 'Facción', colDifficulty: 'Dificultad', colGuide: 'Guía', profile: 'Perfil', source: 'Basado en listas públicas previas y materiales oficiales.', faq1q: '¿Es una lista de fuerza verificada?', faq1a: 'No. Es una proyección previa; T0–T3 no son una meta probada.', faq2q: '¿Qué significan las estrellas?', faq2a: 'Una estimación editorial de facilidad de uso, no una calificación oficial.', faq3q: '¿Cuándo habrá rankings medidos?', faq3a: 'Tras el lanzamiento, con versión, niveles, desbloqueos y builds comparables.', roleBurst: 'Ráfaga móvil', roleAoe: 'Limpieza de área', roleAssassin: 'Asesinato sigiloso', roleRanged: 'Daño a distancia', roleSingle: 'DPS individual', roleControl: 'Control de área', roleTech: 'Apoyo técnico', roleSupport: 'Apoyo de información', factionAcd: 'A.C.D.', factionIndependent: 'Independiente', factionDreamGarden: 'Dream Garden', factionXinqi: 'Xinqi' };
const ptBR = {
  tableKicker: 'Projeção pré-lançamento', tableTitle: 'Lista de força de personagens ANANTA', tableBody: 'T0–T3, funções, armas e estrelas são estimativas editoriais com base em vídeos públicos e tabelas de referência, não valores oficiais ou ranking testado.', filterTier: 'Filtrar tier', sortLabel: 'Ordenar', sortTier: 'Por tier', sortName: 'Por nome', sortDifficulty: 'Por dificuldade', allTiers: 'Todos os tiers', colCharacter: 'Personagem', colTier: 'Tier', colRole: 'Função', colWeapon: 'Arma principal', colFaction: 'Facção', colDifficulty: 'Dificuldade', colGuide: 'Guia', profile: 'Perfil', source: 'Com base em listas públicas pré-lançamento e materiais oficiais.', faq1q: 'Esta é uma lista de força testada?', faq1a: 'Não. É uma projeção pré-lançamento; T0–T3 não são meta verificada.', faq2q: 'O que as estrelas significam?', faq2a: 'Estimativa editorial de facilidade de uso, não nota oficial.', faq3q: 'Quando haverá ranking testado?', faq3a: 'Após o lançamento, com versão, níveis, desbloqueios e builds comparáveis.', roleBurst: 'Burst móvel', roleAoe: 'Dano em área', roleAssassin: 'Dano furtivo', roleRanged: 'Dano à distância', roleSingle: 'DPS de alvo único', roleControl: 'Controle de área', roleTech: 'Suporte técnico', roleSupport: 'Suporte de informação', factionAcd: 'A.C.D.', factionIndependent: 'Independente', factionDreamGarden: 'Dream Garden', factionXinqi: 'Xinqi' };

export const TIER_CARD_COPY = {
  en: 'Pre-launch projected T0–T3 table with roles, weapons, factions and difficulty estimates.',
  ja: 'ローンチ前の予測 T0–T3 表。役割・武器・勢力・難易度の目安を掲載。',
  ko: '출시 전 예측 T0–T3 표. 역할, 무기, 세력, 난이도 추정치를 제공합니다.',
  de: 'Projizierte T0–T3-Tabelle vor Launch mit Rollen, Waffen, Fraktionen und Schwierigkeit.',
  fr: 'Tableau T0–T3 de projection avant lancement avec rôles, armes, factions et difficulté.',
  es: 'Tabla T0–T3 proyectada antes del lanzamiento con roles, armas, facciones y dificultad.',
  'pt-BR': 'Tabela T0–T3 projetada antes do lançamento com funções, armas, facções e dificuldade.',
  'zh-Hant': '上市前預測 T0–T3 表，整理定位、武器、勢力與上手難度。'
};

export const TIER_NAME_COPY = {
  'zh-Hant': {
    captain: '隊長',
    taffy: '塔菲',
    richie: '里希',
    seymour: '賽默',
    dila: '狄菈',
    bansy: '班茜',
    mechanika: '梅卡妮卡',
    alan: '亞蘭',
    aileen: '愛琳',
    lykaia: '萊卡婭',
    ringo: '林檎'
  }
};

export const TIER_TABLE_I18N = {
  en,
  ja,
  ko,
  de,
  fr,
  es,
  'pt-BR': ptBR,
  'zh-Hant': zhHant
};
