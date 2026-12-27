/* Shared helpers, UI strings and localized vocabulary for the world database generator. */

export const L = (en, ja, ko, de, fr, es, ptBR, zhHant) => ({
  en, ja, ko, de, fr, es, 'pt-BR': ptBR, 'zh-Hant': zhHant
});

/* Localized "N million" milestones used by the items category. */
export function regMilestone(n) {
  const ja = n * 100, zh = n * 100;
  return L(
    `${n}M registrations`,
    `事前登録${ja}万`,
    `사전 등록 ${ja}만`,
    `${n} Mio. Registrierungen`,
    `${n} M d’inscriptions`,
    `${n} M de registros`,
    `${n} mi de inscrições`,
    `${zh} 萬人預先註冊`
  );
}
export function followerMilestone(n) {
  const v = n * 100;
  return L(
    `${n}M followers`,
    `フォロワー${v}万人`,
    `팔로워 ${v}만 명`,
    `${n} Mio. Follower`,
    `${n} M d’abonnés`,
    `${n} M de seguidores`,
    `${n} mi de seguidores`,
    `${v} 萬追蹤者`
  );
}

export const ui = {
  database: L('Database', 'データベース', '데이터베이스', 'Datenbank', 'Base de données', 'Base de datos', 'Banco de dados', '資料庫'),
  hubKicker: L('City-life database', '都市生活データベース', '도시 생활 데이터베이스', 'Stadtleben-Datenbank', 'Base de données urbaine', 'Base de datos de la ciudad', 'Banco de dados da cidade', '城市生活資料庫'),
  hubTitle: L('Places, jobs, items, activities, residents and quests', '場所・仕事・アイテム・活動・住民・クエスト', '장소, 직업, 아이템, 활동, 주민, 퀘스트', 'Orte, Jobs, Gegenstände, Aktivitäten, Bewohner und Quests', 'Lieux, métiers, objets, activités, résidents et quêtes', 'Lugares, trabajos, objetos, actividades, residentes y misiones', 'Locais, empregos, itens, atividades, moradores e missões', '地點、工作、物品、活動、居民與任務'),
  hubIntro: L('Six browsable indexes for the everyday side of ANANTA, with preview-only systems and unconfirmed rewards labeled instead of estimated.', 'ANANTAの日常を探す6つの索引。未確認の報酬やプレビュー段階の要素は推測せず、その旨を表示しています。', 'ANANTA의 일상 콘텐츠를 위한 여섯 개 색인입니다. 확인되지 않은 보상과 프리뷰 시스템은 추정하지 않고 별도로 표시합니다.', 'Sechs durchsuchbare Register für den Alltag in ANANTA. Vorschau-Systeme und unbestätigte Belohnungen werden als solche markiert.', 'Six index pour parcourir la vie quotidienne d’ANANTA ; les récompenses non confirmées et les systèmes en aperçu sont signalés.', 'Seis índices para la vida cotidiana de ANANTA; los sistemas de prueba y las recompensas sin confirmar se indican como tales.', 'Seis índices para a vida cotidiana de ANANTA; sistemas em prévia e recompensas não confirmadas são marcados.', '六個可瀏覽的 ANANTA 日常索引；僅在預覽出現的系統與未確認獎勵會明確標示，不自行推估。'),
  browse: L('Browse records', '記録を見る', '기록 보기', 'Einträge durchsuchen', 'Parcourir les fiches', 'Explorar registros', 'Explorar registros', '瀏覽條目'),
  evidenceTitle: L('How to read these records', 'この記録の読み方', '기록 읽는 법', 'So sind die Einträge zu lesen', 'Comment lire ces fiches', 'Cómo leer estos registros', 'Como ler estes registros', '如何閱讀這些記錄'),
  evidenceBody: L('Official profiles, store listings, trailers and playable-demo observations are kept separate. A linked guide carries the fuller source notes; names, rewards, schedules or mechanics not shown in available materials are not filled in from other games.', '公式プロフィール、ストア情報、トレイラー、プレイアブルデモの観察を分けています。リンク先ガイドに詳しい出典があり、未公開の名前・報酬・日程・仕組みを他作品から補うことはしません。', '공식 프로필, 스토어 정보, 트레일러, 체험 버전 관찰을 구분합니다. 연결된 가이드에 자세한 출처가 있으며, 공개되지 않은 이름·보상·일정·방식을 다른 게임에서 가져와 채우지 않습니다.', 'Offizielle Profile, Shop-Einträge, Trailer und Demo-Beobachtungen werden getrennt. Verlinkte Guides enthalten die Quellen; nicht gezeigte Namen, Belohnungen, Termine oder Mechaniken werden nicht aus anderen Spielen ergänzt.', 'Profils officiels, fiches boutique, bandes-annonces et observations de démo sont séparés. Les guides liés portent les sources ; les noms, récompenses, calendriers ou mécaniques non montrés ne sont pas complétés par d’autres jeux.', 'Se separan perfiles oficiales, fichas de tienda, tráilers y observaciones de demos. Las guías enlazadas incluyen las fuentes; las recompensas, horarios o mecánicas no mostrados no se rellenan con otros juegos.', 'Perfis oficiais, listas de lojas, trailers e observações de demos são separados. Os guias vinculados trazem as fontes; nomes, recompensas, horários ou mecânicas não exibidos não são preenchidos com outros jogos.', '官方檔案、商店頁面、預告片與試玩觀察會分開記錄。完整來源放在連結攻略中；未展示的名稱、獎勵、時程或機制不會用其他遊戲內容補齊。'),
  relatedPages: L('Related pages', '関連ページ', '관련 페이지', 'Verwandte Seiten', 'Pages liées', 'Páginas relacionadas', 'Páginas relacionadas', '相關頁面'),
  searchPlaceholder: L('Search entries', 'エントリーを検索', '항목 검색', 'Einträge durchsuchen', 'Rechercher une fiche', 'Buscar fichas', 'Pesquisar registros', '搜尋條目'),
  all: L('All', 'すべて', '전체', 'Alle', 'Tous', 'Todos', 'Todos', '全部'),
  viewDetails: L('View details', '詳細を見る', '자세히 보기', 'Details ansehen', 'Voir les détails', 'Ver detalles', 'Ver detalhes', '查看詳情'),
  close: L('Close', '閉じる', '닫기', 'Schließen', 'Fermer', 'Cerrar', 'Fechar', '關閉'),
  noResults: L('No entries match this search.', '条件に一致する項目はありません。', '조건에 맞는 항목이 없습니다.', 'Keine Einträge passen zu dieser Suche.', 'Aucune fiche ne correspond à cette recherche.', 'Ninguna ficha coincide con esta búsqueda.', 'Nenhum registro corresponde a esta pesquisa.', '沒有符合這項搜尋的條目。'),
  showMore: L('Show more', 'もっと見る', '더 보기', 'Mehr anzeigen', 'Afficher plus', 'Mostrar más', 'Mostrar mais', '顯示更多'),
  filterType: L('Filter by type', '種類で絞り込み', '유형별 필터', 'Nach Typ filtern', 'Filtrer par type', 'Filtrar por tipo', 'Filtrar por tipo', '依類型篩選'),
  filterArea: L('Filter by area', 'エリアで絞り込み', '지역별 필터', 'Nach Gebiet filtern', 'Filtrer par zone', 'Filtrar por zona', 'Filtrar por área', '依地區篩選'),
  detailsTitle: L('Entry details', '項目の詳細', '항목 상세', 'Eintragsdetails', 'Détails de la fiche', 'Detalles de la ficha', 'Detalhes do registro', '條目詳情'),
  /* Field labels */
  factLinkedArea: L('Linked area', '関連エリア', '연결 지역', 'Zugehöriges Gebiet', 'Zone liée', 'Zona vinculada', 'Área vinculada', '關聯區域'),
  factEntry: L('Entry', '記録', '기록', 'Eintrag', 'Fiche', 'Ficha', 'Registro', '條目'),
  factAtlas: L('Atlas', 'アトラス', '아틀라스', 'Atlas', 'Atlas', 'Atlas', 'Atlas', '地圖集'),
  factLook: L('Look for', '見た目の目印', '외형 특징', 'Erkennungsmerkmal', 'Signe distinctif', 'Rasgo visible', 'Característica', '外觀特徵'),
  factCharacters: L('Characters', 'キャラクター', '캐릭터', 'Charaktere', 'Personnages', 'Personajes', 'Personagens', '角色'),
  factMilestone: L('Milestone', 'マイルストーン', '마일스톤', 'Meilenstein', 'Palier', 'Hito', 'Marco', '里程碑'),
  factEventQty: L('Event qty', 'イベント数量', '이벤트 수량', 'Event-Menge', 'Qté événement', 'Cant. evento', 'Qtd. evento', '活動數量'),
  factPS5Qty: L('PS5 pack', 'PS5パック', 'PS5 팩', 'PS5-Paket', 'Pack PS5', 'Pack PS5', 'Pacote PS5', 'PS5 組合包'),
  factLocation: L('Location', '場所', '위치', 'Ort', 'Lieu', 'Lugar', 'Local', '位置'),
  factJobArea: L('Job / area', '仕事・エリア', '직업/지역', 'Beruf / Gebiet', 'Métier / zone', 'Trabajo / zona', 'Emprego / área', '工作／區域'),
  /* Entry kinds */
  kindFull: L('Full guide', '詳細ガイド', '상세 가이드', 'Vollständiger Guide', 'Guide complet', 'Guía completa', 'Guia completo', '完整攻略'),
  kindOverview: L('Overview', '概要', '개요', 'Übersicht', 'Aperçu', 'Resumen', 'Visão geral', '概要'),
  kindNote: L('Field note', 'フィールドメモ', '현장 메모', 'Feldnotiz', 'Note de terrain', 'Nota de campo', 'Nota de campo', '現場筆記'),
  kindPhoto: L('Photo', '写真', '사진', 'Foto', 'Photo', 'Foto', 'Foto', '照片'),
  kindDemo: L('Demo pin', '体験版ピン', '체험판 핀', 'Demo-Markierung', 'Repère démo', 'Pin de demo', 'Pino de demo', '試玩標記'),
  none: L('—', '—', '—', '—', '—', '—', '—', '—'),
  ps5Pack: L('PS5 pre-order pack', 'PS5予約特典パック', 'PS5 예약 구매 특전 팩', 'PS5-Vorbestellpaket', 'Pack de précommande PS5', 'Pack de reserva de PS5', 'Pacote de pré-venda do PS5', 'PS5 預購補給包'),
  portalPack: L('PS5 pre-order pack', 'PS5予約特典パック', 'PS5 예약 구매 특전 팩', 'PS5-Vorbestellpaket', 'Pack de précommande PS5', 'Pack de reserva de PS5', 'Pacote de pré-venda do PS5', 'PS5 預購補給包')
};

