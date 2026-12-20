const STOPS = [
  {
    id: 'zero-gravity', img: 'assets/roaming/zero-gravity.jpg', page: 2, type: 'leisure',
    name: {"en":"Zero Gravity","zh":"零重力","ja":"ゼログラビティ","ko":"제로 그래비티","de":"Zero Gravity","fr":"Zero Gravity","es":"Zero Gravity","pt-BR":"Zero Gravity"},
    desc: {
      en: 'A casual sports venue built around bowling. Send a ball down the lane, compete with friends to the crisp sound of scattering pins, and set everyday pressure aside for a while.',
      ja: 'ボウリングを中心としたカジュアルなスポーツ施設。レーンに球を転がし、ピンが弾ける音とともに友人と競い合えば、日々の重圧もしばし忘れられる。',
      ko: '볼링을 중심으로 한 캐주얼 스포츠 공간. 레인으로 공을 보내고 핀이 부딪히는 경쾌한 소리 속에서 친구와 실력을 겨루며 일상의 부담을 잠시 내려놓을 수 있다.',
      de: 'Eine lockere Sportlocation mit Bowling im Mittelpunkt. Schicke die Kugel die Bahn hinunter, wetteifere mit Freunden zum Klang der Pins und wirf den Alltagsdruck für eine Weile ab.',
      fr: 'Un lieu de sport décontracté consacré au bowling. Lancez la boule sur la piste, rivalisez avec vos amis au son des quilles et mettez de côté la pression du quotidien.',
      es: 'Un espacio deportivo informal centrado en los bolos. Lanza la bola por la pista, compite con amigos al sonido de los bolos y deja a un lado la presión cotidiana.',
      'pt-BR': 'Um espaço esportivo descontraído com boliche como atração principal. Jogue a bola na pista, dispute com amigos ao som dos pinos e deixe a pressão do dia a dia de lado.',
      'zh-Hant': '以保齡球為主打的休閒運動場所。沿球道推出一球，在球瓶碰撞的清脆聲響裡與朋友較量，也把日常壓力暫時甩開。'
    }
  },
  {
    id: 'speed-dust-garage', img: 'assets/roaming/speed-dust-garage.jpg', page: 3, type: 'auto',
    name: {"en":"Speed Dust Auto Shop","zh":"疾速煙塵","ja":"スピードダスト・オートショップ","ko":"스피드 더스트 오토 숍","de":"Speed Dust Autowerkstatt","fr":"Garage Speed Dust","es":"Taller Speed Dust","pt-BR":"Oficina Speed Dust"},
    desc: {
      en: 'A vehicle shop selling speed and personalized modification. It handles repairs, vehicle purchases and custom work, from routine maintenance to tuning upgrades, returning cars to the street in fresh condition.',
      ja: '速度と個性的な改造を売りにする車両ショップ。修理、車両購入、カスタムに対応し、日常メンテナンスから改造・アップグレードまで、愛車を新しい状態で街へ戻す。',
      ko: '속도와 개성 있는 튜닝을 내세운 차량 상점. 수리, 차량 구매, 맞춤 제작을 제공하며 일상 정비부터 개조 업그레이드까지 맡아 차를 새 상태로 거리에 돌려보낸다.',
      de: 'Eine Werkstatt für Tempo und individuelle Umbauten mit Reparatur, Fahrzeugkauf und Customizing. Von der Wartung bis zum Tuning-Upgrade bringt sie Wagen in frischem Zustand zurück auf die Straße.',
      fr: 'Un garage spécialisé dans la vitesse et les modifications personnalisées : réparation, achat de véhicules et personnalisation. De l’entretien courant aux améliorations, il rend les voitures à la rue dans un état neuf.',
      es: 'Un taller centrado en la velocidad y las modificaciones personalizadas. Ofrece reparación, compra de vehículos y personalización, desde mantenimiento diario hasta mejoras de rendimiento.',
      'pt-BR': 'Uma oficina voltada para velocidade e modificações personalizadas. Oferece reparo, compra de veículos e customização, da manutenção básica aos upgrades, devolvendo o carro às ruas em novo estado.',
      'zh-Hant': '以速度與個性改裝為賣點的車行，提供載具修理、採購及定制服務。從日常維修到改裝升級，讓愛車以新的狀態回到街頭。'
    }
  },
  {
    id: 'yanfeng-auto', img: 'assets/roaming/yanfeng-auto.jpg', page: 4, type: 'auto',
    name: {"en":"Yanfeng Auto Shop","zh":"焱風車行","ja":"焱風オートショップ","ko":"옌펑 오토 숍","de":"Yanfeng-Autowerkstatt","fr":"Garage Yanfeng","es":"Taller Yanfeng","pt-BR":"Oficina Yanfeng"},
    desc: {
      en: 'A repair shop by the sea in northern Nova, famous for its poor service reviews. Repairing cars is not really the main business; making a stir around Nova is what its crew treats as the fun part.',
      ja: '新啓北部の海辺にある修理工場で、接客態度の悪さが悪評として知られる。車を直すのは本業ではなく、新啓で騒ぎを起こすことこそが彼らの楽しみだ。',
      ko: '신계 북쪽 바닷가에 있는 정비소로, 서비스 태도에 대한 악평이 자자하다. 수리가 진짜 본업은 아니며 신계에서 소동을 일으키는 것이 이들의 낙이다.',
      de: 'Eine Werkstatt am Meer im Norden Novas, die für schlechte Servicebewertungen bekannt ist. Autoreparatur ist nicht das eigentliche Geschäft; Aufsehen in Nova zu erregen, macht der Crew mehr Spaß.',
      fr: 'Un garage en bord de mer au nord de Nova, célèbre pour ses avis désastreux sur le service. La réparation n’est pas vraiment le métier principal : faire du bruit dans Nova est ce qui amuse son équipe.',
      es: 'Un taller junto al mar en el norte de Nova, conocido por sus malas reseñas de servicio. Reparar coches no es su verdadero negocio; divertirse creando disturbios en Nova es lo que disfruta su equipo.',
      'pt-BR': 'Uma oficina à beira-mar no norte de Nova, conhecida pelas más avaliações de atendimento. Consertar carros não é exatamente o negócio principal; causar confusão em Nova é a diversão da equipe.',
      'zh-Hant': '位於新啟北面海邊的修車行，服務態度的差評頗為出名。修車不是正事，在新啟鬧出點動靜才是他們的樂子。'
    }
  },
  {
    id: 'overclock-coast', img: 'assets/roaming/overclock-coast.jpg', page: 5, type: 'nightlife',
    name: {"en":"Overclock Coast","zh":"超頻海岸","ja":"オーバークロック・コースト","ko":"오버클록 코스트","de":"Overclock Coast","fr":"Overclock Coast","es":"Overclock Coast","pt-BR":"Overclock Coast"},
    desc: {
      en: 'Stay long enough and it becomes hard to tell whether you are stepping to the beat or the beat is pushing you forward. That is why it is best known: a place where people lose themselves in the rhythm.',
      ja: '長く過ごすほど、自分がリズムに乗っているのか、リズムに動かされているのか分からなくなる。それが最も有名な理由でもある——リズムの中で自分を見失える場所。',
      ko: '오래 머무를수록 자신이 박자를 밟는지, 박자가 자신을 밀어주는지 구분하기 어려워진다. 리듬 속에서 자아를 잃는 곳, 이것이 이곳의 가장 유명한 이유다.',
      de: 'Wer lange genug bleibt, weiß nicht mehr, ob er den Takt tritt oder der Takt ihn bewegt. Genau dafür ist der Ort bekannt: Man verliert sich im Rhythmus.',
      fr: 'À force de rester, on ne sait plus si l’on suit le rythme ou si le rythme nous pousse. C’est précisément sa réputation : un lieu où se perdre dans la musique.',
      es: 'Si te quedas suficiente tiempo, cuesta distinguir si sigues el ritmo o el ritmo te empuja. Por eso es tan famoso: un lugar donde perderse en la música.',
      'pt-BR': 'Depois de muito tempo, fica difícil saber se você segue a batida ou se a batida impulsiona você. É por isso que ficou famoso: um lugar para se perder no ritmo.',
      'zh-Hant': '待得久了，人會分不清是自己踩在節奏上，還是節奏在推著自己走。這也是它最出名的原因：在節奏中迷失自我。'
    }
  },
  {
    id: 'drowning-dog-club', img: 'assets/roaming/drowning-dog-club.jpg', page: 6, type: 'nightlife',
    name: {"en":"Drowning Dog Club","zh":"落水狗俱樂部","ja":"ドラウニング・ドッグ・クラブ","ko":"드라우닝 독 클럽","de":"Drowning Dog Club","fr":"Drowning Dog Club","es":"Drowning Dog Club","pt-BR":"Drowning Dog Club"},
    desc: {
      en: 'A club in the rough Kuangbei neighborhood that combines a bar with fighting matches. It values nerve, strength and the rules of the ring; drinks and the cage together form a gritty, flamboyant street atmosphere.',
      ja: '狂悖街区にある、バーと格闘試合を併設したクラブ。度胸、実力、リング上の掟が重んじられ、酒とケージが荒々しくも派手なストリートの空気を作る。',
      ko: '광패 거리에 위치한 바와 격투 경기장을 겸한 클럽. 배짱, 실력, 링 위의 규칙을 중시하며 술잔과 케이지가 거칠고 강렬한 거리 분위기를 만든다.',
      de: 'Ein Club im rauen Viertel Kuangbei, der Bar und Kampfkäfig verbindet. Hier zählen Mut, Stärke und die Regeln des Rings; Drinks und Käfig erzeugen eine derbe, schillernde Straßenatmosphäre.',
      fr: 'Un club du quartier brut de Kuangbei qui réunit bar et combats. Le courage, la force et les règles du ring y comptent ; les verres et la cage composent une ambiance de rue rugueuse et flamboyante.',
      es: 'Un club en el barrio conflictivo de Kuangbei que combina bar y combates. Se valoran el coraje, la fuerza y las reglas del ring; las copas y la jaula crean un ambiente callejero áspero y llamativo.',
      'pt-BR': 'Um clube no bairro bruto de Kuangbei que combina bar e lutas. Coragem, força e as regras do ringue importam; os copos e o cage formam uma atmosfera de rua rude e chamativa.',
      'zh-Hant': '位於狂悖街區、兼有酒吧與拳賽的俱樂部。這裡看重膽量、實力與拳台上的規矩，酒杯與擂台共同構成粗糲而張揚的街頭氣息。'
    }
  },
  {
    id: 'qianjitiao-street', img: 'assets/roaming/qianjitiao-street.jpg', page: 7, type: 'shopping',
    name: {"en":"Qianjitiao Shopping Street","zh":"千集條商業街","ja":"千集條商店街","ko":"치엔지티아오 쇼핑 거리","de":"Qianjitiao-Einkaufsstraße","fr":"Rue commerçante de Qianjitiao","es":"Calle comercial Qianjitiao","pt-BR":"Rua Comercial Qianjitiao"},
    desc: {
      en: 'A long-established commercial street packed with small shops in central Nova. It gradually lost momentum as large malls expanded and online shopping spread. Merchants formed an association to run promotions, improve street facilities and attract visitors, hoping to revive local business.',
      ja: '新啓中心部にある小店がひしめく老舗商店街。大型モールの拡大とネットショッピングの普及で次第に活気を失った。再生のため商店主らは組合を結成し、販促や設備改善、観光客誘致に取り組んでいる。',
      ko: '신계 중심가에 작은 가게가 모인 오래된 상업 거리. 대형 쇼핑몰 확장과 온라인 쇼핑 확산 속에서 점차 활기를 잃었다. 상인들은 상가 번영회를 꾸려 할인 행사, 시설 개선, 방문객 유치에 나서고 있다.',
      de: 'Eine alte, von kleinen Läden geprägte Einkaufsstraße im Zentrum Novas, die durch große Malls und Online-Handel an Schwung verlor. Ein Händlerverband soll Aktionen, bessere Straßenanlagen und mehr Besucher bringen, um das lokale Geschäft wiederzubeleben.',
      fr: 'Une ancienne rue commerçante du centre de Nova, dense en petites boutiques, fragilisée par les grands centres commerciaux et les achats en ligne. Les commerçants ont créé une association pour organiser des promotions, améliorer les équipements et attirer les visiteurs.',
      es: 'Una histórica calle comercial de Nova central llena de pequeños negocios, debilitada por los grandes centros comerciales y las compras online. Los comerciantes formaron una asociación para promover ventas, mejorar instalaciones y atraer visitantes.',
      'pt-BR': 'Uma antiga rua comercial do centro de Nova cheia de pequenas lojas, enfraquecida pela expansão dos shoppings e pelas compras online. Os lojistas criaram uma associação para promoções, melhorias na rua e atração de visitantes.',
      'zh-Hant': '新啟城中區小店扎堆的老牌商業街，在大型商場擴張與網購日益流行的衝擊下逐漸受到冷落。為了振興街區，商戶們聯合組建商會，致力於組織促銷、改善街道設施、吸引遊客，讓本地生意重新煥發生機。'
    }
  }
];

