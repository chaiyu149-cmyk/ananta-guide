import { L, A, T, R, ui } from './shared.mjs';

export const jobs = [
  {
    id: 'patrol', name: L('Patrol officer', '巡回警官', '순찰 경관', 'Streifenpolizist', 'Agent de patrouille', 'Agente de patrulla', 'Agente de patrulha', '巡邏警官'),
    type: T.Investigation, area: A.nova, img: 'assets/world/patrol-officer-street.jpg', position: 'center 45%',
    desc: L(
      'A city investigation job shown with Richie and Lykaia: officers stop pedestrians for checks and keep order on the street. Pay, ranks and unlock conditions are not published.',
      'RichieとLykaiaが登場する街の捜査職。歩行者を呼び止めて職務質問をし、街の秩序を保つ姿が確認できます。給与や階級、解放条件は公開されていません。',
      'Richie와 Lykaia가 등장하는 도시 수사 직업이다. 경관이 보행자를 세워 조회하고 거리 질서를 유지한다. 급여, 계급, 해금 조건은 공개되지 않았다.',
      'Ein Ermittlungsjob der Stadt mit Richie und Lykaia: Beamte halten Passanten für Kontrollen an und sorgen für Ordnung. Lohn, Ränge und Freischaltbedingungen sind nicht veröffentlicht.',
      'Un métier d’enquête urbaine montré avec Richie et Lykaia : les agents contrôlent les passants et maintiennent l’ordre. Salaire, grades et conditions de déblocage ne sont pas publiés.',
      'Un trabajo de investigación urbana mostrado con Richie y Lykaia: los agentes detienen a peatones para controles y mantienen el orden. Sueldo, rangos y requisitos no se publican.',
      'Um emprego de investigação urbana mostrado com Richie e Lykaia: agentes abordam pedestres para verificações e mantêm a ordem na rua. Salário, patentes e requisitos não são divulgados.',
      '與里希（Richie）、萊卡婭（Lykaia）一同展示的城市調查工作：警官會攔查路人、維持街頭秩序。薪資、階級與解鎖條件均未公布。'
    ),
    facts: [{ label: ui.factCharacters, value: L('Richie · Lykaia', 'Richie・Lykaia', 'Richie · Lykaia', 'Richie · Lykaia', 'Richie · Lykaia', 'Richie · Lykaia', 'Richie · Lykaia', '里希・萊卡婭') }],
    related: [R.richie, R.lykaia, R.factions, R.quests]
  },
  {
    id: 'courier', name: L('Courier', '配送員', '배달원', 'Kurier', 'Coursier', 'Repartidor', 'Entregador', '配送員'),
    type: T.Delivery, area: A.nova, img: 'assets/world/courier.jpg', position: 'center 50%',
    desc: L(
      "A delivery job built around pick-up, hauling and drop-off runs, with Taffy's footage showing parcels handled through city traffic. Route rewards and vehicle requirements are not confirmed.",
      '荷物を受け取り、運び、届ける配送の仕事。Taffyの映像では街の交通を縫って荷物を届ける様子が確認できます。ルート報酬や必要車両は未確認です。',
      '짐을 받아 나르고 전달하는 배달 직업이다. Taffy의 영상에서 도심 교통을 뚫고 소포를 옮기는 모습이 확인된다. 노선 보상과 필요 차량은 확인되지 않았다.',
      'Ein Lieferjob aus Abholen, Transportieren und Zustellen; Taffys Aufnahmen zeigen Pakete im Stadtverkehr. Routenbelohnungen und Fahrzeuganforderungen sind nicht bestätigt.',
      'Un métier de livraison enchaînant prise en charge, transport et dépôt, avec des images de Taffy montrant des colis dans la circulation. Récompenses et véhicules requis ne sont pas confirmés.',
      'Un trabajo de reparto basado en recoger, cargar y entregar, con imágenes de Taffy manejando paquetes entre el tráfico. Recompensas de ruta y vehículos necesarios no se confirman.',
      'Um emprego de entrega baseado em coletar, transportar e entregar, com imagens de Taffy levando pacotes pelo trânsito. Recompensas de rota e veículos exigidos não são confirmados.',
      '以取貨、運送、交付為核心的配送工作，塔菲（Taffy）的畫面展示她在車陣中運送包裹。路線獎勵與車輛需求尚未確認。'
    ),
    facts: [{ label: ui.factCharacters, value: L('Taffy', 'Taffy', 'Taffy', 'Taffy', 'Taffy', 'Taffy', 'Taffy', '塔菲') }],
    related: [R.taffy, R.vehicles, R.factions, R.quests]
  },
  {
    id: 'hacker', name: L('Hacker', 'ハッカー', '해커', 'Hacker', 'Pirate informatique', 'Hacker', 'Hacker', '駭客'),
    type: T.Investigation, area: A.nova, img: 'assets/world/hacker.jpg', position: 'center 50%',
    desc: L(
      'A surveillance and signal-tracing job shown with Seymour: read terminals, follow targets and feed data back to the team. How the checks are resolved is not detailed.',
      'Seymourとともに描かれる監視・信号追跡の仕事。端末を読み、対象を追い、チームへデータを送る流れが確認できます。判定方法の詳細は示されていません。',
      'Seymour와 함께 그려지는 감시·신호 추적 직업이다. 단말을 읽고 대상을 추적해 팀에 데이터를 넘긴다. 판정 방식의 세부는 공개되지 않았다.',
      'Ein Überwachungs- und Signalverfolgungsjob mit Seymour: Terminals lesen, Ziele verfolgen und Daten ans Team geben. Wie die Proben aufgelöst werden, ist nicht beschrieben.',
      'Un métier de surveillance et de traque de signaux montré avec Seymour : lire des terminaux, suivre des cibles et renvoyer les données à l’équipe. Le mode de résolution n’est pas détaillé.',
      'Un trabajo de vigilancia y rastreo de señales mostrado con Seymour: leer terminales, seguir objetivos y pasar datos al equipo. No se detalla cómo se resuelven las pruebas.',
      'Um emprego de vigilância e rastreamento de sinais mostrado com Seymour: ler terminais, seguir alvos e enviar dados à equipe. Como as checagens são resolvidas não é detalhado.',
      '與賽默（Seymour）一同展示的監控與訊號追蹤工作：讀取終端、追蹤目標、把資料回傳給團隊。實際判定方式沒有詳細說明。'
    ),
    facts: [{ label: ui.factCharacters, value: L('Seymour', 'Seymour', 'Seymour', 'Seymour', 'Seymour', 'Seymour', 'Seymour', '賽默') }],
    related: [R.seymour, R.vehicles, R.quests]
  },
  {
    id: 'driver', name: L('Cab driver', 'タクシー運転手', '택시 기사', 'Taxifahrer', 'Chauffeur de taxi', 'Taxista', 'Motorista de táxi', '計程車司機'),
    type: T.Driving, area: A.nova, img: 'assets/world/cab-driver-traffic.jpg', position: 'center 50%',
    desc: L(
      'A driving job linked to Bai Jing: pick up fares and drive them through Nova City traffic for a calmer change from street races. Fare rules and vehicle requirements are not listed.',
      'Bai Jingと結びつく運転の仕事。乗客を拾って新啓の交通の中を送り届ける、ストリートレースとはまた違う落ち着いた走りができます。運賃規定や必要車両は示されていません。',
      'Bai Jing과 연결된 운전 직업이다. 손님을 태워 Nova City 교통 속을 달리며 스트리트 레이스와는 다른 차분한 운전을 한다. 요금 규칙과 필요 차량은 나오지 않는다.',
      'Ein Fahrjob rund um Bai Jing: Fahrgäste aufnehmen und durch den Verkehr von Nova City kutschieren – ruhiger als Straßenrennen. Tarifregeln und Fahrzeuganforderungen fehlen.',
      'Un métier de conduite lié à Bai Jing : prendre des clients et les conduire dans la circulation de Nova City, plus calme que les courses de rue. Tarifs et véhicules requis ne sont pas listés.',
      'Un trabajo de conducción vinculado a Bai Jing: recoger pasajeros y llevarlos por el tráfico de Nova City, más tranquilo que las carreras. No se listan tarifas ni vehículos necesarios.',
      'Um emprego de motorista ligado a Bai Jing: pegar passageiros e levá-los pelo trânsito de Nova City, mais tranquilo que as corridas. Tarifas e veículos exigidos não são listados.',
      '與白璟（Bai Jing）連結的駕駛工作：接載乘客、穿梭新啟車陣，比街頭賽車輕鬆許多。計費規則與車輛需求未列出。'
    ),
    facts: [{ label: ui.factCharacters, value: L('Bai Jing', 'Bai Jing', 'Bai Jing', 'Bai Jing', 'Bai Jing', 'Bai Jing', 'Bai Jing', '白璟') }],
    related: [R.baiJing, R.vehicles]
  },
  {
    id: 'chef', name: L('Chef', 'シェフ', '셰프', 'Koch', 'Chef cuisinier', 'Cocinero', 'Cozinheiro', '廚師'),
    type: T.FoodService, area: A.nova, img: 'assets/world/chef.jpg', position: 'center 50%',
    desc: L(
      "Kitchen work glimpsed in early footage: prepare food at a counter and serve hungry customers. The cook's identity and the full job details remain unconfirmed.",
      '初期映像で垣間見える厨房の仕事。カウンターで料理を作り、お腹をすかせた客に提供します。料理人の正体や仕事の全容は未確認です。',
      '초기 영상에서 엿보이는 주방 직업이다. 카운터에서 음식을 만들어 배고픈 손님에게 제공한다. 요리사의 정체와 직업의 전체 내용은 확인되지 않았다.',
      'Küchenarbeit aus frühem Material: am Tresen Essen zubereiten und hungrige Gäste bedienen. Identität der Köchin oder des Kochs und alle Details bleiben unbestätigt.',
      'Un travail de cuisine entrevu dans les premières images : préparer des plats au comptoir et servir des clients affamés. L’identité du cuisinier et les détails complets restent à confirmer.',
      'Trabajo de cocina visto en imágenes tempranas: preparar comida en la barra y servir a clientes hambrientos. La identidad del cocinero y los detalles completos no se confirman.',
      'Trabalho de cozinha visto em imagens iniciais: preparar comida no balcão e servir clientes famintos. A identidade do cozinheiro e todos os detalhes não são confirmados.',
      '早期畫面中驚鴻一瞥的廚房工作：在櫃檯備餐並端給飢腸轆轆的客人。廚師身分與工作完整內容尚未確認。'
    ),
    facts: [{ label: ui.factCharacters, value: ui.none }],
    related: [R.activities, R.beginner]
  }
];