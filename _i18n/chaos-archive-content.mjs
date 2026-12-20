const EN = 'en';

const ENTRIES = [
  {
    id: 'what-is-chaos', img: 'assets/chaos/what-is-chaos.jpg', page: 2, group: 'core',
    name: {"en":"Chaos","zh":"混厄","ja":"混厄","ko":"혼돈","de":"Chaos","fr":"Chaos","es":"Caos","pt-BR":"Caos"},
    paras: {
      en: [
        'A being brought into existence because enough people “believe” in it. Imagination, rumors, stories, expectations—once an idea is discussed by enough people, it may give rise to a Chaos.',
        'No one has yet determined how many people are needed, or how strongly they must believe, before one “grows out.” Even so, Chaos exist in every corner of the city.'
      ],
      'zh-Hant': [
        '被足夠多的人「相信」出來的存在。想像、傳聞、故事、期待……只要某種觀念被足夠多人討論，就可能催生一個混厄。',
        '至於要多少人、信到什麼程度才會「長出來」，至今沒人搞清楚。但它們存在於城市的每個角落。'
      ],
      ja: [
        '大勢の人に「信じられる」ことで生まれる存在。想像、噂、物語、期待……ある観念が十分多くの人に語られれば、混厄が生まれる可能性がある。',
        '何人の人が、どれほど強く信じれば「生えてくる」のかは、今も誰にも分からない。それでも混厄は街のあらゆる場所に存在している。'
      ],
      ko: [
        '충분히 많은 사람이 “믿어” 주어 생겨나는 존재다. 상상, 소문, 이야기, 기대…… 어떤 관념이 충분히 많은 사람의 입에 오르면 혼돈이 태어날 수 있다.',
        '몇 명이, 어느 정도로 믿어야 “자라나는”지는 아직 아무도 모른다. 하지만 혼돈은 도시 곳곳에 존재한다.'
      ],
      de: [
        'Ein Wesen, das entsteht, weil genug Menschen an es „glauben“. Vorstellungskraft, Gerüchte, Geschichten und Erwartungen – wenn eine Idee von genug Menschen diskutiert wird, kann ein Chaos entstehen.',
        'Niemand weiß, wie viele Menschen oder wie viel Glaube nötig sind, damit eines „heranwächst“. Dennoch gibt es Chaos in jedem Winkel der Stadt.'
      ],
      fr: [
        'Une existence née parce qu’un nombre suffisant de personnes « y croit ». Imagination, rumeurs, histoires, attentes : dès qu’une idée est discutée par assez de monde, un Chaos peut apparaître.',
        'Nul ne sait encore combien de personnes ou quelle intensité de croyance il faut pour qu’il « pousse ». Les Chaos existent pourtant dans tous les recoins de la ville.'
      ],
      es: [
        'Un ser que existe porque suficientes personas “creen” en él. Imaginación, rumores, historias, expectativas: cuando una idea se discute entre bastantes personas, puede nacer un Caos.',
        'Nadie sabe aún cuántas personas o qué grado de fe se necesita para que “crezca”. Aun así, los Caos están en todos los rincones de la ciudad.'
      ],
      'pt-BR': [
        'Um ser que surge porque pessoas suficientes “acreditam” nele. Imaginação, boatos, histórias e expectativas: quando uma ideia é discutida por gente suficiente, um Caos pode nascer.',
        'Ainda ninguém sabe quantas pessoas ou qual intensidade de crença fazem um Caos “crescer”. Mesmo assim, eles existem em cada canto da cidade.'
      ]
    }
  },
  {
    id: 'humanoid-chaos', img: 'assets/chaos/humanoid-chaos.jpg', page: 3, group: 'survey',
    name: {"en":"Humanoid Chaos","zh":"人形混厄","ja":"人形型の混厄","ko":"인간형 혼돈","de":"Humanoides Chaos","fr":"Chaos humanoïde","es":"Caos humanoide","pt-BR":"Caos humanoide"},
    desc: {
      en: 'Beyond their strange appearances, they are naturally bold and have always been “slightly charming troublemakers.” Many have blended into daily life—as neighbors, coworkers, servers, or even the owner of the supermarket downstairs.',
      'zh-Hant': '除了外形怪異，它們天性張揚，一直都屬於「略帶魅力的麻煩製造者」。其中不少已融入日常——鄰居、同事、服務員，甚至是你樓下的超市老闆。',
      ja: '奇妙な見た目に加えて天性の目立ちたがりで、昔から「どこか魅力的なトラブルメーカー」だ。多くは日常に溶け込み、隣人、同僚、店員、果ては階下のスーパーの店主として暮らしている。',
      ko: '기이한 외모와 달리 천성적으로 거리낌이 많고, 언제나 “묘한 매력의 말썽꾸러기”에 가깝다. 상당수는 이웃, 동료, 점원, 심지어 아래층 슈퍼마켓 주인처럼 일상에 스며들었다.',
      de: 'Abgesehen von ihrem seltsamen Aussehen sind sie von Natur aus extrovertiert und schon immer „leicht charmante Unruhestifter“. Viele sind in den Alltag eingetaucht – als Nachbarn, Kollegen, Bedienungen oder sogar als Supermarktbesitzer unten im Haus.',
      fr: 'Outre leur apparence étrange, ils sont naturellement expansifs et restent des « fauteurs de troubles légèrement charmants ». Beaucoup se fondent dans le quotidien : voisins, collègues, serveurs, voire le patron du supermarché du coin.',
      es: 'Además de su aspecto extraño, son naturalmente extravagantes y siempre han sido “problemáticos con cierto encanto”. Muchos se han integrado en la vida diaria como vecinos, compañeros, camareros o incluso el dueño del supermercado de abajo.',
      'pt-BR': 'Além da aparência estranha, são naturalmente expansivos e sempre foram “encrenqueiros com certo charme”. Muitos se misturaram ao cotidiano como vizinhos, colegas, atendentes ou até o dono do supermercado lá embaixo.'
    }
  },
  {
    id: 'mimetic-chaos', img: 'assets/chaos/mimetic-chaos.jpg', page: 3, group: 'survey',
    name: {"en":"Mimetic Chaos","zh":"擬態混厄","ja":"擬態型の混厄","ko":"의태 혼돈","de":"Mimetisches Chaos","fr":"Chaos mimétique","es":"Caos mimético","pt-BR":"Caos mimético"},
    desc: {
      en: 'Running toilets, flying light bulbs, moving graffiti? Do not panic. Most mean no harm; they simply follow their own survival logic and have blended into the city.',
      'zh-Hant': '會跑的馬桶、會飛的燈泡、會動的塗鴉？別慌，它們大多沒惡意，只是照著自己的生存邏輯，融入了城市。',
      ja: '走るトイレ、飛ぶ電球、動く落書き？慌てなくていい。多くは悪意がなく、独自の生存論理に従って街に溶け込んでいるだけだ。',
      ko: '달리는 변기, 나는 전구, 움직이는 낙서? 당황하지 말자. 대부분 악의는 없고, 각자의 생존 논리에 따라 도시에 스며들었을 뿐이다.',
      de: 'Laufende Toiletten, fliegende Glühbirnen, bewegte Graffiti? Keine Panik. Die meisten sind nicht böswillig, sondern folgen nur ihrer eigenen Überlebenslogik und sind in die Stadt eingetaucht.',
      fr: 'Des toilettes qui courent, des ampoules volantes, des graffitis animés ? Pas de panique. La plupart ne sont pas malveillants : ils suivent leur propre logique de survie et se fondent dans la ville.',
      es: '¿Inodoros que corren, bombillas que vuelan, grafitis que se mueven? No te asustes. La mayoría no tiene mala intención; solo sigue su propia lógica de supervivencia e se ha integrado en la ciudad.',
      'pt-BR': 'Vasos sanitários que correm, lâmpadas que voam, grafites que se mexem? Não entre em pânico. A maioria não tem maldade; apenas segue sua própria lógica de sobrevivência e se integrou à cidade.'
    }
  },
  {
    id: 'foreign-chaos', img: 'assets/chaos/foreign-chaos.jpg', page: 4, group: 'survey',
    name: {"en":"Foreign Chaos","zh":"外來混厄","ja":"外来の混厄","ko":"외래 혼돈","de":"Fremdes Chaos","fr":"Chaos étranger","es":"Caos foráneo","pt-BR":"Caos estrangeiro"},
    desc: {
      en: 'Chaos are born from the culture and collective consciousness of their city. After leaving the city where they were created, they seem no different from ordinary people. The strangely dressed person you meet may not be cosplaying—they may simply be a Chaos that just arrived by plane.',
      'zh-Hant': '混厄由所在城市的文化與集體意識催生，離開出生的那座城，它們就和普通人沒兩樣。所以你遇到的那些穿著奇怪服飾的人，未必是在角色扮演——也可能只是剛下飛機的混厄。',
      ja: '混厄は生まれた街の文化と集合意識から生まれる。故郷の街を離れれば、普通の人間と変わらなくなる。だから奇妙な服を着た人に出会っても、コスプレとは限らない。飛行機から降りたばかりの混厄かもしれない。',
      ko: '혼돈은 태어난 도시의 문화와 집단의식에서 비롯되며, 그 도시를 떠나면 평범한 사람과 다르지 않아진다. 기이한 복장의 사람을 만나도 코스프레가 아닐 수 있다. 막 비행기에서 내린 혼돈일지도 모른다.',
      de: 'Chaos entstehen aus Kultur und Kollektivbewusstsein ihrer Stadt. Verlassen sie ihre Geburtsstadt, unterscheiden sie sich kaum von gewöhnlichen Menschen. Seltsam gekleidete Personen müssen also nicht cosplayen – sie könnten frisch gelandete Chaos sein.',
      fr: 'Les Chaos naissent de la culture et de la conscience collective de leur ville. Hors de leur ville d’origine, ils ne diffèrent plus des gens ordinaires. Une personne étrangement vêtue ne fait donc pas forcément du cosplay : c’est peut-être un Chaos qui vient d’atterrir.',
      es: 'Los Caos nacen de la cultura y la conciencia colectiva de su ciudad. Al salir de ella, no parecen distintos de una persona común. Alguien con ropa extraña no necesariamente hace cosplay: puede ser un Caos que acaba de bajar del avión.',
      'pt-BR': 'Os Caos nascem da cultura e da consciência coletiva da cidade. Ao deixar a cidade natal, eles não parecem diferentes de pessoas comuns. Quem usa roupas estranhas pode não estar fazendo cosplay; pode ser um Caos que acabou de desembarcar.'
    }
  },
  {
    id: 'hundun', img: 'assets/chaos/classic-chaos.jpg', page: 4, group: 'survey',
    name: {"en":"Hundun (Chaos)","zh":"混沌","ja":"混沌（フンドゥン）","ko":"혼돈(훈둔)","de":"Hundun (Chaos)","fr":"Hundun (Chaos)","es":"Hundun (Caos)","pt-BR":"Hundun (Caos)"},
    desc: {
      en: 'Chaos have different names in different countries. In Chongxiao, they are called “Hundun.” The long-lived among them are like old neighbors: accustomed to watching people come and go, and remembering many little-known stories of the past.',
      'zh-Hant': '混厄在各國各有各的說法。在重霄，它們被稱為「混沌」。其中年歲久遠者，就像城裡的老街坊，見慣了人來人往，也記著許多鮮為人知的往事。',
      ja: '混厄の呼び名は国によって異なる。重霄では「混沌」と呼ばれる。長い年月を生きたものは古い街の住人のように、人の往来を見届け、あまり知られていない過去の物語を多く記憶している。',
      ko: '혼돈은 나라마다 다른 이름으로 불린다. 중소에서는 “혼돈(混沌)”이라 부른다. 오래 산 존재는 동네 노주민처럼 사람들의 오고 감을 지켜보며, 잘 알려지지 않은 과거의 이야기를 간직하고 있다.',
      de: 'Chaos haben in verschiedenen Ländern verschiedene Namen. In Chongxiao werden sie „Hundun“ genannt. Die besonders alten unter ihnen sind wie langjährige Nachbarn: Sie haben Kommen und Gehen gesehen und erinnern sich an viele wenig bekannte Geschichten.',
      fr: 'Les Chaos portent des noms différents selon les pays. À Chongxiao, on les appelle « Hundun ». Les plus anciens ressemblent à des habitants de longue date : ils ont vu passer les gens et gardent en mémoire de nombreux récits oubliés.',
      es: 'Los Caos reciben nombres distintos según el país. En Chongxiao se les llama “Hundun”. Los más longevos son como vecinos antiguos: acostumbrados al ir y venir de la gente, guardan muchas historias poco conocidas del pasado.',
      'pt-BR': 'Os Caos têm nomes diferentes em cada país. Em Chongxiao, são chamados de “Hundun”. Os mais antigos são como vizinhos de longa data: viram pessoas chegarem e partirem e guardam muitas histórias pouco conhecidas do passado.'
    }
  },
  {
    id: 'chaos-space', img: 'assets/chaos/chaos-space.jpg', page: 5, group: 'intel',
    name: {"en":"Chaos Space","zh":"混厄空間","ja":"混厄空間","ko":"혼돈 공간","de":"Chaosraum","fr":"Espace chaotique","es":"Espacio del Caos","pt-BR":"Espaço do Caos"},
    desc: {
      en: 'An anomalous space formed when reality mixes with intense consciousness. The familiar scene remains, but its interior has been replaced by a concretized thought. If you enter one by mistake, be extremely careful.',
      'zh-Hant': '現實與強烈意識混合而出的異常空間。熟悉的場景仍在，內裡已被某個具象化的念頭替換。誤入其中，請萬分小心。',
      ja: '現実と強い意識が混ざり合って生まれた異常空間。見慣れた景色は残っているが、内側は具象化した思念に置き換わっている。迷い込んだ場合は最大限の注意を。',
      ko: '현실과 강렬한 의식이 뒤섞여 생긴 이상 공간. 익숙한 풍경은 남아 있지만, 내부는 구체화된 어떤 생각으로 대체되었다. 실수로 들어갔다면 각별히 조심해야 한다.',
      de: 'Ein anomaler Raum, der entsteht, wenn Realität mit intensivem Bewusstsein verschmilzt. Die vertraute Umgebung bleibt, doch ihr Inneres wurde von einem konkretisierten Gedanken ersetzt. Wer hineingerät, sollte äußerst vorsichtig sein.',
      fr: 'Un espace anormal né du mélange entre réalité et conscience intense. Le décor familier demeure, mais son intérieur a été remplacé par une pensée concrétisée. En cas d’entrée accidentelle, la plus grande prudence s’impose.',
      es: 'Un espacio anómalo formado al mezclarse la realidad con una conciencia intensa. La escena familiar permanece, pero su interior ha sido sustituido por una idea concretizada. Si entras por error, extrema la precaución.',
      'pt-BR': 'Um espaço anômalo formado pela mistura entre realidade e consciência intensa. O cenário familiar permanece, mas seu interior foi substituído por um pensamento concretizado. Se entrar por engano, tenha muito cuidado.'
    }
  },
  {
    id: 'lingjing-realm', img: 'assets/chaos/spirit-realm.jpg', page: 5, group: 'intel',
    name: {"en":"Lingjing Realm","zh":"靈境","ja":"霊境","ko":"영경","de":"Lingjing-Reich","fr":"Domaine de Lingjing","es":"Reino Lingjing","pt-BR":"Reino Lingjing"},
    desc: {
      en: 'Since ancient times, Chongxiao has used the term “Lingjing” for strange spaces that exceed common sense. In its traditional context, a Lingjing is closer to a realm that can be opened, entered and used, rather than purely a disaster or anomaly.',
      'zh-Hant': '重霄自古便有「靈境」之說，用以稱呼那些超乎常理的奇異空間。在重霄的傳統語境中，靈境更接近「可被開啟、可被進入、可被使用的境域」，而非純粹的災害或異常。',
      ja: '重霄には古くから「霊境」という言葉があり、常識を超えた奇妙な空間を指してきた。伝統的な文脈では、霊境は純粋な災害や異常というより、「開き、入り、利用できる領域」に近い。',
      ko: '중소에는 예로부터 “영경(靈境)”이라는 말이 있어 상식을 벗어난 기이한 공간을 일컬었다. 전통적 맥락에서 영경은 순수한 재해나 이상 현상이라기보다 “열고 들어가 사용할 수 있는 경역”에 가깝다.',
      de: 'In Chongxiao gibt es seit Langem den Begriff „Lingjing“ für seltsame Räume jenseits der Normalität. Im traditionellen Verständnis ist ein Lingjing eher ein Reich, das geöffnet, betreten und genutzt werden kann, als eine reine Katastrophe oder Anomalie.',
      fr: 'Chongxiao utilise depuis l’Antiquité le terme « Lingjing » pour désigner des espaces étranges qui défient le sens commun. Dans le contexte traditionnel, le Lingjing ressemble davantage à un domaine que l’on peut ouvrir, explorer et utiliser qu’à une simple catastrophe ou anomalie.',
      es: 'Desde la antigüedad, Chongxiao usa el término “Lingjing” para los espacios extraños que superan el sentido común. En su contexto tradicional, un Lingjing se parece más a un ámbito que puede abrirse, entrarse y usarse que a un desastre o anomalía pura.',
      'pt-BR': 'Desde a antiguidade, Chongxiao usa o termo “Lingjing” para espaços estranhos que desafiam o senso comum. No contexto tradicional, um Lingjing é mais um domínio que pode ser aberto, acessado e usado do que um desastre ou anomalia pura.'
    }
  },
  {
    id: 'chaosification', img: 'assets/chaos/chaosification.jpg', page: 6, group: 'intel',
    name: {"en":"Chaosification","zh":"混厄化","ja":"混厄化","ko":"혼돈화","de":"Chaosifizierung","fr":"Chaosification","es":"Caosificación","pt-BR":"Caosificação"},
    desc: {
      en: 'A phenomenon in which humans, scenes and even personal belongings become Chaos. In humans it is often triggered during emotional collapse and accompanied by physical mutation; emotions and personality traits are amplified, and most eventually fall into madness.',
      'zh-Hant': '人類、場景乃至隨身物品變成混厄的現象。人類多在情緒崩潰時觸發，伴隨身體異變，情緒與性格特徵被放大，多數最終陷入瘋狂。',
      ja: '人間、場所、所持品までもが混厄に変わる現象。人間の場合は感情の崩壊時に発生することが多く、身体変異を伴い、感情や性格が増幅され、やがて狂気に陥る者が多い。',
      ko: '인간, 장소, 심지어 소지품까지 혼돈으로 변하는 현상. 인간은 주로 감정이 붕괴할 때 발동하며 신체 변이를 동반하고, 감정과 성격이 증폭되어 대부분 결국 광기에 빠진다.',
      de: 'Ein Phänomen, bei dem Menschen, Orte und sogar persönliche Gegenstände zu Chaos werden. Bei Menschen wird es oft durch emotionalen Zusammenbruch ausgelöst und geht mit körperlichen Mutationen einher; Gefühle und Persönlichkeitszüge verstärken sich, bis die meisten dem Wahnsinn verfallen.',
      fr: 'Phénomène par lequel des humains, des lieux et même des objets personnels deviennent des Chaos. Chez l’humain, il se déclenche souvent lors d’un effondrement émotionnel et s’accompagne de mutations physiques ; les émotions et traits de caractère sont amplifiés, et la plupart finissent par sombrer dans la folie.',
      es: 'Fenómeno por el que personas, escenarios e incluso objetos personales se convierten en Caos. En los humanos suele activarse durante un colapso emocional, acompañado de mutaciones físicas; las emociones y rasgos de personalidad se amplifican, y la mayoría acaba enloquecida.',
      'pt-BR': 'Fenômeno em que humanos, cenários e até objetos pessoais se tornam Caos. Nos humanos, costuma ser ativado durante um colapso emocional, acompanhado de mutação física; emoções e traços de personalidade são ampliados, e a maioria acaba mergulhando na loucura.'
    }
  },
  {
    id: 'anti-chaos-directorate', img: 'assets/chaos/anti-chaos-bureau.jpg', page: 6, group: 'intel',
    name: {"en":"Anti-Chaos Directorate","zh":"混厄對策局","ja":"混厄対策局（ACD）","ko":"혼돈대책국(ACD)","de":"Anti-Chaos-Direktorat (ACD)","fr":"Direction anti-Chaos (ACD)","es":"Dirección Anti-Caos (ACD)","pt-BR":"Diretoria Anti-Caos (ACD)"},
    desc: {
      en: 'A non-governmental, non-profit Chaos investigation organization. It has long operated discreetly within modern society, responsible for Chaos investigation, control, scientific research and many other tasks, with branches in numerous cities.',
      'zh-Hant': '一個非政府、非盈利的混厄調查組織，長期潛伏在現代社會低調運作，負責混厄的調查、控制、科研等諸多工作，在不少城市設有分部。',
      ja: '非政府・非営利の混厄調査組織。長年現代社会に潜伏して控えめに活動し、混厄の調査、制御、研究などを担い、多くの都市に支部を持つ。',
      ko: '비정부·비영리 혼돈 조사 조직. 오랫동안 현대 사회에 잠복해 조용히 활동하며 혼돈 조사, 통제, 과학 연구 등의 업무를 맡고 여러 도시에 지부를 두었다.',
      de: 'Eine nichtstaatliche, gemeinnützige Chaos-Ermittlungsorganisation. Sie arbeitet seit Langem unauffällig in der modernen Gesellschaft und ist für Untersuchung, Kontrolle, Forschung und weitere Aufgaben zuständig; in vielen Städten gibt es Zweigstellen.',
      fr: 'Organisation d’enquête sur les Chaos, non gouvernementale et à but non lucratif. Elle opère discrètement au sein de la société moderne depuis longtemps et assure l’enquête, le contrôle et la recherche scientifique, avec des antennes dans de nombreuses villes.',
      es: 'Una organización de investigación de Caos no gubernamental y sin ánimo de lucro. Lleva mucho tiempo operando con discreción en la sociedad moderna, encargada de la investigación, el control y la investigación científica de los Caos, con sedes en varias ciudades.',
      'pt-BR': 'Uma organização não governamental e sem fins lucrativos de investigação de Caos. Atua discretamente na sociedade moderna há muito tempo, responsável por investigação, controle, pesquisa científica e outras tarefas, com filiais em várias cidades.'
    }
  },
  {
    id: 'akasha-assistant', img: 'assets/chaos/akasha-assistant.jpg', page: 7, group: 'intel',
    name: {"en":"Akasha Assistant","zh":"阿卡夏助手","ja":"アカシャ・アシスタント","ko":"아카샤 어시스턴트","de":"Akasha-Assistent","fr":"Assistant Akasha","es":"Asistente Akasha","pt-BR":"Assistente Akasha"},
    desc: {
      en: 'The intelligent assistant of the Anti-Chaos Directorate. She responds to every request and can be consulted about any problem. After the Directorate was disbanded, however, many records were lost, which sometimes makes her seem not very bright……',
      'zh-Hant': '混厄對策局的智能助手，有求必應，遇到任何問題，都可以向她求助。但對策局解散後，大量資料隨之遺失，讓她有時顯得不太聰明……',
      ja: '混厄対策局の智能アシスタント。頼めば何でも応え、どんな問題でも相談できる。だが対策局の解散後に多くの資料が失われ、ときどきあまり賢く見えないことも……',
      ko: '혼돈 대책국의 지능형 어시스턴트. 요청에는 모두 응답하며 어떤 문제든 상담할 수 있다. 하지만 대책국 해산 후 많은 자료가 유실되어, 가끔은 그다지 똑똑해 보이지 않기도 한다……',
      de: 'Die intelligente Assistentin des Anti-Chaos Directorate. Sie erfüllt jede Bitte und ist bei allen Problemen ansprechbar. Nach der Auflösung der Behörde gingen jedoch viele Daten verloren, weshalb sie manchmal nicht sehr klug wirkt ……',
      fr: 'L’assistante intelligente de l’Anti-Chaos Directorate. Elle répond à toutes les demandes et peut être consultée pour le moindre problème. Après la dissolution de l’organisation, de nombreuses archives ont disparu, ce qui la rend parfois moins brillante……',
      es: 'La asistente inteligente de la Anti-Chaos Directorate. Responde a todas las peticiones y puede ayudar con cualquier problema. Tras la disolución de la dirección, sin embargo, se perdieron muchos datos, lo que a veces la hace parecer poco inteligente……',
      'pt-BR': 'A assistente inteligente da Anti-Chaos Directorate. Ela atende a todos os pedidos e pode ajudar com qualquer problema. Após a dissolução da diretoria, porém, muitos registros foram perdidos, o que às vezes a faz parecer não muito inteligente……'
    }
  }
];