const UI = {
  en: {
    home: 'Home', database: 'Database', kicker: 'Official city guide archive', h1: 'Nova Roaming Guide',
    intro1: 'In Nova, sometimes the best guide is to follow the sound.',
    intro2: 'Roaring engines, colliding bowling pins and beats from the street are all signposts for wandering the city.',
    chips: ['6 featured locations', 'Official images & text', 'Development version'],
    coverAlt: 'Nova city intersection from the official Nova Roaming Guide cover',
    note: 'Source: the seven-image official 《Nova Roaming Guide》 published for ANANTA. The source is development material; the release version may differ. Only ZERO GRAVITY and NOVA are clearly visible as English branding. Other Chinese place names are given descriptive English or pinyin labels until official English names are confirmed.',
    allStops: 'City stops', typeLabels: { leisure: 'Leisure', auto: 'Vehicle services', nightlife: 'Bar & nightlife', shopping: 'Streets & shopping' },
    sourcePage: 'Guide p.', faqKicker: 'Roaming guide FAQ', faqTitle: 'Questions about these locations',
    faqs: [
      ['Is this page official?', 'The text and images are transcribed and cropped from the official seven-page Nova Roaming Guide. This is an independent fan archive, not an official NetEase or Naked Rain page.'],
      ['Do these locations confirm gameplay activities?', 'The guide confirms the settings and services described in official material, such as bowling, vehicle services, nightlife, fighting matches and shopping. It does not by itself confirm unlock conditions, minigame depth or release-version availability.'],
      ['Are the English location names official?', 'Zero Gravity is supported by visible ZERO GRAVITY branding. The other English labels on this page are descriptive translations or pinyin for discovery and navigation, not confirmed official English names.']
    ],
    back: 'Back to Database'
  },
  'zh-Hant': {
    home: '首頁', database: '資料庫', kicker: '官方漫遊指南檔案', h1: '新啟漫遊指南',
    intro1: '在新啟，不妨跟著聲音走。',
    intro2: '引擎的轟鳴、球瓶的碰撞、街頭傳來的節拍，都是這座城市的漫遊路標。',
    chips: ['6 個場景', '官方圖文整理', '開發中版本'],
    coverAlt: '官方《新啟漫遊指南》封面中的新啟十字路口',
    note: '來源為 ANANTA 官方發布的七張《新啟漫遊指南》圖片，屬於開發中內容，正式版本可能調整。除圖中可見的 ZERO GRAVITY、NOVA 等標識外，其餘中文名稱的英文為描述性翻譯或拼音，不代表已確認的官方英文名。',
    allStops: '漫遊地點', typeLabels: { leisure: '休閒運動', auto: '載具服務', nightlife: '酒吧與夜生活', shopping: '街區與購物' },
    sourcePage: '指南第', faqKicker: '漫遊指南 FAQ', faqTitle: '地點相關問題',
    faqs: [
      ['這個頁面是官方頁面嗎？', '文字與圖片整理自官方七頁《新啟漫遊指南》；本站為獨立粉絲資料站，並非 NetEase 或 Naked Rain 官方頁面。'],
      ['這些地點都有對應玩法嗎？', '指南確認了保齡球、載具服務、夜生活、拳賽和商業街等場景與服務描述，但沒有單獨確認解鎖條件、小遊戲深度或正式版是否完全一致。'],
      ['英文名稱是官方定名嗎？', '零重力有圖中 ZERO GRAVITY 標識支持；其他英文名稱是便於檢索和導航的描述性翻譯或拼音，並非已確認的官方英文名。']
    ],
    back: '返回資料庫'
  }
};

