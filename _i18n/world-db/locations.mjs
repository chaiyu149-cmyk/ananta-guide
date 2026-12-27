import { L, A, T, P, R, ui } from './shared.mjs';

const streetBasketball = { label: L('Street basketball', 'ストリートバスケ', '스트리트 농구', 'Streetbasketball', 'Basket de rue', 'Baloncesto callejero', 'Basquete de rua', '街頭籃球'), href: 'activities.html' };

export const locations = [
  {
    id: 'nova-city', name: P.nova, type: T.Region, area: A.nova, linkedArea: null, kind: ui.kindFull, atlas: null,
    img: 'assets/city-nova.webp', position: 'center 42%',
    desc: L(
      'The modern island metropolis where most footage is set: glass towers, a red Ferris wheel above Downtown and a busy harbor. It is the larger of the two confirmed cities and the hub for the districts indexed here.',
      '映像の多くが舞台とする近代的な島の大都市。高層ビル、ダウンタウンにそびえる赤い観覧車、活気ある港が特徴で、確認済みの2都市のうちの大きい方にあたります。',
      '영상 대부분의 배경이 되는 현대적인 섬 도시. 유리 빌딩, 다운타운 위의 붉은 관람차, 분주한 항구가 특징이며 확인된 두 도시 중 규모가 큰 쪽이다.',
      'Die moderne Inselmetropole, in der der Großteil der Aufnahmen spielt: Glastürme, ein rotes Riesenrad über Downtown und ein geschäftiger Hafen. Sie ist die größere der beiden bestätigten Städte.',
      'La métropole insulaire moderne où se déroule l’essentiel des images : tours de verre, grande roue rouge au-dessus de Downtown et port animé. C’est la plus vaste des deux villes confirmées.',
      'La metrópolis isleña moderna donde transcurre la mayor parte del material: torres de cristal, una noria roja sobre Downtown y un puerto activo. Es la mayor de las dos ciudades confirmadas.',
      'A metrópole insular moderna onde se passa a maior parte do material: torres de vidro, uma roda-gigante vermelha sobre Downtown e um porto movimentado. É a maior das duas cidades confirmadas.',
      '影片多數場景所在的現代島嶼都會：玻璃高樓、城中區上方的紅色摩天輪與繁忙港口。它是兩座已確認城市中規模較大的一座，也是本資料庫各行政區的樞紐。'
    ),
    related: [R.map, R.factions, R.chaos]
  },
  {
    id: 'chongxiao', name: P.chong, type: T.Region, area: A.chong, linkedArea: null, kind: ui.kindFull, atlas: null,
    img: 'assets/city-chongxiao.webp', position: 'center 50%',
    desc: L(
      'The older, culture-rich side of Nova City, wrapped around lakes, tea hills and traditional villages. Most dining, temples and countryside activities in the official tours come from this region.',
      '湖、茶畑、伝統的な村々に囲まれた、新啓の歴史と文化が色濃いエリア。公式ツアーで見る飲食店、寺社、田舎の遊びの多くはこの地域にあります。',
      '호수와 차밭, 전통 마을을 품은 Nova City의 역사·문화적 지역이다. 공식 투어에서 보이는 식당, 사찰, 시골 활동 대부분이 이곳에 있다.',
      'Die ältere, kulturgeprägte Seite von Nova City mit Seen, Teehügeln und traditionellen Dörfern. Die meisten Restaurants, Tempel und Landaktivitäten der Touren liegen hier.',
      'Le côté ancien et culturel de Nova City, autour de lacs, de collines de thé et de villages traditionnels. La plupart des restaurants, temples et activités rurales des visites s’y trouvent.',
      'El lado más antiguo y cultural de Nova City, entre lagos, colinas de té y aldeas tradicionales. Aquí se concentran la mayoría de restaurantes, templos y actividades rurales de los recorridos.',
      'O lado mais antigo e cultural de Nova City, cercado por lagos, colinas de chá e aldeias tradicionais. A maioria dos restaurantes, templos e atividades rurais dos tours fica aqui.',
      '新啟較古老、文化氣息濃厚的一側，環繞著湖泊、茶山與傳統村落；官方導覽中的餐館、寺廟和鄉村活動多位於此區。'
    ),
    related: [R.map, R.combat, R.novaCity]
  },
  {
    id: 'downtown', name: P.downtown, type: T.District, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindFull, atlas: null,
    img: 'assets/area-downtown.webp', position: 'center 45%',
    desc: L(
      "Nova City's bright commercial core, where the red Ferris wheel, department stores and street performers keep the sidewalks busy. Victor and Frank Forker both appear on its tour route.",
      '赤い観覧車、百貨店、大道芸人が道行く人をにぎわわせる新啓の商業中心地。ツアーではVictorとFrank Forkerが登場します。',
      '붉은 관람차와 백화점, 거리 공연자들로 붐비는 Nova City의 번화가 중심지다. 투어에는 Victor와 Frank Forker가 등장한다.',
      'Das helle Geschäftszentrum von Nova City: rotes Riesenrad, Kaufhäuser und Straßenkünstler beleben die Gehwege. Victor und Frank Forker tauchen auf der Tour auf.',
      'Le cœur commerçant et lumineux de Nova City, animé par la grande roue rouge, les grands magasins et les artistes de rue. Victor et Frank Forker apparaissent sur son parcours.',
      'El núcleo comercial y luminoso de Nova City, con la noria roja, grandes almacenes y artistas callejeros. Victor y Frank Forker aparecen en su recorrido.',
      'O núcleo comercial iluminado de Nova City, com a roda-gigante vermelha, lojas de departamento e artistas de rua. Victor e Frank Forker aparecem no tour.',
      '新啟明亮的商業核心：紅色摩天輪、百貨公司與街頭藝人讓街道總是熱鬧。Victor 與 Frank Forker 都在此區的導覽路線登場。'
    ),
    related: [R.novaCity, R.residents, R.activities]
  },
  {
    id: 'veluxity', name: P.veluxity, type: T.District, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindFull, atlas: null,
    img: 'assets/area-veluxity.webp', position: 'center 48%',
    desc: L(
      'A district of purple neon and orange sunset light, with an industrial skyline and a giant star-shaped Ferris wheel. Street races, fight clubs and the Veluxity tour are set here.',
      '紫のネオンと夕焼けのオレンジが映える地区。産業都市的なスカイラインと巨大な星型の観覧車がそびえ、ストリートレースや格闘クラブの舞台になります。',
      '보라빛 네온과 주황빛 노을이 감도는 구역이다. 산업적인 스카이라인과 거대한 별 모양 관람차가 있으며 스트리트 레이스와 격투 클럽이 열린다.',
      'Ein Bezirk aus violettem Neon und orangem Abendlicht, mit Industriesilhouette und riesigem sternförmigem Riesenrad. Hier finden Street-Rennen und Fight Clubs statt.',
      'Un quartier de néons violets et de lumière orangée, avec une silhouette industrielle et une immense grande roue en étoile. Courses de rue et clubs de combat s’y déroulent.',
      'Un distrito de neón violeta y luz naranja de atardecer, con perfil industrial y una gran noria en forma de estrella. Aquí se celebran carreras callejeras y clubes de lucha.',
      'Um distrito de neon roxo e luz laranja de pôr do sol, com skyline industrial e uma enorme roda-gigante em estrela. Corridas de rua e clubes de luta acontecem aqui.',
      '紫色霓虹與橙色夕照交錯的街區，有著工業天際線與巨大的星形摩天輪；街頭賽車、格鬥俱樂部與夕速區導覽都在這裡。'
    ),
    related: [R.novaCity, R.activities, R.vehicles, R.factions]
  },
  {
    id: 'longqi', name: P.longqi, type: T.District, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindFull, atlas: ui.kindPhoto,
    img: 'assets/area-longqi.webp', position: 'center 55%',
    desc: L(
      "A hillside village of white-walled houses, old banyan trees and tea terraces in the Chongxiao countryside. Its tour spotlights village games, pan-firing tea and Tie Shan's practice.",
      '重霄の田園にたたずむ白壁の家、大きなガジュマル、茶畑の村。ツアーでは村の遊び、茶葉の釜炒り、Tie Shanの稽古が紹介されます。',
      '중샤오 시골의 흰 벽 집, 오래된 반얀나무, 차밭이 어우러진 산기슭 마을이다. 투어에서는 마을 놀이, 찻잎 덖기, Tie Shan의 수행이 조명된다.',
      'Ein Hangdorf mit weiß gekalkten Häusern, alten Banyanbäumen und Teeterrassen im Umland von Chongxiao. Die Tour zeigt Dorfspiele, Teeröstung und Tie Shans Übungen.',
      'Un village de coteau aux maisons blanches, aux vieux banians et aux terrasses de thé, dans la campagne de Chongxiao. Sa visite met en avant jeux du village, torréfaction et l’entraînement de Tie Shan.',
      'Una aldea de ladera con casas de paredes blancas, higueras viejas y terrazas de té en la campiña de Chongxiao. Su recorrido destaca juegos de aldea, tostado de té y la práctica de Tie Shan.',
      'Uma vila de encosta com casas de paredes brancas, árvores antigas e terraços de chá no interior de Chongxiao. O tour destaca brincadeiras da vila, torra de chá e o treino de Tie Shan.',
      '重霄鄉間的山村，白牆屋舍、老榕樹與層層茶園散布其間；導覽重點包括鄉村遊戲、炒茶與鐵山的習練。'
    ),
    related: [R.map, R.yinglong, R.activities, R.chongxiao, R.combat]
  },
  {
    id: 'weilan', name: P.weilan, type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindFull, atlas: ui.kindPhoto,
    img: 'assets/area-weilan.webp', position: 'center 50%',
    desc: L(
      'A wide lake in the heart of Chongxiao, dotted with stone lanterns above the water and a red boat near the shore. Bachong Pagoda rises from the wooded bank, and the lake tour links to Joy Cart Market.',
      '重霄の中心に広がる湖。水面に立つ石灯籠と岸辺の赤い小舟が目印で、木々の向こうに八崇塔がそびえます。湖のツアーはJoy Cart Marketともつながっています。',
      '중샤오 중심에 펼쳐진 넓은 호수다. 물 위의 돌등과 물가의 붉은 배가 눈에 띄고, 숲 너머로 바총탑이 솟아 있다. 호수 투어는 Joy Cart Market과도 이어진다.',
      'Ein weiter See im Herzen von Chongxiao mit Steinlaternen im Wasser und einem roten Boot am Ufer. Über dem bewaldeten Ufer erhebt sich die Bachong-Pagode; die Seetour führt zum Joy Cart Market.',
      'Un vaste lac au cœur de Chongxiao, parsemé de lanternes de pierre sur l’eau, avec une barque rouge près de la rive. La pagode de Bachong domine le boisement et la visite rejoint le Joy Cart Market.',
      'Un amplio lago en el corazón de Chongxiao, con faroles de piedra sobre el agua y un bote rojo junto a la orilla. La pagoda de Bachong se alza entre los árboles y el recorrido enlaza con Joy Cart Market.',
      'Um lago amplo no coração de Chongxiao, com lanternas de pedra sobre a água e um barco vermelho perto da margem. A pagode Bachong ergue-se na mata e o tour liga ao Joy Cart Market.',
      '重霄核心的寬闊湖泊，水面立著石燈、岸邊停著紅船，林間山丘上則是八崇塔；湖區導覽也與 Joy Cart 市集相連。'
    ),
    related: [R.map, R.chongxiao, R.residents, R.combat]
  },
  {
    id: 'mingpu', name: P.mingpu, type: T.District, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindFull, atlas: ui.kindPhoto,
    img: 'assets/area-mingpu.webp', position: 'center 55%',
    desc: L(
      'A dense business district of glass skyscrapers, rooftop helipads and elevated roads. Zenith Tower marks it on the skyline, and the Mingpu pin helps you find the area on the official map.',
      'ガラスの高層ビル、屋上ヘリポート、高架道路が密集するビジネス地区。スカイラインの目印はZenith Towerで、公式マップではMingpuのピンが目安になります。',
      '유리 고층 빌딩과 옥상 헬리패드, 고가도로가 빽빽한 업무 지구다. 스카이라인의 Zenith Tower가 이정표이며 공식 지도에서는 Mingpu 핀으로 위치를 찾을 수 있다.',
      'Ein dichtes Geschäftsviertel aus Glashochhäusern, Dachlandeplätzen und Hochstraßen. Zenith Tower markiert es in der Skyline; die Mingpu-Markierung hilft auf der offiziellen Karte.',
      'Un quartier d’affaires dense de gratte-ciel de verre, d’héliports sur les toits et de voies surélevées. Zenith Tower le repère dans la skyline et le repère Mingpu aide sur la carte.',
      'Un denso distrito de negocios con rascacielos de cristal, helipuertos en las azoteas y vías elevadas. Zenith Tower lo marca en el horizonte y el pin de Mingpu ayuda a ubicarlo en el mapa.',
      'Um distrito empresarial denso, com arranha-céus de vidro, helipontos nos telhados e vias elevadas. A Zenith Tower o marca no horizonte e o pino de Mingpu ajuda no mapa oficial.',
      '玻璃摩天大樓、屋頂停機坪與高架道路密集的商業區；天際線上的地標是 Zenith 大樓，官方地圖上可用 Mingpu 標記定位。'
    ),
    related: [R.map, R.chongxiao, R.factions, R.chaos]
  },
  {
    id: 'joy-cart', name: P.joyCart, type: T.Store, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.weilan }, kind: ui.kindOverview, atlas: null,
    img: 'assets/world/joy-cart-market.jpg', position: 'center 50%',
    desc: L(
      "A cluster of snack carts around Weilan Lake, announced by Broadcast Goose's loudspeaker calls. Individual stalls and prices are not shown, so treat this as a market area rather than a shop list.",
      '未瀾湖の周りに並ぶ軽食の屋台群で、Broadcast Gooseの拡声器が宣伝を担当。個別の店や価格は示されていないため、店舗一覧ではなく市場エリアとして扱ってください。',
      'Weilan Lake 주변에 모인 간식 카트들이며 Broadcast Goose의 확성기가 홍보를 맡는다. 개별 노점과 가격은 나오지 않으므로 상점 목록보다 시장 구역으로 이해하면 된다.',
      'Eine Gruppe von Snackwagen rund um den Weilan-See, angekündigt durch die Megafon-Rufe von Broadcast Goose. Einzelne Stände und Preise fehlen; sieh es als Marktgebiet, nicht als Ladenliste.',
      'Un ensemble de chariots de snacks autour du lac Weilan, annoncé par le mégaphone de Broadcast Goose. Ni étals précis ni prix ne sont montrés : à voir comme une zone de marché.',
      'Un conjunto de carritos de aperitivos alrededor del lago Weilan, anunciados por el megáfono de Broadcast Goose. No se muestran puestos ni precios concretos: tómalo como zona de mercado.',
      'Um grupo de carrinhos de lanches ao redor do lago Weilan, anunciados pelo megafone do Broadcast Goose. Barracas e preços individuais não aparecem; trate como área de mercado.',
      '聚集在未瀾湖周邊的點心攤車，由廣播鵝用擴音器招攬客人。個別攤位與價格沒有公開，請把它視為一個市場區域，而非商店清單。'
    ),
    related: [R.residents, R.map]
  },
  {
    id: 'shannon', name: L('Shannon Dairy storefront', 'Shannon Dairy 店頭', 'Shannon Dairy 매장', 'Shannon Dairy Laden', 'Boutique Shannon Dairy', 'Tienda Shannon Dairy', 'Loja Shannon Dairy', '雪濃乳業門市'),
    type: T.Store, area: null, linkedArea: null, kind: ui.kindOverview, atlas: null,
    img: 'assets/world/shannon-dairy.jpg', position: 'center 50%',
    desc: L(
      'The street-front dairy shop of Shannon Dairy, the milk brand whose sales and deliveries appear in the faction pages. The sign marks the shop, but opening hours and stock are not published.',
      '勢力ページで牛乳の販売と配送が紹介されているShannon Dairyの店頭。看板が店舗の目印ですが、営業時間や商品は公開されていません。',
      '세력 페이지에서 우유 판매와 배달로 소개되는 Shannon Dairy의 길거리 매장이다. 간판이 매장을 알려 주지만 영업시간과 상품은 공개되지 않았다.',
      'Das Straßengeschäft von Shannon Dairy, der Molkerei-Marke aus den Fraktionsseiten. Das Schild markiert den Laden; Öffnungszeiten und Sortiment sind nicht veröffentlicht.',
      'La boutique de rue de Shannon Dairy, la marque laitière présentée dans les pages de factions. L’enseigne signale le local ; horaires et produits ne sont pas publiés.',
      'La tienda callejera de Shannon Dairy, la marca láctea de las páginas de facciones. El cartel identifica el local; horario y productos no se publican.',
      'A loja de rua da Shannon Dairy, a marca de leite apresentada nas páginas de facções. A placa identifica a loja; horários e produtos não são divulgados.',
      '雪濃乳業（Shannon Dairy）的街邊門市，這個乳品品牌與配送業務在勢力頁面有介紹。招牌可辨認門市，但營業時間與商品未公開。'
    ),
    related: [R.factions, R.chaos]
  },
  {
    id: 'depot', name: L('Cat Express depot', 'Cat Express 拠点', 'Cat Express 배송 거점', 'Cat Express Depot', 'Dépôt Cat Express', 'Depósito de Cat Express', 'Pátio da Cat Express', '藍貓物流轉運站'),
    type: T.Venue, area: null, linkedArea: null, kind: ui.kindOverview, atlas: null,
    img: 'assets/world/cat-express-depot.jpg', position: 'center 50%',
    desc: L(
      'A courier yard with marked parking bays and staff in orange uniforms loading parcels. It ties the Courier job and the Cat Express faction together; delivery routes and pay are not detailed here.',
      '区画線が引かれた駐車場とオレンジの制服で荷物を積むスタッフがいる配送拠点。配送の仕事とCat Expressの勢力をつなぐ場所ですが、ルートや報酬はここでは分かりません。',
      '주차 구획이 그려진 마당과 주황색 유니폼을 입고 짐을 싣는 직원들이 있는 배송 거점이다. 배달 직업과 Cat Express 세력을 잇지만 세부 노선과 급여는 밝혀지지 않았다.',
      'Ein Kurierhof mit markierten Parkbuchten und Personal in orangefarbenen Uniformen beim Verladen. Er verbindet den Job Kurier mit Cat Express; Routen und Lohn sind nicht genannt.',
      'Un dépôt de coursiers avec places de parking et personnel en uniforme orange qui charge les colis. Il relie le métier de coursier et Cat Express ; itinéraires et paie ne sont pas détaillés.',
      'Un patio de reparto con plazas marcadas y personal de uniforme naranja cargando paquetes. Une el trabajo de repartidor y la facción Cat Express; rutas y sueldos no se detallan.',
      'Um pátio de entregas com vagas marcadas e equipe de uniforme laranja carregando pacotes. Liga o emprego de entregador e a facção Cat Express; rotas e pagamento não são detalhados.',
      '劃有停車格的配送車場，身穿橘色制服的工作人員正在搬貨。它把配送工作與藍貓物流（Cat Express）陣營連在一起；路線與薪資細節未在畫面中說明。'
    ),
    related: [R.courier, R.factions]
  },
  {
    id: 'workshop', name: L('Woolly Workshop', 'Woolly Workshop', 'Woolly Workshop', 'Woolly Workshop', 'Woolly Workshop', 'Woolly Workshop', 'Woolly Workshop', '小羊工坊'),
    type: T.Venue, area: null, linkedArea: null, kind: ui.kindOverview, atlas: null,
    img: 'assets/factions/handbook/woolly-workshop.jpg', position: 'center 50%',
    desc: L(
      'The craft workshop of Woolly Workshop, a hands-on brand with its own faction entry. Only the workshop identity is documented; craft recipes, services and prices are not listed.',
      '独自の勢力項目を持つ手作り系ブランド、Woolly Workshopの工房。工房の存在だけが確認でき、レシピや料金は示されていません。',
      '자체 세력 항목을 가진 수공예 브랜드 Woolly Workshop의 작업장이다. 작업장의 정체성만 확인되며 제작법, 서비스, 가격은 나오지 않았다.',
      'Die Werkstatt von Woolly Workshop, einer Handwerksmarke mit eigenem Fraktionseintrag. Belegt ist nur der Charakter der Werkstatt; Rezepte, Dienste und Preise fehlen.',
      'L’atelier de Woolly Workshop, marque artisanale dotée de sa propre fiche de faction. Seule l’identité de l’atelier est documentée ; recettes et tarifs ne sont pas listés.',
      'El taller de Woolly Workshop, una marca artesanal con ficha propia de facción. Solo se documenta la identidad del taller; recetas y precios no se listan.',
      'A oficina de Woolly Workshop, marca artesanal com entrada própria de facção. Só a identidade da oficina está documentada; receitas, serviços e preços não são listados.',
      '小羊工坊（Woolly Workshop）的手作工坊，這個品牌在手冊中有獨立勢力條目。目前未列出配方、服務或價格。'
    ),
    related: [R.factions]
  },
  {
    id: 'bachong', name: L('Bachong Pagoda', '八崇塔', '바총탑', 'Bachong-Pagode', 'Pagode de Bachong', 'Pagoda de Bachong', 'Pagode Bachong', '八崇塔'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.weilan }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/bachong-pagoda.jpg', position: 'center 45%',
    desc: L(
      'A multi-tiered Chinese pagoda on the hill above Weilan Lake, visible from the lakeside path and shoreline. It is a fixed atlas photo and a quick way to orient yourself near the lake.',
      '未瀾湖を見下ろす丘に建つ多層の中国式塔。湖畔の道からも見え、マップ写真の固定ランドマークとして湖周辺の位置確認に便利です。',
      'Weilan Lake 위 언덕에 선 다층 중국식 탑이다. 호숫가 길에서도 보이며, 지도 사진의 고정 지표로 호수 주변 위치를 잡기 좋다.',
      'Eine mehrstöckige chinesische Pagode auf dem Hügel über dem Weilan-See, sichtbar vom Uferweg. Sie ist ein festes Atlasfoto und gute Orientierung am See.',
      'Une pagode chinoise à étages sur la colline au-dessus du lac Weilan, visible depuis les rives. C’est une photo d’atlas fixe et un bon repère autour du lac.',
      'Una pagoda china de varios pisos en la colina sobre el lago Weilan, visible desde el paseo y la orilla. Es foto fija del atlas y buena referencia junto al lago.',
      'Uma pagode chinesa de vários andares na colina acima do lago Weilan, visível da margem. É foto fixa do atlas e boa referência para se orientar perto do lago.',
      '坐落於未瀾湖上方山丘的多層中式寶塔，從湖畔步道就能看見；它是地圖集固定照片，也是湖區定位的簡便地標。'
    ),
    related: [R.map, { label: P.weilan, href: 'locations.html' }, R.combat]
  },
  {
    id: 'diurnal-port', name: L('Diurnal Port', 'Diurnal Port', 'Diurnal Port', 'Diurnal Port', 'Port Diurnal', 'Puerto Diurnal', 'Porto Diurnal', '白晝港'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/diurnal-port.jpg', position: 'center 50%',
    desc: L(
      "A working harbor on Chongxiao's waterfront, with cranes, moored boats and open views back toward the city. The atlas keeps a photo of it as a landmark for the shore road.",
      '重霄の水辺に広がる現役の港。クレーン、係留された船、街へ抜ける見通しのよい景色が特徴で、アトラスには沿岸道路の目印として写真が収録されています。',
      '중샤오 해안가의 현역 항구다. 크레인과 정박한 배들, 도시로 이어지는 탁 트인 전망이 있으며 지도집에는 해안 도로의 지표로 사진이 실려 있다.',
      'Ein aktiver Hafen am Wasser von Chongxiao mit Kränen, vertäuten Booten und freiem Blick zurück zur Stadt. Im Atlas dient ein Foto als Anhaltspunkt an der Uferstraße.',
      'Un port actif sur le front de mer de Chongxiao, avec grues, bateaux amarrés et vue dégagée vers la ville. L’atlas en garde une photo comme repère de la route côtière.',
      'Un puerto activo en el frente marítimo de Chongxiao, con grúas, barcos amarrados y vistas abiertas hacia la ciudad. El atlas guarda una foto como referencia de la carretera costera.',
      'Um porto ativo na orla de Chongxiao, com guindastes, barcos atracados e vista aberta para a cidade. O atlas guarda uma foto como referência da estrada costeira.',
      '重霄水岸的運作中港口，有吊臂、停泊的船隻與望向市區的開闊視野；地圖集收錄照片，作為沿岸道路的地標。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'n-8', name: L('N.8', 'N.8', 'N.8', 'N.8', 'N.8', 'N.8', 'N.8', 'N.8'),
    type: T.Store, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/n8-mall.jpg', position: 'center 50%',
    desc: L(
      'A large shopping complex in Chongxiao whose illuminated sign also advertises a cinema. Its lit facade is easy to spot at night and serves as an atlas photo landmark.',
      '重霄にある大型商業施設。光る看板にはシネマの表示もあり、夜でも見つけやすい外観がアトラスの写真ランドマークになっています。',
      '중샤오의 대형 쇼핑 시설로, 빛나는 간판에 영화관 표시도 함께 보인다. 밤에도 눈에 띄는 외관이 지도 사진의 지표 역할을 한다.',
      'Ein großes Einkaufszentrum in Chongxiao, dessen beleuchtetes Schild auch ein Kino anzeigt. Die helle Fassade ist nachts leicht zu finden und dient als Atlasfoto.',
      'Un grand complexe commercial de Chongxiao dont l’enseigne lumineuse annonce aussi un cinéma. Sa façade éclairée se repère la nuit et sert de photo repère dans l’atlas.',
      'Un gran complejo comercial en Chongxiao cuya enseña luminosa también anuncia un cine. Su fachada iluminada se localiza de noche y sirve como foto de referencia del atlas.',
      'Um grande complexo comercial em Chongxiao cuja placa iluminada também anuncia um cinema. A fachada acesa é fácil de achar à noite e serve como foto de referência do atlas.',
      '重霄的大型商場，發光招牌上還標有電影院字樣；夜間格外醒目的外牆讓它成為地圖集照片地標。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'tabletop-game-corner', name: L('Tabletop Game Corner', 'Tabletop Game Corner', 'Tabletop Game Corner', 'Tabletop Game Corner', 'Coin jeux de table', 'Rincón de juegos de mesa', 'Cantinho de jogos de mesa', '桌遊角'),
    type: T.Leisure, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/tabletop-game-corner.jpg', position: 'center 50%',
    desc: L(
      'An outdoor corner set up for tabletop and tile games in the Chongxiao style. The atlas tags it as a photo, though specific games, opening hours and rules are not listed.',
      '重霄らしい趣の屋外スペースに設けられた卓上ゲーム・牌ゲームの一角。アトラスでは写真付きで紹介されていますが、具体的な種目や利用時間は示されていません。',
      '중샤오 분위기의 야외 공간에 마련된 테이블·패 게임 코너다. 지도에는 사진으로 표시되지만 구체적인 종목, 이용 시간, 규칙은 나오지 않는다.',
      'Eine Außenecke für Tisch- und Steinspiele im Chongxiao-Stil. Der Atlas markiert sie mit Foto; konkrete Spiele, Öffnungszeiten und Regeln fehlen.',
      'Un coin extérieur aménagé pour les jeux de table et de tuiles dans le style de Chongxiao. L’atlas le signale par une photo, sans jeux précis, horaires ni règles.',
      'Un rincón al aire libre acondicionado para juegos de mesa y de fichas al estilo de Chongxiao. El atlas lo marca con foto, pero no se listan juegos, horarios ni reglas.',
      'Um cantinho ao ar livre preparado para jogos de mesa e de peças no estilo de Chongxiao. O atlas o marca com foto, mas jogos, horários e regras não são listados.',
      '重霄風格的戶外桌遊與牌類角落，在地圖集中以照片標示；實際提供哪些遊戲、開放時間與規則都沒有列出。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'red-panda-workshop', name: L('Red Panda Workshop Toy Shop', 'Red Panda Workshop 玩具店', 'Red Panda Workshop 장난감 가게', 'Red Panda Workshop Spielzeugladen', 'Boutique de jouets Red Panda Workshop', 'Tienda de juguetes Red Panda Workshop', 'Loja de brinquedos Red Panda Workshop', '小熊貓工坊玩具店'),
    type: T.Store, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/red-panda-toy-shop.jpg', position: 'center 50%',
    desc: L(
      'A toy and collectibles shop in Chongxiao with shelves of figures, plush toys and gacha capsules. It has an atlas photo; stock, prices and gacha odds are not shown.',
      'フィギュア、ぬいぐるみ、カプセルトイが棚に並ぶ重霄の玩具・コレクションショップ。アトラスに写真がありますが、在庫や価格、カプセルの確率は示されていません。',
      '피규어, 봉제 인형, 캡슐 토이가 진열된 중샤오의 장난감·수집품 상점이다. 지도에 사진이 있지만 재고, 가격, 가챠 확률은 공개되지 않았다.',
      'Ein Spielzeug- und Sammlerladen in Chongxiao mit Regalen voll Figuren, Plüschtieren und Kapselautomaten. Es gibt ein Atlasfoto; Bestand, Preise und Zufallsquoten sind nicht genannt.',
      'Une boutique de jouets et de collection à Chongxiao, avec figurines, peluches et capsules. Elle a une photo d’atlas ; stocks, prix et probabilités ne sont pas indiqués.',
      'Una tienda de juguetes y coleccionables en Chongxiao con estanterías de figuras, peluches y cápsulas. Tiene foto en el atlas; no se muestran existencias, precios ni probabilidades.',
      'Uma loja de brinquedos e colecionáveis em Chongxiao, com prateleiras de figuras, pelúcias e cápsulas. Tem foto no atlas; estoque, preços e probabilidades não são mostrados.',
      '重霄的玩具與收藏品店，架上擺滿公仔、玩偶與扭蛋；地圖集有照片，但商品庫存、價格與扭蛋機率未公開。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'smart-salon', name: L('Smart Salon', 'Smart Salon', 'Smart Salon', 'Smart Salon', 'Smart Salon', 'Smart Salon', 'Smart Salon', 'Smart Salon'),
    type: T.Service, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/smart-salon.jpg', position: 'center 30%',
    desc: L(
      'A hair salon with a Smart Salon styling menu seen in preview footage. The sign and service screen are documented, but the full menu and prices are not published.',
      '体験版映像でSmart Salonのヘアスタイルメニューが確認された美容室。看板とメニュー画面は記録されていますが、全メニューや料金は公開されていません。',
      '체험 영상에서 Smart Salon 스타일링 메뉴가 확인된 미용실이다. 간판과 메뉴 화면은 확인되지만 전체 메뉴와 가격은 공개되지 않았다.',
      'Ein Friseursalon mit einer Smart-Salon-Stilmenü, das in Vorschauaufnahmen zu sehen war. Schild und Menübildschirm sind belegt; Preise und volle Liste nicht.',
      'Un salon de coiffure avec un menu de styles Smart Salon visible dans les images d’aperçu. L’enseigne et l’écran sont documentés, pas la carte complète ni les prix.',
      'Una peluquería con un menú de estilos Smart Salon visto en imágenes de avance. Se documentan el letrero y la pantalla, pero no la carta completa ni los precios.',
      'Um salão de cabelo com o menu de estilos Smart Salon visto em imagens de prévia. A placa e a tela são documentadas, mas cardápio completo e preços não.',
      '試玩影像中看得到 Smart Salon 髮型選單的理髮店；招牌與服務選單畫面有記錄，但完整項目與價格未公布。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'riptide-hotel', name: L('Riptide Hotel', 'Riptide Hotel', 'Riptide Hotel', 'Riptide Hotel', 'Hôtel Riptide', 'Hotel Riptide', 'Hotel Riptide', 'Riptide 飯店'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/riptide-hotel.jpg', position: 'center 50%',
    desc: L(
      'A Chongxiao hotel landmark fronted by a plaza with a large golden sphere sculpture and fountains. The atlas uses the plaza as its photo, making it easy to spot while exploring.',
      '大きな金色の球体彫刻と噴水のある広場を構える重霄のホテル。アトラスの写真はこの広場で、探索中の目印になります。',
      '커다란 금빛 구체 조각과 분수가 있는 광장을 앞세운 중샤오의 호텔 랜드마크다. 지도 사진은 이 광장을 담아 탐색 중 찾기 쉽다.',
      'Ein Hotel-Wahrzeichen in Chongxiao mit einem Vorplatz, auf dem eine große goldene Kugelskulptur und Springbrunnen stehen. Das Atlasfoto zeigt den Platz.',
      'Un hôtel emblématique de Chongxiao, précédé d’une place avec une grande sphère dorée et des fontaines. La photo de l’atlas montre cette place.',
      'Un hotel emblemático de Chongxiao con una plaza presidida por una gran esfera dorada y fuentes. La foto del atlas muestra esa plaza.',
      'Um hotel emblemático de Chongxiao, com uma praça em frente onde se destaca uma grande esfera dourada e fontes. A foto do atlas mostra a praça.',
      '重霄的地標酒店，門前廣場立著巨大的金色球體雕塑與噴泉；地圖集以廣場作照片，探索時很容易辨認。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'wutong-building', name: L('Wutong Building', 'Wutong Building', 'Wutong Building', 'Wutong Building', 'Immeuble Wutong', 'Edificio Wutong', 'Edifício Wutong', '梧桐大樓'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/wutong-building.jpg', position: 'center 50%',
    desc: L(
      'A named building in Chongxiao used as a navigation reference. It appears in the atlas list, but only its name and district presence are documented — interior, purpose and hours are unconfirmed.',
      '重霄で位置確認の目安として使われる建物。アトラスの一覧には載っていますが、確認できるのは名称と所在地区だけで、用途や利用時間は未確認です。',
      '중샤오에서 위치 기준으로 쓰이는 건물이다. 지도 목록에는 있지만 이름과 소재 구역만 확인되며 용도와 운영 시간은 밝혀지지 않았다.',
      'Ein benanntes Gebäude in Chongxiao, das als Orientierung dient. Es steht in der Atlasliste, belegt sind aber nur Name und Bezirk; Zweck und Zeiten sind offen.',
      'Un bâtiment nommé de Chongxiao servant de repère. Il figure dans la liste de l’atlas, mais seuls son nom et son quartier sont documentés ; usage et horaires restent à confirmer.',
      'Un edificio con nombre en Chongxiao usado como referencia de navegación. Aparece en la lista del atlas, pero solo se documentan nombre y distrito; uso y horarios no se confirman.',
      'Um edifício nomeado de Chongxiao usado como referência. Está na lista do atlas, mas só nome e região estão documentados; uso e horários não são confirmados.',
      '重霄具名的建築，可作為導航參照點；它列在地圖集名稱中，但目前只記錄名稱與所在區域，用途與開放時間均未確認。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'melodic', name: L('Melodic', 'Melodic', 'Melodic', 'Melodic', 'Melodic', 'Melodic', 'Melodic', 'Melodic'),
    type: T.Leisure, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/melodic.jpg', position: 'center 50%',
    desc: L(
      'A music and karaoke venue in Chongxiao lit in violet and pink, with private rooms for singing. It is tagged as an atlas photo; song lists, booking rules and prices are not shown.',
      '紫とピンクの照明が灯る重霄の音楽・カラオケ施設。個室で歌える造りですが、曲リストや予約方法、料金は示されていません。',
      '보라와 분홍 조명이 감도는 중샤오의 음악·노래방 시설이다. 개인실에서 노래할 수 있지만 곡 목록, 예약 방식, 가격은 나오지 않는다.',
      'Ein Musik- und Karaoke-Ort in Chongxiao mit violetten und rosa Lichtern und Zimmern zum Singen. Als Atlasfoto markiert; Liederlisten, Buchung und Preise fehlen.',
      'Un lieu de musique et de karaoké à Chongxiao, éclairé de violet et de rose, avec des salles privées. Taggué comme photo d’atlas ; chansons, réservation et prix ne sont pas montrés.',
      'Un local de música y karaoke en Chongxiao, iluminado en violeta y rosa, con salas privadas para cantar. Está marcado como foto de atlas; no se muestran canciones, reservas ni precios.',
      'Uma casa de música e karaokê em Chongxiao, iluminada em roxo e rosa, com salas privadas para cantar. Está marcada como foto do atlas; músicas, reserva e preços não são mostrados.',
      '重霄的音樂與卡拉 OK 場所，店內洋溢紫粉色燈光，設有包廂；地圖集有照片，但歌單、預約方式與價格未公開。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'tea-time', name: L('Tea Time', 'Tea Time', 'Tea Time', 'Tea Time', 'Tea Time', 'Tea Time', 'Tea Time', '茶時光'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/tea-time.jpg', position: 'center 50%',
    desc: L(
      'A teahouse-style restaurant in Chongxiao hung with red lanterns. The atlas keeps a photo of its storefront; dishes, prices and opening hours are not listed.',
      '赤ちょうちんが下がる重霄の茶館風レストラン。アトラスに店先の写真があり、料理や価格、営業時間は示されていません。',
      '붉은 등이 걸린 중샤오의 찻집풍 식당이다. 지도에 가게 외관 사진이 있으며 메뉴, 가격, 영업시간은 나오지 않는다.',
      'Ein Restaurant im Teehaus-Stil in Chongxiao mit roten Laternen. Im Atlas gibt es ein Foto der Fassade; Gerichte, Preise und Öffnungszeiten fehlen.',
      'Un restaurant de style maison de thé à Chongxiao, orné de lanternes rouges. L’atlas garde une photo de la façade ; plats, prix et horaires ne sont pas listés.',
      'Un restaurante de estilo casa de té en Chongxiao, decorado con farolillos rojos. El atlas guarda una foto de la fachada; platos, precios y horarios no se listan.',
      'Um restaurante em estilo casa de chá em Chongxiao, decorado com lanternas vermelhas. O atlas guarda uma foto da fachada; pratos, preços e horários não são listados.',
      '重霄的茶館風格餐館，門面掛著紅燈籠；地圖集收有店面照片，菜色、價格與營業時間未列出。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'fuli-milk-tea', name: L('Fuli Milk Tea', 'Fuli Milk Tea', 'Fuli Milk Tea', 'Fuli Milk Tea', 'Fuli Milk Tea', 'Fuli Milk Tea', 'Fuli Milk Tea', 'Fuli 奶茶'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/fuli-milk-tea.jpg', position: 'center 50%',
    desc: L(
      "A milk tea shop in Chongxiao counted among the region's casual drink stops. Only its name and map photo are recorded; drinks and prices are unconfirmed.",
      '重霄の気軽なドリンク店のひとつに数えられるミルクティー専門店。名称と地図写真のみ記録され、メニューや価格は未確認です。',
      '중샤오의 가벼운 음료 휴식처로 꼽히는 밀크티 가게다. 이름과 지도 사진만 기록되어 있으며 음료와 가격은 확인되지 않았다.',
      'Ein Milchteeladen in Chongxiao, gezählt zu den schnellen Getränkestopps der Region. Nur Name und Kartenfoto sind erfasst; Getränke und Preise unbestätigt.',
      'Une boutique de thé au lait de Chongxiao, comptée parmi les pauses boissons du quartier. Seuls le nom et la photo carte sont notés ; boissons et prix restent à confirmer.',
      'Una tienda de té con leche en Chongxiao, una de las paradas rápidas de bebidas de la zona. Solo se registran nombre y foto del mapa; bebidas y precios no se confirman.',
      'Uma loja de chá com leite em Chongxiao, entre as paradas rápidas de bebida da região. Só nome e foto do mapa são registrados; bebidas e preços não confirmados.',
      '重霄的奶茶店，被列為此區的輕鬆飲品站之一；目前只記錄名稱與地圖照片，飲品與價格尚未確認。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'serene-cloud', name: L('Serene Cloud', 'Serene Cloud', 'Serene Cloud', 'Serene Cloud', 'Serene Cloud', 'Serene Cloud', 'Serene Cloud', 'Serene Cloud 餐館'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/serene-cloud.jpg', position: 'center 50%',
    desc: L(
      'A sit-down restaurant in Chongxiao with a calm, classic interior. The atlas photo marks the entrance; menu items and prices have not been published.',
      '落ち着いた古典的な内装の重霄のレストラン。アトラスの写真が入口の目印ですが、料理や価格は公開されていません。',
      '차분하고 고전적인 내부의 중샤오 레스토랑이다. 지도 사진이 입구를 알려 주지만 메뉴와 가격은 공개되지 않았다.',
      'Ein Bedienrestaurant in Chongxiao mit ruhigem, klassischem Interieur. Das Atlasfoto zeigt den Eingang; Gerichte und Preise sind nicht veröffentlicht.',
      'Un restaurant avec service à table à Chongxiao, à l’intérieur calme et classique. La photo de l’atlas marque l’entrée ; plats et prix ne sont pas publiés.',
      'Un restaurante con servicio de mesa en Chongxiao, de interior tranquilo y clásico. La foto del atlas marca la entrada; platos y precios no se han publicado.',
      'Um restaurante com serviço de mesa em Chongxiao, de interior calmo e clássico. A foto do atlas marca a entrada; pratos e preços não foram divulgados.',
      '重霄內用型餐館，室內沉靜典雅；地圖集照片標出入口，菜色與價格未公開。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'gather-inn', name: L('Gather Inn', 'Gather Inn', 'Gather Inn', 'Gather Inn', 'Auberge Gather Inn', 'Posada Gather Inn', 'Pousada Gather Inn', 'Gather Inn 客棧'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/gather-inn.jpg', position: 'center 50%',
    desc: L(
      "A wooden inn-style restaurant in Chongxiao built for shared meals and long tables. It has an atlas photo; the kitchen's menu and prices are not confirmed.",
      '相席や大卓の食事に向いた、木造の宿屋風レストラン。アトラスに写真がありますが、料理や価格は未確認です。',
      '여럿이 함께 먹기 좋은 큰 상을 갖춘 중샤오의 목조 여관풍 식당이다. 지도에 사진이 있으나 메뉴와 가격은 확인되지 않았다.',
      'Ein hölzernes Wirtshaus-Restaurant in Chongxiao für gemeinsame Mahlzeiten an langen Tischen. Es gibt ein Atlasfoto; Speisekarte und Preise sind nicht bestätigt.',
      'Une auberge-restaurant en bois de Chongxiao, pensée pour les repas partagés à de longues tables. Elle a une photo d’atlas ; carte et prix ne sont pas confirmés.',
      'Un restaurante de estilo posada de madera en Chongxiao, pensado para comidas compartidas en mesas largas. Tiene foto en el atlas; carta y precios no se confirman.',
      'Um restaurante de madeira em estilo pousada em Chongxiao, feito para refeições compartilhadas em mesas longas. Tem foto no atlas; cardápio e preços não confirmados.',
      '重霄的木造客棧風餐館，適合多人圍坐長桌用餐；地圖集有照片，但菜單與價格尚未確認。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'boreas-restaurant', name: L('Boreas Restaurant', 'Boreas Restaurant', 'Boreas Restaurant', 'Boreas Restaurant', 'Restaurant Boreas', 'Restaurante Boreas', 'Restaurante Boreas', 'Boreas 餐館'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/boreas-restaurant.jpg', position: 'center 50%',
    desc: L(
      'A Chongxiao restaurant where big pots of stew simmer by the entrance. It is a full dining room rather than a snack stall; dishes and prices are not confirmed.',
      '入口の近くで大きな鍋が煮込まれている重霄のレストラン。屋台ではなく本格的な食事処で、料理や価格は未確認です。',
      '입구 근처에서 커다란 냄비가 끓고 있는 중샤오의 레스토랑이다. 노점이 아닌 제대로 된 식당이며 메뉴와 가격은 확인되지 않았다.',
      'Ein Restaurant in Chongxiao, in dem große Töpfe mit Eintopf am Eingang köcheln. Es ist ein volles Speiselokal, kein Imbiss; Gerichte und Preise sind nicht bestätigt.',
      'Un restaurant de Chongxiao où de grandes marmites mijotent près de l’entrée. C’est une vraie salle à manger, pas un stand ; plats et prix ne sont pas confirmés.',
      'Un restaurante de Chongxiao donde grandes ollas de guiso hierven junto a la entrada. Es un comedor completo, no un puesto; platos y precios no se confirman.',
      'Um restaurante em Chongxiao com panelas grandes de ensopado borbulhando na entrada. É um salão completo, não uma barraca; pratos e preços não confirmados.',
      '重霄的餐館，門口擺著大鍋燉煮料理；它是正式餐廳而不是小吃攤，菜色與價格未確認。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'jade-essence', name: L('Jade Essence', 'Jade Essence', 'Jade Essence', 'Jade Essence', 'Jade Essence', 'Jade Essence', 'Jade Essence', 'Jade Essence 餐廳'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/jade-essence.jpg', position: 'center 50%',
    desc: L(
      "A dining room in Chongxiao listed among the region's restaurants. Only its name and map presence are recorded; menu, prices and interior details are not published.",
      '重霄のレストラン一覧に名を連ねる食事処。名称と地図上の存在だけが記録され、メニューや価格、店内の詳細は公開されていません。',
      '중샤오의 식당 목록에 이름을 올린 식당이다. 이름과 지도상 위치만 기록되어 있으며 메뉴, 가격, 내부 정보는 공개되지 않았다.',
      'Ein Speiselokal in Chongxiao aus der Restaurantliste der Region. Nur Name und Karteneintrag sind erfasst; Karte, Preise und Innenraum sind nicht veröffentlicht.',
      'Une salle à manger de Chongxiao citée dans la liste des restaurants de la région. Seuls le nom et la présence sur la carte sont notés ; carte, prix et intérieur ne sont pas publiés.',
      'Un comedor de Chongxiao incluido en la lista de restaurantes de la región. Solo se registran nombre y presencia en el mapa; carta, precios e interior no se publican.',
      'Um salão de refeições em Chongxiao listado entre os restaurantes da região. Só nome e presença no mapa são registrados; cardápio, preços e interior não são divulgados.',
      '名列重霄餐館名單的用餐場所；目前只記錄名稱與地圖位置，菜單、價格與店內細節未公開。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'tides-edge', name: L('Tide’s Edge', 'Tide’s Edge', 'Tide’s Edge', 'Tide’s Edge', 'Tide’s Edge', 'Tide’s Edge', 'Tide’s Edge', '潮畔餐廳'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/tides-edge.jpg', position: 'center 50%',
    desc: L(
      'A waterside restaurant whose outdoor tables face the lake and skyline — a natural stop after a Weilan Lake walk. Its menu and prices are not shown.',
      '屋外の席から湖とスカイラインを望める水辺のレストラン。未瀾湖の散策の後に立ち寄りやすい場所ですが、メニューや価格は示されていません。',
      '야외 테이블에서 호수와 스카이라인을 바라볼 수 있는 물가 레스토랑이다. Weilan Lake 산책 뒤 들르기 좋지만 메뉴와 가격은 나오지 않는다.',
      'Ein Restaurant am Wasser, dessen Außentische auf den See und die Skyline blicken – ideal nach einem Spaziergang am Weilan-See. Karte und Preise sind nicht gezeigt.',
      'Un restaurant au bord de l’eau dont les tables extérieures donnent sur le lac et la skyline : une halte naturelle après une promenade au lac Weilan. Carte et prix ne sont pas montrés.',
      'Un restaurante a orillas del agua con mesas exteriores frente al lago y el horizonte: parada natural tras pasear por el lago Weilan. No se muestran carta ni precios.',
      'Um restaurante à beira da água, com mesas externas voltadas para o lago e o skyline: parada natural após um passeio no lago Weilan. Cardápio e preços não são mostrados.',
      '水畔餐廳，戶外座位眺望湖面與天際線，很適合排在未瀾湖散步之後；菜單與價格未公開。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'zhiwei-house', name: L('Zhiwei House', 'Zhiwei House', 'Zhiwei House', 'Zhiwei House', 'Zhiwei House', 'Zhiwei House', 'Zhiwei House', '知味館'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.delta }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/zhiwei-house.jpg', position: 'center 50%',
    desc: L(
      'A restaurant beside Weilan Lake with a balcony dining area overlooking the water. It is listed under both Chongxiao & Lingyun and Weilan Lake; its menu is not published.',
      '未瀾湖のほとりにあり、水辺を見下ろすバルコニー席を備えたレストラン。重霄・凌雲と未瀾湖の両方に掲載されていますが、メニューは未公開です。',
      'Weilan Lake 옆에 있는 레스토랑으로, 물을 내려다보는 발코니 좌석이 있다. Chongxiao & Lingyun과 Weilan Lake 양쪽에 등재되어 있으나 메뉴는 공개되지 않았다.',
      'Ein Restaurant am Weilan-See mit Balkonsitzplätzen über dem Wasser. Es ist sowohl unter Chongxiao & Lingyun als auch unter Weilan-See gelistet; die Karte fehlt.',
      'Un restaurant au bord du lac Weilan, avec une terrasse en balcon sur l’eau. Il est référencé sous Chongxiao & Lingyun et sous le lac Weilan ; sa carte n’est pas publiée.',
      'Un restaurante junto al lago Weilan con terraza en balcón sobre el agua. Aparece tanto en Chongxiao & Lingyun como en el lago Weilan; su carta no se publica.',
      'Um restaurante às margens do lago Weilan, com varanda sobre a água. Está listado em Chongxiao & Lingyun e também no lago Weilan; o cardápio não é divulgado.',
      '未瀾湖畔的餐廳，設有俯瞰湖面的陽台座位；它同時列在重霄與凌雲及未瀾湖之下，菜單未公開。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'ayus-noodle-shop', name: L('Ayu’s Noodle Shop', 'Ayu’s Noodle Shop', 'Ayu’s Noodle Shop', 'Ayu’s Noodle Shop', 'Ayu’s Noodle Shop', 'Ayu’s Noodle Shop', 'Ayu’s Noodle Shop', '阿玉麵館'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/ayus-noodle-shop.jpg', position: 'center 50%',
    desc: L(
      'A small noodle shop in Chongxiao where you eat at the counter or a table inside. The atlas keeps a photo of the shop; dishes and prices are not listed.',
      'カウンターや店内の卓で麺をすする重霄の小さな麺屋。アトラスに店の写真がありますが、メニューや価格は示されていません。',
      '카운터나 매장 안 탁자에서 국수를 먹는 중샤오의 작은 국수집이다. 지도에 가게 사진이 있으나 메뉴와 가격은 나오지 않는다.',
      'Ein kleines Nudellokal in Chongxiao, in dem man am Tresen oder am Tisch isst. Im Atlas steht ein Foto des Ladens; Gerichte und Preise fehlen.',
      'Un petit restaurant de nouilles à Chongxiao, où l’on mange au comptoir ou à table. L’atlas garde une photo de la boutique ; plats et prix ne sont pas listés.',
      'Una pequeña tienda de fideos en Chongxiao donde se come en la barra o en una mesa. El atlas guarda una foto del local; platos y precios no se listan.',
      'Uma pequena loja de macarrão em Chongxiao, onde se come no balcão ou em uma mesa. O atlas guarda uma foto da loja; pratos e preços não são listados.',
      '重霄的小麵館，可以在吧台或店內桌子用餐；地圖集收有店面照片，菜色與價格未列出。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'old-stove-hot-pot', name: L('Old Stove Hot Pot', 'Old Stove Hot Pot', 'Old Stove Hot Pot', 'Old Stove Hot Pot', 'Old Stove Hot Pot', 'Old Stove Hot Pot', 'Old Stove Hot Pot', '老灶火鍋'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/old-stove-hot-pot.jpg', position: 'center 50%',
    desc: L(
      'A hot-pot restaurant in Chongxiao where pots bubble on burners set into the table. The photo marks the spot; menu, broth choices and prices are not confirmed.',
      'テーブルに埋め込んだコンロで鍋が煮える重霄の火鍋店。写真が場所の目印ですが、メニューやスープの種類、価格は未確認です。',
      '테이블에 묻힌 버너 위에서 냄비가 끓는 중샤오의 훠궈 식당이다. 사진이 위치를 알려 주지만 메뉴, 육수 종류, 가격은 확인되지 않았다.',
      'Ein Hotpot-Restaurant in Chongxiao, in dem die Töpfe auf Tischbrennern brodeln. Das Foto zeigt den Ort; Karte, Brühen und Preise sind nicht bestätigt.',
      'Un restaurant de fondue chinoise à Chongxiao, où les marmites mijotent sur des brûleurs intégrés à la table. La photo repère le lieu ; carte, bouillons et prix ne sont pas confirmés.',
      'Un restaurante de olla caliente en Chongxiao, con ollas hirviendo en quemadores integrados en la mesa. La foto ubica el lugar; carta, caldos y precios no se confirman.',
      'Um restaurante de hot pot em Chongxiao, com panelas borbulhando em bocais embutidos na mesa. A foto marca o lugar; cardápio, caldos e preços não são confirmados.',
      '重霄的火鍋店，鍋具嵌在桌面爐上現煮；照片可辨認位置，但菜單、湯底選擇與價格尚未確認。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'zenith', name: L('Zenith Tower', 'Zenith Tower', 'Zenith Tower', 'Zenith Tower', 'Tour Zenith', 'Torre Zenith', 'Torre Zenith', 'Zenith 大樓'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.mingpu }, kind: ui.kindNote, atlas: null,
    img: null, monogram: 'Z',
    desc: L(
      'A contemporary tower rising above Mingpu District — look for it over the glass office blocks. It is a field-note landmark with no atlas photo, so the district page is the better map reference.',
      '明浦区のガラス張りのオフィス群の上に伸びる現代的なタワー。アトラス写真はないフィールドメモのランドマークなので、地図は明浦区ページを参照してください。',
      'Mingpu District의 유리 사무실 블록 위로 솟은 현대적인 타워다. 지도 사진이 없는 현장 메모 랜드마크라 지도는 Mingpu 구역 페이지를 참고하는 편이 좋다.',
      'Ein moderner Turm über Mingpu District – suche ihn über den Glasbürobündeln. Ein Feldnotiz-Wahrzeichen ohne Atlasfoto; die Bezirksseite ist die bessere Kartenreferenz.',
      'Une tour contemporaine dominant Mingpu District, à repérer au-dessus des immeubles de bureaux vitrés. Point de repère en note de terrain sans photo d’atlas ; la page du quartier sert de meilleure référence.',
      'Una torre contemporánea que se eleva sobre Mingpu District: búscala por encima de los bloques de oficinas de cristal. Es un punto de nota de campo sin foto de atlas; la página del distrito sirve mejor de referencia.',
      'Uma torre contemporânea que se ergue sobre Mingpu District: procure acima dos blocos de escritórios de vidro. É um marco de nota de campo sem foto do atlas; a página do distrito serve melhor de referência.',
      '矗立於明浦區玻璃辦公樓群之上的現代高塔；它是沒有地圖集照片的現場筆記地標，地圖定位建議參考明浦區頁面。'
    ),
    related: [{ label: P.mingpu, href: 'locations.html' }, R.map]
  },
  {
    id: 'portview', name: L('Portview Lane', 'Portview Lane', 'Portview Lane', 'Portview Lane', 'Allée Portview', 'Calle Portview', 'Alameda Portview', '港景巷'),
    type: T.Street, area: null, linkedArea: null, kind: ui.kindNote, atlas: null,
    img: 'assets/world/portview-lane.jpg', position: 'center 50%',
    desc: L(
      'A street of restaurants, bars and neon signs in Nova City, featured in the city tours and used as a backdrop for street basketball footage. Individual shops and prices are not listed.',
      'レストラン、バー、ネオンの看板が並ぶ新啓の通り。街のツアーで紹介され、ストリートバスケの映像背景にも使われていますが、個々の店や価格は示されていません。',
      '식당과 바, 네온 간판이 늘어선 Nova City의 거리다. 도시 투어에 소개되고 스트리트 농구 영상의 배경으로도 쓰였지만 개별 상점과 가격은 나오지 않는다.',
      'Eine Straße voller Restaurants, Bars und Neonreklamen in Nova City, gezeigt in den Stadttouren und Kulisse für Streetbasketball-Aufnahmen. Einzelne Läden und Preise fehlen.',
      'Une rue de restaurants, bars et enseignes au néon de Nova City, montrée dans les visites et utilisée comme décor d’images de basket de rue. Boutiques et prix ne sont pas listés.',
      'Una calle de restaurantes, bares y carteles de neón en Nova City, mostrada en los recorridos y usada como fondo de imágenes de baloncesto callejero. No se listan tiendas ni precios concretos.',
      'Uma rua de restaurantes, bares e letreiros de neon em Nova City, mostrada nos tours e usada como cenário em imagens de basquete de rua. Lojas e preços individuais não são listados.',
      '新啟的餐酒街，兩旁滿是餐館、酒吧與霓虹招牌；城市導覽曾介紹這裡，街頭籃球畫面也以此取景，但個別店家與價格未列出。'
    ),
    related: [R.map, streetBasketball]
  },
  {
    id: 'opimax', name: L('OPIMAX Cinema', 'OPIMAX Cinema', 'OPIMAX Cinema', 'OPIMAX Cinema', 'Cinéma OPIMAX', 'Cine OPIMAX', 'Cinema OPIMAX', 'OPIMAX 影城'),
    type: T.Venue, area: null, linkedArea: null, kind: ui.kindNote, atlas: ui.kindDemo,
    img: null, monogram: 'O',
    desc: L(
      'A cinema venue marked with a demo-map pin, so it is easiest to find from the in-game map. Films on show, showtimes and ticket prices are not listed.',
      '体験版マップのピンで示される映画館。ゲーム内マップから探すのが確実で、上映作品・回数・料金は示されていません。',
      '체험판 지도 핀으로 표시되는 영화관이다. 인게임 지도에서 찾는 것이 가장 쉽고, 상영작과 시간, 요금은 나오지 않는다.',
      'Ein Kinostandort mit Demo-Kartenmarkierung; am leichtesten findest du es über die Ingame-Karte. Filme, Zeiten und Preise sind nicht genannt.',
      'Un cinéma marqué par un repère de la carte de démo : le plus simple est de le retrouver sur la carte en jeu. Films, séances et tarifs ne sont pas listés.',
      'Una sala de cine marcada con un pin del mapa de demo, fácil de localizar desde el mapa del juego. No se listan películas, horarios ni entradas.',
      'Um cinema marcado com pino do mapa da demo, mais fácil de achar pelo mapa do jogo. Filmes em cartaz, horários e ingressos não são listados.',
      '以試玩地圖標記標出的電影院，直接從遊戲內地圖尋找最方便；上映片單、場次與票價均未列出。'
    ),
    related: [R.map, R.activities]
  },
  {
    id: 'boutique', name: L('Clothing shop', '衣料品店', '의류점', 'Bekleidungsladen', 'Boutique de vêtements', 'Tienda de ropa', 'Loja de roupas', '服飾店'),
    type: T.Store, area: null, linkedArea: null, kind: ui.kindNote, atlas: ui.kindDemo,
    img: 'assets/world/clothing-shop.jpg', position: 'center 50%',
    desc: L(
      'A clothing boutique marked by a demo-map pin. It is the clearest place to check outfits in preview footage; stock, brands and prices are not confirmed.',
      '体験版マップのピンで示される服飾店。体験版映像で衣装を確認できる最も分かりやすい場所ですが、在庫やブランド、価格は未確認です。',
      '체험판 지도 핀으로 표시되는 의류 매장이다. 체험 영상에서 의상을 확인하기 가장 쉬운 장소지만 재고, 브랜드, 가격은 확인되지 않았다.',
      'Eine Bekleidungsboutique mit Demo-Kartenmarkierung. Sie ist der klarste Ort für Outfits im Vorschaumaterial; Bestand, Marken und Preise sind nicht bestätigt.',
      'Une boutique de vêtements marquée par un repère de démo. C’est l’endroit le plus clair pour voir des tenues dans l’aperçu ; stocks, marques et prix ne sont pas confirmés.',
      'Una boutique de ropa marcada con un pin del mapa de demo. Es el sitio más claro para ver atuendos en la vista previa; existencias, marcas y precios no se confirman.',
      'Uma boutique de roupas marcada com pino do mapa da demo. É o lugar mais claro para ver trajes na prévia; estoque, marcas e preços não são confirmados.',
      '以試玩地圖標記標出的服飾店，是試玩畫面中最容易查看服裝的地方；商品庫存、品牌與價格未確認。'
    ),
    related: [R.map, R.items]
  },
  {
    id: 'ivory-cove', name: L('Ivory Cove station', 'Ivory Cove 駅', 'Ivory Cove 역', 'Bahnhof Ivory Cove', 'Station Ivory Cove', 'Estación Ivory Cove', 'Estação Ivory Cove', '象牙灣站'),
    type: T.Transit, area: null, linkedArea: null, kind: ui.kindNote, atlas: null,
    img: 'assets/world/ivory-cove-station.jpg', position: 'center 55%',
    desc: L(
      'A transit station in Nova City and a handy reference point for the Bayshore Line. Routes, fares and timetables have not been published.',
      '新啓の交通駅で、Bayshore Lineの目安になる場所。路線、運賃、時刻表は公開されていません。',
      'Nova City의 교통역이며 Bayshore Line을 찾을 때 기준점이 된다. 노선, 요금, 시간표는 공개되지 않았다.',
      'Eine Verkehrsstation in Nova City und guter Anhaltspunkt für die Bayshore Line. Linien, Tarife und Fahrpläne sind nicht veröffentlicht.',
      'Une station de transport de Nova City, repère pratique pour la Bayshore Line. Lignes, tarifs et horaires ne sont pas publiés.',
      'Una estación de transporte de Nova City y referencia práctica para la Bayshore Line. Rutas, tarifas y horarios no se han publicado.',
      'Uma estação de transporte em Nova City e boa referência para a Bayshore Line. Linhas, tarifas e horários não foram divulgados.',
      '新啟的交通車站，也是尋找灣岸線的方便參照點；路線、票價與時刻表未公開。'
    ),
    related: [R.vehicles, R.map]
  },
  {
    id: 'bayshore', name: L('Bayshore Line', 'Bayshore Line', 'Bayshore Line', 'Bayshore Line', 'Ligne Bayshore', 'Línea Bayshore', 'Linha Bayshore', '灣岸線'),
    type: T.Transit, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindNote, atlas: null,
    img: 'assets/world/bayshore-line.jpg', position: 'center 50%',
    desc: L(
      "The coastal transit line running along Nova City's shore. Vehicles and the interactive map are the best places to see how movement works; fares and schedules are not listed.",
      '新啓の海岸沿いを走る交通路線。移動の仕組みは車両ページとインタラクティブマップで確認するのがよく、運賃やダイヤは示されていません。',
      'Nova City 해안을 따라 이어지는 교통 노선이다. 이동 방식은 차량 페이지와 인터랙티브 지도에서 보는 것이 좋고 요금과 시간표는 나오지 않는다.',
      'Die Küstenverkehrslinie entlang der Uferlinie von Nova City. Fahrzeuge und interaktive Karte zeigen am besten, wie Fortbewegung funktioniert; Tarife und Fahrpläne fehlen.',
      'La ligne de transport côtière qui longe le littoral de Nova City. Véhicules et carte interactive montrent le mieux les déplacements ; tarifs et horaires ne sont pas listés.',
      'La línea de transporte costera que recorre el litoral de Nova City. Vehículos y el mapa interactivo muestran mejor el desplazamiento; tarifas y horarios no se listan.',
      'A linha de transporte costeira que segue a orla de Nova City. Veículos e o mapa interativo mostram melhor o deslocamento; tarifas e horários não são listados.',
      '沿著新啟海岸線行駛的交通路線；移動方式建議參考載具頁面與互動地圖，票價與時刻表未列出。'
    ),
    related: [R.vehicles, R.novaCity]
  },
  {
    id: 'fight-club', name: L('Veluxity fight clubs', 'Veluxity 格闘クラブ', 'Veluxity 격투 클럽', 'Veluxity Fight Clubs', 'Clubs de combat de Veluxity', 'Clubes de lucha de Veluxity', 'Clubes de luta de Veluxity', '夕速區格鬥俱樂部'),
    type: T.Venue, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.veluxity }, kind: ui.kindNote, atlas: null,
    img: 'assets/world/fight-clubs.jpg', position: 'center 50%',
    desc: L(
      'The fight clubs of Veluxity Zone, where rings and caged bouts draw a crowd. The venue doubles as combat footage; match rules, betting and rewards are not confirmed.',
      'リングや金網の試合に観客が集まるVeluxity Zoneの格闘クラブ。戦闘映像の舞台でもありますが、試合規則や賭け、報酬は未確認です。',
      '링과 철망 경기가 관중을 모으는 Veluxity Zone의 격투 클럽이다. 전투 영상의 무대이기도 하지만 경기 규칙, 베팅, 보상은 확인되지 않았다.',
      'Die Fight Clubs von Veluxity Zone, wo Ringe und Käfigkämpfe Publikum anziehen. Der Ort dient auch als Kampfaufnahme; Regeln, Wetten und Belohnungen sind nicht bestätigt.',
      'Les clubs de combat de Veluxity Zone, où ring et cages attirent du monde. Le lieu sert aussi de séquence de combat ; règles, paris et récompenses ne sont pas confirmés.',
      'Los clubes de lucha de Veluxity Zone, donde los rings y las jaulas atraen público. El lugar también sirve de escenario de combate; reglas, apuestas y recompensas no se confirman.',
      'Os clubes de luta de Veluxity Zone, onde ringues e jaulas atraem público. O local também serve de cena de combate; regras, apostas e recompensas não são confirmados.',
      '夕速區的格鬥俱樂部，擂臺與鐵籠比賽總能吸引觀眾；這裡也是戰鬥畫面的舞台，但比賽規則、下注與獎勵尚未確認。'
    ),
    related: [{ label: P.veluxity, href: 'locations.html' }, R.combat]
  }
];