/* Top-level areas used by the area filter chips. */
export const A = {
  nova: L('Nova City', '新啓', '신계', 'Nova City', 'Nova City', 'Nova City', 'Nova City', '新啟'),
  chong: L('Chongxiao & Lingyun', '重霄・凌雲', '중소·능운', 'Chongxiao & Lingyun', 'Chongxiao & Lingyun', 'Chongxiao & Lingyun', 'Chongxiao & Lingyun', '重霄與凌雲')
};

/* Entry type vocabulary, grouped per category. */
export const T = {
  /* locations */
  Region: L('Region', '地域', '지역', 'Region', 'Région', 'Región', 'Região', '區域'),
  District: L('District', '行政区', '구역', 'Bezirk', 'Quartier', 'Distrito', 'Distrito', '行政區'),
  Landmark: L('Landmark', 'ランドマーク', '랜드마크', 'Wahrzeichen', 'Point de repère', 'Punto de referencia', 'Ponto de referência', '地標'),
  Store: L('Store', '店舗', '상점', 'Geschäft', 'Boutique', 'Tienda', 'Loja', '商店'),
  Venue: L('Venue', '施設', '시설', 'Ort', 'Lieu', 'Local', 'Local', '場所'),
  Leisure: L('Leisure', 'レジャー', '레저', 'Freizeit', 'Loisirs', 'Ocio', 'Lazer', '休閒'),
  Service: L('Service', 'サービス', '서비스', 'Service', 'Service', 'Servicio', 'Serviço', '服務'),
  Dining: L('Dining', '飲食', '식당', 'Essen', 'Restauration', 'Comida', 'Gastronomia', '餐飲'),
  Street: L('Street', '通り', '거리', 'Straße', 'Rue', 'Calle', 'Rua', '街道'),
  Transit: L('Transit', '交通', '교통', 'Verkehr', 'Transport', 'Transporte', 'Transporte', '交通'),
  /* jobs */
  Investigation: L('Investigation', '捜査', '수사', 'Ermittlung', 'Enquête', 'Investigación', 'Investigação', '調查'),
  Delivery: L('Delivery', '配送', '배달', 'Lieferung', 'Livraison', 'Reparto', 'Entrega', '配送'),
  Driving: L('Driving', '運転', '운전', 'Fahren', 'Conduite', 'Conducción', 'Direção', '駕駛'),
  FoodService: L('Food service', '調理', '조리', 'Gastronomie', 'Restauration', 'Cocina', 'Culinária', '餐飲服務'),
  /* items */
  Currency: L('Currency', '通貨', '재화', 'Währung', 'Monnaie', 'Moneda', 'Moeda', '貨幣'),
  Material: L('Material', '素材', '재료', 'Material', 'Matériau', 'Material', 'Material', '材料'),
  Profile: L('Profile', 'プロフィール', '프로필', 'Profil', 'Profil', 'Perfil', 'Perfil', '個人檔案'),
  Voucher: L('Voucher', '引換券', '교환권', 'Gutschein', 'Bon', 'Vale', 'Voucher', '兌換券'),
  Style: L('Style', 'スタイル', '스타일', 'Stil', 'Style', 'Estilo', 'Estilo', '外觀'),
  PS5Pack: L('PS5 pack', 'PS5パック', 'PS5 팩', 'PS5-Paket', 'Pack PS5', 'Pack PS5', 'Pacote PS5', 'PS5 組合包'),
  /* activities */
  Sport: L('Sport', 'スポーツ', '스포츠', 'Sport', 'Sport', 'Deporte', 'Esporte', '運動'),
  Nightlife: L('Nightlife', 'ナイトライフ', '나이트라이프', 'Nachtleben', 'Vie nocturne', 'Vida nocturna', 'Vida noturna', '夜生活'),
  Countryside: L('Countryside', '田舎', '시골', 'Landleben', 'Campagne', 'Campo', 'Interior', '鄉村'),
  Tabletop: L('Tabletop', '卓上ゲーム', '테이블 게임', 'Tischspiel', 'Jeu de table', 'Juego de mesa', 'Jogo de tabuleiro', '桌上遊戲'),
  VillageGames: L('Village games', '村の遊び', '마을 놀이', 'Dorfspiele', 'Jeux du village', 'Juegos de aldea', 'Brincadeiras da vila', '鄉村遊戲'),
  Martial: L('Martial arts', '武術', '무술', 'Kampfkunst', 'Arts martiaux', 'Artes marciales', 'Artes marciais', '武術'),
  Food: L('Food', 'フード', '음식', 'Essen', 'Gastronomie', 'Comida', 'Comida', '美食'),
  /* quests */
  Story: L('Story', 'ストーリー', '스토리', 'Story', 'Histoire', 'Historia', 'História', '故事'),
  CityJob: L('City job', '街の仕事', '도시 직업', 'Stadtberuf', 'Métier urbain', 'Trabajo urbano', 'Emprego urbano', '城市工作'),
  /* residents */
  Resident: L('Resident', '住民', '주민', 'Bewohner', 'Résident', 'Residente', 'Morador', '居民')
};