for (const code of ['ja', 'ko', 'de', 'fr', 'es', 'pt-BR']) {
  const en = UI.en;
  const dict = {
    ja: ['ホーム', 'データベース', '公式シティガイド・アーカイブ', '新啓漫游ガイド', '新啓では、音の方向に歩いてみるのもいい。', 'エンジンの轟音、ピンが弾ける音、街から漏れるビート。そのすべてが街を巡るための道しるべになる。', ['6つのスポット', '公式画像と文章', '開発中バージョン'], '公式「新啓漫游ガイド」表紙の交差点', '出典はANANTA公式の7画像「新啓漫游ガイド」。開発中素材であり正式版と異なる可能性があります。ZERO GRAVITYとNOVA以外の英語名は、公式英語名が確認できるまで説明的翻訳またはピンインです。', '巡るスポット', { leisure: 'レジャー', auto: '車両サービス', nightlife: 'バー・ナイトライフ', shopping: '街・ショッピング' }, 'ガイド p.', '漫游ガイドFAQ', 'スポットに関する質問', [['このページは公式ですか？', '公式7ページの漫游ガイドから文章と画像を整理・切り抜きした独立ファンアーカイブであり、NetEaseやNaked Rainの公式ページではありません。'], ['各場所に玩法があると確認されていますか？', 'ボウリング、車両サービス、ナイトライフ、格闘試合、商店街という場面・サービスは公式に描かれていますが、解放条件やミニゲームの内容、正式版での提供は別途確認が必要です。'], ['英語名は公式ですか？', 'Zero Gravityは画像内のZERO GRAVITY表示に対応します。その他は検索と案内のための説明的翻訳またはピンインで、確定した公式英語名ではありません。']], 'データベースに戻る'],
    ko: ['홈', '데이터베이스', '공식 도시 가이드 아카이브', '신계 로밍 가이드', '신계에서는 소리를 따라 걸어도 좋다.', '엔진 굉음, 볼링핀 충돌음, 거리의 비트가 모두 도시 산책의 이정표가 된다.', ['장소 6곳', '공식 이미지와 문구', '개발 중 버전'], '공식 신계 로밍 가이드 표지의 교차로', '출처는 ANANTA 공식 7장 신계 로밍 가이드입니다. 개발 중 자료이며 정식 버전과 다를 수 있습니다. ZERO GRAVITY와 NOVA 외 영어 이름은 공식 영문명 확인 전까지 설명용 번역 또는 병음입니다.', '도시 명소', { leisure: '여가', auto: '차량 서비스', nightlife: '바와 나이트라이프', shopping: '거리와 쇼핑' }, '가이드 p.', '로밍 가이드 FAQ', '장소 관련 질문', [['이 페이지는 공식인가요?', '공식 7페이지 로밍 가이드에서 문구와 이미지를 정리하고 자른 독립 팬 아카이브이며 NetEase 또는 Naked Rain 공식 페이지가 아닙니다.'], ['이 장소들의 게임플레이가 모두 확인되었나요?', '볼링, 차량 서비스, 나이트라이프, 격투 경기, 상업 거리 등의 장면과 서비스는 확인되지만 해금 조건, 미니게임 깊이, 정식 버전 제공 여부는 별도 확인이 필요합니다.'], ['영어 이름이 공식인가요?', 'Zero Gravity는 보이는 ZERO GRAVITY 브랜딩으로 뒷받침됩니다. 다른 영어 라벨은 검색과 탐색을 위한 설명 번역 또는 병음이며 확정된 공식 영문명이 아닙니다.']], '데이터베이스로 돌아가기'],
    de: ['Start', 'Datenbank', 'Offizielles Stadtführer-Archiv', 'Nova-Roaming-Guide', 'In Nova lohnt es sich, den Geräuschen zu folgen.', 'Motoren, kegelnde Pins und Straßenbeats sind Wegweiser für eine Stadtrundfahrt.', ['6 Orte', 'Offizielle Bilder & Texte', 'Entwicklungsversion'], 'Nova-Kreuzung vom Cover des offiziellen Roaming-Guides', 'Quelle ist der siebenteilige offizielle Nova-Roaming-Guide. Entwicklungsmaterial; die Release-Version kann abweichen. Außer ZERO GRAVITY und NOVA sind englische Namen beschreibende Übersetzungen oder Pinyin, bis offizielle Namen bestätigt sind.', 'Stadtstopps', { leisure: 'Freizeit', auto: 'Fahrzeugservice', nightlife: 'Bar & Nachtleben', shopping: 'Straßen & Shopping' }, 'Guide S.', 'Roaming-Guide-FAQ', 'Fragen zu den Orten', [['Ist diese Seite offiziell?', 'Texte und Bilder stammen aus dem siebenteiligen offiziellen Guide. Dies ist ein unabhängiges Fan-Archiv, keine offizielle Seite von NetEase oder Naked Rain.'], ['Bestätigen die Orte Gameplay-Aktivitäten?', 'Der Guide zeigt Bowling, Fahrzeugservice, Nachtleben, Kämpfe und Einkaufsstraßen, aber keine Freischaltbedingungen, Minigame-Tiefe oder Verfügbarkeit in der Release-Version.'], ['Sind die englischen Namen offiziell?', 'Zero Gravity wird durch sichtbares ZERO GRAVITY-Branding gestützt. Andere Labels sind beschreibende Übersetzungen oder Pinyin und keine bestätigten offiziellen englischen Namen.']], 'Zurück zur Datenbank'],
    fr: ['Accueil', 'Base de données', 'Archives du guide urbain officiel', 'Guide balade à Nova', 'À Nova, suivez parfois le son.', 'Moteurs, quilles qui s’entrechoquent et rythmes de rue servent de repères pour parcourir la ville.', ['6 lieux', 'Images et textes officiels', 'Version en développement'], 'Carrefour de Nova sur la couverture du guide officiel', 'Source : guide officiel en sept images publié pour ANANTA. Le contenu de développement peut changer. Hormis ZERO GRAVITY et NOVA, les noms anglais sont des traductions descriptives ou du pinyin en attendant les noms officiels.', 'Arrêts en ville', { leisure: 'Loisirs', auto: 'Services véhicules', nightlife: 'Bars et nuit', shopping: 'Rues et commerces' }, 'Guide p.', 'FAQ du guide balade', 'Questions sur les lieux', [['Cette page est-elle officielle ?', 'Les textes et images proviennent des sept pages officielles. Il s’agit d’une archive de fan indépendante, non d’une page NetEase ou Naked Rain.'], ['Ces lieux confirment-ils des activités de jeu ?', 'Le guide confirme des cadres et services : bowling, entretien auto, nuit, combats et commerces, mais pas les conditions de déblocage ni le contenu exact des mini-jeux.'], ['Les noms anglais sont-ils officiels ?', 'Zero Gravity s’appuie sur le logo ZERO GRAVITY visible. Les autres étiquettes sont des traductions descriptives ou du pinyin, pas des noms anglais officiels confirmés.']], 'Retour à la base'],
    es: ['Inicio', 'Base de datos', 'Archivo de guía urbana oficial', 'Guía para recorrer Nova', 'En Nova, a veces conviene seguir el sonido.', 'Motores, bolos al chocar y ritmos callejeros son señales para recorrer la ciudad.', ['6 lugares', 'Imágenes y textos oficiales', 'Versión en desarrollo'], 'Cruce de Nova en la portada de la guía oficial', 'Fuente: guía oficial de siete imágenes publicada para ANANTA. Material en desarrollo sujeto a cambios. Salvo ZERO GRAVITY y NOVA, los nombres en inglés son traducciones descriptivas o pinyin hasta confirmar los nombres oficiales.', 'Paradas de la ciudad', { leisure: 'Ocio', auto: 'Servicios de vehículos', nightlife: 'Bares y vida nocturna', shopping: 'Calles y compras' }, 'Guía p.', 'FAQ de la guía', 'Preguntas sobre los lugares', [['¿Esta página es oficial?', 'Los textos e imágenes se recortan y transcriben de las siete páginas oficiales. Es un archivo de fans independiente, no una página oficial de NetEase o Naked Rain.'], ['¿Estas ubicaciones confirman actividades jugables?', 'La guía muestra bolos, servicios automotrices, vida nocturna, combates y comercios, pero no confirma requisitos de desbloqueo ni profundidad de minijuegos.'], ['¿Los nombres en inglés son oficiales?', 'Zero Gravity cuenta con el logotipo ZERO GRAVITY visible. Las demás etiquetas son traducciones descriptivas o pinyin, no nombres oficiales confirmados.']], 'Volver a la base'],
    'pt-BR': ['Início', 'Banco de dados', 'Arquivo do guia urbano oficial', 'Guia de passeios por Nova', 'Em Nova, às vezes basta seguir o som.', 'Motores, pinos de boliche e batidas das ruas são placas para explorar a cidade.', ['6 locais', 'Imagens e textos oficiais', 'Versão em desenvolvimento'], 'Cruzamento de Nova na capa do guia oficial', 'Fonte: guia oficial de sete imagens publicado para ANANTA. Material em desenvolvimento, sujeito a alterações. Além de ZERO GRAVITY e NOVA, nomes em inglês são traduções descritivas ou pinyin até os nomes oficiais serem confirmados.', 'Paradas na cidade', { leisure: 'Lazer', auto: 'Serviços automotivos', nightlife: 'Bares e vida noturna', shopping: 'Ruas e compras' }, 'Guia p.', 'FAQ do guia', 'Perguntas sobre os locais', [['Esta página é oficial?', 'Textos e imagens foram transcritos e recortados das sete páginas oficiais. Este é um arquivo de fã independente, não uma página oficial da NetEase ou Naked Rain.'], ['Os locais confirmam atividades jogáveis?', 'O guia mostra boliche, serviços automotivos, vida noturna, lutas e comércio, mas não confirma desbloqueio, profundidade dos minijogos ou disponibilidade na versão final.'], ['Os nomes em inglês são oficiais?', 'Zero Gravity é apoiado pela marca ZERO GRAVITY visível. Os outros rótulos são traduções descritivas ou pinyin, não nomes oficiais confirmados.']], 'Voltar ao banco']
  };
  const d = dict[code];
  UI[code] = {
    ...en,
    home: d[0], database: d[1], kicker: d[2], h1: d[3], intro1: d[4], intro2: d[5], chips: d[6], coverAlt: d[7], note: d[8],
    allStops: d[9], typeLabels: d[10], sourcePage: d[11], faqKicker: d[12], faqTitle: d[13], faqs: d[14], back: d[15]
  };
}