const UI = {
  en: {
    home: 'Home', database: 'Database', kicker: 'Official world archive', h1: 'Chaos Archive',
    intro1: 'Imagination, rumors, stories and expectations…… once an idea is discussed by enough people, it may give rise to a Chaos.',
    intro2: 'Part of the released files on Chaos and related anomalies is now public. Captains may review the archive below.',
    chips: ['10 archive entries', 'Official text & images', 'Development version'],
    coverAlt: 'Nova waterfront skyline from the official Chaos Archive cover',
    note: 'Source: the seven-image official “Chaos Archive” published for ANANTA. The footer states that final content is subject to the game. HUMANOID CHAOS, MIMETIC CHAOS, FOREIGN CHAOS and CHAOS are visible English labels; Anti-Chaos Directorate follows the established official English name. Other labels such as Chaos Space, Lingjing and Akasha are descriptive translations or romanization until matching official English names are confirmed.',
    groups: { core: 'Core definition', survey: 'Chaos survey report', intel: 'Related intelligence' },
    sourcePage: 'Archive p.', faqKicker: 'Chaos archive FAQ', faqTitle: 'Questions about the setting',
    faqs: [
      ['Is this page official?', 'The text and images are transcribed and cropped from the official seven-image Chaos Archive. This is an independent fan archive, not an official NetEase or Naked Rain page.'],
      ['Are Chaos and the Anti-Chaos Directorate the same thing?', 'No. Chaos are the beings and anomalous phenomena described in the archive; the Anti-Chaos Directorate is the organization responsible for investigating, controlling and researching them.'],
      ['Does Chaosification confirm a playable mechanic?', 'It is presented as a lore phenomenon affecting humans, places and belongings. The archive does not by itself confirm a gameplay system, conversion mechanic or release-version feature.'],
      ['Are all English terms official?', 'Only the English labels visible in the images and the established Anti-Chaos Directorate name are treated as confirmed here. Lingjing, Akasha and other descriptive labels may be updated if official localized names are published.']
    ],
    back: 'Back to Database'
  },
  'zh-Hant': {
    home: '首頁', database: '資料庫', kicker: '官方世界觀檔案', h1: '混厄檔案',
    intro1: '想像、傳聞、故事、期待……只要某種觀念被足夠多人討論，就可能催生一個混厄。',
    intro2: '關於混厄及相關異常現象的部分資料現已公開，歡迎隊長查閱。',
    chips: ['10 個檔案詞條', '官方圖文整理', '開發中版本'],
    coverAlt: '官方《混厄檔案》封面中的新啟濱海天際線',
    note: '來源為 ANANTA 官方發布的七張《關於這個世界｜混厄檔案》圖片，頁面註明「具體以遊戲內實際內容為準」。圖中可見 HUMANOID CHAOS、MIMETIC CHAOS、FOREIGN CHAOS、CHAOS 等英文標識；混厄對策局沿用已確認的 Anti-Chaos Directorate。其餘如混厄空間、靈境、阿卡夏等英文為描述性翻譯或羅馬拼音，待官方多語言定名確認後更新。',
    groups: { core: '核心定義', survey: '混厄調查報告', intel: '混厄相關情報' },
    sourcePage: '檔案第', faqKicker: '混厄檔案 FAQ', faqTitle: '世界觀相關問題',
    faqs: [
      ['這個頁面是官方頁面嗎？', '文字與圖片整理自官方七張《混厄檔案》；本站為獨立粉絲資料站，並非 NetEase 或 Naked Rain 官方頁面。'],
      ['混厄和混厄對策局是同一個概念嗎？', '不是。混厄是檔案中描述的存在與異常現象；混厄對策局則是負責調查、控制和研究混厄的組織。'],
      ['混厄化是已確認的玩法嗎？', '官方圖冊將其描述為人類、場景和物品變成混厄的世界觀現象，但沒有在這組圖片中確認對應玩法系統、轉化機制或正式版功能。'],
      ['所有英文名稱都是官方定名嗎？', '目前僅把圖中直接可見的英文標識和已確認的 Anti-Chaos Directorate 視為官方英文；靈境、阿卡夏等描述性名稱會在官方多語言定名公布後更新。']
    ],
    back: '返回資料庫'
  }
};