/* Localized proper names shared across categories. */
export const P = {
  nova: L('Nova City', '新啓', '신계', 'Nova City', 'Nova City', 'Nova City', 'Nova City', '新啟'),
  chong: L('Chongxiao & Lingyun', '重霄・凌雲', '중소·능운', 'Chongxiao & Lingyun', 'Chongxiao & Lingyun', 'Chongxiao & Lingyun', 'Chongxiao & Lingyun', '重霄與凌雲'),
  downtown: L('Downtown', '城中区', '다운타운', 'Downtown', 'Centre-ville', 'Centro', 'Centro', '城中區'),
  veluxity: L('Veluxity Zone', '夕速区', 'Veluxity Zone', 'Veluxity Zone', 'Veluxity Zone', 'Veluxity Zone', 'Veluxity Zone', '夕速區'),
  longqi: L('Longqi Village', '龍棲村', '룽치 마을', 'Longqi Village', 'Longqi Village', 'Longqi Village', 'Longqi Village', '龍棲村'),
  weilan: L('Weilan Lake', '未瀾湖', 'Weilan Lake', 'Weilan Lake', 'Weilan Lake', 'Weilan Lake', 'Weilan Lake', '未瀾湖'),
  mingpu: L('Mingpu District', '明浦区', 'Mingpu District', 'Mingpu District', 'Mingpu District', 'Mingpu District', 'Mingpu District', '明浦區'),
  joyCart: L('Joy Cart Market', 'Joy Cart Market', 'Joy Cart Market', 'Joy Cart Market', 'Joy Cart Market', 'Joy Cart Market', 'Joy Cart Market', 'Joy Cart 市集'),
  captain: L('Captain', 'キャプテン', '캡틴', 'Captain', 'Capitaine', 'Capitán', 'Capitão', '隊長'),
  taffy: L('Taffy', 'タフィー', '타피', 'Taffy', 'Taffy', 'Taffy', 'Taffy', '塔菲'),
  richie: L('Richie', 'リキ', '리키', 'Richie', 'Richie', 'Richie', 'Richie', '里希'),
  seymour: L('Seymour', 'セモア', '세이머', 'Seymour', 'Seymour', 'Seymour', 'Seymour', '賽默'),
  lykaia: L('Lykaia', 'Lykaia', 'Lykaia', 'Lykaia', 'Lykaia', 'Lykaia', 'Lykaia', '萊卡婭'),
  baiJing: L('Bai Jing', 'Bai Jing', 'Bai Jing', 'Bai Jing', 'Bai Jing', 'Bai Jing', 'Bai Jing', '白璟'),
  alan: L('Alan', 'Alan', 'Alan', 'Alan', 'Alan', 'Alan', 'Alan', '亞蘭'),
  yinglong: L('Wei Yinglong', '瓔瓏', 'Wei Yinglong', 'Wei Yinglong', 'Wei Yinglong', 'Wei Yinglong', 'Wei Yinglong', '瓔瓏'),
  delta: L('Chongxiao & Lingyun · Weilan Lake', '重霄・凌雲・未瀾湖', '중소·능운 · Weilan Lake', 'Chongxiao & Lingyun · Weilan Lake', 'Chongxiao & Lingyun · Weilan Lake', 'Chongxiao & Lingyun · Weilan Lake', 'Chongxiao & Lingyun · Weilan Lake', '重霄與凌雲・未瀾湖')
};