const RELATED = {
  en: {
    title: 'Related city and map guides',
    items: [
      ['cities/nova-city.html', 'Nova City overview'],
      ['map.html', 'Interactive map'],
      ['guides/gameplay-systems.html', 'City activities'],
      ['database.html', 'All database entries']
    ]
  },
  ja: {
    title: '関連する都市・マップガイド',
    items: [
      ['cities/nova-city.html', '新啓の街並み'],
      ['map.html', 'インタラクティブマップ'],
      ['guides/gameplay-systems.html', '都市での活動'],
      ['database.html', 'データベース一覧']
    ]
  },
  ko: {
    title: '관련 도시 및 지도 가이드',
    items: [
      ['cities/nova-city.html', '신계 도시 개요'],
      ['map.html', '인터랙티브 지도'],
      ['guides/gameplay-systems.html', '도시 활동'],
      ['database.html', '데이터베이스 전체']
    ]
  },
  de: {
    title: 'Verwandte Stadt- und Karten-Guides',
    items: [
      ['cities/nova-city.html', 'Nova-City-Übersicht'],
      ['map.html', 'Interaktive Karte'],
      ['guides/gameplay-systems.html', 'Stadtaktivitäten'],
      ['database.html', 'Alle Datenbankeinträge']
    ]
  },
  fr: {
    title: 'Guides de ville et carte associés',
    items: [
      ['cities/nova-city.html', 'Aperçu de Nova City'],
      ['map.html', 'Carte interactive'],
      ['guides/gameplay-systems.html', 'Activités en ville'],
      ['database.html', 'Toute la base de données']
    ]
  },
  es: {
    title: 'Guías de ciudad y mapa relacionadas',
    items: [
      ['cities/nova-city.html', 'Resumen de Nova City'],
      ['map.html', 'Mapa interactivo'],
      ['guides/gameplay-systems.html', 'Actividades urbanas'],
      ['database.html', 'Toda la base de datos']
    ]
  },
  'pt-BR': {
    title: 'Guias de cidade e mapa relacionados',
    items: [
      ['cities/nova-city.html', 'Visão geral de Nova City'],
      ['map.html', 'Mapa interativo'],
      ['guides/gameplay-systems.html', 'Atividades na cidade'],
      ['database.html', 'Todo o banco de dados']
    ]
  },
  'zh-Hant': {
    title: '相關城市與地圖攻略',
    items: [
      ['cities/nova-city.html', '新啟城市總覽'],
      ['map.html', '互動地圖'],
      ['guides/gameplay-systems.html', '城市生活玩法'],
      ['database.html', '資料庫所有條目']
    ]
  }
};