for (const code of ['ja', 'ko', 'de', 'fr', 'es', 'pt-BR']) {
  const d = {
    ja: ['ホーム', 'データベース', '公式世界設定アーカイブ', '混厄アーカイブ', '想像、噂、物語、期待……ある観念が十分多くの人に語られると、混厄が生まれる可能性がある。', '混厄と関連する異常現象について、公開された資料の一部をまとめた。隊長は以下のアーカイブを確認できる。', ['10項目', '公式画像と文章', '開発中バージョン'], '公式「混厄アーカイブ」表紙の新啓の水辺スカイライン', '出典はANANTA公式の7画像「混厄アーカイブ」。画像内にはHUMANOID CHAOS、MIMETIC CHAOS、FOREIGN CHAOS、CHAOSの英語表示があり、Anti-Chaos Directorateは確認済みの公式英語名。その他は公式英語名が確認されるまで説明的翻訳またはローマ字表記。', { core: '核心定義', survey: '混厄調査報告', intel: '混厄関連情報' }, '档案 p.', '混厄アーカイブFAQ', '世界設定に関する質問', [['このページは公式ですか？', '公式7画像の混厄アーカイブから文章と画像を整理・切り抜きした独立ファンアーカイブであり、NetEaseやNaked Rainの公式ページではありません。'], ['混厄と対策局は同じですか？', 'いいえ。混厄は存在や異常現象で、対策局はその調査・制御・研究を担う組織です。'], ['混厄化はプレイアブルな仕組みですか？', '世界設定上の現象として描かれていますが、この画像群だけでゲームプレイの仕組みや製品版の機能を確認したことにはなりません。'], ['すべての英語名が公式ですか？', '画像内の英語表示とAnti-Chaos Directorateのみ確認済みです。その他は説明的な翻訳またはローマ字で、公式ローカライズ後に更新します。']], 'データベースに戻る'],
    ko: ['홈', '데이터베이스', '공식 세계관 아카이브', '혼돈 아카이브', '상상, 소문, 이야기, 기대…… 어떤 관념이 충분히 많은 사람에게 논의되면 혼돈이 생길 수 있다.', '혼돈과 관련 이상 현상에 대한 공개 자료 일부를 정리했다. 아래 아카이브에서 확인할 수 있다.', ['항목 10개', '공식 이미지와 문구', '개발 중 버전'], '공식 혼돈 아카이브 표지의 신계 해안 스카이라인', '출처는 ANANTA 공식 7장 혼돈 아카이브입니다. 이미지에 보이는 HUMANOID CHAOS, MIMETIC CHAOS, FOREIGN CHAOS, CHAOS와 확인된 Anti-Chaos Directorate를 제외한 영어명은 설명 번역 또는 로마자 표기이며 공식 영문명 확정 후 업데이트합니다.', { core: '핵심 정의', survey: '혼돈 조사 보고서', intel: '혼돈 관련 정보' }, '파일 p.', '혼돈 아카이브 FAQ', '세계관 질문', [['이 페이지는 공식인가요?', '공식 7장 혼돈 아카이브에서 문구와 이미지를 정리하고 자른 독립 팬 아카이브이며 NetEase 또는 Naked Rain 공식 페이지가 아닙니다.'], ['혼돈과 대책국은 같은 개념인가요?', '아니요. 혼돈은 존재와 이상 현상이고, 대책국은 이를 조사·통제·연구하는 조직입니다.'], ['혼돈화는 플레이 가능한 시스템인가요?', '세계관 현상으로 설명되지만 이 이미지들만으로 게임플레이 시스템이나 정식 버전 기능이 확인된 것은 아닙니다.'], ['모든 영어 이름이 공식인가요?', '이미지의 영어 표기와 Anti-Chaos Directorate만 확인된 명칭입니다. 다른 설명적 이름은 공식 현지화 후 갱신합니다.']], '데이터베이스로 돌아가기'],
    de: ['Start', 'Datenbank', 'Offizielles Weltarchiv', 'Chaos-Archiv', 'Vorstellungskraft, Gerüchte, Geschichten und Erwartungen … wenn eine Idee von genug Menschen diskutiert wird, kann ein Chaos entstehen.', 'Ein Teil der freigegebenen Akten zu Chaos und verwandten Anomalien ist nun öffentlich. Captains können das Archiv unten einsehen.', ['10 Einträge', 'Offizielle Texte & Bilder', 'Entwicklungsversion'], 'Nova-Hafen-Skyline vom Cover des offiziellen Chaos-Archivs', 'Quelle sind sieben offizielle Bilder des „Chaos-Archivs“. Sichtbare englische Labels sowie der etablierte Name Anti-Chaos Directorate gelten als bestätigt; andere Namen sind beschreibende Übersetzungen oder Romanisierung, bis offizielle Namen vorliegen.', { core: 'Grunddefinition', survey: 'Chaos-Untersuchungsbericht', intel: 'Zugehörige Informationen' }, 'Akte S.', 'Chaos-Archiv-FAQ', 'Fragen zur Welt', [['Ist diese Seite offiziell?', 'Texte und Bilder stammen aus dem siebenteiligen offiziellen Chaos-Archiv. Dies ist ein unabhängiges Fan-Archiv, keine offizielle Seite von NetEase oder Naked Rain.'], ['Sind Chaos und Directorate dasselbe?', 'Nein. Chaos sind Wesen und Anomalien; das Directorate ist die Organisation für Untersuchung, Kontrolle und Forschung.'], ['Bestätigt Chaosification eine Spielmechanik?', 'Es wird als Weltphänomen beschrieben, aber diese Bilder bestätigen kein Gameplay-System oder Release-Feature.'], ['Sind alle englischen Namen offiziell?', 'Nur sichtbare Labels und Anti-Chaos Directorate. Andere Namen sind beschreibend oder romanisiert und werden nach offizieller Lokalisierung aktualisiert.']], 'Zurück zur Datenbank'],
    fr: ['Accueil', 'Base de données', 'Archives officielles de l’univers', 'Archives du Chaos', 'Imagination, rumeurs, histoires et attentes… dès qu’une idée est discutée par assez de monde, un Chaos peut apparaître.', 'Une partie des dossiers publiés sur les Chaos et anomalies associées est désormais accessible aux capitaines.', ['10 entrées', 'Textes et images officiels', 'Version en développement'], 'Skyline portuaire de Nova sur la couverture des archives officielles du Chaos', 'Source : sept images officielles des Archives du Chaos. Les labels anglais visibles et Anti-Chaos Directorate sont confirmés ; les autres noms sont des traductions descriptives ou romanisations en attendant les noms officiels.', { core: 'Définition centrale', survey: 'Rapport d’enquête sur les Chaos', intel: 'Renseignements associés' }, 'Dossier p.', 'FAQ des archives du Chaos', 'Questions sur l’univers', [['Cette page est-elle officielle ?', 'Les textes et images proviennent des sept images officielles. Il s’agit d’une archive de fan indépendante, non d’une page NetEase ou Naked Rain.'], ['Chaos et Directorate sont-ils la même chose ?', 'Non. Les Chaos sont des êtres et phénomènes ; le Directorate est l’organisation chargée de l’enquête, du contrôle et de la recherche.'], ['La Chaosification confirme-t-elle une mécanique jouable ?', 'C’est un phénomène narratif, mais ces images ne confirment pas un système de jeu ou une fonction de la version finale.'], ['Tous les noms anglais sont-ils officiels ?', 'Seuls les labels visibles et Anti-Chaos Directorate sont confirmés. Les autres sont descriptifs ou romanisés et seront mis à jour.']], 'Retour à la base'],
    es: ['Inicio', 'Base de datos', 'Archivo oficial del mundo', 'Archivo del Caos', 'Imaginación, rumores, historias y expectativas… cuando una idea se discute entre suficientes personas, puede nacer un Caos.', 'Ya se ha publicado parte de los expedientes sobre los Caos y anomalías relacionadas. Los capitanes pueden consultar el archivo.', ['10 entradas', 'Texto e imágenes oficiales', 'Versión en desarrollo'], 'Perfil portuario de Nova en la portada del Archivo del Caos', 'Fuente: siete imágenes oficiales del Archivo del Caos. Las etiquetas inglesas visibles y Anti-Chaos Directorate son nombres confirmados; otros términos son traducciones descriptivas o romanización hasta contar con nombres oficiales.', { core: 'Definición central', survey: 'Informe de investigación de Caos', intel: 'Inteligencia relacionada' }, 'Expediente p.', 'FAQ del Archivo del Caos', 'Preguntas sobre el mundo', [['¿Esta página es oficial?', 'Los textos e imágenes proceden de las siete imágenes oficiales. Es un archivo de fans independiente, no una página oficial de NetEase o Naked Rain.'], ['¿El Caos y la Directorate son lo mismo?', 'No. Los Caos son seres y fenómenos; la Directorate es la organización que los investiga, controla y estudia.'], ['¿La Caosificación confirma una mecánica jugable?', 'Se presenta como un fenómeno narrativo, pero estas imágenes no confirman un sistema de juego ni una función de la versión final.'], ['¿Todos los nombres en inglés son oficiales?', 'Solo las etiquetas visibles y Anti-Chaos Directorate. Los demás son descriptivos o romanizados y se actualizarán con la localización oficial.']], 'Volver a la base'],
    'pt-BR': ['Início', 'Banco de dados', 'Arquivo oficial do mundo', 'Arquivo do Caos', 'Imaginação, boatos, histórias e expectativas… quando uma ideia é discutida por pessoas suficientes, um Caos pode surgir.', 'Parte dos arquivos divulgados sobre os Caos e anomalias relacionadas já está pública. Os capitães podem consultar o arquivo abaixo.', ['10 entradas', 'Texto e imagens oficiais', 'Versão em desenvolvimento'], 'Horizonte portuário de Nova na capa do Arquivo do Caos', 'Fonte: sete imagens oficiais do Arquivo do Caos. Os rótulos em inglês visíveis e Anti-Chaos Directorate são nomes confirmados; outros termos são traduções descritivas ou romanização até os nomes oficiais.', { core: 'Definição central', survey: 'Relatório de investigação dos Caos', intel: 'Informações relacionadas' }, 'Arquivo p.', 'FAQ do Arquivo do Caos', 'Perguntas sobre o cenário', [['Esta página é oficial?', 'Textos e imagens foram transcritos e recortados das sete imagens oficiais. Este é um arquivo de fã independente, não uma página oficial da NetEase ou Naked Rain.'], ['Caos e Directorate são a mesma coisa?', 'Não. Os Caos são seres e fenômenos; a Directorate é a organização responsável por investigá-los, controlá-los e pesquisá-los.'], ['A Caosificação confirma uma mecânica jogável?', 'É apresentada como um fenômeno de cenário, mas estas imagens não confirmam um sistema de gameplay ou recurso da versão final.'], ['Todos os nomes em inglês são oficiais?', 'Apenas os rótulos visíveis e Anti-Chaos Directorate. Os demais são descritivos ou romanizados e serão atualizados com a localização oficial.']], 'Voltar ao banco']
  };
  const x = d[code];
  UI[code] = {
    ...UI.en,
    home: x[0], database: x[1], kicker: x[2], h1: x[3], intro1: x[4], intro2: x[5], chips: x[6], coverAlt: x[7], note: x[8],
    groups: x[9], sourcePage: x[10], faqKicker: x[11], faqTitle: x[12], faqs: x[13], back: x[14]
  };
}

