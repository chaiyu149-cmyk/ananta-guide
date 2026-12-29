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
    id: 'weilan', name: L('Weilan Lake', '未瀾湖', 'Weilan Lake', 'Weilan-See', 'lac Weilan', 'lago Weilan', 'Lago Weilan', '未瀾湖'), type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindFull, atlas: ui.kindPhoto,
    img: 'assets/world/weilan-lake.jpg', position: 'center 50%',
    desc: L(
      'A lakeside leisure spot in Lingyun with willow-lined banks, painted boats and a lakeshore promenade. Walk, cycle or take a boat to enjoy a rare slow moment between the water and the breeze.',
      '凌雲の湖畔レジャースポット。柳並木の岸辺、画舫（観光船）、湖沿いの遊歩道が続き、散策やサイクリング、舟遊びをしながら湖とそよ風の中で久しぶりのゆとりを楽しめる。',
      '링윈의 호숫가 휴양 명소로 버들 나무가 늘어선 둑, 유람선과 호숫가 산책로가 있다. 산책이나 자전거, 뱃놀이를 하며 호수와 미풍 사이에서 도시에서 드문 여유를 즐길 수 있다.',
      'Ein Erholungsort am See in Lingyun mit Weidenufer, Ausflugsbooten und Uferpromenade. Beim Spazieren, Radfahren oder Bootfahren findet man zwischen Wasser und Brise eine seltene ruhige Auszeit.',
      'Un lieu de détente au bord du lac à Lingyun : rives bordées de saules, bateaux et promenade lacustre. À pied, à vélo ou en barque, on profite d’une parenthèse rare entre l’eau et la brise.',
      'Un lugar de ocio junto al lago en Lingyun, con orillas de sauces, barcos y un paseo lacustre. Caminando, en bicicleta o en barca se disfruta de un raro momento de calma entre el agua y la brisa.',
      'Um ponto de lazer à beira do lago em Lingyun, com margens de salgueiros, barcos e uma orla para caminhar. A pé, de bicicleta ou de barco, dá para aproveitar um raro momento de calma entre a água e a brisa.',
      '凌雲的湖畔休閒勝地，柳岸、畫舫與沿湖步道相伴。無論漫步、騎行還是泛舟，都能在湖光與微風之間，找到城市裡難得的悠閒。'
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
    id: 'bachong', name: L('Bachong Pagoda', '八崇塔', '바총탑', 'Bachong-Pagode', 'pagode de Bachong', 'pagoda de Bachong', 'pagode Bachong', '八崇塔'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.weilan }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/bachong-pagoda.jpg', position: 'center 45%',
    desc: L(
      'An ancient pagoda standing beside Weilan Lake, its silhouette mirrored in the water. At dusk the setting sun gilds the tower, making this landmark feel even more serene and dignified. Locals like to say a secret is buried here.',
      '未瀾湖のほとりにそびえる古塔で、湖面に塔の影が映る。夕暮れ時には夕日が塔身を金色に染め、古跡はいっそう静かで重厚な趣を帯びる。この下に秘密が眠るという市民の噂も絶えない。',
      '웨이란호 변에 서 있는 고탑으로, 탑 그림자가 호수에 비친다. 해 질 녘 노을이 탑을 금빛으로 물들여 이 유적은 더욱 고요하고 묵직하게 느껴진다. 이곳에 비밀이 묻혀 있다는 시민들의 이야기도 전해진다.',
      'Eine alte Pagode direkt am Weilan-See, deren Schatten sich im Wasser spiegelt. Im Abendlicht vergoldet die untergehende Sonne den Turm und lässt das Denkmal noch ruhiger und würdevoller wirken. Man munkelt, hier liege ein Geheimnis begraben.',
      'Une pagode ancienne au bord du lac Weilan, dont l’ombre se reflète dans l’eau. Au crépuscule, le soleil couchant dore la tour et rend ce monument encore plus paisible et imposant. Les habitants racontent qu’un secret repose ici.',
      'Una pagoda antigua junto al lago Weilan, con su silueta reflejada en el agua. Al anochecer, el sol poniente dora la torre y acentúa la serenidad y solemnidad del monumento. Los vecinos dicen que aquí se guarda un secreto.',
      'Uma pagode antiga às margens do lago Weilan, com a silhueta refletida na água. Ao anoitecer, o sol poente doura a torre e torna o monumento ainda mais sereno e imponente. Os moradores dizem que ali se esconde um segredo.',
      '矗立於未瀾湖畔的古塔，塔影與湖光相映。黃昏時，夕照為塔身鍍上一層金色，讓這處古蹟更顯寧靜與厚重。總有市民傳言，這裡壓著秘密。'
    ),
    related: [R.map, { label: P.weilan, href: 'locations.html' }, R.combat]
  },
  {
    id: 'diurnal-port', name: L('Buye Port', '不夜港', '부예항', 'Buye-Hafen', 'port de Buye', 'puerto de Buye', 'Porto Buye', '不夜港'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/diurnal-port.jpg', position: 'center 50%',
    desc: L(
      'A commercial and leisure landmark on Lingyun’s riverside, where busy streets meet the waterfront view. After dark, lights shimmer on both banks; a walk in the river breeze shows the city’s lively, never-sleeping side.',
      '凌雲の川沿いにある商業・レジャーのランドマーク。賑やかな街並みとリバーフロントの景色が調和する。夜になると両岸の灯りが川面に輝き、川風の中を歩けば、この街の早く寝ない活力を感じられる。',
      '링윈 강변의 상업·레저 랜드마크로 번화한 거리와 강변 풍경이 어우러진다. 밤이 내리면 양안의 불빛이 흐드러지고 강바람을 맞으며 걸으면 이 도시가 일찍 잠들지 않는 활력을 느낄 수 있다.',
      'Ein Einkaufs- und Freizeit-Hotspot am Fluss in Lingyun, wo lebhafte Straßen auf den Flussblick treffen. Nach Einbruch der Dunkelheit leuchten beide Ufer; beim Spaziergang im Flusswind spürt man die Energie einer Stadt, die nicht früh schlafen geht.',
      'Un repère commerçant et de loisirs au bord du fleuve à Lingyun, où l’animation des rues côtoie le panorama fluvial. À la nuit tombée, les deux rives s’illuminent et une promenade dans la brise fluviale fait sentir l’énergie d’une ville qui ne dort jamais vraiment.',
      'Un referente comercial y de ocio junto al río en Lingyun, donde las calles animadas conviven con las vistas fluviales. Al caer la noche, ambas orillas se llenan de luces; pasear junto a la brisa del río deja sentir la vitalidad de una ciudad que nunca se acuesta temprano.',
      'Um marco comercial e de lazer à beira do rio em Lingyun, onde ruas movimentadas encontram a vista fluvial. Quando anoitece, as duas margens se iluminam; caminhar na brisa do rio revela a energia de uma cidade que nunca dorme cedo.',
      '凌雲沿江的商業休閒地標，繁華街景與濱江風光相映。夜幕降臨後，兩岸燈火流光溢彩，迎著江風漫步，便能感受這座城市不肯早睡的活力。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'n-8', name: L('N.8', 'N.8', 'N.8', 'N.8', 'N.8', 'N.8', 'N.8', 'N.8'),
    type: T.Store, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/n8-mall.jpg', position: 'center 50%',
    desc: L(
      'A popular shopping center in Lingyun packed with trend shops, designer toys and pop-up events. Whether shopping, browsing or meeting friends, it shows the city’s youthful, lively side.',
      '凌雲の人気ショッピングセンター。流行のショップ、アートトイ、期間限定のポップアップイベントが集まる。買い物や散策、友達との待ち合わせにもぴったりで、街の若く賑やかな一面を感じられる。',
      '링윈의 인기 쇼핑 센터로 트렌디한 상점, 아트 토이, 오프라인 팝업 행사가 모여 있다. 쇼핑이나 구경, 친구와의 약속에도 좋으며 도시의 젊고 활기찬 면모를 느낄 수 있다.',
      'Ein beliebtes Einkaufszentrum in Lingyun mit Trendläden, Designer-Spielzeug und Pop-up-Aktionen. Ob Shoppen, Bummeln oder Treffen mit Freunden – hier zeigt sich die junge, lebhafte Seite der Stadt.',
      'Un centre commercial populaire de Lingyun réunissant boutiques tendance, jouets de collection et événements éphémères. Pour faire des achats, flâner ou retrouver des amis, on y sent le côté jeune et animé de la ville.',
      'Un centro comercial popular en Lingyun con tiendas de moda, juguetes de diseño y eventos pop-up. De compras, de paseo o con amigos, aquí se percibe el lado joven y animado de la ciudad.',
      'Um shopping popular em Lingyun, com lojas descoladas, brinquedos de coleção e ações pop-up. Para comprar, passear ou encontrar amigos, é onde se sente o lado jovem e agitado da cidade.',
      '凌雲的人氣購物中心，匯集潮流店舖、潮玩商品與線下快閃活動。購物、閒逛或與朋友相約，都能在這裡感受到城市年輕而熱鬧的一面。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'tabletop-game-corner', name: L('Board & Card Corner', '棋牌コーナー', '기패 코너', 'Brett- und Kartenecke', 'coin jeux de société et de cartes', 'rincón de ajedrez y cartas', 'Cantinho de xadrez e cartas', '棋牌角'),
    type: T.Leisure, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/tabletop-game-corner.jpg', position: 'center 50%',
    desc: L(
      'A casual corner for gomoku, Chinese chess and mahjong. Gather a couple of friends around a table and a friendly match begins.',
      '五目並べ、中国将棋、麻雀が楽しめる気軽な一角。友人と二、三人で卓を囲めば、すぐに熱い勝負が始まる。',
      '오목, 중국 장기, 마작을 즐길 수 있는 캐주얼한 코너. 친구 두세 명이 둘러앉으면 곧바로 한판 승부가 시작된다.',
      'Eine lockere Ecke für Gomoku, chinesisches Schach und Mahjong. Setzen sich zwei oder drei Freunde an einen Tisch, beginnt gleich ein kleiner Wettkampf.',
      'Un coin décontracté pour jouer au gomoku, aux échecs chinois et au mahjong. Deux ou trois amis autour d’une table suffisent à lancer une partie.',
      'Un rincón informal para jugar al gomoku, al ajedrez chino y al mahjong. Con un par de amigos alrededor de la mesa, empieza enseguida una partida.',
      'Um cantinho descontraído para gomoku, xadrez chinês e mahjong. Basta reunir dois ou três amigos em volta da mesa para começar uma disputa.',
      '匯聚五子棋、象棋與麻將的休閒角落，三兩好友圍桌對坐，便能開啟一場較量。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'red-panda-workshop', name: L('Red Panda Workshop Toy Shop', 'レッドパンダ工房おもちゃ店', '레드판다 공방 장난감 가게', 'Red Panda Workshop Spielzeugladen', 'boutique de jouets Red Panda Workshop', 'tienda de juguetes Red Panda Workshop', 'loja de brinquedos Red Panda Workshop', '小熊貓工坊玩具店'),
    type: T.Store, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/red-panda-toy-shop.jpg', position: 'center 50%',
    desc: L(
      'A toy shop known for its red panda mascot. Behind its playful name are always unexpected finds — drop by and see what surprise “the red panda’s pocket” holds this time.',
      'レッサーパンダを看板とする特色あるおもちゃ屋。童話のような名前の奥には、思いがけない商品がいつも隠れている。店に立ち寄り、「レッサーパンダのポケット」に今回はどんな驚きが入っているか見てみよう。',
      '레서판다를 간판으로 내세운 장난감 가게. 동심 가득한 이름 아래에는 늘 예상치 못한 물건이 숨어 있다. 매장에 들어가 이번에는 ‘레서판다의 주머니’에 어떤 깜짝 상품이 들어왔는지 살펴보자.',
      'Ein Spielzeugladen mit dem Roten Panda als Markenzeichen. Hinter dem kindlichen Namen verbergen sich immer wieder unerwartete Fundstücke – schau vorbei und entdecke, welche Überraschung diesmal in der „Tasche des Roten Pandas“ steckt.',
      'Une boutique de jouets reconnaissable à son petit panda roux. Sous ce nom enfantin se cachent toujours des trouvailles inattendues : entrez voir ce que réserve cette fois « la poche du petit panda ».',
      'Una tienda de juguetes con un panda rojo como mascota. Bajo ese nombre infantil siempre se esconden hallazgos inesperados: entra a ver qué sorpresa trae esta vez «el bolsillo del panda rojo».',
      'Uma loja de brinquedos com um panda-vermelho como mascote. Por trás do nome infantil sempre há achados inesperados: entre para ver qual surpresa o “bolso do panda-vermelho” guarda desta vez.',
      '以小熊貓為招牌的特色玩具店，童趣的名字下總藏著意想不到的貨品。走進店裡，看看「小熊貓的口袋」這次又裝了什麼驚喜。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'smart-salon', name: L('Smart Salon', 'スマートサロン', '스마트 살롱', 'Smart Salon', 'salon Smart', 'salón Smart', 'Salão Smart', '斯瑪特髮廊'),
    type: T.Service, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/smart-salon.jpg', position: 'center 30%',
    desc: L(
      'An old-style barbershop that has served the neighborhood for years in Yanli Lane. Its spinning pole and familiar haircuts feel reassuring, and with no membership cards or upselling, the owner only wants to give you a fresh new look.',
      '煙里巷で長年街の人々に寄り添うレトロな床屋。入口の回転灯と慣れ親しんだ職人技に、どこか温かみがある。カード勧誘も押し売りもなく、店主はただあなたを「新しい姿」にしたいだけだ。',
      '옌리 골목에서 오랫동안 동네 사람들과 함께해 온 옛날식 이발소. 입구의 회전등과 익숙한 손길이 정겹다. 회원권도, 판매 권유도 없이 주인은 오직 당신에게 ‘새로운 모습’을 선물하고 싶어 한다.',
      'Ein altmodischer Friseursalon, der die Nachbarschaft in der Yanli-Gasse seit Jahren begleitet. Die Drehsäule am Eingang und das vertraute Handwerk wirken heimelig; ohne Kundenkarten oder Verkaufsdruck möchte der Besitzer nur für einen frischen Look sorgen.',
      'Un salon de coiffure à l’ancienne qui accompagne les habitants de la ruelle Yanli depuis des années. Sa enseigne rotative et son savoir-faire familier rassurent ; sans carte de fidélité ni vente forcée, le patron veut simplement vous offrir une « nouvelle apparence ».',
      'Una peluquería de barrio de toda la vida en el callejón Yanli. Su poste giratorio y su oficio conocido transmiten cercanía; sin tarjetas ni ventas insistentes, el dueño solo quiere darte “un nuevo aspecto”.',
      'Um salão de bairro à moda antiga que atende os moradores do Beco Yanli há anos. O poste giratório e o corte de sempre trazem aconchego; sem cartela de fidelidade nem insistência, o dono só quer dar um “novo visual”.',
      '煙里巷裡陪伴街坊多年的老式髮廊，門口的轉燈與熟悉的理髮手藝總是讓人倍感親切。沒有辦卡，也沒有推銷，這家店的老闆只想給你換上「嶄新的面貌」。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'riptide-hotel', name: L('Lanyue Hotel', '瀾悦ホテル', '란웨 호텔', 'Lanyue-Hotel', 'hôtel Lanyue', 'hotel Lanyue', 'Hotel Lanyue', '瀾悅酒店'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/riptide-hotel.jpg', position: 'center 50%',
    desc: L(
      'A hotel landmark famous for its striking “big golden sphere” design, whose silhouette is unforgettable at a glance. It is both a place to rest on a journey and one of the city’s most recognizable sights.',
      '鮮やかな「大きな金の球」の造形が特徴のホテルランドマーク。一度見たら忘れられない建築の輪郭は、旅の休憩所でありながら街の風景を代表する存在でもある。',
      '눈에 띄는 ‘커다란 금빛 구체’ 디자인으로 유명한 호텔 랜드마크다. 한눈에 잊히지 않는 건축 실루엣은 여행 중 쉬어 가는 곳이자 도시 풍경에서 존재감이 뚜렷한 장면이다.',
      'Ein Hotel-Wahrzeichen mit auffälliger „großer goldener Kugel“. Die einprägsame Silhouette bleibt sofort im Gedächtnis – zugleich Rastplatz auf Reisen und markantes Motiv der Stadtsilhouette.',
      'Un hôtel emblématique reconnaissable à sa spectaculaire « grande sphère dorée ». Son architecture marque les esprits : c’est à la fois une halte pour les voyageurs et un repère distinctif du paysage urbain.',
      'Un hotel emblemático por su llamativo diseño de “gran esfera dorada”. Su silueta única se recuerda al instante: es tanto un lugar de descanso en el viaje como uno de los rasgos más reconocibles de la ciudad.',
      'Um hotel emblemático pelo desenho inconfundível de ‘grande esfera dourada’. A silhueta marcante fica na memória: é parada para descansar em viagem e um dos traços mais reconhecíveis da cidade.',
      '以醒目的「大金球」造型為特色的酒店地標，獨特的建築輪廓讓人一眼難忘。既是旅途中停駐休憩的地方，也是城市風景中頗具辨識度的一筆。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'wutong-building', name: L('Wutong Mansion', '梧桐公館', '우통 맨션', 'Wutong-Residenz', 'résidence Wutong', 'residencia Wutong', 'Residência Wutong', '梧桐公館'),
    type: T.Landmark, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/wutong-building.jpg', position: 'center 50%',
    desc: L(
      'A residential apartment complex carrying everyday neighborhood life. People coming and going, chats at the entrance and students heading home after school fill the place with warmth.',
      '住民の日常生活を支える集合住宅。行き交う住人、入口での立ち話、下校して帰ってくる学生たちが、ここに生活の温もりを生んでいる。',
      '주민들의 일상을 담아내는 주거용 아파트다. 드나드는 주민들, 입구에서 나누는 잡담, 하교하는 학생들이 어우러져 생활의 온기가 가득하다.',
      'Eine Wohnanlage, in der sich der Alltag der Bewohner abspielt. Kommende und gehende Nachbarn, Plaudereien am Eingang und heimkehrende Schüler erfüllen den Ort mit Leben.',
      'Une résidence où se déroule le quotidien des habitants. Allées et venues, causeries devant l’entrée et élèves rentrant de l’école remplissent les lieux de vie.',
      'Una residencia de apartamentos que reúne la vida cotidiana de sus vecinos. El ir y venir de residentes, las charlas en la entrada y los estudiantes que vuelven de clase llenan el lugar de vida.',
      'Um conjunto residencial que abriga o cotidiano dos moradores. O vai e vem dos vizinhos, as conversas na entrada e os estudantes voltando da escola enchem o lugar de vida.',
      '承載居民日常生活的住宅公寓，來往的住戶、門口的閒聊與放學歸來的學生，讓這裡充滿生活氣息。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'melodic', name: L('Melodic', '悦声', '멜로딕', 'Melodic', 'Melodic', 'Melodic', 'Melodic', '悅聲'),
    type: T.Leisure, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/melodic.jpg', position: 'center 50%',
    desc: L(
      'A KTV made for gathering with friends and singing your heart out. Familiar tunes and a microphone passed around turn a meetup into a lively night — step into a room, pick a song and take the stage for yourself.',
      '友人との集まりや歌い込みにぴったりのKTV。おなじみのメロディと回し渡すマイクが、集まりににぎやかさを添える。個室に入り、好きな曲を選んで、今夜は自分にステージを譲ろう。',
      '친구들과 어울려 마음껏 노래 부르기 좋은 KTV. 익숙한 멜로디와 돌아가는 마이크가 모임을 더욱 떠들썩하게 만든다. 방에 들어가 좋아하는 곡을 골라 오늘 밤의 무대는 자신에게 양보하자.',
      'Ein KTV für Treffen mit Freunden und ausgelassenes Singen. Bekannte Melodien und ein weitergegebenes Mikrofon machen jedes Treffen lebendig – Raum betreten, Lieblingslied wählen und die Bühne heute Abend selbst übernehmen.',
      'Un KTV idéal pour se retrouver entre amis et chanter à tue-tête. Mélodies familières et micro qui passe de main en main réchauffent la soirée : entrez dans une salle, choisissez une chanson et prenez la scène pour vous.',
      'Un KTV pensado para reunirse con amigos y cantar a gusto. Melodías conocidas y un micrófono que pasa de mano en mano animan la quedada: entra en una sala, elige una canción y queda la noche para ti.',
      'Um KTV perfeito para reunir os amigos e cantar à vontade. Melodias conhecidas e o microfone passando de mão em mão deixam o encontro mais animado: entre na sala, escolha uma música e assuma o palco hoje.',
      '適合朋友相聚、盡情歡唱的 KTV，熟悉的旋律與輪流傳遞的話筒，讓聚會多了幾分熱鬧。走進包廂，點一首喜歡的歌，今晚就把舞台留給自己。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'tea-time', name: L('Yuhu Tea', '与湖', '위후', 'Yuhu-Tee', 'thé Yuhu', 'té Yuhu', 'chá Yuhu', '與湖'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/tea-time.jpg', position: 'center 50%',
    desc: L(
      'A tea shop known for pairing fine tea with toppings, so even one cup can taste different every time. Pause while shopping and leave a little moment of leisure to a cup of tea “shared with the lake”.',
      '良い茶葉とトッピングの組み合わせが特徴のティーショップ。一杯の茶でもさまざまな味わいが楽しめる。買い物の途中で少し立ち止まり、ひと時の余裕を「湖と共に」味わう一杯に預けよう。',
      '좋은 찻잎과 토핑 배합이 특징인 차 전문점이다. 한 잔의 차로도 저마다 다른 맛을 낼 수 있다. 쇼핑 도중 잠시 멈춰 호수와 함께하는 한 잔의 차에 여유를 맡겨 보자.',
      'Ein Teeladen, bekannt für die Kombination aus gutem Tee und Toppings, sodass selbst eine Tasse jedes Mal anders schmeckt. Unterbrich deinen Einkaufsbummel und schenk einen Moment Muße einer Tasse Tee „gemeinsam mit dem See“.',
      'Une maison de thé réputée pour l’accord entre bon thé et garnitures : une seule tasse peut offrir mille saveurs. Faites une pause pendant vos achats et offrez un instant de calme à un thé « savouré avec le lac ».',
      'Una casa de té conocida por combinar buen té con toppings, de modo que cada taza sabe distinta. Haz una pausa mientras paseas y regálale un rato de calma a una taza de té “compartida con el lago”.',
      'Uma casa de chá conhecida por combinar bom chá com coberturas, tanto que uma única xícara revela sabores diferentes. Pare durante as compras e reserve um instante de descanso para um chá “compartilhado com o lago”.',
      '以好茶與配料搭配為特色的茶飲店，一杯茶也能喝出不同的滋味。逛街途中停一停，把片刻閒暇留給一杯「與你共湖」的好茶。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'fuli-milk-tea', name: L('Fuli Milk Tea', '福鯉ミルクティー', '푸리 밀크티', 'Fuli-Milchtee', 'thé au lait Fuli', 'té con leche Fuli', 'chá com leite Fuli', '福鯉奶茶'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/fuli-milk-tea.jpg', position: 'center 50%',
    desc: L(
      'A popular milk tea shop themed around koi and good luck. A sweet cup satisfies your craving and brings a little extra luck.',
      '錦鯉と幸運をテーマにした人気のミルクティー店。甘い一杯はのどを癒すだけでなく、ちょっとした縁起担ぎにもなる。',
      '잉어와 행운을 테마로 한 인기 밀크티 가게다. 달콤한 한 잔은 입맛을 돋우면서 좋은 기운도 불러온다.',
      'Ein beliebter Milchtee-Laden rund um Koi und Glück. Eine süße Tasse stillt den Genusshunger und soll zugleich ein bisschen Glück bringen.',
      'Une boutique de thé au lait populaire autour des koïs et de la chance. Une tasse sucrée satisfait l’envie et porte bonheur.',
      'Una tienda de té con leche popular inspirada en las carpas koi y la buena suerte. Una taza dulce quita el antojo y también atrae buena fortuna.',
      'Uma loja de chá com leite popular inspirada em carpas koi e boa sorte. Uma xícara doce mata a vontade e ainda traz um pouco de sorte.',
      '以錦鯉與好運為主題的人氣奶茶店，甜甜的一杯，既解饞，也討個好彩頭。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'serene-cloud', name: L('Yunmengji', '雲夢記', '윈멍지', 'Yunmengji', 'Yunmengji', 'Yunmengji', 'Yunmengji', '雲夢記'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/serene-cloud.jpg', position: 'center 50%',
    desc: L(
      'A restaurant specializing in home-style cooking and Lingyun flavors, serving familiar tastes at the table. In every meal and bowl of rice, you taste something warm and comforting.',
      '家庭料理と凌雲の味を中心に据えたレストラン。慣れ親しんだ味を食卓へ届け、一食一飯の間に親しみやすく口当たりのよい日々の滋味を味わわせてくれる。',
      '가정식과 링윈의 풍미를 주력으로 하는 식당으로 익숙한 맛을 식탁에 올린다. 한 끼 한 끼 사이에서 정겹고 순한 생활의 맛을 느낄 수 있다.',
      'Ein Restaurant für Hausmannskost und Lingyun-Aromen, das vertraute Geschmäcker auf den Tisch bringt. Zwischen Mahlzeit und Reisschüssel schmeckt man herzliche, angenehme Alltagsfreude.',
      'Un restaurant centré sur la cuisine familiale et les saveurs de Lingyun, qui met des goûts familiers sur la table. Dans chaque repas, on retrouve une saveur chaleureuse et rassurante du quotidien.',
      'Un restaurante especializado en cocina casera y sabores de Lingyun que lleva los gustos familiares a la mesa. Entre bocado y bocado se percibe el sabor cercano y reconfortante de la vida diaria.',
      'Um restaurante especializado em comida caseira e sabores de Lingyun, que leva gostos familiares à mesa. Entre uma refeição e outra, sente-se o sabor acolhedor e gostoso da vida cotidiana.',
      '主打家常菜與凌雲風味的餐廳，把熟悉的味道端上餐桌。在一餐一飯之間，讓人嘗到親切、順口的生活滋味。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'gather-inn', name: L('Dulai Restaurant', '都来飯店', '두라이 반점', 'Dulai-Restaurant', 'restaurant Dulai', 'restaurante Dulai', 'Restaurante Dulai', '都來飯店'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/gather-inn.jpg', position: 'center 50%',
    desc: L(
      'A small neighborhood eatery in Yanli Lane much loved by locals. Hot, comforting home-style dishes are its friendliest signature.',
      '煙里巷で街の人々に愛される小さな食堂。温かくて口当たりのよい家庭料理こそが、この店のいちばん親しみやすい看板だ。',
      '옌리 골목에서 동네 사람들의 사랑을 받는 작은 식당이다. 따뜻하고 순한 가정식이 이곳의 가장 친근한 간판이다.',
      'Ein kleines Lokal in der Yanli-Gasse, das die Nachbarschaft liebt. Warme, bekömmliche Hausmannskost ist seine freundlichste Visitenkarte.',
      'Un petit restaurant de quartier de la ruelle Yanli, très apprécié des habitants. Une cuisine familiale chaude et réconfortante est sa signature la plus accueillante.',
      'Un pequeño restaurante de barrio en el callejón Yanli, muy querido por los vecinos. La comida casera caliente y reconfortante es su seña más cercana.',
      'Um pequeno restaurante de bairro no Beco Yanli, muito querido pelos moradores. A comida caseira quentinha e agradável é a sua assinatura mais acolhedora.',
      '煙里巷裡深受街坊喜愛的小飯館，熱乎順口的家常菜，是它最親切的招牌。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'boreas-restaurant', name: L('Beifeng Restaurant', '北風飯荘', '베이펑 식당', 'Beifeng-Restaurant', 'restaurant Beifeng', 'restaurante Beifeng', 'Restaurante Beifeng', '北風飯莊'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/boreas-restaurant.jpg', position: 'center 50%',
    desc: L(
      'A restaurant that welcomes guests with big-pot stews and generous bowls in a hearty northern style. Steaming home-style dishes are all about substance and satisfaction.',
      '大きな鍋の煮込みとたっぷり盛ったどんぶりで、豪快な北のスタイルでもてなす食堂。湯気の立つ家庭料理は、実のある満足感を大切にしている。',
      '큰 솥에 끓인 요리와 푸짐한 그릇으로 호탕한 북방 스타일로 손님을 맞는다. 김이 나는 가정식은 실속과 만족을 중시한다.',
      'Ein Restaurant, das Gäste mit Eintopf aus großen Töpfen und großzügigen Schalen im herzhaften Nordstil empfängt. Dampfende Hausmannskost steht für Substanz und Sättigung.',
      'Un restaurant qui accueille à la manière généreuse du Nord, avec mijotés en grande marmite et bols copieux. Les plats familiaux fumants misent sur le goût et la satiété.',
      'Un restaurante que recibe al estilo generoso del norte, con guisos en olla grande y cuencos abundantes. Los platos caseros humeantes buscan contundencia y satisfacción.',
      'Um restaurante que recebe no estilo generoso do norte, com cozidos em panela grande e tigelas fartas. A comida caseira fumegante aposta em substância e satisfação.',
      '以大鍋燉、大碗盛的豪爽風格招呼來客，熱氣騰騰的家常菜講究實在與滿足。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'jade-essence', name: L('Pinyuxuan', '品玉軒', '핀위쉬안', 'Pinyuxuan', 'Pinyuxuan', 'Pinyuxuan', 'Pinyuxuan', '品玉軒'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/jade-essence.jpg', position: 'center 50%',
    desc: L(
      'A dining spot known for morning tea and refined dim sum, paying close attention to the delicate character of every dish.',
      '朝のお茶と繊細な点心を特色とする飲食店。一皿一皿の丁寧な味わいを大切にしている。',
      '아침 차와 정교한 딤섬을 특징으로 하는 식당이다. 한 접시 한 접시의 섬세한 맛을 중시한다.',
      'Ein Restaurant für Morgentee und feine Dim Sum, das Wert auf die sorgfältige Note jedes einzelnen Gerichts legt.',
      'Une adresse connue pour son thé du matin et ses dim sum raffinés, attentive à la délicatesse de chaque plat.',
      'Un local conocido por el té de la mañana y el dim sum refinado, con atención al detalle delicado de cada plato.',
      'Uma casa conhecida pelo chá da manhã e pelo dim sum refinado, com atenção ao toque delicado de cada prato.',
      '以早茶與精細菜點為特色的餐飲去處，講究一餐一味的細緻。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'tides-edge', name: L('Linchaoguan', '臨潮観', '린차오관', 'Linchaoguan', 'Linchaoguan', 'Linchaoguan', 'Linchaoguan', '臨潮觀'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/tides-edge.jpg', position: 'center 50%',
    desc: L(
      'A Western restaurant set right beside the river, pairing the flavors on the table with the shimmering ripples outside.',
      '川辺に臨む洋食レストラン。食卓の味わいが、川面にきらめく波の光と寄り添う。',
      '강가에 자리한 서양식 레스토랑으로, 식탁 위의 맛이 강면에 반짝이는 물결과 어우러진다.',
      'Ein westliches Restaurant direkt am Fluss, das die Aromen auf dem Tisch mit dem schimmernden Wasser begleitet.',
      'Un restaurant occidental au bord du fleuve, où les saveurs de la table accompagnent les reflets scintillants de l’eau.',
      'Un restaurante occidental a orillas del río, donde los sabores de la mesa acompañan el brillo ondulante del agua.',
      'Um restaurante ocidental à beira do rio, que harmoniza os sabores da mesa com o brilho das águas.',
      '臨江而設的西餐廳，將餐桌上的滋味與江面的粼粼波光相伴。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'zhiwei-house', name: L('Zhiwei Lou', '知味楼', '즈웨이루', 'Zhiwei Lou', 'Zhiwei Lou', 'Zhiwei Lou', 'Zhiwei Lou', '知味樓'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.delta }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/zhiwei-house.jpg', position: 'center 50%',
    desc: L(
      'A century-old landmark building beside Weilan Lake and a fine spot to dine with a view. Climb up for a meal or a drink, and take in the whole misty lake with every bite and sip.',
      '未瀾湖のほとりに立つ百年の歴史を持つ名楼で、景観を楽しみながら食事ができる。階に上がって食事や一杯を楽しめば、箸と器の合間に湖いっぱいの霞んだ波を一望できる。',
      '웨이란호 옆에 서 있는 백년 역사의 명루이자 풍경을 즐기며 식사하기 좋은 곳이다. 올라가서 식사나 술을 하다 보면 젓가락과 잔 사이에 호수 가득한 안개 물결이 들어온다.',
      'Ein hundertjähriges bekanntes Gebäude direkt am Weilan-See und ein schöner Ort zum Essen mit Aussicht. Oben genießt man Speis und Trank und nimmt mit jedem Bissen den nebelweichen See mit auf.',
      'Un bâtiment centenaire au bord du lac Weilan, apprécié pour ses repas avec vue. En montant manger ou boire un verre, on savoure le lac brumeux entre chaque bouchée et gorgée.',
      'Un edificio centenario junto al lago Weilan y un buen lugar para comer con vistas. Al subir a comer o a tomar algo, la neblinosa extensión del lago acompaña cada bocado y sorbo.',
      'Um prédio centenário às margens do lago Weilan e um ótimo lugar para comer com vista. Suba para uma refeição ou um drinque e leve o lago enevoado junto com cada garfada.',
      '臨未瀾湖而立的百年名樓，也是賞景用餐的好去處。登樓吃飯或小酌，在一箸一盞之間，將滿湖煙波收入眼底。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'ayus-noodle-shop', name: L('Ayu’s Noodle Shop', '阿魚麺館', '아위 국숫집', 'Ayus Nudelladen', 'nouillerie d’Ayu', 'fideos de Ayu', 'casa de noodles da Ayu', '阿魚麵館'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/ayus-noodle-shop.jpg', position: 'center 50%',
    desc: L(
      'A mixed-noodle shop tucked in a side street. Its unusual signboard mascot has made it Lingyun’s quirkiest photo spot.',
      '路地裏にある拌麺店。看板のユニークなマスコットのおかげで、凌雲でもっとも奇妙なフォトスポットになっている。',
      '골목 안의 비빔면 가게다. 간판에 있는 독특한 마스코트 덕분에 링윈에서 가장 기묘한 포토 스폿이 되었다.',
      'Ein Nudelladen mit gemischten Nudeln in einer Gasse. Seine ungewöhnliche Maskotte auf dem Schild macht ihn zu Lingyuns schrägstem Fotospot.',
      'Un petit restaurant de nouilles mélangées dans une ruelle. Sa mascotte étonnante sur l’enseigne en fait le spot photo le plus singulier de Lingyun.',
      'Una casa de fideos mezclados en un callejón. La peculiar mascota de su letrero la ha convertido en el punto fotográfico más excéntrico de Lingyun.',
      'Uma casa de macarrão misturado em um beco. A mascote inusitada da placa transformou o lugar no ponto fotográfico mais esquisito de Lingyun.',
      '街巷裡的一家拌川麵館，其招牌上獨特的吉祥物，讓這裡成為了凌雲最古怪的打卡點。'
    ),
    related: [R.map, R.chongxiao]
  },
  {
    id: 'old-stove-hot-pot', name: L('Laozaotai Hot Pot', '老灶台火鍋', '라오자오타이 훠궈', 'Laozaotai-Heißtopf', 'fondue chinoise Laozaotai', 'hot pot Laozaotai', 'hot pot Laozaotai', '老灶台'),
    type: T.Dining, area: A.chong, linkedArea: { label: ui.factLinkedArea, value: P.chong }, kind: ui.kindOverview, atlas: ui.kindPhoto,
    img: 'assets/world/old-stove-hot-pot.jpg', position: 'center 50%',
    desc: L(
      'A hot-pot spot found in streets and alleys all over Lingyun. With a bubbling pot of broth and plates of meat and vegetables on the table, it fits whenever you want a lively meal, a full stomach or a little everyday warmth.',
      '凌雲の街角や路地でよく見かける火鍋の小店。ぐつぐつ煮立つスープと数皿の肉・野菜を囲めば、賑やかに食べたい時も、お腹を満たしたい時も、日常の温もりを探したい時にも、ちょうどいい。',
      '링윈 곳곳 골목마다 흔히 볼 수 있는 훠궈 작은 식당이다. 보글보글 끓는 국물과 몇 접시의 고기·채소를 올리면, 떠들썩하게 먹고 싶거나 배를 채우고 싶거나 일상의 따뜻함을 찾고 싶을 때 딱 맞다.',
      'Ein kleines Hotpot-Lokal in den Straßen und Gassen von Lingyun. Mit brodelnder Brühe und ein paar Tellern Fleisch und Gemüse passt es genau, wenn du lebhaft essen, satt werden oder ein Stück Alltagswärme finden willst.',
      'Un petit restaurant de fondue chinoise que l’on croise dans les rues et ruelles de Lingyun. Avec un bouillon frémissant et quelques plats de viande et de légumes, il convient quand on cherche de l’animation, un bon repas ou un peu de chaleur quotidienne.',
      'Un pequeño restaurante de hot pot presente en calles y callejones de Lingyun. Con un caldo burbujeante y varios platos de carne y verduras, encaja cuando apetece jolgorio, llenar el estómago o encontrar un poco de calidez cotidiana.',
      'Uma pequena casa de hot pot espalhada pelas ruas e vielas de Lingyun. Com caldo fervendo e alguns pratos de carne e legumes, cai bem quando você quer animação, matar a fome ou encontrar um pouco de aconchego no dia a dia.',
      '凌雲街頭巷尾隨處可見的火鍋小館，一鍋熱湯翻騰，幾盤肉菜上桌。想熱鬧、想填肚子、想找點煙火氣，這裡都剛好合適。'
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
  },
  {
    id: 'zero-gravity', name: L('Zero Gravity', 'ゼログラビティ', '제로 그래비티', 'Zero Gravity', 'Zero Gravity', 'Zero Gravity', 'Zero Gravity', '零重力'),
    type: T.Leisure, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindFull, atlas: null,
    img: 'assets/roaming/zero-gravity.jpg', position: 'center 50%',
    desc: L(
      'A casual sports venue built around bowling. Send a ball down the lane, compete with friends to the crisp sound of scattering pins, and set everyday pressure aside for a while.',
      'ボウリングを中心としたカジュアルなスポーツ施設。レーンに球を転がし、ピンが弾ける音とともに友人と競い合えば、日々の重圧もしばし忘れられる。',
      '볼링을 중심으로 한 캐주얼 스포츠 공간. 레인으로 공을 보내고 핀이 부딪히는 경쾌한 소리 속에서 친구와 실력을 겨루며 일상의 부담을 잠시 내려놓을 수 있다.',
      'Eine lockere Sportlocation mit Bowling im Mittelpunkt. Schicke die Kugel die Bahn hinunter, wetteifere mit Freunden zum Klang der Pins und wirf den Alltagsdruck für eine Weile ab.',
      'Un lieu de sport décontracté consacré au bowling. Lancez la boule sur la piste, rivalisez avec vos amis au son des quilles et mettez de côté la pression du quotidien.',
      'Un espacio deportivo informal centrado en los bolos. Lanza la bola por la pista, compite con amigos al sonido de los bolos y deja a un lado la presión cotidiana.',
      'Um espaço esportivo descontraído com boliche como atração principal. Jogue a bola na pista, dispute com amigos ao som dos pinos e deixe a pressão do dia a dia de lado.',
      '以保齡球為主打的休閒運動場所。沿球道推出一球，在球瓶碰撞的清脆聲響裡與朋友較量，也把日常壓力暫時甩開。'
    ),
    related: [R.map, R.activities, R.factions]
  },
  {
    id: 'speed-dust-garage', name: L('Speed Dust Auto Shop', 'スピードダスト・オートショップ', '스피드 더스트 오토 숍', 'Speed Dust Autowerkstatt', 'Garage Speed Dust', 'Taller Speed Dust', 'Oficina Speed Dust', '疾速煙塵'),
    type: T.Service, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindFull, atlas: null,
    img: 'assets/roaming/speed-dust-garage.jpg', position: 'center 50%',
    desc: L(
      'A vehicle shop selling speed and personalized modification. It handles repairs, vehicle purchases and custom work, from routine maintenance to tuning upgrades, returning cars to the street in fresh condition.',
      '速度と個性的な改造を売りにする車両ショップ。修理、車両購入、カスタムに対応し、日常メンテナンスから改造・アップグレードまで、愛車を新しい状態で街へ戻す。',
      '속도와 개성 있는 튜닝을 내세운 차량 상점. 수리, 차량 구매, 맞춤 제작을 제공하며 일상 정비부터 개조 업그레이드까지 맡아 차를 새 상태로 거리에 돌려보낸다.',
      'Eine Werkstatt für Tempo und individuelle Umbauten mit Reparatur, Fahrzeugkauf und Customizing. Von der Wartung bis zum Tuning-Upgrade bringt sie Wagen in frischem Zustand zurück auf die Straße.',
      'Un garage spécialisé dans la vitesse et les modifications personnalisées : réparation, achat de véhicules et personnalisation. De l’entretien courant aux améliorations, il rend les voitures à la rue dans un état neuf.',
      'Un taller centrado en la velocidad y las modificaciones personalizadas. Ofrece reparación, compra de vehículos y personalización, desde mantenimiento diario hasta mejoras de rendimiento.',
      'Uma oficina voltada para velocidade e modificações personalizadas. Oferece reparo, compra de veículos e customização, da manutenção básica aos upgrades, devolvendo o carro às ruas em novo estado.',
      '以速度與個性改裝為賣點的車行，提供載具修理、採購及定制服務。從日常維修到改裝升級，讓愛車以新的狀態回到街頭。'
    ),
    related: [R.vehicles, R.map, R.activities]
  },
  {
    id: 'yanfeng-auto', name: L('Yanfeng Auto Shop', '焱風オートショップ', '옌펑 오토 숍', 'Yanfeng-Autowerkstatt', 'Garage Yanfeng', 'Taller Yanfeng', 'Oficina Yanfeng', '焱風車行'),
    type: T.Service, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindFull, atlas: null,
    img: 'assets/roaming/yanfeng-auto.jpg', position: 'center 50%',
    desc: L(
      'A repair shop by the sea in northern Nova, famous for its poor service reviews. Repairing cars is not really the main business; making a stir around Nova is what its crew treats as the fun part.',
      '新啓北部の海辺にある修理工場で、接客態度の悪さが悪評として知られる。車を直すのは本業ではなく、新啓で騒ぎを起こすことこそが彼らの楽しみだ。',
      '신계 북쪽 바닷가에 있는 정비소로, 서비스 태도에 대한 악평이 자자하다. 수리가 진짜 본업은 아니며 신계에서 소동을 일으키는 것이 이들의 낙이다.',
      'Eine Werkstatt am Meer im Norden Novas, die für schlechte Servicebewertungen bekannt ist. Autoreparatur ist nicht das eigentliche Geschäft; Aufsehen in Nova zu erregen, macht der Crew mehr Spaß.',
      'Un garage en bord de mer au nord de Nova, célèbre pour ses avis désastreux sur le service. La réparation n’est pas vraiment le métier principal : faire du bruit dans Nova est ce qui amuse son équipe.',
      'Un taller junto al mar en el norte de Nova, conocido por sus malas reseñas de servicio. Reparar coches no es su verdadero negocio; divertirse creando disturbios en Nova es lo que disfruta su equipo.',
      'Uma oficina à beira-mar no norte de Nova, conhecida pelas más avaliações de atendimento. Consertar carros não é exatamente o negócio principal; causar confusão em Nova é a diversão da equipe.',
      '位於新啟北面海邊的修車行，服務態度的差評頗為出名。修車不是正事，在新啟鬧出點動靜才是他們的樂子。'
    ),
    related: [R.vehicles, R.map, R.factions]
  },
  {
    id: 'overclock-coast', name: L('Overclock Coast', 'オーバークロック・コースト', '오버클록 코스트', 'Overclock Coast', 'Overclock Coast', 'Overclock Coast', 'Overclock Coast', '超頻海岸'),
    type: T.Venue, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindFull, atlas: null,
    img: 'assets/roaming/overclock-coast.jpg', position: 'center 50%',
    desc: L(
      'Stay long enough and it becomes hard to tell whether you are stepping to the beat or the beat is pushing you forward. That is why it is best known: a place where people lose themselves in the rhythm.',
      '長く過ごすほど、自分がリズムに乗っているのか、リズムに動かされているのか分からなくなる。それが最も有名な理由でもある——リズムの中で自分を見失える場所。',
      '오래 머무를수록 자신이 박자를 밟는지, 박자가 자신을 밀어주는지 구분하기 어려워진다. 리듬 속에서 자아를 잃는 곳, 이것이 이곳의 가장 유명한 이유다.',
      'Wer lange genug bleibt, weiß nicht mehr, ob er den Takt tritt oder der Takt ihn bewegt. Genau dafür ist der Ort bekannt: Man verliert sich im Rhythmus.',
      'À force de rester, on ne sait plus si l’on suit le rythme ou si le rythme nous pousse. C’est précisément sa réputation : un lieu où se perdre dans la musique.',
      'Si te quedas suficiente tiempo, cuesta distinguir si sigues el ritmo o el ritmo te empuja. Por eso es tan famoso: un lugar donde perderse en la música.',
      'Depois de muito tempo, fica difícil saber se você segue a batida ou se a batida impulsiona você. É por isso que ficou famoso: um lugar para se perder no ritmo.',
      '待得久了，人會分不清是自己踩在節奏上，還是節奏在推著自己走。這也是它最出名的原因：在節奏中迷失自我。'
    ),
    related: [R.map, R.activities, R.novaCity]
  },
  {
    id: 'drowning-dog-club', name: L('Drowning Dog Club', 'ドラウニング・ドッグ・クラブ', '드라우닝 독 클럽', 'Drowning Dog Club', 'Drowning Dog Club', 'Drowning Dog Club', 'Drowning Dog Club', '落水狗俱樂部'),
    type: T.Venue, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindFull, atlas: null,
    img: 'assets/roaming/drowning-dog-club.jpg', position: 'center 50%',
    desc: L(
      'A club in the rough Kuangbei neighborhood that combines a bar with fighting matches. It values nerve, strength and the rules of the ring; drinks and the cage together form a gritty, flamboyant street atmosphere.',
      '狂悖街区にある、バーと格闘試合を併設したクラブ。度胸、実力、リング上の掟が重んじられ、酒とケージが荒々しくも派手なストリートの空気を作る。',
      '광패 거리에 위치한 바와 격투 경기장을 겸한 클럽. 배짱, 실력, 링 위의 규칙을 중시하며 술잔과 케이지가 거칠고 강렬한 거리 분위기를 만든다.',
      'Ein Club im rauen Viertel Kuangbei, der Bar und Kampfkäfig verbindet. Hier zählen Mut, Stärke und die Regeln des Rings; Drinks und Käfig erzeugen eine derbe, schillernde Straßenatmosphäre.',
      'Un club du quartier brut de Kuangbei qui réunit bar et combats. Le courage, la force et les règles du ring y comptent ; les verres et la cage composent une ambiance de rue rugueuse et flamboyante.',
      'Un club en el barrio conflictivo de Kuangbei que combina bar y combates. Se valoran el coraje, la fuerza y las reglas del ring; las copas y la jaula crean un ambiente callejero áspero y llamativo.',
      'Um clube no bairro bruto de Kuangbei que combina bar e lutas. Coragem, força e as regras do ringue importam; os copos e o cage formam uma atmosfera de rua rude e chamativa.',
      '位於狂悖街區、兼有酒吧與拳賽的俱樂部。這裡看重膽量、實力與拳台上的規矩，酒杯與擂台共同構成粗糲而張揚的街頭氣息。'
    ),
    related: [R.map, R.activities, R.combat]
  },
  {
    id: 'qianjitiao-street', name: L('Qianjitiao Shopping Street', '千集條商店街', '치엔지티아오 쇼핑 거리', 'Qianjitiao-Einkaufsstraße', 'Rue commerçante de Qianjitiao', 'Calle comercial Qianjitiao', 'Rua Comercial Qianjitiao', '千集條商業街'),
    type: T.Street, area: A.nova, linkedArea: { label: ui.factLinkedArea, value: P.nova }, kind: ui.kindFull, atlas: null,
    img: 'assets/roaming/qianjitiao-street.jpg', position: 'center 50%',
    desc: L(
      'A long-established commercial street packed with small shops in central Nova. It gradually lost momentum as large malls expanded and online shopping spread. Merchants formed an association to run promotions, improve street facilities and attract visitors, hoping to revive local business.',
      '新啓中心部にある小店がひしめく老舗商店街。大型モールの拡大とネットショッピングの普及で次第に活気を失った。再生のため商店主らは組合を結成し、販促や設備改善、観光客誘致に取り組んでいる。',
      '신계 중심가에 작은 가게가 모인 오래된 상업 거리. 대형 쇼핑몰 확장과 온라인 쇼핑 확산 속에서 점차 활기를 잃었다. 상인들은 상가 번영회를 꾸려 할인 행사, 시설 개선, 방문객 유치에 나서고 있다.',
      'Eine alte, von kleinen Läden geprägte Einkaufsstraße im Zentrum Novas, die durch große Malls und Online-Handel an Schwung verlor. Ein Händlerverband soll Aktionen, bessere Straßenanlagen und mehr Besucher bringen, um das lokale Geschäft wiederzubeleben.',
      'Une ancienne rue commerçante du centre de Nova, dense en petites boutiques, fragilisée par les grands centres commerciaux et les achats en ligne. Les commerçants ont créé une association pour organiser des promotions, améliorer les équipements et attirer les visiteurs.',
      'Una histórica calle comercial de Nova central llena de pequeños negocios, debilitada por los grandes centros comerciales y las compras online. Los comerciantes formaron una asociación para promover ventas, mejorar instalaciones y atraer visitantes.',
      'Uma antiga rua comercial do centro de Nova cheia de pequenas lojas, enfraquecida pela expansão dos shoppings e pelas compras online. Os lojistas criaram uma associação para promoções, melhorias na rua e atração de visitantes.',
      '新啟城中區小店扎堆的老牌商業街，在大型商場擴張與網購日益流行的衝擊下逐漸受到冷落。為了振興街區，商戶們聯合組建商會，致力於組織促銷、改善街道設施、吸引遊客，讓本地生意重新煥發生機。'
    ),
    related: [R.map, R.novaCity, R.activities]
  }
];