const IMAGE_ALT_PREFIX = {
  en: 'Nova Roaming Guide illustration',
  ja: '新啓漫游ガイドのイラスト',
  ko: '신계 로밍 가이드 일러스트',
  de: 'Illustration aus dem Nova-Roaming-Guide',
  fr: 'Illustration du guide balade de Nova',
  es: 'Ilustración de la guía para recorrer Nova',
  'pt-BR': 'Ilustração do guia de passeios por Nova',
  'zh-Hant': '《新啟漫遊指南》配圖'
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function renderStop(stop, code, ui) {
  const name = stop.name[code] || (code === 'zh-Hant' ? stop.name.zh : '') || stop.name.en;
  const enName = stop.name.en;
  const desc = stop.desc[code] || stop.desc.en;
  const showEnglish = code !== 'en' && name !== enName;
  const imageAlt = `${IMAGE_ALT_PREFIX[code] || IMAGE_ALT_PREFIX.en}: ${name}`;
  return `
        <article class="nf-card" id="${stop.id}">
          <a class="nf-media" href="${stop.img}">
            <img src="${stop.img}" alt="${escapeHtml(imageAlt)}" loading="lazy" width="1000" height="964">
          </a>
          <div class="nf-body">
            <div class="nf-type">${escapeHtml(ui.typeLabels[stop.type])} · ${escapeHtml(ui.sourcePage)}${stop.page}</div>
            <h3><a href="#${stop.id}"><span class="nf-name">${escapeHtml(name)}</span>${showEnglish ? `<small>${escapeHtml(enName)}</small>` : ''}</a></h3>
            <p>${escapeHtml(desc)}</p>
          </div>
        </article>`;
}

export function enhanceRoamingGuide(html, options = {}) {
  const { sourcePath = '', locale = 'en' } = options;
  if (sourcePath !== 'roaming-guide.html') return html;
  const code = typeof locale === 'string' ? locale : (locale.code || 'en');
  const ui = UI[code] || UI.en;
  const related = RELATED[code] || RELATED.en;
  const cards = STOPS.map((stop) => renderStop(stop, code, ui)).join('\n');
  const faqs = ui.faqs.map(([q, a]) => `
        <div class="ans rv">
          <h3>${escapeHtml(q)}</h3>
          <p>${escapeHtml(a)}</p>
        </div>`).join('');
  const relatedLinks = related.items.map(([href, label]) => `<a href="${href}">${escapeHtml(label)}</a>`).join('\n        ');

  const main = `
<main>
  <section class="pagehead">
    <div class="wrap">
      <nav class="crumb"><a href="index.html">${escapeHtml(ui.home)}</a><span>›</span><a href="database.html">${escapeHtml(ui.database)}</a><span>›</span><span>${escapeHtml(ui.h1)}</span></nav>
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
          <img src="assets/roaming/roaming-cover.jpg" alt="${escapeHtml(ui.coverAlt)}" fetchpriority="high" width="1080" height="880">
        </figure>
      </div>

      <section class="nf-group" id="stops">
        <div class="nf-group-head">
          <h2>${escapeHtml(ui.allStops)}</h2>
          <span>${STOPS.length}</span>
        </div>
        <div class="nf-list">${cards}
        </div>
      </section>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="sec-head rv"><div><div class="kicker">${escapeHtml(ui.database)}</div><h2>${escapeHtml(related.title)}</h2></div></div>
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
      <p style="margin-top:24px"><a class="btn btn-ghost" href="database.html">${escapeHtml(ui.back)}</a></p>
    </div>
  </section>
</main>`;

  if (html.includes('<main id="roamingSpotsRoot"></main>')) {
    return html.replace('<main id="roamingSpotsRoot"></main>', main.trim());
  }
  return html.replace(/<main>[\s\S]*?<\/main>/, main.trim());
}
