const SOURCES = {
  en: {
    title: 'Sources and verification notes',
    body: 'The no-character-gacha and recruitment-route statements come from developer interviews and official store/character materials. Exact unlock missions, affinity thresholds and launch roster timing had not been published in a dedicated unlock table at the time of review.',
    famitsu: 'Famitsu developer interview',
    official: 'Official ANANTA site',
    psblog: 'PlayStation.Blog launch overview',
    icy: 'Icy Veins interview summary'
  },
  ja: {
    title: '出典と確認方針',
    body: 'キャラクターガチャがないことと加入ルートについては、開発者インタビューおよび公式ストア・キャラクター資料に基づきます。具体的な解放ミッション、親密度の条件、ローンチ時ロスターの解禁順は、確認時点で専用の公式一覧が公開されていませんでした。',
    famitsu: 'ファミ通の開発者インタビュー',
    official: 'ANANTA公式サイト',
    psblog: 'PlayStation.Blogのローンチ概要',
    icy: 'Icy Veinsのインタビューまとめ'
  },
  ko: {
    title: '출처 및 검증 메모',
    body: '캐릭터 가챠가 없다는 점과 영입 경로는 개발자 인터뷰, 공식 스토어 및 캐릭터 자료를 바탕으로 정리했습니다. 정확한 해금 임무, 호감도 기준, 출시 로스터 해금 순서는 확인 시점에 별도 공식 표로 공개되지 않았습니다.',
    famitsu: 'Famitsu 개발자 인터뷰',
    official: 'ANANTA 공식 사이트',
    psblog: 'PlayStation.Blog 출시 개요',
    icy: 'Icy Veins 인터뷰 요약'
  },
  de: {
    title: 'Quellen und Prüfhinweise',
    body: 'Die Aussagen zu fehlendem Charakter-Gacha und den Rekrutierungswegen basieren auf Entwicklerinterviews sowie offiziellen Store- und CharakterMaterialien. Genaue Freischaltmissionen, Affinitätsschwellen und die Reihenfolge des Launch-Kaders waren zum Prüfzeitpunkt nicht in einer eigenen offiziellen Tabelle veröffentlicht.',
    famitsu: 'Famitsu-Entwicklerinterview',
    official: 'Offizielle ANANTA-Website',
    psblog: 'PlayStation.Blog-Startübersicht',
    icy: 'Icy-Veins-Interviewzusammenfassung'
  },
  fr: {
    title: 'Sources et notes de vérification',
    body: 'Les informations sur l’absence de gacha de personnages et les voies de recrutement proviennent d’interviews des développeurs et de documents officiels. Les missions de déblocage précises, seuils d’affinité et ordre d’arrivée du roster n’étaient pas publiés dans un tableau dédié au moment de la vérification.',
    famitsu: 'Interview développeurs de Famitsu',
    official: 'Site officiel ANANTA',
    psblog: 'Aperçu de lancement sur PlayStation.Blog',
    icy: 'Résumé d’interviews par Icy Veins'
  },
  es: {
    title: 'Fuentes y notas de verificación',
    body: 'Las afirmaciones sobre la ausencia de gacha de personajes y las rutas de reclutamiento proceden de entrevistas con desarrolladores y materiales oficiales. Las misiones de desbloqueo exactas, los umbrales de afinidad y el orden del plantel de lanzamiento no se habían publicado en una tabla oficial específica en el momento de revisar.',
    famitsu: 'Entrevista a desarrolladores en Famitsu',
    official: 'Sitio oficial de ANANTA',
    psblog: 'Resumen de lanzamiento en PlayStation.Blog',
    icy: 'Resumen de entrevistas de Icy Veins'
  },
  'pt-BR': {
    title: 'Fontes e notas de verificação',
    body: 'As informações sobre a ausência de gacha de personagens e as rotas de recrutamento vêm de entrevistas com desenvolvedores e materiais oficiais. As missões exatas de desbloqueio, os limiares de afinidade e a ordem do elenco de lançamento não haviam sido publicados em uma tabela oficial específica no momento da revisão.',
    famitsu: 'Entrevista com desenvolvedores na Famitsu',
    official: 'Site oficial da ANANTA',
    psblog: 'Visão geral de lançamento no PlayStation.Blog',
    icy: 'Resumo de entrevistas da Icy Veins'
  },
  'zh-Hant': {
    title: '來源與查證備註',
    body: '「沒有角色轉蛋」與招募途徑的說法來自開發者訪談及官方商店、角色資料；實際解鎖任務、好感門檻與開服角色開放順序，在本次檢查時尚未有獨立官方表列。',
    famitsu: 'Famitsu 開發者訪談',
    official: 'ANANTA 官方網站',
    psblog: 'PlayStation.Blog 上市介紹',
    icy: 'Icy Veins 訪談整理'
  }
};

const PROFILE_LABEL = {
  en: 'Character profile',
  ja: 'キャラクター資料',
  ko: '캐릭터 도감',
  de: 'Charakterprofil',
  fr: 'Fiche personnage',
  es: 'Ficha del personaje',
  'pt-BR': 'Ficha do personagem',
  'zh-Hant': '角色資料'
};