const RELATED = {
  en: {
    title: 'Related ANANTA guides',
    items: [
      ['factions.html#chaos', 'Factions & Chaos lore'],
      ['guides/glossary.html', 'Terminology glossary'],
      ['guides/gameplay-systems.html', 'Gameplay systems'],
      ['cities/chongxiao.html', 'Chongxiao & Hundun']
    ]
  },
  ja: {
    title: '関連ガイド・都市情報',
    items: [
      ['factions.html#chaos', '勢力と混厄の世界設定'],
      ['guides/glossary.html', '用語集'],
      ['guides/gameplay-systems.html', 'ゲームシステム'],
      ['cities/chongxiao.html', '重霄と混沌']
    ]
  },
  ko: {
    title: '관련 가이드 및 도시 정보',
    items: [
      ['factions.html#chaos', '세력과 혼돈 설정'],
      ['guides/glossary.html', '용어집'],
      ['guides/gameplay-systems.html', '게임 시스템'],
      ['cities/chongxiao.html', '중소와 혼돈']
    ]
  },
  de: {
    title: 'Verwandte Guides und Orte',
    items: [
      ['factions.html#chaos', 'Fraktionen & Chaos-Überlieferung'],
      ['guides/glossary.html', 'Begriffslexikon'],
      ['guides/gameplay-systems.html', 'Spielsysteme'],
      ['cities/chongxiao.html', 'Chongxiao & Hundun']
    ]
  },
  fr: {
    title: 'Guides et lieux associés',
    items: [
      ['factions.html#chaos', 'Factions et lore du Chaos'],
      ['guides/glossary.html', 'Glossaire'],
      ['guides/gameplay-systems.html', 'Systèmes de jeu'],
      ['cities/chongxiao.html', 'Chongxiao et Hundun']
    ]
  },
  es: {
    title: 'Guías y lugares relacionados',
    items: [
      ['factions.html#chaos', 'Facciones e historia del Caos'],
      ['guides/glossary.html', 'Glosario'],
      ['guides/gameplay-systems.html', 'Sistemas de juego'],
      ['cities/chongxiao.html', 'Chongxiao y Hundun']
    ]
  },
  'pt-BR': {
    title: 'Guias e locais relacionados',
    items: [
      ['factions.html#chaos', 'Facções e lore do Caos'],
      ['guides/glossary.html', 'Glossário'],
      ['guides/gameplay-systems.html', 'Sistemas de gameplay'],
      ['cities/chongxiao.html', 'Chongxiao e Hundun']
    ]
  },
  'zh-Hant': {
    title: '相關攻略與地點',
    items: [
      ['factions.html#chaos', '陣營與混厄世界觀'],
      ['guides/glossary.html', '術語詞彙表'],
      ['guides/gameplay-systems.html', '玩法系統'],
      ['cities/chongxiao.html', '重霄與混沌']
    ]
  }
};

