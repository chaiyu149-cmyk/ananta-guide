import { L, ui } from './shared.mjs';
import { residents } from './residents.mjs';
import { locations } from './locations.mjs';
import { jobs } from './jobs.mjs';
import { items } from './items.mjs';
import { activities } from './activities.mjs';
import { quests } from './quests.mjs';

export const categories = [
  {
    slug: 'locations',
    hero: 'assets/city-nova.webp',
    position: 'center 42%',
    label: L('Locations', 'ロケーション', '지역', 'Schauplätze', 'Lieux', 'Lugares', 'Locais', '地點'),
    lede: L('All 43 ANANTA locations: districts, landmarks, shops, venues and dining spots across Nova City and Chongxiao & Lingyun. Includes 6 Nova Roaming Guide stops and 20 Lingyun guide places.', '全43か所のANANTAロケーション：新啓と重霄・凌雲の行政区、ランドマーク、店舗、施設、サービス、飲食店を一つのデータベースに。新啓漫遊ガイドの6スポットと凌雲ガイドの20か所も収録。', 'ANANTA 로케이션 43곳을 한 데이터베이스에: 신계와 충샤오·링윈의 구역, 랜드마크, 상점, 시설, 서비스, 식당. 신계 로밍 가이드 6곳과 링윈 가이드 20곳도 수록.', 'Alle 43 ANANTA-Schauplätze in einer Datenbank: Bezirke, Wahrzeichen, Läden, Orte, Dienste und Restaurants in Nova City sowie Chongxiao & Lingyun. Enthält 6 Stopps aus dem Nova Roaming Guide und 20 Orte aus den Lingyun-Guides.', 'Les 43 lieux ANANTA dans une base unique : quartiers, monuments, boutiques, lieux, services et restaurants de Nova City et de Chongxiao & Lingyun. Comprend 6 étapes du Nova Roaming Guide et 20 lieux des guides de Lingyun.', 'Los 43 lugares de ANANTA en una base de datos: distritos, monumentos, tiendas, locales, servicios y restaurantes de Nova City y Chongxiao & Lingyun. Incluye 6 paradas de la Nova Roaming Guide y 20 lugares de las guías de Lingyun.', 'Todos os 43 locais de ANANTA em um banco de dados: distritos, marcos, lojas, locais, serviços e restaurantes de Nova City e Chongxiao & Lingyun. Inclui 6 paradas do Nova Roaming Guide e 20 locais dos guias de Lingyun.', '全 43 處 ANANTA 地點整理於單一資料庫：新啟與重霄・凌雲的行政區、地標、商店、場所、服務與餐飲店。收錄新啟漫遊指南 6 個地點與凌雲指南 20 個地點。'),
    entries: locations
  },
  {
    slug: 'jobs',
    hero: 'assets/world/patrol-officer-street.jpg',
    position: 'center 50%',
    label: L('Jobs and professions', '仕事・職業', '직업', 'Jobs und Berufe', 'Métiers', 'Trabajos', 'Empregos', '工作與職業'),
    lede: L('The job showcases tied to named characters: patrol checks, courier deliveries, hacker work, cab driving and an early kitchen glimpse. Pay tables, ranks and unlock rules have not been published.', '指名キャラクターと結びつく仕事の実演：巡回、配送、ハッカー、タクシー運転、そして初期の厨房映像。給与表や階級、解放条件はまだ公開されていません。', '이름 있는 캐릭터와 연결된 직업 시연: 순찰, 배달, 해킹, 택시 운전, 초기 주방 장면. 급여표, 계급, 해금 규칙은 아직 공개되지 않았습니다.', 'Die Job-Demos mit benannten Figuren: Streifenkontrolle, Kurierfahrten, Hackerarbeit, Taxifahren und ein früher Küchenblick. Lohntabellen, Ränge und Freischaltregeln sind nicht veröffentlicht.', 'Les démonstrations de métiers liées aux personnages nommés : contrôles, livraisons, piratage, taxi et un aperçu de cuisine. Grilles de paie, grades et déblocages ne sont pas publiés.', 'Las muestras de oficios ligadas a personajes con nombre: controles, entregas, hackeo, taxi y un vistazo a la cocina. Tablas de pago, rangos y desbloqueos no se publican.', 'As demonstrações de empregos ligadas a personagens nomeados: abordagens, entregas, hacking, táxi e um vislumbre da cozinha. Tabelas de pagamento, patentes e requisitos não são divulgados.', '與具名角色連結的工作展示：巡邏、配送、駭客、計程車駕駛與早期廚房畫面。薪資表、階級與解鎖規則尚未公布。'),
    entries: jobs
  },
  {
    slug: 'items',
    hero: 'assets/launch-2026-12/ps5-supply-pack.webp',
    position: 'center 45%',
    label: L('Items and materials', 'アイテム・素材', '아이템과 재료', 'Gegenstände und Materialien', 'Objets et matériaux', 'Objetos y materiales', 'Itens e materiais', '物品與材料'),
    lede: L('Launch currencies, pre-registration milestone rewards, account cosmetics and the PS5 pre-order supply pack. Where a use, color list or exchange value has not been shown, the entry says so instead of guessing.', 'リリース通貨、事前登録マイルストーン報酬、アカウント向けコスメ、PS5予約特典パックを整理。用途や色の一覧、交換価値が示されていない場合は推測せずそのまま記しています。', '출시 재화, 사전 등록 마일스톤 보상, 계정 외형 아이템, PS5 예약 구매 특전 팩을 정리했습니다. 용도, 색상 목록, 교환 가치가 공개되지 않은 항목은 추측하지 않고 그대로 적었습니다.', 'Launch-Währungen, Vorregistrierungsprämien, Konto-Kosmetik und das PS5-Vorbestellpaket. Fehlen Verwendung, Farbliste oder Tauschwert, sagt der Eintrag es offen, statt zu raten.', 'Monnaies de lancement, paliers de préinscription, cosmétiques de compte et pack de précommande PS5. Quand usage, liste de couleurs ou valeur d’échange ne sont pas montrés, la fiche le dit sans deviner.', 'Monedas de lanzamiento, hitos de prerregistro, cosméticos de cuenta y el pack de reserva de PS5. Cuando no se muestran uso, lista de colores o valor de canje, la ficha lo indica sin adivinar.', 'Moedas de lançamento, metas de pré-registro, cosméticos de conta e o pacote de pré-venda do PS5. Quando uso, lista de cores ou valor de troca não aparecem, o registro diz isso sem adivinhar.', '上市貨幣、預先註冊里程碑獎勵、帳號外觀與 PS5 預購補給包；若用途、色票或兌換價值未展示，條目會直接說明而不自行猜測。'),
    entries: items
  },
  {
    slug: 'activities',
    hero: 'assets/roaming/zero-gravity.jpg',
    position: 'center 50%',
    label: L('Activities and minigames', 'アクティビティ・ミニゲーム', '활동과 미니게임', 'Aktivitäten und Minispiele', 'Activités et mini-jeux', 'Actividades y minijuegos', 'Atividades e minijogos', '活動與小遊戲'),
    lede: L('Street sports, vehicle culture, nightlife, tabletop play, rural village games, local food and martial-arts training seen in official city material. Exact rules, rewards, matchmaking and schedules remain unconfirmed unless shown directly.', '公式の都市映像で見られるストリートスポーツ、車文化、ナイトライフ、卓上ゲーム、村の遊び、ご当地グルメ、武術トレーニング。直接示されていない限り、正確なルール・報酬・マッチング・スケジュールは未確認です。', '공식 도시 자료에 보이는 거리 스포츠, 자동차 문화, 나이트라이프, 테이블 게임, 마을 놀이, 향토 음식, 무술 수련을 모았습니다. 직접 보이지 않은 규칙, 보상, 매치메이킹, 일정은 확인되지 않은 상태입니다.', 'Street-Sport, Autokultur, Nachtleben, Tischspiele, Dorfspiele, lokale Küche und Kampfkunst-Training aus offiziellem Stadtmaterial. Genaue Regeln, Belohnungen, Matching und Termine gelten nur als bestätigt, wenn sie direkt gezeigt werden.', 'Sport de rue, culture auto, vie nocturne, jeux de table, jeux du village, cuisine locale et arts martiaux vus dans les documents officiels. Règles, récompenses, matchmaking et horaires restent non confirmés sauf s’ils sont montrés.', 'Deporte urbano, cultura del automóvil, vida nocturna, juegos de mesa, juegos de aldea, cocina local y artes marciales vistos en el material oficial. Reglas, recompensas, emparejamiento y horarios solo se confirman si aparecen directamente.', 'Esportes de rua, cultura automotiva, vida noturna, jogos de mesa, brincadeiras da vila, culinária local e artes marciais vistos no material oficial. Regras, recompensas, matchmaking e horários só são confirmados se exibidos diretamente.', '官方城市資料中出現的街頭運動、車輛文化、夜生活、桌上遊戲、鄉村遊戲、在地美食與武術訓練；除非畫面直接展示，否則規則、獎勵、配對與時程均未確認。'),
    entries: activities
  },
  {
    slug: 'residents',
    hero: 'assets/area-longqi.webp',
    position: 'center 48%',
    label: L('Residents and NPCs', '住民・NPC', '주민과 NPC', 'Bewohner und NPCs', 'Résidents et PNJ', 'Residentes y PNJ', 'Moradores e NPCs', '居民與 NPC'),
    lede: L('Five recognizable faces from the official city and Chongxiao tours, tagged by district. Open a resident to see what to look for, the linked district and related pages; unnamed roles are not given invented full names.', '公式の都市ツアーと重霄ツアーで見分けられる5人を地区別に整理。カードを開くと見た目の目印、関連地区、関連ページを確認できます。名前のない役割に架空の氏名は付けません。', '공식 도시 투어와 Chongxiao 투어에서 알아볼 수 있는 다섯 명을 구역별로 정리했습니다. 카드를 열면 외형 특징, 연결 구역, 관련 페이지를 볼 수 있으며 이름 없는 역할에 가짜 성명을 붙이지 않습니다.', 'Fünf erkennbare Gesichter aus den offiziellen Stadt- und Chongxiao-Touren, nach Bezirk sortiert. Öffne einen Bewohner für Erkennungsmerkmale, zugehörigen Bezirk und verwandte Seiten; unbenannte Rollen erhalten keine erfundenen Namen.', 'Cinq visages reconnaissables des visites officielles de la ville et de Chongxiao, classés par quartier. Ouvrez une fiche pour le signe distinctif, le quartier lié et les pages liées ; les rôles sans nom ne reçoivent pas de nom inventé.', 'Cinco rostros reconocibles de los recorridos oficiales de la ciudad y de Chongxiao, agrupados por distrito. Abre una ficha para ver rasgos visibles, distrito vinculado y páginas relacionadas; a los papeles sin nombre no se les inventa nombre.', 'Cinco rostos reconhecíveis dos tours oficiais da cidade e de Chongxiao, agrupados por distrito. Abra um morador para ver características, distrito vinculado e páginas relacionadas; papéis sem nome não recebem nomes inventados.', '官方城市導覽與重霄導覽中可辨認的五位居民，依行政區分類；點開可查看外觀特徵、關聯地區與相關頁面，未命名的角色不會被加上虛構全名。'),
    entries: residents
  },
  {
    slug: 'quests',
    hero: 'assets/guide-beginner.webp',
    position: 'center 42%',
    label: L('Quests and job scenes', 'クエスト・仕事シーン', '퀘스트와 직업 장면', 'Quests und Job-Szenen', 'Quêtes et scènes de métier', 'Misiones y escenas de trabajo', 'Missões e cenas de emprego', '任務與工作場景'),
    lede: L('Recognizable story beats and city-job scenes, with Captain, Taffy, Richie and Seymour. Titles here are descriptive navigation labels, not claimed official quest names; rewards and repeatability remain unconfirmed.', '見分けやすい物語の場面と街の仕事シーンを、Captain・Taffy・Richie・Seymourとともに整理。見出しは説明用のラベルで公式クエスト名ではなく、報酬や繰り返し可否は未確認です。', '알아보기 쉬운 스토리 장면과 도시 직업 장면을 Captain, Taffy, Richie, Seymour와 함께 정리했습니다. 제목은 설명용 라벨이며 공식 퀘스트명이 아니고 보상과 반복 가능 여부는 확인되지 않았습니다.', 'Erkennbare Story-Momente und Stadtjob-Szenen mit Captain, Taffy, Richie und Seymour. Die Titel sind beschreibende Navigationslabels, keine offiziellen Questnamen; Belohnungen und Wiederholbarkeit bleiben unbestätigt.', 'Des moments d’histoire et des scènes de métier reconnaissables, avec Captain, Taffy, Richie et Seymour. Les titres sont des libellés descriptifs, pas des noms officiels ; récompenses et répétabilité restent à confirmer.', 'Momentos argumentales y escenas de oficios reconocibles, con Captain, Taffy, Richie y Seymour. Los títulos son etiquetas descriptivas, no nombres oficiales; recompensas y repetibilidad no se confirman.', 'Momentos marcantes da história e cenas de emprego urbano, com Captain, Taffy, Richie e Seymour. Os títulos são rótulos descritivos, não nomes oficiais; recompensas e repetibilidade não são confirmadas.', '可辨識的故事片段與城市工作場景，涵蓋 Captain、Taffy、Richie 與 Seymour。此處標題是描述性導航標籤，並非官方任務名；獎勵與可否重複尚未確認。'),
    entries: quests
  }
];

export { ui };