const PAGE_COPY = {
  'character-unlocks': {
    en: {
      tocEvidence: 'Unlock evidence',
      tocRoster: 'Cast hooks',
      tocChecklist: 'Recruitment checklist',
      tocFaq: 'Unlock FAQ',
      evidenceTitle: 'Character unlock routes: what is actually documented',
      imageAlt: 'ANANTA characters in an urban exploration scene representing story, jobs and crew switching.',
      lead: 'The safest launch-day assumption is that playable characters are earned through account progression rather than purchased through a character banner. Developer interviews describe the Captain arriving first, core allies appearing through the story, and other characters being encountered in the city before their personal or friendship routes are developed.',
      routeHead: ['Route', 'Reported pattern', 'Verify in the live client'],
      routes: [
        ['Main story', 'Core crew members are tied to the central narrative.', 'The exact chapter, quest name and party-switch tutorial can differ from pre-release demos.'],
        ['Personal and side quest chains', 'Character-focused missions can deepen a relationship or introduce an ally connected to that chain.', 'Check whether the quest has level, job, reputation or prior-quest requirements before assuming it is missable.'],
        ['City encounters, jobs and affinity', 'Characters follow daily routines, and job loops such as delivery or police work can connect progression to their role.', 'Gifts, affinity points, job rank and dialogue choices should be read from the live menu; pre-release numbers are not final.'],
        ['City NPC recruitment', 'Developers have described a large NPC population, with some citizens potentially becoming recruits.', 'Do not assume every named NPC or quest giver is playable; wait for an in-game recruitment prompt or official roster confirmation.']
      ],
      rosterTitle: 'Confirmed public cast hooks, not an unlock schedule',
      rosterNote: 'The table below summarizes gameplay identities shown in official materials. It is not a claim that every character is immediately available or has a published recruitment quest.',
      rosterHead: ['Character', 'Public gameplay hook', 'Dossier'],
      roster: [
        ['Captain', 'The chosen protagonist and squad nexus, with traversal, combat and investigation tools shown in official footage.', 'captain'],
        ['Taffy', 'A Cat Express courier whose delivery work, mobility, close-range combat and support abilities are tied to her role.', 'taffy'],
        ['Richie', 'An NCCA officer connected to investigation actions, melee combos and marksmanship.', 'richie'],
        ['Seymour', 'A hacker and tracker associated with surveillance, drones and electronic systems.', 'seymour']
      ],
      checklistTitle: 'First-session recruitment checklist',
      checklistDesc: 'A practical order for checking unlock systems without relying on pre-launch rumors.',
      steps: [
        'Follow the main story until squad switching and the first character-job prompts are introduced.',
        'Open the quest log and separate active main quests, character chains, jobs and city activities.',
        'When a character route appears, finish its prerequisite story or job objective before spending limited gifts.',
        'Talk to marked city contacts and check whether dialogue, affinity or reputation requirements are displayed.',
        'Test newly joined characters in low-risk exploration to compare traversal, job actions and combat range.',
        'Record the exact unlock quest or requirement for future updates; do not use third-party codes as character unlock proof.'
      ],
      linksLead: 'After unlocking your first crew, compare their combat and traversal tools in the',
      gameplayLink: 'gameplay systems guide',
      beginnerLink: 'first-session beginner checklist',
      monetizationLead: 'For the spending model, see the',
      gachaLink: 'gacha and monetization tracker',
      rerollLead: 'Because character pulls are not the advertised acquisition model, a reroll loop is not the same as in a gacha RPG; see the',
      rerollLink: 'reroll explanation',
      faqTitle: 'Character unlock FAQ',
      faqIntro: 'Answers distinguish developer-reported systems from details that still require a live-client check.',
      faqs: [
        ['Are all ANANTA characters free?', 'Interviews report no character gacha and describe characters being earned through play. The final store terms, post-launch roster and any paid character-related shortcuts still need confirmation in the global release client.'],
        ['How do you unlock Taffy, Richie or Seymour?', 'Their exact recruitment missions had not been published as a reliable step-by-step schedule before launch. Prioritize the main story, character quest chains and associated job or affinity systems rather than following guessed chapter numbers.'],
        ['Can I choose a male or female Captain?', 'Yes. Official materials and interviews state that a female Captain is available in addition to the male option. This is a protagonist choice, not a gacha unlock.'],
        ['Do gifts and affinity definitely recruit characters?', 'Friendship and gift interactions have been described as part of character relationships, but exact affinity thresholds, gift preferences and whether every character uses the same recruitment rule were not fully detailed.'],
        ['Is rerolling useful for character unlocks?', 'There is no advertised character banner to reroll. Account creation, protagonist appearance and early story choices should not be treated like limited gacha pulls unless the live game introduces a confirmed random recruitment system.']
      ]
    },
    ja: {
      tocEvidence: '解放情報',
      tocRoster: '公開された役割',
      tocChecklist: '加入チェックリスト',
      tocFaq: '加入FAQ',
      evidenceTitle: 'キャラクター加入ルート：公式情報と未確認事項',
      imageAlt: '都市探索シーンに描かれたANANTAのキャラクター。物語、仕事、メンバー切り替えを表すイメージ。',
      lead: 'ローンチ時の安全な前提は、プレイ進行によって操作キャラクターを得る設計であり、キャラクターバナーで購入する設計ではないということです。開発者インタビューでは、まず主人公のキャプテンが登場し、メインストーリーで中心メンバーが加わり、その後、街で出会ったキャラクターの個人ルートや交友関係が描かれると説明されています。',
      routeHead: ['ルート', '報告されている流れ', '実機で確認する点'],
      routes: [
        ['メインストーリー', '中心メンバーは本編の流れに結び付いています。', '必要な章、クエスト名、パーティー切り替えチュートリアルは体験版と異なる可能性があります。'],
        ['個人・サイドクエスト', 'キャラクターに焦点を当てたクエストで関係が深まり、関連する人物が加わることがあります。', '前提レベル、仕事、評判、先行クエストがあるかをクエストログで確認します。'],
        ['街の出会い、仕事、親密度', 'キャラクターは生活リズムを持ち、配送や警察業務などの仕事が成長や役割と結び付くとされています。', 'ギフト、親密度、仕事ランク、会話選択は正式版の表示を優先し、体験版の数値を最終値とみなさないでください。'],
        ['市民のスカウト', '多数のNPCがおり、市民の中には仲間にできる人物がいると説明されています。', '名前のあるNPCやクエスト依頼者が全員プレイアブルとは限りません。加入表示または公式ロスターを待ちます。']
      ],
      rosterTitle: '加入日程ではなく、公開済みの玩法上の肩書き',
      rosterNote: '公式資料で示された役割をまとめた表です。全員が即時解放される、または加入クエストが公開済みという意味ではありません。',
      rosterHead: ['キャラクター', '公開された玩法の特徴', '資料ページ'],
      roster: [
        ['キャプテン', '選択式の主人公であり、移動、戦闘、捜査ツールを持つチームの要として描かれています。', 'captain'],
        ['タフィー', 'Cat Expressの配達員。配送ループ、機動力、近接戦闘、支援能力が役割と結び付いています。', 'taffy'],
        ['リキ', 'NCCAの警官。捜査行動、近接コンボ、射撃に関連付けられています。', 'richie'],
        ['セモア', '監視、ドローン、電子システムに関わるハッカー兼トラッカー。', 'seymour']
      ],
      checklistTitle: '初回セッションの加入確認リスト',
      checklistDesc: '発売前の噂に頼らず、解放システムを確認するための手順です。',
      steps: [
        'メインストーリーを進め、メンバー切り替えと最初の仕事チュートリアルを確認する。',
        'クエストログでメイン、キャラクタークエスト、仕事、街の活動を分けて確認する。',
        'キャラクタールートが出たら、限定ギフトを使う前に前提ストーリーや仕事目標を終わらせる。',
        '印のある街のNPCと会話し、親密度、評判、会話条件が表示されるか確認する。',
        '新しい仲間を安全な探索で試し、移動、仕事行動、戦闘距離を比較する。',
        '後で更新できるよう、実際の解放クエストと条件を記録する。第三者のコードを加入証明として使わない。'
      ],
      linksLead: '最初の編成を解放した後は、',
      gameplayLink: '玩法システム解説',
      beginnerLink: '初回プレイのチェックリスト',
      monetizationLead: '課金モデルについては',
      gachaLink: 'ガチャ・課金トラッカー',
      rerollLead: 'キャラクター購入型のガチャが宣伝されていないため、リセマラは一般的なガチャRPGと同じではありません。',
      rerollLink: 'リセマラ解説',
      faqTitle: 'キャラクター加入FAQ',
      faqIntro: '開発者が説明した内容と、実機確認が必要な内容を分けています。',
      faqs: [
        ['ANANTAのキャラクターは全員無料ですか？', 'インタビューではキャラクターガチャはなく、プレイで獲得すると報じられています。ただし最終的なストア規約、ローンチ後のロスター、有料の時短要素は世界版クライアントで確認が必要です。'],
        ['タフィー、リキ、セモアはどう解放しますか？', '発売前に信頼できる正確な任務手順は公開されていません。推測される章番号よりも、メインストーリー、キャラクタークエスト、関連する仕事や親密度システムを優先してください。'],
        ['男性・女性どちらのキャプテンも選べますか？', 'はい。公式資料とインタビューでは男性に加えて女性キャプテンも選択できるとされています。これは主人公の選択であり、ガチャ解放ではありません。'],
        ['ギフトや親密度は必ず加入につながりますか？', '交友やギフトはキャラクター関係の一部として説明されていますが、正確な親密度の閾値、好み、全キャラ共通の加入ルールはすべて詳細化されていません。'],
        ['リセマラは必要ですか？', 'キャラクターバナーを引く仕組みが宣伝されていないため、リセマラの主対象はありません。正式版でランダム募集システムが追加されない限り、主人公の外見や序盤の選択を限定ガチャのように扱わないでください。']
      ]
    },
    ko: {
      tocEvidence: '해금 근거',
      tocRoster: '캐릭터 역할',
      tocChecklist: '영입 체크리스트',
      tocFaq: '영입 FAQ',
      evidenceTitle: '캐릭터 영입 경로: 확인된 내용과 미확인 사항',
      imageAlt: '도시 탐험 장면의 ANANTA 캐릭터. 스토리, 직업, 파티 교체를 나타내는 이미지.',
      lead: '출시일의 안전한 기본 가정은 플레이 진행으로 플레이 가능한 캐릭터를 얻는 것이며 캐릭터 배너 구매가 아니라는 점입니다. 개발자 인터뷰에서는 캡틴이 먼저 등장하고 메인 스토리에서 핵심 동료가 합류하며, 이후 도시에서 만난 캐릭터의 개인 루트와 우정 관계가 전개된다고 설명했습니다.',
      routeHead: ['경로', '보고된 방식', '실제 클라이언트 확인 사항'],
      routes: [
        ['메인 스토리', '핵심 대원은 중심 서사와 연결됩니다.', '정확한 챕터, 퀘스트 이름, 파티 전환 튜토리얼은 체험판과 다를 수 있습니다.'],
        ['개인 및 사이드 퀘스트', '캐릭터 중심 임무가 관계를 깊게 하거나 관련 인물을 동료로 만들 수 있습니다.', '높이, 직업, 평판, 선행 퀘스트 요구가 있는지 퀘스트 로그를 확인하세요.'],
        ['도시 조우, 직업, 호감도', '캐릭터는 일과를 가지며 배달이나 경찰 같은 직업 루프가 역할 및 성장과 연결된다고 알려졌습니다.', '선물, 호감도, 직업 등급, 대화 선택은 라이브 메뉴를 우선하며 사전 수치를 최종값으로 가정하지 마세요.'],
        ['도시 NPC 영입', '개발자는 다수의 NPC가 있고 일부 시민을 영입할 수 있다고 설명했습니다.', '모든 이름 있는 NPC나 퀘스트 의뢰인이 플레이 가능한 것은 아닙니다. 게임 내 영입 안내나 공식 로스터를 기다리세요.']
      ],
      rosterTitle: '해금 일정이 아니라 공개된 플레이 역할',
      rosterNote: '공식 자료에 나타난 역할을 정리한 표입니다. 모든 캐릭터가 즉시 이용 가능하거나 영입 퀘스트가 공개됐다는 뜻은 아닙니다.',
      rosterHead: ['캐릭터', '공개된 플레이 특징', '도감'],
      roster: [
        ['캡틴', '선택 가능한 주인공이자 이동, 전투, 수사 도구를 가진 분대의 중심으로 묘사됩니다.', 'captain'],
        ['타피', 'Cat Express 배달원으로 배달 루프, 기동성, 근접 전투와 지원 능력이 역할과 연결됩니다.', 'taffy'],
        ['리키', 'NCCA 경찰관으로 수사 행동, 근접 콤보, 사격과 연결됩니다.', 'richie'],
        ['세이머', '감시, 드론, 전자 시스템과 관련된 해커이자 추적자입니다.', 'seymour']
      ],
      checklistTitle: '첫 세션 영입 체크리스트',
      checklistDesc: '출시 전 루머에 의존하지 않고 해금 시스템을 확인하기 위한 순서입니다.',
      steps: [
        '분대 전환과 첫 직업 안내가 나올 때까지 메인 스토리를 진행하세요.',
        '퀘스트 로그에서 메인, 캐릭터 연쇄, 직업, 도시 활동을 구분하세요.',
        '캐릭터 루트가 보이면 제한 선물을 쓰기 전에 선행 스토리나 직업 목표를 완료하세요.',
        '표시된 도시 NPC와 대화하고 대화, 호감도, 평판 요구가 보이는지 확인하세요.',
        '새 동료를 위험이 낮은 탐험에서 시험하며 이동, 직업 행동, 전투 거리를 비교하세요.',
        '나중 업데이트를 위해 실제 해금 퀘스트와 조건을 기록하세요. 제3자 코드를 영입 증거로 사용하지 마세요.'
      ],
      linksLead: '첫 분대를 해금한 뒤에는',
      gameplayLink: '게임플레이 시스템 가이드',
      beginnerLink: '첫 세션 초보자 체크리스트',
      monetizationLead: '과금 모델은',
      gachaLink: '가챠 및 과금 추적',
      rerollLead: '캐릭터 뽑기가 광고된 획득 모델이 아니므로 리세마라가 일반 가챠 RPG와 같지 않습니다.',
      rerollLink: '리세마라 설명',
      faqTitle: '캐릭터 영입 FAQ',
      faqIntro: '개발자가 보고한 시스템과 라이브 클라이언트 확인이 필요한 세부 사항을 구분합니다.',
      faqs: [
        ['ANANTA 캐릭터는 모두 무료인가요?', '인터뷰에서는 캐릭터 가챠가 없고 플레이로 획득한다고 보고했습니다. 다만 최종 스토어 약관, 출시 후 로스터, 유료 시간 단축 요소는 글로벌 정식 클라이언트에서 확인해야 합니다.'],
        ['타피, 리키, 세이머는 어떻게 해금하나요?', '신뢰할 수 있는 정확한 임무 순서는 출시 전에 공개되지 않았습니다. 추측된 챕터 번호보다 메인 스토리, 캐릭터 퀘스트, 관련 직업이나 호감도 시스템을 우선하세요.'],
        ['남녀 캡틴을 선택할 수 있나요?', '네. 공식 자료와 인터뷰에서 남성 옵션과 함께 여성 캡틴도 선택할 수 있다고 밝혔습니다. 이는 주인공 선택이며 가챠 해금이 아닙니다.'],
        ['선물과 호감도가 반드시 영입으로 이어지나요?', '우정과 선물은 캐릭터 관계의 일부로 설명됐지만 정확한 호감도 기준, 선물 선호도, 모든 캐릭터에 동일한 영입 규칙이 있는지는 완전히 공개되지 않았습니다.'],
        ['리세마라가 필요한가요?', '광고된 캐릭터 배너가 없어 리세마라 대상이 없습니다. 라이브 게임에 확인된 랜덤 영입 시스템이 생기지 않는 한 주인공 외형과 초반 선택을 한정 뽑기처럼 취급하지 마세요.']
      ]
    },
    de: {
      tocEvidence: 'Freischaltwege',
      tocRoster: 'Rollen im Überblick',
      tocChecklist: 'Rekrutierungs-Checkliste',
      tocFaq: 'Freischalt-FAQ',
      evidenceTitle: 'Wie Charaktere beitreten: belegte Wege und offene Punkte',
      imageAlt: 'ANANTA-Charaktere in einer urbanen Erkundungsszene als Symbol für Story, Berufe und Charakterwechsel.',
      lead: 'Zum Launch ist die sicherste Annahme, dass spielbare Figuren über Spielfortschritt und nicht über ein Charakterbanner erworben werden. In Entwicklerinterviews beginnt die Geschichte mit dem Captain; Kernmitglieder kommen über die Hauptgeschichte hinzu, andere Figuren werden zuerst in der Stadt getroffen und dann über persönliche Quests oder Freundschaftswege vertieft.',
      routeHead: ['Weg', 'Berichtetes Muster', 'Im Live-Client prüfen'],
      routes: [
        ['Hauptgeschichte', 'Kernmitglieder sind an die zentrale Erzählung gebunden.', 'Kapitel, Questname und Tutorial zum Gruppenwechsel können von Demoversionen abweichen.'],
        ['Persönliche und Nebenquests', 'Charakterketten können Beziehungen vertiefen oder eine verbundene Figur einführen.', 'Prüfe Voraussetzungen wie Stufe, Beruf, Ruf oder abgeschlossene Quests, bevor du eine Quest für verpassbar hältst.'],
        ['Stadtbegegnungen, Berufe und Zuneigung', 'Figuren haben Tagesabläufe; Berufsschleifen wie Lieferungen oder Polizeiarbeit können an ihre Rolle gekoppelt sein.', 'Geschenke, Zuneigung, Berufsränge und Dialogoptionen sollten im Live-Menü geprüft werden; Vorführwerte sind nicht final.'],
        ['NPC-Rekrutierung', 'Entwickler haben eine große NPC-Bevölkerung beschrieben, aus der manche Bürger rekrutiert werden können.', 'Nicht jeder benannte NPC oder Questgeber ist spielbar. Warte auf eine Rekrutierungsaufforderung oder offizielle Kaderbestätigung.']
      ],
      rosterTitle: 'Öffentliche Rollen – kein Freischaltplan',
      rosterNote: 'Die Tabelle fasst die in offiziellen Materialien gezeigten Gameplay-Hooks zusammen, sagt aber nicht, dass jede Figur sofort verfügbar ist oder eine veröffentlichte Rekrutierungsquest hat.',
      rosterHead: ['Charakter', 'Öffentlicher Gameplay-Hook', 'Profil'],
      roster: [
        ['Captain', 'Gewählter Protagonist und Knotenpunkt des Trupps mit Fortbewegungs-, Kampf- und Ermittlungswerkzeugen.', 'captain'],
        ['Taffy', 'Cat-Express-Kurierin mit Lieferschleife, Mobilität, Nahkampf und Unterstützung.', 'taffy'],
        ['Richie', 'NCCA-Beamtin mit Ermittlungsaktionen, Nahkampf-Kombos und Schusswaffen.', 'richie'],
        ['Seymour', 'Hacker und Verfolger mit Überwachung, Drohnen und elektronischen Systemen.', 'seymour']
      ],
      checklistTitle: 'Checkliste für die erste Rekrutierungssitzung',
      checklistDesc: 'Eine praktische Reihenfolge ohne Vorabgerüchte über unbekannte Questzeiten.',
      steps: [
        'Folge der Hauptgeschichte, bis Gruppenwechsel und erste Berufsaufforderungen eingeführt werden.',
        'Trenne im Questlog Hauptquests, Charakterketten, Berufe und Stadtaktivitäten.',
        'Schließe bei einer Charakterroute zuerst die Voraussetzungen ab, bevor du seltene Geschenke einsetzt.',
        'Sprich mit markierten Stadtkontakten und prüfe, ob Dialog-, Zuneigungs- oder Rufanforderungen angezeigt werden.',
        'Teste neue Figuren in risikoarmer Erkundung, um Fortbewegung, Berufsaktionen und Kampfreichweite zu vergleichen.',
        'Notiere die tatsächliche Freischaltquest für spätere Updates; Drittanbieter-Codes sind kein Rekrutierungsbeweis.'
      ],
      linksLead: 'Vergleiche nach den ersten Mitgliedern deren Werkzeuge in der',
      gameplayLink: 'Gameplay-Systemübersicht',
      beginnerLink: 'Checkliste für die erste Sitzung',
      monetizationLead: 'Zum Geschäftsmodell siehe',
      gachaLink: 'Gacha- und Monetarisierungs-Tracker',
      rerollLead: 'Da kein Charakterbanner beworben wird, ist Rerolling nicht wie in einem Gacha-RPG; siehe die',
      rerollLink: 'Reroll-Erklärung',
      faqTitle: 'FAQ zur Charakterfreischaltung',
      faqIntro: 'Die Antworten trennen Entwicklerangaben von Details, die erst im Live-Client geprüft werden müssen.',
      faqs: [
        ['Sind alle ANANTA-Charaktere kostenlos?', 'In Interviews wird von keinem Charakter-Gacha und Erwerb durch Spielen berichtet. Endgültige Shop-Bedingungen, der Post-Launch-Kader und mögliche bezahlte Zeitvorteile müssen in der globalen Release-Version bestätigt werden.'],
        ['Wie werden Taffy, Richie oder Seymour freigeschaltet?', 'Vor dem Launch gab es keinen verlässlichen Schritt-für-Schritt-Plan. Priorisiere Hauptgeschichte, Charakterquestketten und zugehörige Berufs- oder Zuneigungssysteme statt geratener Kapitelnummern.'],
        ['Kann ich einen männlichen oder weiblichen Captain wählen?', 'Ja. Offizielle Materialien und Interviews nennen eine weibliche Option zusätzlich zur männlichen. Das ist eine Protagonistenwahl und keine Gacha-Freischaltung.'],
        ['Führen Geschenke und Zuneigung garantiert zur Rekrutierung?', 'Freundschaft und Geschenke wurden als Teil der Charakterbeziehungen beschrieben, aber genaue Schwellen, Geschenkvorlieben und eine einheitliche Regel für alle Figuren sind nicht vollständig veröffentlicht.'],
        ['Ist Rerolling für Charaktere sinnvoll?', 'Es gibt kein beworbenes Charakterbanner. Solange das Live-Spiel kein bestätigtes Zufalls-Rekrutierungssystem einführt, behandle Protagonistenwahl und frühe Entscheidungen nicht wie limitierte Gacha-Pulls.']
      ]
    },
    fr: {
      tocEvidence: 'Voies de déblocage',
      tocRoster: 'Rôles connus',
      tocChecklist: 'Check-list de recrutement',
      tocFaq: 'FAQ déblocage',
      evidenceTitle: 'Comment les personnages rejoignent l’équipe : ce qui est documenté',
      imageAlt: 'Personnages d’ANANTA en exploration urbaine, illustrant l’histoire, les métiers et le changement d’équipe.',
      lead: 'Au lancement, l’hypothèse la plus sûre est que les personnages jouables s’obtiennent par la progression, et non via une bannière payante. Les interviews des développeurs présentent le Captain en premier, les membres principaux liés à l’histoire, puis des personnages rencontrés dans la ville avant le développement de leurs quêtes personnelles ou de leurs liens d’affinité.',
      routeHead: ['Voie', 'Schéma rapporté', 'Vérifier dans le client live'],
      routes: [
        ['Histoire principale', 'Les membres centraux sont liés au récit principal.', 'Le chapitre, le nom de quête et le tutoriel de changement d’équipe peuvent différer des démos.'],
        ['Quêtes personnelles et secondaires', 'Les chaînes centrées sur un personnage peuvent approfondir une relation ou introduire un allié.', 'Vérifiez niveau, métier, réputation et prérequis avant de conclure à une quête manquable.'],
        ['Rencontres en ville, métiers et affinité', 'Les personnages ont des routines ; les boucles de livraison ou de police peuvent lier leur métier à leur progression.', 'Les cadeaux, points d’affinité, rangs de métier et choix de dialogue doivent être lus dans le menu officiel.'],
        ['Recrutement de citoyens', 'Les développeurs ont décrit une large population de PNJ, dont certains citoyens peuvent devenir recrues.', 'Tout PNJ nommé ou donneur de quête n’est pas jouable ; attendez une invite de recrutement ou une liste officielle.']
      ],
      rosterTitle: 'Rôles publics, sans calendrier de déblocage',
      rosterNote: 'Ce tableau résume les mécaniques montrées dans les documents officiels, sans garantir une disponibilité immédiate ou une quête de recrutement publiée.',
      rosterHead: ['Personnage', 'Aperçu de gameplay public', 'Fiche'],
      roster: [
        ['Captain', 'Protagoniste choisi et lien de l’escouade, avec exploration, combat et outils d’enquête.', 'captain'],
        ['Taffy', 'Coursière de Cat Express liée aux livraisons, à la mobilité, au combat rapproché et au soutien.', 'taffy'],
        ['Richie', 'Agente de la NCCA associée aux enquêtes, combos de mêlée et armes à feu.', 'richie'],
        ['Seymour', 'Hacker et pisteur lié à la surveillance, aux drones et aux systèmes électroniques.', 'seymour']
      ],
      checklistTitle: 'Check-list de recrutement de la première session',
      checklistDesc: 'Une méthode pratique sans dépendre de rumeurs sur les quêtes.',
      steps: [
        'Suivez l’histoire principale jusqu’au changement d’équipe et aux premières invites de métier.',
        'Séparez dans le journal les quêtes principales, chaînes de personnages, métiers et activités urbaines.',
        'Avant d’utiliser des cadeaux limités, terminez les prérequis d’histoire ou de métier d’une route de personnage.',
        'Parlez aux contacts marqués et vérifiez les conditions de dialogue, d’affinité ou de réputation.',
        'Testez les nouveaux personnages en exploration sûre pour comparer mobilité, actions de métier et portée de combat.',
        'Notez la quête et la condition exactes ; les codes tiers ne prouvent pas un déblocage de personnage.'
      ],
      linksLead: 'Après avoir formé votre première équipe, comparez les outils dans le',
      gameplayLink: 'guide des systèmes de jeu',
      beginnerLink: 'check-list de première session',
      monetizationLead: 'Pour le modèle économique, voir le',
      gachaLink: 'suivi gacha et monétisation',
      rerollLead: 'Sans bannière de personnages annoncée, le reroll n’a pas le même objet que dans un RPG à gacha ; voir l’',
      rerollLink: 'explication du reroll',
      faqTitle: 'FAQ sur le déblocage des personnages',
      faqIntro: 'Les réponses distinguent les déclarations des développeurs des détails à vérifier en jeu.',
      faqs: [
        ['Tous les personnages d’ANANTA sont-ils gratuits ?', 'Les interviews rapportent l’absence de gacha de personnages et une obtention par le jeu. Les conditions finales des boutiques, le roster post-lancement et d’éventuels raccourcis payants restent à confirmer sur le client global.'],
        ['Comment débloquer Taffy, Richie ou Seymour ?', 'Aucun calendrier de missions fiable n’était publié avant le lancement. Priorisez l’histoire, les chaînes de quêtes et les systèmes de métier ou d’affinité plutôt que des numéros de chapitre devinés.'],
        ['Peut-on choisir un Captain masculin ou féminin ?', 'Oui. Les documents officiels et interviews confirment une option féminine en plus de l’option masculine. C’est un choix de protagoniste, pas un déblocage par tirage.'],
        ['Les cadeaux et l’affinité recrutent-ils à coup sûr ?', 'L’amitié et les cadeaux font partie des relations, mais les seuils exacts, préférences et règles communes à tous les personnages n’ont pas été entièrement détaillés.'],
        ['Le reroll est-il utile pour les personnages ?', 'Aucune bannière de personnage n’est annoncée. Tant qu’un système de recrutement aléatoire confirmé n’existe pas, ne traitez pas l’apparence du protagoniste ou les choix précoces comme des tirages limités.']
      ]
    },
    es: {
      tocEvidence: 'Vías de desbloqueo',
      tocRoster: 'Roles conocidos',
      tocChecklist: 'Lista de reclutamiento',
      tocFaq: 'FAQ de desbloqueo',
      evidenceTitle: 'Cómo se unen los personajes: rutas documentadas y dudas',
      imageAlt: 'Personajes de ANANTA en una escena de exploración urbana que representa historia, trabajos y cambio de equipo.',
      lead: 'En el lanzamiento, la suposición más segura es que los personajes jugables se obtienen por progresión, no mediante un banner de pago. Las entrevistas describen al Captain primero, a los miembros centrales ligados a la historia y a otros personajes encontrados en la ciudad antes de desarrollar sus rutas personales o de afinidad.',
      routeHead: ['Ruta', 'Patrón descrito', 'Qué verificar en el cliente'],
      routes: [
        ['Historia principal', 'Los miembros centrales están vinculados a la narrativa principal.', 'El capítulo, nombre de misión y tutorial de cambio de equipo pueden diferir de las demos.'],
        ['Misiones personales y secundarias', 'Las cadenas de personaje pueden profundizar una relación o introducir un aliado.', 'Comprueba requisitos de nivel, trabajo, reputación o misiones previas antes de darla por perdible.'],
        ['Encuentros urbanos, trabajos y afinidad', 'Los personajes tienen rutinas; los bucles de reparto o policía pueden conectar su trabajo con la progresión.', 'Lee regalos, afinidad, rango laboral y diálogos en el menú oficial; los valores de demos no son finales.'],
        ['Reclutamiento de ciudadanos', 'Los desarrolladores describieron una gran población de NPC y algunos ciudadanos reclutables.', 'No todo NPC con nombre o misión es jugable; espera un aviso de reclutamiento o una lista oficial.']
      ],
      rosterTitle: 'Roles públicos, no calendario de desbloqueo',
      rosterNote: 'La tabla resume ganchos de gameplay mostrados oficialmente; no implica disponibilidad inmediata ni una misión de reclutamiento publicada.',
      rosterHead: ['Personaje', 'Gancho de gameplay público', 'Ficha'],
      roster: [
        ['Captain', 'Protagonista elegido y nexo del escuadrón, con exploración, combate e investigación.', 'captain'],
        ['Taffy', 'Repartidora de Cat Express ligada a entrega, movilidad, combate cercano y apoyo.', 'taffy'],
        ['Richie', 'Oficial de la NCCA vinculada a investigación, combos cuerpo a cuerpo y puntería.', 'richie'],
        ['Seymour', 'Hacker y rastreador asociado a vigilancia, drones y sistemas electrónicos.', 'seymour']
      ],
      checklistTitle: 'Lista de reclutamiento de la primera sesión',
      checklistDesc: 'Un orden práctico para comprobar sistemas sin depender de rumores.',
      steps: [
        'Sigue la historia principal hasta el cambio de escuadrón y los primeros avisos de trabajo.',
        'Separa en el registro misiones principales, cadenas de personaje, trabajos y actividades urbanas.',
        'Antes de gastar regalos limitados, completa los requisitos de historia o trabajo de una ruta.',
        'Habla con contactos marcados y comprueba si hay requisitos de diálogo, afinidad o reputación.',
        'Prueba a los nuevos personajes en exploración segura para comparar movilidad, trabajo y alcance de combate.',
        'Anota la misión y condición exactas; los códigos de terceros no prueban el desbloqueo de personajes.'
      ],
      linksLead: 'Tras formar el primer equipo, compara sus herramientas en la',
      gameplayLink: 'guía de sistemas de juego',
      beginnerLink: 'lista de primera sesión',
      monetizationLead: 'Para el modelo de pago, consulta el',
      gachaLink: 'seguidor de gacha y monetización',
      rerollLead: 'Al no anunciarse un banner de personajes, el reroll no es como en un RPG gacha; ver la',
      rerollLink: 'explicación sobre reroll',
      faqTitle: 'FAQ de desbloqueo de personajes',
      faqIntro: 'Las respuestas separan lo declarado por desarrolladores de lo que requiere verificación en el cliente.',
      faqs: [
        ['¿Todos los personajes de ANANTA son gratuitos?', 'Las entrevistas informan que no hay gacha de personajes y que se obtienen jugando. Las condiciones finales de tienda, el elenco posterior al lanzamiento y posibles atajos de pago deben confirmarse en el cliente global.'],
        ['¿Cómo se desbloquean Taffy, Richie o Seymour?', 'No había un calendario fiable de misiones antes del lanzamiento. Prioriza la historia, las cadenas de personaje y los sistemas de trabajo o afinidad en lugar de números de capítulo supuestos.'],
        ['¿Se puede elegir Captain masculino o femenino?', 'Sí. Los materiales oficiales y entrevistas confirman una opción femenina además de la masculina. Es una elección de protagonista, no un desbloqueo por tirada.'],
        ['¿Regalos y afinidad reclutan con seguridad?', 'La amistad y los regalos forman parte de las relaciones, pero no se detallaron umbrales exactos, preferencias ni una regla común para todos.'],
        ['¿Sirve reroll para personajes?', 'No hay un banner de personaje anunciado. Hasta que el juego en vivo confirme un sistema aleatorio de reclutamiento, no trates la apariencia del protagonista ni las decisiones iniciales como tiradas limitadas.']
      ]
    },
    'pt-BR': {
      tocEvidence: 'Rotas de desbloqueio',
      tocRoster: 'Funções públicas',
      tocChecklist: 'Checklist de recrutamento',
      tocFaq: 'FAQ de desbloqueio',
      evidenceTitle: 'Como os personagens entram para a equipe: rotas documentadas e incertezas',
      imageAlt: 'Personagens de ANANTA em uma cena de exploração urbana, representando história, empregos e troca de equipe.',
      lead: 'No lançamento, a suposição mais segura é que personagens jogáveis são obtidos por progressão, e não em um banner pago. Entrevistas descrevem o Captain primeiro, membros centrais ligados à história e outros personagens encontrados na cidade antes de suas rotas pessoais ou de afinidade.',
      routeHead: ['Rota', 'Padrão relatado', 'Verificar no cliente ao vivo'],
      routes: [
        ['História principal', 'Membros centrais são ligados à narrativa central.', 'Capítulo, nome da missão e tutorial de troca de equipe podem diferir das demos.'],
        ['Missões pessoais e secundárias', 'Cadeias de personagem podem aprofundar relações ou introduzir um aliado.', 'Confira requisitos de nível, emprego, reputação ou missões anteriores antes de presumir que algo é perdível.'],
        ['Encontros urbanos, empregos e afinidade', 'Personagens têm rotinas; ciclos de entrega ou polícia podem conectar a função à progressão.', 'Presentes, afinidade, patente no emprego e diálogos devem ser lidos no menu oficial; valores de demo não são finais.'],
        ['Recrutamento de cidadãos', 'Desenvolvedores descreveram muitos NPCs, com alguns cidadãos recrutáveis.', 'Nem todo NPC nomeado ou entregador de missão é jogável; aguarde um aviso de recrutamento ou lista oficial.']
      ],
      rosterTitle: 'Funções públicas, não calendário de desbloqueio',
      rosterNote: 'A tabela resume ganchos de gameplay mostrados oficialmente, sem garantir disponibilidade imediata ou missão de recrutamento publicada.',
      rosterHead: ['Personagem', 'Gancho de gameplay público', 'Ficha'],
      roster: [
        ['Captain', 'Protagonista escolhido e nexo do esquadrão, com exploração, combate e investigação.', 'captain'],
        ['Taffy', 'Entregadora da Cat Express ligada a entregas, mobilidade, combate corpo a corpo e apoio.', 'taffy'],
        ['Richie', 'Oficial da NCCA ligada a investigação, combos corpo a corpo e pontaria.', 'richie'],
        ['Seymour', 'Hacker e rastreador associado a vigilância, drones e sistemas eletrônicos.', 'seymour']
      ],
      checklistTitle: 'Checklist de recrutamento na primeira sessão',
      checklistDesc: 'Uma ordem prática para conferir sistemas sem depender de rumores.',
      steps: [
        'Siga a história principal até a troca de esquadrão e os primeiros avisos de emprego.',
        'Separe no diário missões principais, cadeias de personagem, empregos e atividades urbanas.',
        'Antes de gastar presentes limitados, conclua pré-requisitos de história ou emprego de uma rota.',
        'Fale com contatos marcados e verifique exigências de diálogo, afinidade ou reputação.',
        'Teste novos personagens em exploração segura para comparar mobilidade, ações de emprego e alcance de combate.',
        'Anote a missão e a condição exatas; códigos de terceiros não provam desbloqueio de personagem.'
      ],
      linksLead: 'Depois de montar a primeira equipe, compare as ferramentas no',
      gameplayLink: 'guia de sistemas de gameplay',
      beginnerLink: 'checklist da primeira sessão',
      monetizationLead: 'Para o modelo de pagamento, veja o',
      gachaLink: 'rastreador de gacha e monetização',
      rerollLead: 'Sem banner de personagem anunciado, reroll não funciona como em um RPG gacha; veja a',
      rerollLink: 'explicação sobre reroll',
      faqTitle: 'FAQ de desbloqueio de personagens',
      faqIntro: 'As respostas separam declarações de desenvolvedores de detalhes que exigem teste no cliente.',
      faqs: [
        ['Todos os personagens de ANANTA são gratuitos?', 'Entrevistas relatam ausência de gacha de personagens e obtenção jogando. Termos finais da loja, elenco pós-lançamento e atalhos pagos precisam ser confirmados no cliente global.'],
        ['Como desbloquear Taffy, Richie ou Seymour?', 'Não havia um calendário confiável de missões antes do lançamento. Priorize história, cadeias de personagem e sistemas de emprego ou afinidade em vez de números de capítulo adivinhados.'],
        ['É possível escolher Captain masculino ou feminino?', 'Sim. Materiais oficiais e entrevistas confirmam a opção feminina além da masculina. É uma escolha de protagonista, não um desbloqueio por sorteio.'],
        ['Presentes e afinidade recrutam com certeza?', 'Amizade e presentes fazem parte das relações, mas limiares exatos, preferências e uma regra uniforme não foram totalmente detalhados.'],
        ['Reroll é útil para personagens?', 'Não há banner de personagem anunciado. Até o jogo ao vivo confirmar recrutamento aleatório, não trate aparência do protagonista ou escolhas iniciais como sorteios limitados.']
      ]
    },
    'zh-Hant': {
      tocEvidence: '加入依據',
      tocRoster: '角色玩法定位',
      tocChecklist: '招募檢查清單',
      tocFaq: '角色 FAQ',
      evidenceTitle: '角色加入途徑：已公開機制與未確認門檻',
      imageAlt: 'ANANTA 角色在城市探索場景中，呈現主線、職業玩法與隊伍切換。',
      lead: '上市時最穩健的判斷是：可操作角色透過遊玩進程取得，而不是透過付費角色卡池購買。開發者訪談描述隊長最先登場，核心成員隨主線加入，其他角色則先在城市中相遇，再展開個人任務或好感關係。',
      routeHead: ['途徑', '目前報導的模式', '上線後需在客戶端確認'],
      routes: [
        ['主線劇情', '核心隊員與中央敘事綁定。', '實際章節、任務名稱與切換教學可能與試玩版不同。'],
        ['個人與支線任務', '角色專屬任務鏈可能加深關係，或引薦與該鏈相關的新角色。', '先確認等級、職業、聲望或前置任務條件，不要直接判定為錯過即無法獲得。'],
        ['城市相遇、職業與好感', '角色有各自的生活節奏；配送、執法等職業循環可能與其成長和玩法綁定。', '禮物、好感點數、職業階級與對話選擇應以正式遊戲選單為準，試玩數值不是最終值。'],
        ['市民招募', '開發者曾描述大量 NPC，部分市民可能成為招募對象。', '不是每個有名字的 NPC 或任務發放者都可操作；應等待遊戲內招募提示或官方角色名單。']
      ],
      rosterTitle: '公開玩法定位，不是解鎖時間表',
      rosterNote: '下表整理官方資料展示的玩法特色，不代表所有角色開服即可使用，也不代表已公布專屬招募任務。',
      rosterHead: ['角色', '公開玩法特色', '角色資料'],
      roster: [
        ['隊長', '玩家選擇的主角與隊伍核心，展示了移動、戰鬥與調查工具。', 'captain'],
        ['塔菲', '藍貓物流配送員，配送循環、機動近戰與支援能力與其職業設定相連。', 'taffy'],
        ['里希', 'NCCA 警官，與調查行動、近戰連段和射擊玩法相關。', 'richie'],
        ['賽默', '駭客與追蹤者，關聯監控、無人機與電子系統。', 'seymour']
      ],
      checklistTitle: '首次遊玩的招募檢查清單',
      checklistDesc: '在缺少官方解鎖表時，用遊戲內任務日誌與系統提示確認，而不是依賴猜測章節。',
      steps: [
        '推進主線，直到隊伍切換與第一個職業玩法提示開放。',
        '在任務日誌中區分主線、角色任務鏈、職業活動與城市活動。',
        '角色路線出現後，先完成前置劇情或職業目標，再投入稀有禮物。',
        '與有標記的城市聯絡人對話，確認是否顯示對話、好感或聲望條件。',
        '在低風險探索中測試新角色，比較移動、職業行動與戰鬥距離。',
        '記錄實際解鎖任務與條件；第三方兌換碼不能作為角色解鎖證據。'
      ],
      linksLead: '組成第一批隊伍後，可繼續查看',
      gameplayLink: '玩法系統指南',
      beginnerLink: '首次上線檢查清單',
      monetizationLead: '付費模式可參考',
      gachaLink: '抽卡與付費追蹤頁',
      rerollLead: '由於官方並未把角色卡池作為主要取得模式，首抽重刷的意義與一般抽卡 RPG 不同；詳見',
      rerollLink: '首抽重刷說明',
      faqTitle: '角色解鎖常見問題',
      faqIntro: '以下區分開發者已說明的方向，以及仍需正式客戶端驗證的細節。',
      faqs: [
        ['ANANTA 的角色都是免費的嗎？', '訪談報導指向沒有角色轉蛋、角色透過遊玩取得；但最終商店條款、上市後角色陣容與可能的付費加速項目，仍需以全球正式版為準。'],
        ['塔菲、里希或賽默要怎麼解鎖？', '上市前沒有可靠的逐步任務時間表。優先推進主線、角色任務鏈及相關職業或好感系統，不要依賴猜測的章節編號。'],
        ['可以選擇男性或女性隊長嗎？', '可以。官方資料與訪談確認除男性選項外也可選擇女性隊長；這是主角選擇，不是轉蛋解鎖。'],
        ['送禮和好感一定能招募角色嗎？', '友情與禮物被描述為角色關係的一部分，但具體好感門檻、禮物偏好以及所有角色是否共用同一招募規則，尚未完整公布。'],
        ['需要為了角色首抽重刷嗎？', '目前沒有公開的角色卡池可刷。除非正式版出現經確認的隨機招募系統，否則不應把主角外觀或早期選擇當成限定抽卡結果。']
      ]
    }
  }
};

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function localizedDatePass(html) {
  return html
    .replace(/\b13 Dec 2026\b/g, '19 Dec 2026')
    .replace(/\b13 December 2026\b/g, '19 December 2026')
    .replace(/2026\s*年\s*12\s*月\s*13\s*日/g, '2026 年 12 月 19 日')
    .replace(/2026\s*년\s*12\s*월\s*13\s*일/g, '2026년 12월 19일')
    .replace(/\b13\.\s*Dezember\s*2026\b/g, '19. Dezember 2026')
    .replace(/\b13\s+décembre\s+2026\b/gi, '19 décembre 2026')
    .replace(/\b13\s+de\s+diciembre\s+de\s+2026\b/gi, '19 de diciembre de 2026')
    .replace(/\b13\s+de\s+dezembro\s+de\s+2026\b/gi, '19 de dezembro de 2026');
}

