import { L, A, T, ui } from './shared.mjs';

const downtown = L('Downtown', 'ダウンタウン', '다운타운', 'Downtown', 'Centre-ville', 'Centro', 'Centro', '城中區');
const veluxity = L('Veluxity Zone', 'Veluxity Zone', 'Veluxity Zone', 'Veluxity Zone', 'Veluxity Zone', 'Veluxity Zone', 'Veluxity Zone', '夕速區');
const weilan = L('Weilan Lake', '未瀾湖', 'Weilan Lake', 'Weilan Lake', 'Weilan Lake', 'Weilan Lake', 'Weilan Lake', '未瀾湖');
const longqi = L('Longqi Village', '龍棲村', '룽치 마을', 'Longqi Village', 'Longqi Village', 'Longqi Village', 'Longqi Village', '龍棲村');

export const residents = [
  {
    id: 'victor',
    name: L('Victor', 'Victor', 'Victor', 'Victor', 'Victor', 'Victor', 'Victor', '維克多'),
    type: downtown,
    area: A.nova,
    img: 'assets/residents/victor.jpg',
    position: 'center 20%',
    desc: L(
      'A would-be hero who works the Downtown tour in a blue suit, red cape and eye mask. He waves and cheers passers-by on; only the costume and cheering role are shown, with no dedicated quest or reward.',
      '青いスーツ、赤マント、アイマスクでダウンタウンのツアーを盛り上げる“ヒーロー気取り”の人物。道行く人に声をかけて応援する姿だけが確認でき、専用クエストや報酬は示されていません。',
      '파란 슈트와 빨간 망토, 눈가면을 갖춰 입고 다운타운 투어에서 분위기를 띄우는 영웅 지망생이다. 지나가는 사람들을 응원하는 모습만 확인되며 전용 퀘스트나 보상은 공개되지 않았습니다.',
      'Ein Möchtegern-Held, der die Downtown-Tour in blauem Anzug, rotem Umhang und Augenmaske bereichert. Er winkt und feuert Passanten an; belegt sind nur Kostüm und Rolle, weder eigene Quest noch Belohnung.',
      'Un apprenti héros qui anime la visite de Downtown en costume bleu, cape rouge et masque. Il salue et encourage les passants ; seuls le costume et ce rôle sont montrés, sans quête ni récompense dédiée.',
      'Un aspirante a héroe que anima el recorrido de Downtown con traje azul, capa roja y antifaz. Saluda y anima a los transeúntes; solo se muestran el disfraz y esa función, sin misión ni recompensa propia.',
      'Um aspirante a herói que anima o tour de Downtown com traje azul, capa vermelha e máscara. Ele acena e incentiva quem passa; só o figurino e essa função aparecem, sem missão ou recompensa exclusiva.',
      '維克多穿著藍色英雄服、紅披風與眼罩，在城中區導覽路線上向路人揮手打氣。畫面只確認他的服裝與應援角色，沒有專屬任務或獎勵。'
    ),
    facts: [
      { label: ui.factLook, value: L('Blue suit, red cape, eye mask', '青いスーツ・赤マント・アイマスク', '파란 슈트, 빨간 망토, 눈가면', 'Blauer Anzug, roter Umhang, Augenmaske', 'Costume bleu, cape rouge, masque', 'Traje azul, capa roja, antifaz', 'Traje azul, capa vermelha, máscara', '藍色英雄服、紅披風、眼罩') },
      { label: ui.factLinkedArea, value: downtown }
    ],
    related: [
      { label: downtown, href: 'locations.html' },
      { label: L('Captain', 'キャプテン', '캡틴', 'Captain', 'Capitaine', 'Capitán', 'Capitão', '隊長'), href: 'characters/captain.html' }
    ]
  },
  {
    id: 'frank-forker',
    name: L('Frank Forker', 'Frank Forker', 'Frank Forker', 'Frank Forker', 'Frank Forker', 'Frank Forker', 'Frank Forker', '弗蘭克·福克'),
    type: downtown,
    area: A.nova,
    img: 'assets/residents/frank-forker.jpg',
    position: 'center 30%',
    desc: L(
      "A walking hot-dog mascot who pitches Rodriguez hot dogs near Downtown's food trucks and shopfronts. The costume and sales patter identify the brand, but who owns the business and what the menu includes are left open.",
      'ダウンタウンのフードトラックや店先でRodriguezのホットドッグを売り込む、歩くホットドッグのマスコット。着ぐるみと口上からブランドは分かるものの、経営者やメニューの中身は明かされていません。',
      '다운타운의 푸드트럭과 상점 앞에서 Rodriguez 핫도그를 홍보하는 움직이는 핫도그 마스코트다. 코스튬과 판매 멘트로 브랜드는 알 수 있지만 실제 운영 주체와 전체 메뉴는 밝혀지지 않았습니다.',
      'Ein wandelndes Hotdog-Maskottchen, das vor Foodtrucks und Läden in Downtown für Rodriguez-Hotdogs wirbt. Kostüm und Verkaufsspruch zeigen die Marke; Inhaber und vollständiges Menü bleiben offen.',
      'Une mascotte hot-dog ambulante qui vante les hot-dogs Rodriguez devant les food-trucks et boutiques de Downtown. Le costume et le boniment trahissent la marque, sans confirmer le propriétaire ni le menu.',
      'Una mascota hot-dog andante que promociona los perritos de Rodriguez junto a los food trucks y escaparates de Downtown. El disfraz y el pregón identifican la marca, pero no al dueño ni al menú completo.',
      'Um mascote de cachorro-quente ambulante que anuncia os hot dogs Rodriguez perto dos food trucks e vitrines de Downtown. O figurino e o discurso identificam a marca, mas dono e cardápio completo seguem em aberto.',
      '在城中區餐車與店面前叫賣 Rodriguez 熱狗的移動人偶。香腸裝與叫賣台詞點出品牌，但店鋪經營者與菜單內容仍未確認。'
    ),
    facts: [
      { label: ui.factLook, value: L('Sausage costume and sales pitch', 'ソーセージの着ぐるみと売り込み', '소시지 코스튬과 판매 멘트', 'Wurstkostüm und Verkaufsspruch', 'Costume de saucisse et boniment', 'Disfraz de salchicha y pregón', 'Fantasia de salsicha e propaganda', '香腸裝與叫賣') },
      { label: ui.factLinkedArea, value: downtown }
    ],
    related: [
      { label: downtown, href: 'locations.html' },
      { label: L('Jobs and professions', '仕事・職業', '직업', 'Jobs und Berufe', 'Métiers', 'Trabajos', 'Empregos', '工作與職業'), href: 'jobs.html' }
    ]
  },
  {
    id: 'arms',
    name: L('Arms', 'Arms', 'Arms', 'Arms', 'Arms', 'Arms', 'Arms', '阿姆斯'),
    type: veluxity,
    area: A.nova,
    img: 'assets/residents/arms.jpg', position: 'center 50%',
    desc: L(
      'A merchant from the Veluxity tour who keeps his cap pulled low and answers with a running joke about selling his own hands. His stock and prices have not been shown in any footage.',
      'キャップを深くかぶり、自分の手を売るという冗談を繰り返すVeluxityツアーの商人。品揃えや価格は映像で示されていません。',
      '모자를 깊게 눌러쓰고 자신의 손을 판다는 농담을 반복하는 Veluxity 투어의 상인이다. 상품 목록과 가격은 아직 어떤 영상에도 나오지 않았습니다.',
      'Ein Händler aus der Veluxity-Tour, der die Kappe tief trägt und mit einem Dauerwitz über den Verkauf seiner eigenen Hände antwortet. Sortiment und Preise sind nicht gezeigt.',
      'Un marchand de la visite de Veluxity, casquette vissée bas et blague récurrente sur la vente de ses propres mains. Son stock et ses prix n’ont pas été montrés.',
      'Un comerciante del recorrido de Veluxity que lleva la gorra bien calada y responde con el chiste recurrente de vender sus propias manos. No se ha mostrado su inventario ni sus precios.',
      'Um comerciante do tour de Veluxity que usa o boné bem baixo e responde com a piada recorrente de vender as próprias mãos. Estoque e preços ainda não apareceram em nenhuma filmagem.',
      '帽簷壓低的夕速區商人，總愛用「把自己的手賣掉」的冷面玩笑回應。他的商品與價格至今沒有在畫面中出現。'
    ),
    facts: [
      { label: ui.factLook, value: L('Low cap and hand-selling joke', '深いキャップと「手を売る」冗談', '낮은 모자와 손을 판다는 농담', 'Tiefe Kappe und Handverkauf-Witz', 'Casquette basse et blague des mains', 'Gorra baja y chiste de las manos', 'Boné baixo e piada das mãos', '低帽簷與賣手玩笑') },
      { label: ui.factLinkedArea, value: veluxity }
    ],
    related: [
      { label: veluxity, href: 'locations.html' },
      { label: L('Faction handbook', '勢力手冊', '세력 핸드북', 'Fraktionshandbuch', 'Manuel des factions', 'Manual de facciones', 'Manual de facções', '勢力手冊'), href: 'nova-factions.html' }
    ]
  },
  {
    id: 'broadcast-goose',
    name: L('Broadcast Goose', 'Broadcast Goose', 'Broadcast Goose', 'Broadcast Goose', 'Broadcast Goose', 'Broadcast Goose', 'Broadcast Goose', '廣播鵝'),
    type: weilan,
    area: A.chong,
    img: 'assets/residents/broadcast-goose.jpg',
    position: 'center 50%',
    desc: L(
      'A goose with a loudspeaker that announces snack deals for Joy Cart Market across the Weilan Lake tour. Follow the call to spot the market connection; no stall list, prices or interaction reward are shown.',
      '拡声器を携えたガチョウで、未瀾湖ツアーでJoy Cart Marketの軽食セールを告げる。呼び声をたどると市場とのつながりが分かるが、屋台一覧・価格・交流報酬は示されていない。',
      '확성기를 든 거위로, Weilan Lake 투어에서 Joy Cart Market의 간식 할인을 알린다. 소리를 따라가면 시장과의 연결을 알 수 있지만 노점 목록, 가격, 상호작용 보상은 나오지 않는다.',
      'Eine Gans mit Megafon, die auf der Weilan-See-Tour Snack-Angebote für den Joy Cart Market ausruft. Folge dem Ruf, um die Verbindung zum Markt zu erkennen; Standliste, Preise oder Belohnung sind nicht gezeigt.',
      'Une oie munie d’un mégaphone qui annonce les promos snacks du Joy Cart Market pendant la visite du lac Weilan. Suivez l’appel pour repérer le lien avec le marché ; liste des étals, prix et récompense ne sont pas montrés.',
      'Una oca con megáfono que anuncia ofertas de aperitivos del Joy Cart Market durante el recorrido del lago Weilan. Sigue la llamada para detectar el vínculo con el mercado; no se muestran puestos, precios ni recompensa.',
      'Um ganso com megafone que anuncia promoções de lanches do Joy Cart Market no tour do lago Weilan. Siga o chamado para perceber a ligação com o mercado; barracas, preços e recompensa não são mostrados.',
      '帶著擴音器的鵝，在未瀾湖導覽中以叫賣聲宣傳 Joy Cart 市集的點心優惠。循著聲音能找到與市集的關聯，但攤位清單、價格與互動獎勵都沒有公開。'
    ),
    facts: [
      { label: ui.factLook, value: L('Loudspeaker and red cap', '拡声器と赤い帽子', '확성기와 빨간 모자', 'Megafon und rote Kappe', 'Mégaphone et casquette rouge', 'Megáfono y gorra roja', 'Megafone e boné vermelho', '擴音器與紅帽') },
      { label: ui.factLinkedArea, value: weilan }
    ],
    related: [
      { label: weilan, href: 'locations.html' },
      { label: L('Items and materials', 'アイテム・素材', '아이템과 재료', 'Gegenstände und Materialien', 'Objets et matériaux', 'Objetos y materiales', 'Itens e materiais', '物品與材料'), href: 'items.html' }
    ]
  },
  {
    id: 'tie-shan',
    name: L('Tie Shan', 'Tie Shan', 'Tie Shan', 'Tie Shan', 'Tie Shan', 'Tie Shan', 'Tie Shan', '鐵山'),
    type: longqi,
    area: A.chong,
    img: 'assets/residents/tie-shan.jpg',
    position: 'center 22%',
    desc: L(
      'A metallic figure in training clothes, found in the Longqi Village tour, who gives pointers on stance and footwork. He is tied to practice and movement, but the preview does not lay out his lessons.',
      '龍棲村ツアーに現れる、修行着をまとった金属質の人物。構えや足運びの助言を与える。稽古と動きに関わることは分かるが、体験版では教えられる内容の詳細は明かされていない。',
      '룽치 마을 투어에 등장하는, 수련복 차림의 금속질 인물이다. 자세와 발놀림을 조언한다. 수행과 이동에 연결되지만 체험판은 가르치는 과정의 세부를 밝히지 않는다.',
      'Eine metallische Figur in Trainingskleidung, die auf der Longqi-Dorf-Tour Haltung und Fußarbeit erklärt. Er ist mit Übung und Bewegung verbunden; die Vorschau nennt keine Details seiner Lektionen.',
      'Une silhouette métallique en tenue d’entraînement, rencontrée lors de la visite de Longqi, qui conseille sur les postures et les appuis. Lié à la pratique et au mouvement, il ne détaille pas ses leçons dans l’aperçu.',
      'Una figura metálica con ropa de entrenamiento que aparece en el recorrido de la aldea Longqi y aconseja sobre posturas y pasos. Está ligado a la práctica y el movimiento, pero la vista previa no detalla sus lecciones.',
      'Uma figura metálica com roupa de treino, vista no tour da vila Longqi, que dá dicas de postura e jogo de pés. Está ligado à prática e ao movimento, mas a prévia não detalha suas lições.',
      '身穿練功服的金屬質人物，出現在龍棲村導覽中，會指點架勢與步法。他與習練和移動有關，但試玩內容未說明他究竟能傳授什麼課程。'
    ),
    facts: [
      { label: ui.factLook, value: L('Metallic figure in training clothes', '修行着の金属質の人物', '수련복 차림의 금속질 인물', 'Metallische Figur in Trainingskleidung', 'Figure métallique en tenue d’entraînement', 'Figura metálica con ropa de entrenamiento', 'Figura metálica com roupa de treino', '練功服金屬人物') },
      { label: ui.factLinkedArea, value: longqi }
    ],
    related: [
      { label: longqi, href: 'locations.html' },
      { label: L('Gameplay systems', 'ゲームシステム', '게임 시스템', 'Spielsysteme', 'Systèmes de jeu', 'Sistemas de juego', 'Sistemas de jogo', '戰鬥與系統'), href: 'guides/gameplay-systems.html' }
    ]
  }
];