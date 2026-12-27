import { L, A, T, P, R, ui } from './shared.mjs';

export const activities = [
  {
    id: 'basketball', name: L('Street basketball', 'ストリートバスケ', '스트리트 농구', 'Streetbasketball', 'Basket de rue', 'Baloncesto callejero', 'Basquete de rua', '街頭籃球'),
    type: T.Sport, area: A.nova, location: P.nova, kind: ui.kindFull,
    img: 'assets/world/street-basketball-court.jpg', position: 'center 50%',
    desc: L(
      'Pickup basketball on outdoor courts around Nova City, from neighborhood hoops to courts tucked under the overpass. Alan is the character tied to the streetball scenes; rules, rewards and matchmaking have not been confirmed.',
      '新啓の屋外コートで楽しむストリートバスケ。住宅街のゴールから高架下のコートまで舞台はさまざまです。Alanがこの場面に結びつくキャラクターで、ルールや報酬、マッチングは未確認です。',
      'Nova City 곳곳의 야외 코트에서 즐기는 길거리 농구로, 동네 골대부터 고가도로 아래 코트까지 무대가 다양하다. Alan이 이 장면과 연결되는 캐릭터이며 규칙, 보상, 매치메이킹은 확인되지 않았다.',
      'Pick-up-Basketball auf Außenplätzen in Nova City – von Korbständen in Wohnvierteln bis zu Courts unter der Überführung. Alan ist die Figur hinter den Streetball-Szenen; Regeln, Belohnungen und Matching sind nicht bestätigt.',
      'Basket de rue sur les terrains extérieurs de Nova City, des paniers de quartier aux terrains nichés sous le viaduc. Alan est le personnage associé aux scènes de streetball ; règles, récompenses et matchmaking ne sont pas confirmés.',
      'Baloncesto informal en las canchas exteriores de Nova City, desde aros de barrio hasta pistas bajo el viaducto. Alan es el personaje vinculado a las escenas de streetball; reglas, recompensas y emparejamiento no se confirman.',
      'Basquete de rua nas quadras externas de Nova City, de cestas de bairro a quadras sob o viaduto. Alan é o personagem ligado às cenas de streetball; regras, recompensas e matchmaking não são confirmados.',
      '在新啟各處戶外球場進行的街頭籃球，從社區球框到高架橋下的球場都有；亞蘭是與此場景關聯的角色，規則、獎勵與配對機制尚未確認。'
    ),
    related: [R.map, R.alan, R.novaCity]
  },
  {
    id: 'concert', name: L('Live concerts', 'ライブコンサート', '라이브 콘서트', 'Live-Konzerte', 'Concerts live', 'Conciertos en vivo', 'Shows ao vivo', '現場演唱會'),
    type: T.Nightlife, area: A.nova, location: P.nova, kind: ui.kindOverview,
    img: 'assets/world/live-concerts.jpg', position: 'center 50%',
    desc: L(
      'Stage shows and open-air sets that pack the plaza after dark, complete with lighting rigs and big screens. A nightlife highlight of Nova City; line-ups and rewards are not listed.',
      '夜の広場を埋め尽くすステージや野外ライブ。照明や大型スクリーンも登場します。新啓のナイトライフの見どころですが、出演者や報酬は示されていません。',
      '해 질 녘 광장을 채우는 무대와 야외 공연으로, 조명과 대형 스크린이 함께한다. Nova City의 대표 야간 볼거리지만 출연진과 보상은 나오지 않는다.',
      'Bühnenshows und Open-Air-Auftritte, die nachts den Platz füllen, mit Lichtanlagen und Großleinwänden. Ein Nachtleben-Highlight von Nova City; Line-up und Belohnungen fehlen.',
      'Des spectacles scéniques et en plein air qui remplissent la place à la nuit, avec jeux de lumière et grands écrans. Un point fort de la vie nocturne de Nova City ; programmation et récompenses ne sont pas listées.',
      'Shows de escenario y conciertos al aire libre que llenan la plaza de noche, con luces y pantallas gigantes. Un punto fuerte de la vida nocturna de Nova City; no se listan artistas ni recompensas.',
      'Shows de palco e apresentações ao ar livre que lotam a praça à noite, com iluminação e telões. Destaque da vida noturna de Nova City; atrações e recompensas não são listadas.',
      '入夜後擠滿廣場的舞台表演與戶外演出，配有燈光架與大型螢幕；這是新啟夜生活的亮點之一，但演出名單與獎勵未列出。'
    ),
    related: [R.novaCity, R.traversal]
  },
  {
    id: 'tea', name: L('Tea picking', '茶摘み', '차 따기', 'Teepflücken', 'Cueillette du thé', 'Recolección de té', 'Colheita de chá', '採茶'),
    type: T.Countryside, area: A.chong, location: P.chong, kind: ui.kindOverview,
    img: 'assets/world/tea-picking.jpg', position: 'center 50%',
    desc: L(
      'Tea-leaf picking on the terraces of Chongxiao & Lingyun, shown with Yinglong. A slower rural pastime; yields, tools and rewards are not stated.',
      '重霄・凌雲の段々畑でおこなう茶摘みで、Yinglongの姿も見られます。ゆったりとした田園の遊びですが、収穫量や道具、報酬は明らかにされていません。',
      'Chongxiao & Lingyun의 계단식 차밭에서 찻잎을 따는 활동으로, Yinglong도 등장한다. 느긋한 시골 놀이지만 수확량, 도구, 보상은 밝혀지지 않았다.',
      'Teeblätter pflücken auf den Terrassen von Chongxiao & Lingyun, mit Yinglong gezeigt. Ein ruhiger Landzeitvertreib; Erträge, Werkzeuge und Belohnungen fehlen.',
      'Cueillir les feuilles de thé sur les terrasses de Chongxiao & Lingyun, avec Yinglong. Un passe-temps champêtre plus lent ; rendements, outils et récompenses ne sont pas indiqués.',
      'Recoger hojas de té en las terrazas de Chongxiao & Lingyun, con Yinglong. Un pasatiempo rural más pausado; no se indican rendimientos, herramientas ni recompensas.',
      'Colher folhas de chá nos terraços de Chongxiao & Lingyun, com Yinglong. Um passatempo rural mais lento; rendimento, ferramentas e recompensas não são indicados.',
      '在重霄與凌雲的茶園梯田採茶，畫面中還有瓔瓏。這是步調較慢的鄉村活動，產量、工具與獎勵未說明。'
    ),
    related: [R.chongxiao, R.yinglong, R.map]
  },
  {
    id: 'racing', name: L('Street racing', 'ストリートレース', '스트리트 레이스', 'Street-Rennen', 'Courses de rue', 'Carreras callejeras', 'Corridas de rua', '街頭賽車'),
    type: T.Sport, area: A.nova, location: P.nova, kind: ui.kindOverview,
    img: 'assets/world/street-racing-night.jpg', position: 'center 50%',
    desc: L(
      'Night street racing on an illuminated boulevard, with sports cars, checkpoint gates and rival drivers ahead. Tied to the vehicle system; entry rules and prizes are not confirmed.',
      'ライトアップされた大通りをスポーツカーで駆け抜ける夜のストリートレース。チェックポイントゲートや先行するライバル車が登場します。車両システムと結びついていますが、参加条件や賞品は未確認です。',
      '조명이 밝은 대로를 스포츠카로 달리는 야간 스트리트 레이스다. 체크포인트 게이트와 앞서가는 라이벌 차량이 등장한다. 차량 시스템과 연결되지만 참가 조건과 상품은 확인되지 않았다.',
      'Nächtliche Straßenrennen auf einer beleuchteten Boulevardstrecke mit Sportwagen, Kontrollpunkten und vorausfahrenden Rivalen. An das Fahrzeugsystem gekoppelt; Regeln und Preise sind nicht bestätigt.',
      'Des courses de rue nocturnes sur un boulevard illuminé, avec voitures de sport, portiques de contrôle et rivaux devant vous. Liées au système de véhicules ; règles et prix ne sont pas confirmés.',
      'Carreras callejeras nocturnas en un bulevar iluminado, con deportivos, arcos de control y rivales por delante. Ligadas al sistema de vehículos; reglas y premios no se confirman.',
      'Corridas de rua noturnas em um bulevar iluminado, com carros esportivos, pórticos de controle e rivais à frente. Ligadas ao sistema de veículos; regras e prêmios não são confirmados.',
      '在燈火通明的大道上展開的夜間街頭競速，場景中有跑車、檢查點拱門與前方對手；此活動與載具系統相連，參賽規則與獎品尚未確認。'
    ),
    related: [R.novaCity, R.vehicles, R.traversal]
  },
  {
    id: 'dancing', name: L('Dancing', 'ダンス', '댄스', 'Tanzen', 'Danse', 'Baile', 'Dança', '跳舞'),
    type: T.Nightlife, area: A.nova, location: P.downtown, kind: ui.kindOverview,
    img: 'assets/world/club-dance-floor.jpg', position: 'center 40%',
    desc: L(
      'Club dancing on the nightclub floor: step into the crowd, switch moves and keep a routine going with the other guests. Shown as a social minigame; scoring and rewards are not published.',
      'ナイトクラブのフロアで楽しむダンス。客の輪に入り、動きを切り替えながら一緒に踊ります。交流系のミニゲームとして描かれていますが、採点や報酬は公開されていません。',
      '나이트클럽 플로어에서 즐기는 댄스다. 손님들 사이로 들어가 동작을 바꿔 가며 함께 춤을 춘다. 사교형 미니게임으로 그려지지만 점수와 보상은 공개되지 않았다.',
      'Clubtanz auf der Tanzfläche: Rein in die Menge, Schritte wechseln und mit den anderen Gästen im Takt bleiben. Als soziales Minigame gezeigt; Wertung und Belohnungen sind nicht veröffentlicht.',
      'Danse sur la piste d’une boîte de nuit : se mêler à la foule, changer de pas et suivre le rythme avec les autres invités. Présenté comme un mini-jeu social ; notation et récompenses ne sont pas publiées.',
      'Baile en la pista de una discoteca: mezclarse con la gente, cambiar de pasos y seguir el ritmo junto a los demás invitados. Se muestra como minijuego social; puntuación y recompensas no se publican.',
      'Dança na pista de uma boate: entrar no meio da multidão, trocar os passos e acompanhar o ritmo com os outros convidados. Apresentado como minijogo social; pontuação e recompensas não são divulgadas.',
      '在夜店舞池裡跳舞：走進人群、切換舞步，和其他客人一起跟上節奏；畫面將它呈現為社交型小遊戲，評分與獎勵未公布。'
    ),
    related: [{ label: P.downtown, href: 'locations.html' }, R.map]
  },
  {
    id: 'bowling', name: L('Bowling', 'ボウリング', '볼링', 'Bowling', 'Bowling', 'Bolos', 'Boliche', '保齡球'),
    type: T.Sport, area: A.nova, location: P.nova, kind: ui.kindNote,
    img: 'assets/world/bowling.jpg', position: 'center 50%',
    desc: L(
      'Ten-pin bowling inside a neon-lit alley with ball-return ramps and a retro scoreboard. Shown as a leisure stop; scoring systems and rewards are not documented.',
      'ボール戻しレーンとレトロなスコアボードがある、ネオン照明のボウリング場。余暇スポットとして紹介されていますが、採点方式や報酬は記録されていません。',
      '볼 리턴 레인과 레트로 점수판이 있는 네온 볼링장이다. 여가 장소로 소개되지만 점수 방식과 보상은 기록되어 있지 않다.',
      'Zehn-Pin-Bowling in einer neonbeleuchteten Bahn mit Kugelrückläufen und Retro-Anzeige. Als Freizeitstopp gezeigt; Wertung und Belohnungen sind nicht dokumentiert.',
      'Bowling à dix quilles dans une salle néon avec retours de boules et tableau rétro. Montré comme halte loisir ; système de score et récompenses ne sont pas documentés.',
      'Bolos de diez pinos en una pista de neón con retorno de bolas y marcador retro. Se muestra como parada de ocio; puntuación y recompensas no se documentan.',
      'Boliche de dez pinos em pista de neon, com rampas de retorno e placar retrô. Aparece como parada de lazer; pontuação e recompensas não são documentadas.',
      '霓虹燈光球館裡的十瓶保齡球，有回球道與復古計分板；目前將它記錄為休閒去處，計分方式與獎勵未記載。'
    ),
    related: [R.novaCity, R.traversal]
  },
  {
    id: 'arcade', name: L('Video arcades', 'ゲームセンター', '오락실', 'Spielhallen', 'Salles d’arcade', 'Salones de arcade', 'Fliperamas', '街機電玩'),
    type: T.Nightlife, area: A.nova, location: P.nova, kind: ui.kindNote,
    img: 'assets/world/video-arcades.jpg', position: 'center 50%',
    desc: L(
      'Arcade cabinets in a purple-lit hall, playable as a break between city errands. The cabinet line-up and prize rules are not shown.',
      '紫の照明が灯るホールに並ぶアーケード筐体。街の用事の合間に遊べる休憩スポットです。設置台や景品ルールは示されていません。',
      '보라빛 조명의 홀에 놓인 아케이드 기기다. 도시 일과 사이에 즐기는 휴식처지만 기기 목록과 경품 규칙은 나오지 않는다.',
      'Arcade-Automaten in einer violett beleuchteten Halle, spielbar als Pause zwischen Stadterledigungen. Automatenliste und Gewinnregeln sind nicht gezeigt.',
      'Des bornes d’arcade dans une salle éclairée en violet, à jouer comme pause entre deux courses. La liste des machines et les règles des prix ne sont pas montrées.',
      'Máquinas arcade en una sala iluminada en violeta, jugables como pausa entre recados. No se muestran la lista de máquinas ni las reglas de premios.',
      'Fliperamas em um salão iluminado de roxo, jogáveis como pausa entre tarefas. A lista de máquinas e as regras de prêmios não são mostradas.',
      '紫色燈光機廳裡的一排排街機，可在城市跑腿之餘來一局；機台陣容與獎品規則沒有展示。'
    ),
    related: [R.novaCity, R.traversal]
  },
  {
    id: 'mahjong', name: L('Mahjong', '麻雀', '마작', 'Mahjong', 'Mahjong', 'Mahjong', 'Mahjong', '麻將'),
    type: T.Tabletop, area: A.nova, location: P.nova, kind: ui.kindNote,
    img: 'assets/world/mahjong.jpg', position: 'center 50%',
    desc: L(
      'Four-player mahjong seen from your seat at the table, with tiles, scoreboard and a hand to play against the other seats. A slower evening pastime in Nova City; rule variants, stakes and rewards are not confirmed.',
      '卓に座った視点で楽しむ4人打ち麻雀。手牌や点棒表示を見ながら対局します。新啓の夜のゆったりした娯楽ですが、ルールの種類や点数、報酬は未確認です。',
      '자리에 앉은 시점으로 즐기는 4인 마작이다. 손패와 점수판을 보며 다른 자리와 겨룬다. Nova City의 느긋한 저녁 놀이지만 규칙 변형, 점수, 보상은 확인되지 않았다.',
      'Mahjong zu viert aus der Sitzperspektive am Tisch, mit Steinen, Punktanzeige und eigener Hand gegen die anderen Plätze. Ein ruhigerer Abendzeitvertreib in Nova City; Regelvarianten, Einsätze und Belohnungen sind nicht bestätigt.',
      'Mahjong à quatre vu depuis votre place à la table, avec tuiles, compteur et main à jouer contre les autres sièges. Un passe-temps du soir plus calme à Nova City ; variantes, mises et récompenses ne sont pas confirmées.',
      'Mahjong para cuatro visto desde tu asiento en la mesa, con fichas, marcador y una mano para jugar contra los demás puestos. Un pasatiempo nocturno más pausado en Nova City; variantes, apuestas y recompensas no se confirman.',
      'Mahjong para quatro visto do seu assento à mesa, com peças, placar e uma mão para jogar contra os outros lugares. Passatempo noturno mais calmo em Nova City; variantes, apostas e recompensas não são confirmados.',
      '四人圍桌的麻將，以座位視角操作手牌與牌桌，右上方顯示分數；這是新啟節奏較慢的夜間消遣，規則版本、輸贏賭注與獎勵尚未確認。'
    ),
    related: [R.novaCity]
  },
  {
    id: 'gym', name: L('Gym training', 'ジムトレーニング', '헬스 트레이닝', 'Fitnesstraining', 'Entraînement en salle', 'Entrenamiento de gimnasio', 'Treino de academia', '健身房訓練'),
    type: T.Sport, area: A.nova, location: P.nova, kind: ui.kindNote,
    img: 'assets/world/gym-treadmill.jpg', position: 'center 50%',
    desc: L(
      'Timed treadmill runs and fitness challenges inside a city gym, with a speed gauge and a COMPLETE result screen. Tied to the combat system; stat gains, routines and costs are not published.',
      '街のジムでおこなうタイム制のランニングマシンやフィットネス挑戦。速度ゲージとCOMPLETE表示が登場します。戦闘システムと結びついていますが、ステータス上昇やメニュー、費用は公開されていません。',
      '도시 헬스장에서 하는 시간제 러닝머신과 피트니스 도전이다. 속도 게이지와 COMPLETE 결과 화면이 나온다. 전투 시스템과 연결되지만 능력치 상승, 운동 코스, 비용은 공개되지 않았다.',
      'Zeitbasierte Laufbandläufe und Fitnessaufgaben in einem Stadtstudio, mit Tempoanzeige und COMPLETE-Ergebnis. An das Kampfsystem gekoppelt; Wertsteigerungen, Pläne und Kosten sind nicht veröffentlicht.',
      'Courses chronométrées sur tapis de course et défis de remise en forme dans une salle de la ville, avec jauge de vitesse et écran COMPLETE. Liés au système de combat ; gains de statistiques, programmes et coûts ne sont pas publiés.',
      'Carreras cronometradas en cinta y retos de forma física en un gimnasio de la ciudad, con indicador de velocidad y pantalla COMPLETE. Ligados al sistema de combate; mejoras de estadísticas, rutinas y costos no se publican.',
      'Corridas cronometradas na esteira e desafios de condicionamento em uma academia da cidade, com medidor de velocidade e tela COMPLETE. Ligados ao sistema de combate; ganhos de atributos, rotinas e custos não são divulgados.',
      '在城市健身房進行的計時跑步機與健身挑戰，畫面有速度儀表與 COMPLETE 結算提示；此訓練與戰鬥系統相連，屬性成長幅度、課表與費用均未公布。'
    ),
    related: [R.novaCity, R.combat]
  },
  {
    id: 'ring-toss', name: L('Ring toss', '輪投げ', '고리 던지기', 'Ringewerfen', 'Lancer d’anneaux', 'Lanzamiento de aros', 'Jogo de argolas', '套圈圈'),
    type: T.VillageGames, area: A.chong, location: P.longqi, kind: ui.kindNote,
    img: 'assets/world/ring-toss-mat.jpg', position: 'center 50%',
    desc: L(
      'A fairground game in Longqi Village: hold to set the throw angle and charge, then toss rings onto prizes laid out on a red mat. Prizes, fees and best scores are not listed.',
      '龍棲村の縁日ゲーム。投げる角度と力を溜めて、赤い台に並ぶ景品へ輪を投げ入れます。景品や料金、最高記録は示されていません。',
      '룽치 마을의 놀이동산 게임이다. 각도와 힘을 모아 붉은 매트에 놓인 상품 위로 고리를 던진다. 상품, 비용, 최고 기록은 나오지 않는다.',
      'Ein Jahrmarktspiel in Longqi Village: Winkel und Wurfkraft einstellen und Ringe über die Preise auf einer roten Matte werfen. Preise, Gebühren und Bestwerte sind nicht gelistet.',
      'Un jeu de fête foraine à Longqi Village : régler l’angle et la puissance, puis lancer des anneaux sur les lots disposés sur un tapis rouge. Lots, tarifs et meilleurs scores ne sont pas listés.',
      'Un juego de feria en la aldea Longqi: ajustar el ángulo y la fuerza y lanzar aros sobre los premios colocados en una alfombra roja. No se listan premios, tarifas ni mejores puntuaciones.',
      'Uma brincadeira de parque na vila Longqi: ajustar o ângulo e a força e jogar argolas sobre os prêmios dispostos em um tapete vermelho. Prêmios, preços e recordes não são listados.',
      '龍棲村的廟會遊戲：按住調整投擲角度與力道，再把圓環套向擺在紅色地墊上的獎品；獎品內容、收費與最高分數未列出。'
    ),
    related: [{ label: P.longqi, href: 'locations.html' }]
  },
  {
    id: 'gomoku', name: L('Gomoku', '五目並べ', '오목', 'Gomoku', 'Gomoku', 'Gomoku', 'Gomoku', '五子棋'),
    type: T.Tabletop, area: A.chong, location: P.longqi, kind: ui.kindNote,
    img: 'assets/world/gomoku-board.jpg', position: 'center 50%',
    desc: L(
      'Five-in-a-row on a wooden board in Longqi Village — a quiet village pastime. Stakes and rewards are not shown.',
      '龍棲村で木の盤を囲む五目並べ。静かな村の娯楽ですが、賭けや報酬は示されていません。',
      '룽치 마을에서 나무 판으로 두는 오목이다. 조용한 마을 놀이지만 점수나 보상은 나오지 않는다.',
      'Fünf in einer Reihe auf einem Holzbrett in Longqi Village – ein ruhiger Dorfzeitvertreib. Einsätze und Belohnungen sind nicht gezeigt.',
      'Un alignement de cinq pions sur un damier en bois à Longqi Village — un passe-temps paisible du village. Mises et récompenses ne sont pas montrées.',
      'Cinco en línea sobre un tablero de madera en la aldea Longqi: un pasatiempo tranquilo del pueblo. No se muestran apuestas ni recompensas.',
      'Cinco em linha em um tabuleiro de madeira na vila Longqi: um passatempo tranquilo da vila. Apostas e recompensas não são mostradas.',
      '在龍棲村用木製棋盤下的五子棋，是寧靜的鄉村消遣；賭注與獎勵未展示。'
    ),
    related: [{ label: P.longqi, href: 'locations.html' }]
  },
  {
    id: 'shuttlecock', name: L('Shuttlecock kicking', '蹴鞠（シャトルコック蹴り）', '제기차기', 'Federball-Treten', 'Jeu de volant au pied', 'Juego del volante', 'Empinar pipa', '踢毽子'),
    type: T.VillageGames, area: A.chong, location: P.longqi, kind: ui.kindNote,
    img: null, monogram: 'S',
    desc: L(
      'Kicking a feathered shuttlecock in the village square, one of the countryside games shown around Longqi. Scoring and rewards are not detailed.',
      '村の広場で羽根のシャトルコックを蹴る遊び。龍棲周辺で見られる田舎の遊びのひとつですが、採点や報酬は詳しく示されていません。',
      '마을 광장에서 깃털 제기를 차는 놀이로, 룽치 주변에서 보이는 시골 놀이 중 하나다. 점수와 보상은 자세히 나오지 않는다.',
      'Einen gefiederten Federball auf dem Dorfplatz kicken – eines der Landspiele rund um Longqi. Wertung und Belohnungen sind nicht ausgeführt.',
      'Jongler au pied avec un volant à plumes sur la place du village, l’un des jeux ruraux montrés autour de Longqi. Notation et récompenses ne sont pas détaillées.',
      'Golpear con el pie un volante de plumas en la plaza de la aldea, uno de los juegos rurales que se ven en Longqi. Puntuación y recompensas no se detallan.',
      'Empinar um pega com penas na praça da vila, uma das brincadeiras rurais vistas em Longqi. Pontuação e recompensas não são detalhadas.',
      '在村中廣場踢羽毛毽子，是龍棲一帶展示的鄉村遊戲之一；計分與獎勵沒有詳細說明。'
    ),
    related: [{ label: P.longqi, href: 'locations.html' }]
  },
  {
    id: 'tea-roasting', name: L('Pan-firing tea', '茶葉の釜炒り', '찻잎 덖기', 'Teeröstung in der Pfanne', 'Torréfaction du thé à la poêle', 'Tostado de té en sartén', 'Torra de chá na panela', '炒茶'),
    type: T.Countryside, area: A.chong, location: P.longqi, kind: ui.kindNote,
    img: 'assets/world/tea-roasting-longqi.jpg', position: 'center 50%',
    desc: L(
      'Pan-firing tea leaves in Longqi Village, one of the local tea minigames: stir the leaves in a hot wok at the right temperature and pace so they neither burn nor come out under-roasted. A successful batch is rewarded with boxed tea leaves.',
      '龍棲村の茶葉を使ったミニゲームのひとつ、釜炒り。熱い釜の中で温度とタイミングを見ながら茶葉を混ぜ、焦がさず、炒り不足にもならないように仕上げます。成功すると箱入りの茶葉がもらえます。',
      '룽치 마을의 차 미니게임 중 하나인 솥 덖기다. 뜨거운 솥 안에서 온도와 속도를 맞춰 찻잎을 저으며 타지도, 덜 익지도 않게 볶는다. 성공하면 상자에 담긴 찻잎을 보상으로 받는다.',
      'Teeröstung in der Pfanne in Longqi Village, eines der Tee-Minispiele: Die Blätter bei richtiger Temperatur und im passenden Tempo im heißen Wok rühren, damit sie weder verbrennen noch zu roh bleiben. Eine gelungene Charge wird mit Teeblättern in der Schachtel belohnt.',
      'Torréfaction du thé à la poêle à Longqi Village, l’un des mini-jeux du thé : remuer les feuilles dans un wok chaud à la bonne température et au bon rythme pour qu’elles ne brûlent pas et ne restent pas sous-torréfiées. Une fournée réussie est récompensée par des feuilles de thé en boîte.',
      'Tostado de té en sartén en la aldea Longqi, uno de los minijuegos del té: remover las hojas en un wok caliente a la temperatura y el ritmo adecuados para que no se quemen ni queden poco tostadas. Una tanda lograda se premia con hojas de té en caja.',
      'Torra de chá na panela na vila Longqi, um dos minijogos do chá: mexer as folhas em um wok quente na temperatura e no ritmo certos para que não queimem nem fiquem mal torradas. Uma fornada bem-sucedida rende folhas de chá embaladas.',
      '龍棲村的茶葉小遊戲之一「炒茶」：在熱鍋中掌握溫度與節奏翻炒茶葉，避免炒焦或炒得不夠透；成功完成後可獲得盒裝茶葉作為獎勵。'
    ),
    related: [{ label: P.longqi, href: 'locations.html' }]
  },
  {
    id: 'chestnuts', name: L('Chestnut roasting', '栗の焙煎', '군밤 굽기', 'Maronenrösten', 'Torréfaction des châtaignes', 'Tostado de castañas', 'Assar castanhas', '糖炒栗子'),
    type: T.Food, area: null, location: null, kind: ui.kindNote,
    img: 'assets/world/chestnut-roasting-wok.jpg', position: 'center 50%',
    desc: L(
      'Roasting chestnuts in a wide iron wok filled with black sand; the clip shows a timed stirring minigame with a slow-to-fast heat gauge. Recorded as a street snack activity; stall location and price are not confirmed.',
      '黒い砂を敷き詰めた大きな鉄釜で栗を炒る屋台。ゆっくり→速くの火加減ゲージを見ながら混ぜるタイム制ミニゲームが確認できます。街の軽食として記録していますが、場所や価格は未確認です。',
      '검은 모래를 채운 커다란 무쇠 솥에 밤을 볶는 노점이다. 느림→빠름 화력 게이지를 보며 저어야 하는 제한 시간 미니게임이 확인된다. 도시 간식으로 기록하지만 위치와 가격은 확인되지 않았다.',
      'Maronen in einem großen Eisenwok voller schwarzem Sand rösten; der Clip zeigt ein zeitbasiertes Rühr-Minispiel mit einer Skala von langsam bis schnell. Als städtischer Snack erfasst; Standort und Preis sind nicht bestätigt.',
      'Des châtaignes grillées dans un grand wok en fer rempli de sable noir ; l’extrait montre un mini-jeu de remuage chronométré avec une jauge du lent au rapide. Notées comme snack de rue ; lieu et prix ne sont pas confirmés.',
      'Castañas asadas en un gran wok de hierro lleno de arena negra; el clip muestra un minijuego cronometrado de remover con un medidor de lento a rápido. Registradas como aperitivo callejero; lugar y precio no se confirman.',
      'Castanhas assadas em um grande wok de ferro cheio de areia preta; o clipe mostra um minijogo cronometrado de mexer com um medidor de lento a rápido. Registradas como lanche de rua; local e preço não são confirmados.',
      '在填滿黑砂的大鐵鍋裡翻炒栗子，畫面中是有時間限制、需依「慢→快」火候條攪拌的小遊戲；這裡將它記為街頭小吃活動，攤位位置與價格尚未確認。'
    ),
    related: [R.jobs, R.locations]
  },
  {
    id: 'dice', name: L('Dice poker', 'ダイス・ポーカー', '주사위 포커', 'Würfelpoker', 'Poker aux dés', 'Póquer de dados', 'Pôquer de dados', '骰子'),
    type: T.Tabletop, area: null, location: null, kind: ui.kindFull,
    img: 'assets/world/dice.jpg', position: 'center 50%',
    desc: L(
      'A five-dice table game played against an NPC opponent at a tavern table. Mark dice, reroll the rest and build poker-style hands such as a pair, two pair, three of a kind or five of a kind; the clip shows a Pair vs Pair round with reroll, mark and checkout prompts. Rules and rewards beyond the demo are not confirmed.',
      '酒場の卓でNPCと遊ぶ5個のサイコロを使ったゲーム。残すサイコロを選んで残りを振り直し、ペアやスリーカード、ファイブカードなどの役を狙います。映像では Pair vs Pair の対戦と、振り直し・マーク・チェックアウトの表示が確認できます。体験版以外のルールや報酬は未確認です。',
      '선술집 테이블에서 NPC와 즐기는 주사위 5개 게임이다. 남길 주사위를 표시하고 나머지를 다시 굴려 페어, 투 페어, 트리플, 파이브 카드 같은 족보를 노린다. 영상에는 Pair vs Pair 대전과 리롤·마크·체크아웃 안내가 확인된다. 체험판 외의 규칙과 보상은 확인되지 않았다.',
      'Ein Tischspiel mit fünf Würfeln gegen einen NPC am Wirtshaustisch. Würfel markieren, die übrigen neu werfen und Pokerblätter wie Paar, Zwei Paare, Drilling oder Fünfling sammeln; der Clip zeigt eine Pair-vs-Pair-Runde mit Hinweisen für Neuwurf, Markieren und Auszahlen. Regeln und Belohnungen über die Demo hinaus sind nicht bestätigt.',
      'Un jeu de table à cinq dés contre un PNJ dans une taverne. Marquez les dés à garder, relancez les autres et visez des combinaisons de poker comme la paire, la double paire, le brelan ou le quinté ; l’extrait montre une manche Pair vs Pair avec relance, marquage et validation. Règles et récompenses au-delà de la démo ne sont pas confirmées.',
      'Un juego de mesa con cinco dados contra un PNJ en una taberna. Marca los dados que quieres guardar, vuelve a lanzar el resto y busca combinaciones de póker como pareja, doble pareja, trío o repóker; el clip muestra una ronda Pair vs Pair con indicaciones de relanzar, marcar y cobrar. No se confirman reglas ni recompensas más allá de la demo.',
      'Um jogo de mesa com cinco dados contra um NPC em uma taverna. Marque os dados para guardar, role os restantes de novo e forme combinações de pôquer como par, dois pares, trinca ou cinco iguais; o clipe mostra uma rodada Pair vs Pair com avisos de rolar de novo, marcar e finalizar. Regras e recompensas além da demo não são confirmadas.',
      '在酒館桌上與 NPC 對戰的五顆骰子小遊戲：標記要保留的骰子、重擲其餘骰子，湊出對子、兩對、三條或五條等撲克牌型；畫面可見 Pair VS Pair 對局，以及重擲、標記與結算提示。試玩之外的規則與獎勵尚未確認。'
    ),
    related: [R.map]
  },
  {
    id: 'iron-palm', name: L('Iron palm training', '鉄砂掌', '철사장', 'Eisenhand-Training', 'Entraînement de paume de fer', 'Entrenamiento de palma de hierro', 'Treino de palma de ferro', '鐵砂掌'),
    type: T.Martial, area: A.chong, location: P.chong, kind: ui.kindFull,
    img: 'assets/world/iron-palm.jpg', position: 'center 50%',
    desc: L(
      'A martial-arts training minigame in Chongxiao: drive both hands into a wok of heated iron sand and hit the L2/R2 prompts while watching the heat gauge. It belongs to the region’s hidden-master training; exact stat effects are not published.',
      '重霄で体験できる武術トレーニングのミニゲーム。加熱した鉄砂を入れた大鍋に両手を入れ、火加減ゲージを見ながらL2／R2の合図に合わせて動かします。重霄の隠れた師匠たちの修行の一つですが、具体的なステータス効果は公開されていません。',
      'Chongxiao에서 즐기는 무술 훈련용 미니게임이다. 뜨겁게 달군 쇠모래가 담긴 큰 솥에 양손을 넣고, 화력 게이지를 보며 L2/R2 입력에 맞춰 손을 움직인다. 숨은 고수들의 수련 중 하나지만 구체적인 능력치 효과는 공개되지 않았다.',
      'Ein Kampfkunst-Trainingsminispiel in Chongxiao: Beide Hände in einen Wok mit erhitztem Eisensand tauchen und die L2/R2-Aufforderungen im Blick auf die Hitzeskala ausführen. Es gehört zur Ausbildung bei verborgenen Meistern der Region; genaue Werteffekte sind nicht veröffentlicht.',
      'Un mini-jeu d’entraînement aux arts martiaux à Chongxiao : plonger les deux mains dans un wok de sable de fer chauffé et suivre les invites L2/R2 en surveillant la jauge de chaleur. Il fait partie de la formation auprès des maîtres cachés de la région ; les effets précis sur les statistiques ne sont pas publiés.',
      'Un minijuego de entrenamiento de artes marciales en Chongxiao: meter ambas manos en un wok de arena de hierro caliente y responder a las indicaciones L2/R2 vigilando el medidor de calor. Forma parte del entrenamiento con maestros ocultos de la región; los efectos exactos en las estadísticas no se publican.',
      'Um minijogo de treino de artes marciais em Chongxiao: mergulhar as duas mãos em um wok de areia de ferro aquecida e acertar os comandos L2/R2 enquanto acompanha o medidor de calor. Faz parte do treino com mestres ocultos da região; os efeitos exatos nos atributos não são divulgados.',
      '在重霄進行的武術訓練小遊戲：把雙手插入裝滿灼熱鐵砂的大鍋，盯著火候條並依 L2／R2 提示行動；這是當地隱世名師傳功的一部分，但實際的屬性效果尚未公布。'
    ),
    related: [R.chongxiao, R.combat]
  },
  {
    id: 'stir-fry', name: L('Wok stir-fry', '炒め物', '웍 볶음 요리', 'Wok-Braten', 'Sauté au wok', 'Salteado al wok', 'Refogado na wok', '炒菜'),
    type: T.Food, area: A.chong, location: P.chong, kind: ui.kindFull,
    img: 'assets/world/stir-fry.jpg', position: 'center 50%',
    desc: L(
      'The Blazing Toss wok minigame: toss shrimp and other ingredients over a high flame, balance salt, sugar, MSG, chili powder, vinegar and soy sauce against the Sweet, Savory, Sour, Umami and Spicy flavor axes, and keep the heat in range. Shown with Longqi Shrimp; recipe unlocks and rewards are not listed.',
      '炎を上げる中華鍋のミニゲーム「Blazing Toss」。エビなどの具材を炒めながら、塩・砂糖・味の素・唐辛子粉・酢・醤油を「甘味・塩味・酸味・うま味・辛味」の5軸で調整し、火加減を適正に保ちます。Longqi Shrimpの料理が表示されますが、レシピ解放や報酬は示されていません。',
      '불꽃이 오르는 웍 미니게임 「Blazing Toss」다. 새우 등의 재료를 볶으면서 소금·설탕·MSG·고춧가루·식초·간장을 단맛·짠맛·신맛·감칠맛·매운맛의 다섯 축에 맞춰 조절하고 화력을 적정 범위로 유지한다. Longqi Shrimp 요리가 표시되지만 레시피 해금과 보상은 나오지 않는다.',
      'Das Wok-Minispiel „Blazing Toss“: Garnelen und andere Zutaten über hoher Flamme schwenken, Salz, Zucker, MSG, Chilipulver, Essig und Sojasauce an den fünf Achsen süß, herzhaft, sauer, umami und scharf ausbalancieren und die Hitze im richtigen Bereich halten. Gezeigt wird Longqi Shrimp; Rezept-Freischaltungen und Belohnungen sind nicht gelistet.',
      'Le mini-jeu de wok Blazing Toss : faire sauter crevettes et autres ingrédients à feu vif, équilibrer sel, sucre, MSG, piment en poudre, vinaigre et sauce soja sur les axes sucré, salé, acide, umami et épicé, et garder la cuisson dans la bonne plage. Le plat Longqi Shrimp est montré ; déblocages de recettes et récompenses ne sont pas listés.',
      'El minijuego de wok Blazing Toss: saltear gambas y otros ingredientes a fuego alto, equilibrar sal, azúcar, glutamato, chile en polvo, vinagre y salsa de soja en los ejes dulce, salado, ácido, umami y picante, y mantener el calor en el rango adecuado. Se muestra el plato Longqi Shrimp; no se listan recetas ni recompensas.',
      'O minijogo de wok Blazing Toss: saltear camarões e outros ingredientes em fogo alto, equilibrar sal, açúcar, MSG, pimenta em pó, vinagre e molho de soja nos eixos doce, salgado, ácido, umami e picante, e manter o calor na faixa certa. O prato Longqi Shrimp aparece; receitas e recompensas não são listadas.',
      '鐵鍋火焰小遊戲「Blazing Toss」：大火翻炒蝦仁等食材，用鹽、糖、味精、辣椒粉、醋與醬油調整甜、鹹、酸、鮮、辣五個風味軸，同時把火候維持在合適區間；畫面示範的是龍棲蝦仁，解鎖食譜與獎勵未列出。'
    ),
    related: [R.chongxiao, R.map]
  },
  {
    id: 'hopscotch', name: L('Hopscotch', 'けんけんぱ', '사방치기', 'Himmel und Hölle', 'Marelle', 'Rayuela', 'Amarelinha', '跳房子'),
    type: T.Sport, area: A.nova, location: P.nova, kind: ui.kindNote,
    img: 'assets/world/hopscotch.jpg', position: 'center 50%',
    desc: L(
      'Chalk hopscotch squares painted along a Nova City alley; move down the numbered grid with Leap and Jump prompts. The clip shows the route challenge only; scoring and rewards are not listed.',
      '新啓の路地に描かれたチョークのけんけんぱ。数字のマスをLeapとJumpの操作で進んでいきます。映像ではルート挑戦のみが確認でき、採点や報酬は示されていません。',
      'Nova City 골목에 분필로 그려진 사방치기다. 숫자가 적힌 칸을 Leap와 Jump 조작으로 따라가며 이동한다. 영상에서는 경로 도전만 확인되며 점수와 보상은 나오지 않는다.',
      'Mit Kreide auf eine Gasse in Nova City gemalte Himmel-und-Hölle-Felder; bewege dich mit Leap- und Jump-Eingaben über das nummerierte Raster. Der Clip zeigt nur die Streckenaufgabe; Wertung und Belohnungen sind nicht gelistet.',
      'Une marelle à la craie tracée dans une ruelle de Nova City ; avancez sur les cases numérotées avec les commandes Leap et Jump. L’extrait ne montre que le parcours ; notation et récompenses ne sont pas listées.',
      'Una rayuela dibujada con tiza en un callejón de Nova City; avanza por las casillas numeradas con las indicaciones Leap y Jump. El clip solo muestra el recorrido; no se listan puntuación ni recompensas.',
      'Uma amarelinha desenhada a giz em um beco de Nova City; avance pelas casas numeradas com os comandos Leap e Jump. O clipe mostra apenas o percurso; pontuação e recompensas não são listadas.',
      '畫在新啟巷弄地面的粉筆跳房子，需依 Leap／Jump 提示踩著數字格前進；畫面只展示路線挑戰，計分與獎勵未列出。'
    ),
    related: [R.novaCity, R.map, R.traversal]
  }
];