const IMAGE_ALT_PREFIX = {
  en: 'Official Chaos Archive illustration',
  ja: '公式「混厄アーカイブ」のイラスト',
  ko: '공식 혼돈 아카이브 일러스트',
  de: 'Illustration aus dem offiziellen Chaos-Archiv',
  fr: 'Illustration officielle des archives du Chaos',
  es: 'Ilustración oficial del Archivo del Caos',
  'pt-BR': 'Ilustração oficial do Arquivo do Caos',
  'zh-Hant': '官方《混厄檔案》配圖'
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function localized(entry, field, code) {
  const values = entry[field];
  return values?.[code] || values?.['zh-Hant'] || values?.[EN] || '';
}

function renderEntry(entry, code, ui) {
  const name = entry.name[code] || (code === 'zh-Hant' ? entry.name.zh : '') || entry.name.en;
  const englishName = entry.name.en;
  const paragraphs = entry.paras?.[code] || entry.paras?.en || [localized(entry, 'desc', code)];
  const showEnglish = code !== 'en' && name !== englishName;
  const imageAlt = `${IMAGE_ALT_PREFIX[code] || IMAGE_ALT_PREFIX.en}: ${name}`;
  return `
        <article class="nf-card" id="${entry.id}">
          <a class="nf-media" href="${entry.img}">
            <img src="${entry.img}" alt="${escapeHtml(imageAlt)}" loading="lazy">
          </a>
          <div class="nf-body">
            <div class="nf-type">${escapeHtml(ui.groups[entry.group])} · ${escapeHtml(ui.sourcePage)}${entry.page}</div>
            <h3><a href="#${entry.id}"><span class="nf-name">${escapeHtml(name)}</span>${showEnglish ? `<small>${escapeHtml(englishName)}</small>` : ''}</a></h3>
            ${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n            ')}
          </div>
        </article>`;
}

function renderGroup(group, entries, code, ui) {
  const items = entries.filter((entry) => entry.group === group);
  if (!items.length) return '';
  return `
      <section class="nf-group" id="${group}">
        <div class="nf-group-head">
          <h2>${escapeHtml(ui.groups[group])}</h2>
          <span>${items.length}</span>
        </div>
        <div class="nf-list">${items.map((entry) => renderEntry(entry, code, ui)).join('\n')}
        </div>
      </section>`;
}

export function enhanceChaosArchive(html, options = {}) {
  const { sourcePath = '', locale = 'en' } = options;
  if (sourcePath !== 'chaos-archive.html') return html;
  const code = typeof locale === 'string' ? locale : (locale.code || 'en');
  const ui = UI[code] || UI.en;
  const related = RELATED[code] || RELATED.en;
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
          <img src="assets/chaos/chaos-cover.jpg" alt="${escapeHtml(ui.coverAlt)}" fetchpriority="high">
        </figure>
      </div>
${renderGroup('core', ENTRIES, code, ui)}
${renderGroup('survey', ENTRIES, code, ui)}
${renderGroup('intel', ENTRIES, code, ui)}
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

  if (html.includes('<main id="loreMount"></main>')) {
    return html.replace('<main id="loreMount"></main>', main.trim());
  }
  return html.replace(/<main[^>]*>[\s\S]*?<\/main>/, main.trim());
}
