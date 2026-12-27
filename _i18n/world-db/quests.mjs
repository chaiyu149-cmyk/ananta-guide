import { L, A, T, P, R, ui } from './shared.mjs';

export const quests = [
  {
    id: 'traffic-jam', name: L('The traffic jam', '渋滞の一場面', '교통 체증 장면', 'Der Stau', 'L’embouteillage', 'El atasco', 'O engarrafamento', '塞車事件'),
    type: T.Story, area: A.nova, jobArea: ui.none,
    characters: L('Captain · Taffy', 'Captain・Taffy', 'Captain · Taffy', 'Captain · Taffy', 'Captain · Taffy', 'Captain · Taffy', 'Captain · Taffy', '隊長・塔菲'),
    img: 'assets/world/quest-traffic-jam-scene.jpg', position: 'center 50%',
    desc: L(
      'The opening beat where a traffic jam tangles Captain and Taffy into the story. Treat this as a descriptive scene label rather than an official quest name, and note that rewards have not been published.',
      '渋滞に巻き込まれたCaptainとTaffyが物語へ引き込まれる序盤の一場面。公式クエスト名ではなく説明用のラベルで、報酬は公開されていません。',
      '교통 체증에 얽힌 Captain과 Taffy가 이야기로 끌려 들어가는 초반 장면이다. 공식 퀘스트명이 아닌 설명용 라벨이며 보상은 공개되지 않았다.',
      'Der Einstiegsmoment, in dem ein Stau Captain und Taffy in die Geschichte zieht. Beschreibendes Szenenlabel, kein offizieller Questname; Belohnungen sind nicht veröffentlicht.',
      'Le moment d’ouverture où un embouteillage entraîne Captain et Taffy dans l’histoire. Libellé descriptif de scène, pas un nom officiel de quête ; les récompenses ne sont pas publiées.',
      'La escena inicial en la que un atasco enreda a Captain y Taffy en la historia. Es una etiqueta descriptiva, no un nombre oficial de misión; no se publican recompensas.',
      'A cena de abertura em que um engarrafamento envolve Captain e Taffy na história. É um rótulo descritivo de cena, não um nome oficial de missão; recompensas não são divulgadas.',
      '開場時，Captain 與 Taffy 因交通事故塞車而被捲入故事。請把它視為描述性的場景標籤，而非官方任務名；獎勵未公布。'
    ),
    related: [R.captain, R.taffy, R.factions, R.beginner]
  },
  {
    id: 'return', name: L('Return to Chongxiao', '重霄へ戻る', 'Chongxiao로의 귀환', 'Rückkehr nach Chongxiao', 'Retour à Chongxiao', 'Regreso a Chongxiao', 'Retorno a Chongxiao', '重返重霄'),
    type: T.Story, area: A.chong, jobArea: P.chong,
    characters: ui.none,
    img: 'assets/world/quest-return-scene.jpg', position: 'center 50%',
    desc: L(
      'A story step that brings the cast back to Chongxiao & Lingyun. The name describes the scene; no official quest title, route or reward has been shown.',
      '一行が重霄・凌雲へ戻る物語の一歩。名称は場面を説明するもので、公式のクエスト名や行程、報酬は示されていません。',
      '일행이 Chongxiao & Lingyun으로 돌아오는 스토리 단계다. 이름은 장면을 설명하는 말이며 공식 퀘스트명, 경로, 보상은 나오지 않았다.',
      'Ein Storyschritt, der die Gruppe nach Chongxiao & Lingyun zurückbringt. Der Name beschreibt die Szene; offizieller Questtitel, Route oder Belohnung fehlen.',
      'Une étape scénarisée qui ramène le groupe à Chongxiao & Lingyun. Le nom décrit la scène ; pas de titre officiel, d’itinéraire ni de récompense montrés.',
      'Un paso argumental que devuelve al grupo a Chongxiao & Lingyun. El nombre describe la escena; no se muestran título oficial, ruta ni recompensa.',
      'Uma etapa da história que leva o grupo de volta a Chongxiao & Lingyun. O nome descreve a cena; título oficial, rota e recompensa não são mostrados.',
      '故事中讓一行人回到重霄與凌雲的段落。這個名稱只是在描述場景，官方任務名、路線與獎勵都未展示。'
    ),
    related: [R.chongxiao, R.overviewTrailer]
  },
  {
    id: 'patrol', name: L('Richie’s patrol', 'Richieの巡回', 'Richie의 순찰', 'Richies Streife', 'La patrouille de Richie', 'La patrulla de Richie', 'A patrulha de Richie', '里希的巡邏'),
    type: T.CityJob, area: A.nova,
    jobArea: L('Patrol officer', '巡回警官', '순찰 경관', 'Streifenpolizist', 'Agent de patrouille', 'Agente de patrulla', 'Agente de patrulha', '巡邏警官'),
    characters: P.richie,
    img: 'assets/world/quest-patrol.jpg', position: 'center 50%',
    desc: L(
      'Patrol checks and street stops played with Richie — the playable slice of the patrol officer job. It stands for a job showcase, not a confirmed repeatable mission or reward list.',
      'Richieとともに体験する職務質問や呼び止め。巡回警官という仕事のプレイアブルな一場面を表すラベルで、繰り返し可能な任務や報酬一覧の確認ではありません。',
      'Richie와 함께하는 조회와 검문 장면으로, 순찰 경관 직업의 플레이 가능한 일부다. 반복 가능한 임무나 보상 목록이 확인된 것은 아니다.',
      'Kontrollen und Anhalte mit Richie – der spielbare Ausschnitt des Jobs Streifenpolizist. Steht für eine Job-Demo, nicht für eine bestätigte wiederholbare Mission oder Belohnungsliste.',
      'Contrôles et interpellations joués avec Richie : l’extrait jouable du métier d’agent de patrouille. Représente une démo de métier, pas une mission répétable ni une liste de récompenses confirmées.',
      'Controles y paradas callejeras jugadas con Richie: la porción jugable del oficio de agente de patrulla. Representa una muestra de oficio, no una misión repetible ni recompensas confirmadas.',
      'Verificações e abordagens jogadas com Richie: o trecho jogável do ofício de agente de patrulha. Representa uma demonstração de emprego, não uma missão repetível ou lista de recompensas.',
      '與里希一起經歷的盤查與臨檢，是巡邏警官工作的可玩片段。它代表的是職業展示，不是已確認可重複的任務或獎勵清單。'
    ),
    related: [R.jobs, R.richie, R.beginner, R.factions]
  },
  {
    id: 'hacking', name: L('Seymour’s signal work', 'Seymourの信号業務', 'Seymour의 신호 작업', 'Seymours Signalarbeit', 'Le travail de signal de Seymour', 'El trabajo de señal de Seymour', 'O trabalho de sinal de Seymour', '賽默的訊號作業'),
    type: T.CityJob, area: A.nova,
    jobArea: L('Hacker', 'ハッカー', '해커', 'Hacker', 'Pirate informatique', 'Hacker', 'Hacker', '駭客'),
    characters: P.seymour,
    img: 'assets/world/quest-hacking-signal.jpg', position: 'center 50%',
    desc: L(
      'A hacking segment with Seymour: tracing a signal across terminals while the team watches. It stands for the hacker job in play; rewards and repeatability are unconfirmed.',
      'Seymourと進めるハッキングの一幕。端末をたどって信号を追い、チームが見守ります。ハッカーという仕事のプレイ場面を表すラベルで、報酬や繰り返し可否は未確認です。',
      'Seymour와 함께하는 해킹 장면이다. 단말을 오가며 신호를 추적하고 팀이 지켜본다. 해커 직업의 플레이 장면을 나타내며 보상과 반복 가능 여부는 확인되지 않았다.',
      'Ein Hacking-Abschnitt mit Seymour: ein Signal über Terminals verfolgen, während das Team zusieht. Steht für den Job Hacker im Spiel; Belohnungen und Wiederholbarkeit sind unbestätigt.',
      'Une séquence de piratage avec Seymour : suivre un signal d’un terminal à l’autre sous les yeux de l’équipe. Représente le métier de pirate en jeu ; récompenses et répétabilité ne sont pas confirmées.',
      'Una secuencia de hackeo con Seymour: rastrear una señal entre terminales mientras el equipo observa. Representa el oficio de hacker en juego; recompensas y repetibilidad no se confirman.',
      'Um trecho de hacking com Seymour: rastrear um sinal entre terminais enquanto a equipe observa. Representa o ofício de hacker em jogo; recompensas e repetibilidade não são confirmadas.',
      '與賽默一起進行的駭客片段：在終端之間追蹤訊號，團隊從旁關注。它代表駭客工作的實際遊玩場面，獎勵與可否重複尚未確認。'
    ),
    related: [R.jobs, R.seymour, R.beginner, R.vehicles]
  },
  {
    id: 'courier', name: L('Courier deliveries', '配送の仕事', '배달 업무', 'Kurierlieferungen', 'Livraisons de coursier', 'Entregas de repartidor', 'Entregas de entregador', '配送員送貨'),
    type: T.CityJob, area: A.nova,
    jobArea: L('Courier', '配送員', '배달원', 'Kurier', 'Coursier', 'Repartidor', 'Entregador', '配送員'),
    characters: P.taffy,
    img: 'assets/world/quest-courier-scene.jpg', position: 'center 50%',
    desc: L(
      "Taffy's parcel runs show how courier work moves through traffic. The scene is a job showcase; pay, routes and progression are not published.",
      'Taffyが荷物を届ける様子から、配送の仕事が交通の中をどう動くかが分かります。仕事の実演場面であり、報酬やルート、成長要素は公開されていません。',
      'Taffy가 소포를 옮기는 모습을 통해 배달 업무가 교통 속을 어떻게 움직이는지 보여 준다. 직업 시연 장면이며 급여, 노선, 성장 요소는 공개되지 않았다.',
      'Taffys Paketfahrten zeigen, wie Kurierarbeit durch den Verkehr fließt. Die Szene ist eine Job-Demo; Lohn, Routen und Fortschritt sind nicht veröffentlicht.',
      'Les tournées de colis de Taffy montrent comment le métier de coursier circule dans le trafic. La scène est une démo de métier ; paie, itinéraires et progression ne sont pas publiés.',
      'Los repartos de paquetes de Taffy muestran cómo el trabajo de repartidor avanza entre el tráfico. La escena es una muestra de oficio; sueldo, rutas y progresión no se publican.',
      'As entregas de pacotes de Taffy mostram como o trabalho de entregador circula pelo trânsito. A cena é uma demonstração de emprego; pagamento, rotas e progressão não são divulgados.',
      '塔菲運送包裹的過程展示配送工作如何穿梭車陣。這是職業展示片段，薪資、路線與成長機制均未公布。'
    ),
    related: [R.jobs, R.taffy, R.beginner, R.vehicles]
  }
];