function tocLinks(copy) {
  return `<a href="#unlock-evidence">${copy.tocEvidence}</a><a href="#roster-hooks">${copy.tocRoster}</a><a href="#recruitment-checklist">${copy.tocChecklist}</a><a href="#unlock-faq">${copy.tocFaq}</a>`;
}

function buildCharacterSection(copy, sources, code) {
  const routeRows = copy.routes.map((row) => `<tr><td><strong>${esc(row[0])}</strong></td><td>${esc(row[1])}</td><td>${esc(row[2])}</td></tr>`).join('');
  const profileLabel = PROFILE_LABEL[code] || PROFILE_LABEL.en;
  const rosterRows = copy.roster.map((row) => {
    const profileHref = `../characters/${row[2]}.html`;
    return `<tr><td><strong><a href="${profileHref}">${esc(row[0])}</a></strong></td><td>${esc(row[1])}</td><td><a href="${profileHref}">${esc(profileLabel)}</a></td></tr>`;
  }).join('');
  const steps = copy.steps.map((step) => `<li>${esc(step)}</li>`).join('');
  const faqs = copy.faqs.map(([q, a]) => `<div class="ans rv"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('');

  return `
<section class="catblock guide-depth" data-guide-depth="character-unlocks">
  <div class="wrap"><div class="prose">
    <h2 id="unlock-evidence">${esc(copy.evidenceTitle)}</h2>
    <figure style="margin:22px 0">
      <img src="../assets/guide-unlocks.webp" alt="${esc(copy.imageAlt)}" width="1280" height="720" loading="lazy" style="width:100%;height:auto;border-radius:14px;border:1px solid var(--line2)">
    </figure>
    <p>${esc(copy.lead)}</p>
    <div class="tblwrap"><table class="dt">
      <thead><tr>${copy.routeHead.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${routeRows}</tbody>
    </table></div>

    <h3 id="roster-hooks">${esc(copy.rosterTitle)}</h3>
    <p>${esc(copy.rosterNote)}</p>
    <div class="tblwrap"><table class="dt">
      <thead><tr>${copy.rosterHead.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${rosterRows}</tbody>
    </table></div>

    <h3 id="recruitment-checklist">${esc(copy.checklistTitle)}</h3>
    <p>${esc(copy.checklistDesc)}</p>
    <ol data-howto="${esc(copy.checklistTitle)}" data-howto-description="${esc(copy.checklistDesc)}">${steps}</ol>

    <p>${esc(copy.linksLead)} <a class="inline" href="gameplay-systems.html">${esc(copy.gameplayLink)}</a>; <a class="inline" href="beginner-guide.html">${esc(copy.beginnerLink)}</a>. ${esc(copy.monetizationLead)} <a class="inline" href="gacha-monetization.html">${esc(copy.gachaLink)}</a>. ${esc(copy.rerollLead)} <a class="inline" href="reroll-guide.html">${esc(copy.rerollLink)}</a>.</p>

    <h2 id="source-notes">${esc(sources.title)}</h2>
    <p>${esc(sources.body)}</p>
    <p class="launch-sources"><strong>${esc(sources.title)}:</strong>
      <a href="https://www.famitsu.com/article/202509/54007" target="_blank" rel="noopener noreferrer">${esc(sources.famitsu)}</a> ·
      <a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">${esc(sources.official)}</a> ·
      <a href="https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/" target="_blank" rel="noopener noreferrer">${esc(sources.psblog)}</a> ·
      <a href="https://www.icy-veins.com/other-games/news/ananta-devs-reveal-new-details-in-tgs-2025-interviews/" target="_blank" rel="noopener noreferrer">${esc(sources.icy)}</a>
    </p>
  </div></div>
</section>
<section id="faq-preview" class="catblock seo-faq" data-guide-depth="character-unlocks-faq">
  <div class="wrap"><div class="sec-head rv"><div><h2 id="unlock-faq">${esc(copy.faqTitle)}</h2><p>${esc(copy.faqIntro)}</p></div></div>
    <div class="answers">${faqs}</div>
  </div>
</section>`;
}

export function enhanceGuideDepth(html, options = {}) {
  const { sourcePath = '', locale = {} } = options;
  if (sourcePath !== 'guides/character-unlocks.html') return html;
  if (html.includes('data-guide-depth="character-unlocks"')) return localizedDatePass(html);

  const code = locale.code || 'en';
  const copy = PAGE_COPY['character-unlocks'][code] || PAGE_COPY['character-unlocks'].en;
  const sources = SOURCES[code] || SOURCES.en;
  let next = localizedDatePass(html);

  const tocPattern = /(<div class="toc">)([\s\S]*?)(<\/div>)/i;
  if (tocPattern.test(next) && !next.includes('href="#unlock-evidence"')) {
    next = next.replace(tocPattern, `$1$2${tocLinks(copy)}$3`);
  }

  const section = buildCharacterSection(copy, sources, code);
  if (/<\/main>/i.test(next)) return next.replace(/<\/main>/i, `${section}\n</main>`);
  return next + section;
}