/* Localized labels for internal links. */
export const R = {
  map: { label: L('Interactive map', 'インタラクティブマップ', '인터랙티브 지도', 'Interaktive Karte', 'Carte interactive', 'Mapa interactivo', 'Mapa interativo', '互動地圖'), href: 'map.html' },
  factions: { label: L('Factions', '勢力', '세력', 'Fraktionen', 'Factions', 'Facciones', 'Facções', '勢力'), href: 'factions.html' },
  combat: { label: L('Combat guide', '戦闘ガイド', '전투 가이드', 'Kampf-Guide', 'Guide de combat', 'Guía de combate', 'Guia de combate', '戰鬥攻略'), href: 'guides/gameplay-systems.html' },
  residents: { label: L('Residents', '住民', '주민', 'Bewohner', 'Résidents', 'Residentes', 'Moradores', '居民'), href: 'residents.html' },
  activities: { label: L('Activities and minigames', 'アクティビティ・ミニゲーム', '활동과 미니게임', 'Aktivitäten und Minispiele', 'Activités et mini-jeux', 'Actividades y minijuegos', 'Atividades e minijogos', '活動與小遊戲'), href: 'activities.html' },
  vehicles: { label: L('Vehicles', '車両', '차량', 'Fahrzeuge', 'Véhicules', 'Vehículos', 'Veículos', '載具'), href: 'vehicles.html' },
  weapons: { label: L('Weapons', '武器', '무기', 'Waffen', 'Armes', 'Armas', 'Armas', '武器'), href: 'weapons.html' },
  novaCity: { label: P.nova, href: 'cities/nova-city.html' },
  chongxiao: { label: P.chong, href: 'cities/chongxiao.html' },
  overviewTrailer: { label: L('Game overview trailer breakdown', 'ゲーム概要トレーラー解説', '게임 개요 트레일러 해설', 'Gameplay-Trailer im Detail', 'Analyse du trailer de présentation', 'Análisis del tráiler de presentación', 'Análise do trailer de apresentação', '遊戲總覽預告解析'), href: 'news/overview-trailer.html' },
  yinglong: { label: P.yinglong, href: 'characters/wei-yinglong.html' },
  chaos: { label: L('Chaos explained', '混厄解説', '혼돈 해설', 'Chaos erklärt', 'Le Chaos expliqué', 'El Caos explicado', 'O Caos explicado', '混厄解密'), href: 'chaos-archive.html' },
  courier: { label: L('Courier', '配送員', '배달원', 'Kurier', 'Coursier', 'Repartidor', 'Entregador', '配送員'), href: 'jobs.html' },
  jobs: { label: L('Jobs and professions', '仕事・職業', '직업', 'Jobs und Berufe', 'Métiers', 'Trabajos', 'Empregos', '工作與職業'), href: 'jobs.html' },
  items: { label: L('Items and materials', 'アイテム・素材', '아이템과 재료', 'Gegenstände und Materialien', 'Objets et matériaux', 'Objetos y materiales', 'Itens e materiais', '物品與材料'), href: 'items.html' },
  quests: { label: L('Quests and job scenes', 'クエスト・仕事シーン', '퀘스트와 직업 장면', 'Quests und Job-Szenen', 'Quêtes et scènes de métier', 'Misiones y escenas de trabajo', 'Missões e cenas de emprego', '任務與工作場景'), href: 'quests.html' },
  beginner: { label: L('Beginner’s guide', '初心者ガイド', '초보자 가이드', 'Einsteiger-Guide', 'Guide du débutant', 'Guía para principiantes', 'Guia para iniciantes', '新手指南'), href: 'guides/beginner-guide.html' },
  traversal: { label: L('Exploration and traversal', '探索と移動', '탐험과 이동', 'Erkundung und Fortbewegung', 'Exploration et déplacement', 'Exploración y desplazamiento', 'Exploração e deslocamento', '探索與移動'), href: 'roaming-guide.html' },
  gacha: { label: L('Is ANANTA a gacha game?', 'ANANTAはガチャゲーム？', 'ANANTA는 가챠 게임인가?', 'Ist ANANTA ein Gacha-Spiel?', 'ANANTA est-il un gacha ?', '¿ANANTA es un juego gacha?', 'ANANTA é um jogo gacha?', 'ANANTA 是抽卡遊戲嗎？'), href: 'guides/gacha-monetization.html' },
  prereg: { label: L('Pre-registration', '事前登録', '사전 등록', 'Vorregistrierung', 'Préinscription', 'Prerregistro', 'Pré-registro', '預先註冊'), href: 'guides/pre-registration.html' },
  platforms: { label: L('Release date and platforms', '配信日と対応機種', '출시일과 플랫폼', 'Release und Plattformen', 'Sortie et plateformes', 'Lanzamiento y plataformas', 'Lançamento e plataformas', '上市日與平台'), href: 'guides/release-date-platforms.html' },
  characters: { label: L('Characters', 'キャラクター', '캐릭터', 'Charaktere', 'Personnages', 'Personajes', 'Personagens', '角色'), href: 'characters.html' },
  richie: { label: P.richie, href: 'characters/richie.html' },
  lykaia: { label: P.lykaia, href: 'characters/lykaia.html' },
  seymour: { label: P.seymour, href: 'characters/seymour.html' },
  taffy: { label: P.taffy, href: 'characters/taffy.html' },
  baiJing: { label: P.baiJing, href: 'characters/bai-jing.html' },
  alan: { label: P.alan, href: 'characters/alan.html' },
  captain: { label: P.captain, href: 'characters/captain.html' },
  locations: { label: L('Locations', 'ロケーション', '지역', 'Schauplätze', 'Lieux', 'Lugares', 'Locais', '地點'), href: 'locations.html' }
};