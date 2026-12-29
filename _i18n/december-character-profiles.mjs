#!/usr/bin/env node
/* Localized December 2026 character cards and profile rendering. */

import {
  applySocialSeo,
  renderLoreIntro,
  renderLoreSection
} from './character-lore-content.mjs';

const NAMES = {
  alan: { en: 'Alan', ja: 'Alan', ko: 'Alan', de: 'Alan', fr: 'Alan', es: 'Alan', 'pt-BR': 'Alan', 'zh-Hant': '亞蘭' },
  hendrick: { en: 'Hendrick', ja: 'Hendrick', ko: 'Hendrick', de: 'Hendrick', fr: 'Hendrick', es: 'Hendrick', 'pt-BR': 'Hendrick', 'zh-Hant': '亨德里克' },
  lykaia: { en: 'Lykaia', ja: 'Lykaia', ko: 'Lykaia', de: 'Lykaia', fr: 'Lykaia', es: 'Lykaia', 'pt-BR': 'Lykaia', 'zh-Hant': '萊卡婭' },
  'bai-jing': { en: 'Bai Jing', ja: 'Bai Jing', ko: 'Bai Jing', de: 'Bai Jing', fr: 'Bai Jing', es: 'Bai Jing', 'pt-BR': 'Bai Jing', 'zh-Hant': '白靖' },
  'fang-ye': { en: 'Fang Ye', ja: 'Fang Ye', ko: 'Fang Ye', de: 'Fang Ye', fr: 'Fang Ye', es: 'Fang Ye', 'pt-BR': 'Fang Ye', 'zh-Hant': '方野' },
  'you-zhi': { en: 'You Zhi', ja: 'You Zhi', ko: 'You Zhi', de: 'You Zhi', fr: 'You Zhi', es: 'You Zhi', 'pt-BR': 'You Zhi', 'zh-Hant': '柚枝' }
};

const CITIES = {
  nova: {
    en: 'Nova City', ja: '新啓', ko: '신계', de: 'Nova City', fr: 'Nova City', es: 'Ciudad Nova', 'pt-BR': 'Nova City', 'zh-Hant': '新啟'
  },
  chongxiao: {
    en: 'Chongxiao', ja: 'Chongxiao', ko: 'Chongxiao', de: 'Chongxiao', fr: 'Chongxiao', es: 'Chongxiao', 'pt-BR': 'Chongxiao', 'zh-Hant': '重霄'
  }
};

const UI = {
  en: {
    kicker: 'December 2026 official profile',
    badge: 'Official profile',
    birthday: 'Birthday',
    age: 'Age',
    birthplace: 'Birthplace',
    quote: 'Official quote',
    sources: 'Official sources',
    disclaimer: 'This is an introductory character card. It does not confirm playable status, combat role, abilities, rarity, banner appearance or launch availability.',
    home: 'Home',
    allCharacters: 'All characters',
    database: 'Database',
    translationNote: 'Profile text is summarized and quotes are translated from the official Chinese character cards. Official localized wording may differ.',
    releaseTracker: 'Release tracker',
    cardRole: 'December official profile',
    weibo: 'Official Weibo',
    xiaohongshu: 'Xiaohongshu note',
    taptap: 'Official TapTap post'
  },
  ja: {
    kicker: '2026年12月公式プロフィール',
    badge: '公式プロフィール',
    birthday: '誕生日',
    age: '年齢',
    birthplace: '出身地',
    quote: '公式セリフ',
    sources: '公式ソース',
    disclaimer: 'これは紹介用のキャラクターカードです。プレイアブル化、戦闘役割、能力、レアリティ、ガチャ登場、ローンチ時実装を確定するものではありません。',
    home: 'ホーム',
    allCharacters: 'キャラクター一覧',
    database: 'データベース',
    translationNote: '本文は公式中国語キャラクターカードを整理し、セリフを翻訳したものです。各国語版の公式表記とは異なる場合があります。',
    releaseTracker: 'リリース追跡',
    cardRole: '12月公式プロフィール',
    weibo: '公式Weibo',
    xiaohongshu: '小紅書ノート',
    taptap: '公式TapTap投稿'
  },
  ko: {
    kicker: '2026년 12월 공식 프로필',
    badge: '공식 프로필',
    birthday: '생일',
    age: '나이',
    birthplace: '출생지',
    quote: '공식 대사',
    sources: '공식 출처',
    disclaimer: '이는 소개용 캐릭터 카드입니다. 플레이 가능 여부, 전투 역할, 능력, 희귀도, 배너 등장 및 출시 시점 제공을 확정하지 않습니다.',
    home: '홈',
    allCharacters: '캐릭터 색인',
    database: '데이터베이스',
    translationNote: '본문은 공식 중국어 캐릭터 카드를 정리하고 대사를 번역한 것입니다. 현지화된 공식 표현과 다를 수 있습니다.',
    releaseTracker: '출시 추적',
    cardRole: '12월 공식 프로필',
    weibo: '공식 웨이보',
    xiaohongshu: '샤오홍슈 노트',
    taptap: '공식 TapTap 게시물'
  },
  de: {
    kicker: 'Offizielles Profil vom Dezember 2026',
    badge: 'Offizielles Profil',
    birthday: 'Geburtstag',
    age: 'Alter',
    birthplace: 'Geburtsort',
    quote: 'Offizielles Zitat',
    sources: 'Offizielle Quellen',
    disclaimer: 'Dies ist eine einführende Charakterkarte. Sie bestätigt weder Spielbarkeit noch Kampfrolle, Fähigkeiten, Seltenheit, Banner oder Verfügbarkeit zum Launch.',
    home: 'Start',
    allCharacters: 'Alle Charaktere',
    database: 'Datenbank',
    translationNote: 'Der Text fasst die offiziellen chinesischen Charakterkarten zusammen; Zitate sind Übersetzungen. Offizielle lokalisierte Formulierungen können abweichen.',
    releaseTracker: 'Release-Tracker',
    cardRole: 'Offizielles Dezember-Profil',
    weibo: 'Offizielles Weibo',
    xiaohongshu: 'Xiaohongshu-Beitrag',
    taptap: 'Offizieller TapTap-Beitrag'
  },
  fr: {
    kicker: 'Profil officiel de décembre 2026',
    badge: 'Profil officiel',
    birthday: 'Anniversaire',
    age: 'Âge',
    birthplace: 'Lieu de naissance',
    quote: 'Réplique officielle',
    sources: 'Sources officielles',
    disclaimer: 'Cette carte est une présentation. Elle ne confirme ni la jouabilité, ni le rôle au combat, les capacités, la rareté, une bannière ou la disponibilité au lancement.',
    home: 'Accueil',
    allCharacters: 'Tous les personnages',
    database: 'Base de données',
    translationNote: 'Le texte synthétise les cartes officielles chinoises et les répliques sont traduites. Les formulations officielles localisées peuvent différer.',
    releaseTracker: 'Suivi de sortie',
    cardRole: 'Profil officiel de décembre',
    weibo: 'Weibo officiel',
    xiaohongshu: 'Note Xiaohongshu',
    taptap: 'Publication officielle TapTap'
  },
  es: {
    kicker: 'Perfil oficial de diciembre de 2026',
    badge: 'Perfil oficial',
    birthday: 'Cumpleaños',
    age: 'Edad',
    birthplace: 'Lugar de nacimiento',
    quote: 'Frase oficial',
    sources: 'Fuentes oficiales',
    disclaimer: 'Esta ficha es una presentación. No confirma que el personaje sea jugable, su rol de combate, habilidades, rareza, banner ni disponibilidad en el lanzamiento.',
    home: 'Inicio',
    allCharacters: 'Todos los personajes',
    database: 'Base de datos',
    translationNote: 'El texto resume las fichas oficiales en chino y las frases están traducidas. La redacción oficial localizada puede diferir.',
    releaseTracker: 'Seguimiento de lanzamiento',
    cardRole: 'Perfil oficial de diciembre',
    weibo: 'Weibo oficial',
    xiaohongshu: 'Nota de Xiaohongshu',
    taptap: 'Publicación oficial de TapTap'
  },
  'pt-BR': {
    kicker: 'Perfil oficial de dezembro de 2026',
    badge: 'Perfil oficial',
    birthday: 'Aniversário',
    age: 'Idade',
    birthplace: 'Local de nascimento',
    quote: 'Frase oficial',
    sources: 'Fontes oficiais',
    disclaimer: 'Este card é uma apresentação. Ele não confirma jogabilidade, função em combate, habilidades, raridade, banner ou disponibilidade no lançamento.',
    home: 'Início',
    allCharacters: 'Todos os personagens',
    database: 'Banco de dados',
    translationNote: 'O texto resume os cards oficiais em chinês e as frases foram traduzidas. A redação oficial localizada pode ser diferente.',
    releaseTracker: 'Acompanhamento de lançamento',
    cardRole: 'Perfil oficial de dezembro',
    weibo: 'Weibo oficial',
    xiaohongshu: 'Nota no Xiaohongshu',
    taptap: 'Publicação oficial no TapTap'
  },
  'zh-Hant': {
    kicker: '2026 年 12 月官方角色資料',
    badge: '官方資料',
    birthday: '生日',
    age: '年齡',
    birthplace: '出生地',
    quote: '官方台詞',
    sources: '官方來源',
    disclaimer: '本頁為角色介紹資料卡，不代表已確認可操作、戰鬥定位、技能、稀有度、卡池或首發開放方式；具體以遊戲內實際開放情況為準。',
    home: '首頁',
    allCharacters: '所有角色',
    database: '資料庫',
    translationNote: '本頁整理自官方中文角色卡，台詞為中文原文或繁體轉寫；其他語系為翻譯，正式本地化用字可能不同。',
    releaseTracker: '上線追蹤',
    cardRole: '12 月官方資料',
    weibo: '官方微博',
    xiaohongshu: '小紅書筆記',
    taptap: '官方 TapTap 動態'
  }
};

const QUOTES = {
  alan: {
    en: '“Why don’t we shoot some videos? I just had a brilliant idea!”',
    ja: '「動画を撮ってみない？すごいアイデアを思いついたんだ！」',
    ko: '“영상 좀 찍어볼래? 기가 막힌 아이디어가 떠올랐어!”',
    de: '„Wollen wir Videos drehen? Ich hatte eine richtig gute Idee!“',
    fr: '« Et si on tournait des vidéos ? J’ai eu une idée géniale ! »',
    es: '«¿Grabamos algunos vídeos? Se me ocurrió una idea brillante».',
    'pt-BR': '“Que tal gravarmos alguns vídeos? Tive uma ideia genial!”',
    'zh-Hant': '「不如，我們來拍點影片？我之前想了一個絕妙的點子！」'
  },
  hendrick: {
    en: '“Enjoy the party, friend.”',
    ja: '「このパーティーを楽しんで、友よ。」',
    ko: '“이 파티를 마음껏 즐겨, 친구.”',
    de: '„Genieß die Party, mein Freund.“',
    fr: '« Profite bien de la fête, mon ami. »',
    es: '«Disfruta de la fiesta, amigo».',
    'pt-BR': '“Aproveite a festa, amigo.”',
    'zh-Hant': '「好好享受這場派對吧，朋友。」'
  },
  lykaia: {
    en: '“If we cooperate, perhaps we can solve many of Nova City’s problems.”',
    ja: '「協力すれば、新啓の問題を多く解決できるかもしれない。」',
    ko: '“우리가 협력하면 신계의 많은 문제를 해결할 수 있을지도 몰라.”',
    de: '„Wenn wir zusammenarbeiten, können wir vielleicht viele Probleme in Nova City lösen.“',
    fr: '« En coopérant, nous pourrions résoudre de nombreux problèmes de Nova City. »',
    es: '«Si cooperamos, quizá podamos resolver muchos problemas de Ciudad Nova».',
    'pt-BR': '“Se cooperarmos, talvez possamos resolver muitos problemas de Nova City.”',
    'zh-Hant': '「如果我們合作的話，也許可以解決新啟很多的問題。」'
  },
  'fang-ye': {
    en: '“I didn’t expect everyone here to be such experts.” “We can’t lose again in this year’s Spring Festival season, right?”',
    ja: '「みんながこんなに腕利きだとは思わなかった。」「今年の春節興行、また負けるわけにはいかないだろ？」',
    ko: '“다들 이렇게 고수일 줄은 몰랐어.” “올해 설 연휴 극장가에서 또 질 수는 없잖아?”',
    de: '„Ich hätte nicht gedacht, dass hier alle so draufgängerisch sind.“ „Dieses Jahr zur Frühlingsfest-Saison können wir doch nicht wieder verlieren, oder?“',
    fr: '« Je ne m’attendais pas à ce que tout le monde soit si doué. » « Cette année, pour la période du Nouvel An lunaire, on ne peut quand même pas perdre encore ? »',
    es: '«No esperaba que todos aquí fueran tan expertos». «Este año, en la temporada del Año Nuevo chino, no podemos volver a perder, ¿no?»',
    'pt-BR': '“Não esperava que todo mundo aqui fosse tão bom.” “Neste ano, na temporada do Ano-Novo chinês, não podemos perder de novo, certo?”',
    'zh-Hant': '「沒想到大家都是高手啊。」「今年的春節檔，總不能再輸了吧？」'
  },
  'you-zhi': {
    en: '“Don’t worry, I’ve planned everything.” “This Lingjing may have another trick to it — better be careful.”',
    ja: '「安心して、ちゃんと計画は立ててある。」「この霊境には別の仕掛けがあるかもしれない、気をつけたほうがいい。」',
    ko: '“걱정 마, 다 계획해 뒀어.” “이 영경은 다른 묘수가 있을지 모르니 조심하는 게 좋아.”',
    de: '„Keine Sorge, ich habe alles geplant.“ „Dieses Lingjing könnte noch einen Haken haben – sei lieber vorsichtig.“',
    fr: '« Sois tranquille, j’ai tout prévu. » « Ce Lingjing cache peut-être autre chose, mieux vaut être prudent. »',
    es: '«Tranquilo, lo tengo todo planeado». «Este Lingjing puede esconder algo más; mejor tener cuidado».',
    'pt-BR': '“Pode ficar tranquilo, eu já planejei tudo.” “Este Lingjing pode ter outra artimanha, é melhor tomar cuidado.”',
    'zh-Hant': '「放心，我都計劃好了！」「這個靈境可能另有玄機，最好小心點。」'
  },
  'bai-jing': {
    en: '“You can take the passenger seat. Let’s compete with the others together.”',
    ja: '「助手席に乗っていい。一緒に他の連中と競おう。」',
    ko: '“조수석에 타도 돼. 같이 다른 사람들이랑 겨뤄보자.”',
    de: '„Du darfst auf dem Beifahrersitz mitfahren. Lass uns gemeinsam gegen die anderen antreten.“',
    fr: '« Tu peux prendre le siège passager. Affrontons les autres ensemble. »',
    es: '«Puedes sentarte de copiloto. Compitamos juntos contra los demás».',
    'pt-BR': '“Você pode ir no banco do passageiro. Vamos competir com os outros juntos.”',
    'zh-Hant': '「你可以坐我的副駕，咱們一起跟別人較量。」'
  }
};

const CHARACTERS = {
  alan: {
    no: '08', month: 12, day: 7, age: 24, place: 'nova',
    image: 'alan-official-20261224.jpg',
    sources: [
      { type: 'weibo', url: 'https://m.weibo.cn/detail/5378517656407154' },
      { type: 'xiaohongshu', url: 'https://www.xiaohongshu.com/explore/6b2672980000000004019b64' }
    ]
  },
  hendrick: {
    no: '21', month: 8, day: 3, age: 24, place: 'nova',
    image: 'hendrick-official-20261224.jpg',
    sources: [
      { type: 'weibo', url: 'https://m.weibo.cn/detail/5378880072581991' },
      { type: 'xiaohongshu', url: 'https://www.xiaohongshu.com/explore/6b292bb9000000000401b377' }
    ]
  },
  lykaia: {
    no: '11', month: 1, day: 12, age: 25, place: 'nova',
    image: 'lykaia-official-20261224.jpg',
    sources: [
      { type: 'weibo', url: 'https://m.weibo.cn/detail/5379242503179282' },
      { type: 'xiaohongshu', url: 'https://www.xiaohongshu.com/explore/6b2a8c700000000013004b70' }
    ]
  },
  'bai-jing': {
    no: '22', month: 10, day: 27, age: 24, place: 'chongxiao',
    image: 'bai-jing-official-20261224.jpg',
    sources: [
      { type: 'weibo', url: 'https://m.weibo.cn/detail/5379604896548952' },
      { type: 'xiaohongshu', url: 'https://www.xiaohongshu.com/explore/6b2be72c000000001300575e' }
    ]
  },
  'fang-ye': {
    no: '23', month: 11, day: 23, age: 20, place: 'chongxiao',
    image: 'fang-ye-official-20261228.jpg',
    published: '2026-12-28',
    sources: [
      { type: 'weibo', url: 'https://m.weibo.cn/detail/5381055613763939' },
      { type: 'taptap', url: 'https://www.taptap.cn/moment/885626862724713628' }
    ]
  },
  'you-zhi': {
    no: '24', month: 5, day: 21, age: 20, place: 'chongxiao',
    image: 'you-zhi-official-20261229.jpg',
    published: '2026-12-29',
    sources: [
      { type: 'weibo', url: 'https://m.weibo.cn/detail/5381416759591589' },
      { type: 'taptap', url: 'https://www.taptap.cn/moment/886665388216027428' }
    ]
  }
};

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function displayName(slug, code, withLatin = false) {
  const localized = NAMES[slug][code] || NAMES[slug].en;
  if (withLatin && code === 'zh-Hant' && localized !== NAMES[slug].en) {
    return `${localized} <span lang="en">${NAMES[slug].en}</span>`;
  }
  return localized;
}

function formatBirthday(month, day, code) {
  const months = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    de: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'],
    fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
    es: ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sept.', 'oct.', 'nov.', 'dic.'],
    'pt-BR': ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.']
  };
  if (code === 'ja') return `${month}月${day}日`;
  if (code === 'ko') return `${month}월 ${day}일`;
  if (code === 'zh-Hant') return `${month} 月 ${day} 日`;
  if (code === 'de') return `${day}. ${months.de[month - 1]}`;
  if (code === 'fr') return `${day} ${months.fr[month - 1]}`;
  if (code === 'es') return `${day} ${months.es[month - 1]}`;
  if (code === 'pt-BR') return `${day} de ${months['pt-BR'][month - 1]}`;
  return `${months.en[month - 1]} ${day}`;
}

function sourceLinks(sources, ui) {
  return sources.map((source) => {
    const label = source.type === 'xiaohongshu' ? ui.xiaohongshu : source.type === 'taptap' ? ui.taptap : ui.weibo;
    return `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  }).join(' · ');
}

function profileMain(slug, code, tieband) {
  const data = CHARACTERS[slug];
  const ui = UI[code] || UI.en;
  const city = CITIES[data.place][code] || CITIES[data.place].en;
  const name = displayName(slug, code, true);
  const image = `../assets/launch-2026-12/${data.image}`;

  return `<main data-december-profile="${slug}">
<section class="pagehead">
  <div class="wrap">
    <nav class="crumb"><a href="../index.html">${esc(ui.home)}</a><span>›</span><a href="../characters.html">${esc(ui.allCharacters)}</a><span>›</span><span>${esc(NAMES[slug][code] || NAMES[slug].en)}</span></nav>
    <div class="kicker">${esc(ui.kicker)}</div>
    <h1>${name}</h1>
    <p class="lede">${esc(QUOTES[slug][code] || QUOTES[slug].en)}</p>
    <div class="chips"><span class="chip2 hi">${esc(ui.badge)}</span><span class="chip2">${esc(city)}</span></div>
  </div>
</section>
<section>
  <div class="wrap article">
    <div class="profile">
      <aside class="portrait">
        <div class="frame"><img src="${image}" alt="${esc(displayName(slug, code))}" width="1100" height="1957" loading="eager"></div>
        <div class="meta">
          <div class="statline"><span>${esc(ui.birthday)}</span><span>${esc(formatBirthday(data.month, data.day, code))}</span></div>
          <div class="statline"><span>${esc(ui.age)}</span><span>${data.age}</span></div>
          <div class="statline"><span>${esc(ui.birthplace)}</span><span>${esc(city)}</span></div>
        </div>
      </aside>
      <div class="prose">
        <h2 id="profile">${esc(ui.kicker)}</h2>
        <blockquote><p>${esc(QUOTES[slug][code] || QUOTES[slug].en)}</p></blockquote>
        ${renderLoreIntro(slug, code)}
        <div class="note warn"><span class="ntitle">${esc(ui.badge)}</span>${esc(ui.disclaimer)}</div>
        <p class="launch-sources">${esc(ui.translationNote)}</p>
        <p class="launch-sources"><strong>${esc(ui.sources)}:</strong> ${sourceLinks(data.sources, ui)}</p>
        <p><a class="inline" href="../characters.html">${esc(ui.allCharacters)}</a> · <a class="inline" href="../database.html">${esc(ui.database)}</a> · <a class="inline" href="../guides/release-date-platforms.html">${esc(ui.releaseTracker)}</a></p>
      </div>
    </div>
  </div>
</section>
${renderLoreSection(slug, code, NAMES[slug][code] || NAMES[slug].en, { includeIntro: false })}
${tieband}
</main>`;
}

function cardHtml(slug, code, number) {
  const ui = UI[code] || UI.en;
  const data = CHARACTERS[slug];
  const image = `assets/launch-2026-12/${data.image}`;
  const name = displayName(slug, code);
  return `
      <a class="rcard rv" href="characters/${slug}.html" data-december-card="${slug}">
  <div class="img"><span class="no">${number}</span><img src="${image}" alt="${esc(name)}" loading="lazy"></div>
  <div class="txt"><h3>${esc(name)}</h3><p>${esc(ui.cardRole)}</p></div>
</a>`;
}

function appendToGroup(html, groupId, cards) {
  const pattern = new RegExp(`(<div class="roster-full" id="${groupId}"[^>]*>[\\s\\S]*?)(\\n    </div>)`);
  if (!pattern.test(html)) return html;
  return html.replace(pattern, `$1${cards}$2`);
}

function updateRosterCounts(value) {
  return String(value)
    .replace(/\b20\b/g, '24')
    .replace(/\b14\b/g, '18');
}

function updateIndex(html, code, meta) {
  let next = html;

  if (meta) {
    meta.dateModified = RELATION_UPDATE_DATE;
    for (const key of ['description', 'ogDescription']) {
      if (typeof meta[key] === 'string') meta[key] = updateRosterCounts(meta[key]);
    }
  }

  next = next.replace(
    /(<meta\b[^>]*\b(?:name|property)="(?:description|og:description)"[^>]*\bcontent=")([^"]*)(")/g,
    (match, prefix, content, suffix) => `${prefix}${updateRosterCounts(content)}${suffix}`
  );
  next = next.replace(/<p\b[^>]*>[\s\S]*?<\/p>/g, (paragraph) => (
    /\b20\b/.test(paragraph) && /\b14\b/.test(paragraph) ? updateRosterCounts(paragraph) : paragraph
  ));

  next = next.split('assets/alan.webp').join(`assets/launch-2026-12/${CHARACTERS.alan.image}`);
  next = next.split('assets/lykaia.webp').join(`assets/launch-2026-12/${CHARACTERS.lykaia.image}`);

  for (const slug of ['alan', 'lykaia']) {
    const name = esc(displayName(slug, code));
    const role = esc((UI[code] || UI.en).cardRole);
    const cardText = `<h3>${name}</h3><p>${role}</p>`;
    const pattern = new RegExp(`(<a[^>]+href="characters/${slug}\\.html"[\\s\\S]*?<div class="txt">)[\\s\\S]*?(</div>)`, 'g');
    next = next.replace(pattern, `$1${cardText}$2`);
  }

  if (!next.includes('href="characters/hendrick.html"')) {
    const newCards = `${cardHtml('hendrick', code, '21')}${cardHtml('bai-jing', code, '22')}${cardHtml('fang-ye', code, '23')}${cardHtml('you-zhi', code, '24')}`;
    next = appendToGroup(next, 'group-all', newCards);
    next = appendToGroup(next, 'group-other', newCards);
    next = next.replace(/(data-group="all"[^>]*>[\s\S]*?)\(20\)/, '$1(24)');
    next = next.replace(/(data-group="other"[^>]*>[\s\S]*?)\(14\)/, '$1(18)');
  }

  return next;
}

function setMetaContent(html, key, value, property = false) {
  const attr = property ? 'property' : 'name';
  const pattern = new RegExp(`(<meta\\b[^>]*\\b${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*\\bcontent=")[^"]*(")`, 'i');
  if (pattern.test(html)) return html.replace(pattern, `$1${esc(value)}$2`);
  return html;
}

const RELATION_UPDATE_DATE = '2026-12-29';
const RELATION_UPDATE_SLUGS = new Set([
  'taffy', 'richie', 'seymour', 'mimiko', 'ringo', 'enomi',
  'garm', 'mechanika', 'alan', 'hendrick', 'lykaia', 'bai-jing', 'fang-ye', 'you-zhi'
]);
const DECEMBER_PROFILE_REBUILD_SLUGS = new Set(['alan', 'hendrick', 'lykaia', 'bai-jing', 'fang-ye', 'you-zhi']);

function updateProfilePage(html, slug, code, meta) {
  const ui = UI[code] || UI.en;
  const englishName = NAMES[slug].en;
  const localizedName = NAMES[slug][code] || englishName;
  const imageUrl = `https://anantacompass.com/assets/launch-2026-12/${CHARACTERS[slug].image}`;

  if (meta) {
    meta.headline = localizedName;
    meta.image = imageUrl;
    meta.dateModified = CHARACTERS[slug].published || RELATION_UPDATE_DATE;
    if (CHARACTERS[slug].published) meta.datePublished = CHARACTERS[slug].published;
  }

  let next = html;
  const oldImagePattern = new RegExp(`("image":"https://anantacompass\\.com/assets/)(?:launch-2026-12/)?${slug}(?:-card)?\\.(?:webp|jpg|png)(")`, 'g');
  next = next.replace(oldImagePattern, `$1launch-2026-12/${CHARACTERS[slug].image}$2`);
  next = setMetaContent(next, 'og:image', imageUrl, true);
  next = applySocialSeo(next, meta, slug, code);

  const tieMatch = next.match(/<section class="tieband">[\s\S]*?<\/section>/);
  const tieband = tieMatch ? tieMatch[0] : '';
  next = next.replace(/<main>[\s\S]*?<\/main>/, profileMain(slug, code, tieband));
  return next;
}

export function enhanceDecemberCharacterProfiles(html, options = {}) {
  const { sourcePath = '', locale = {}, meta = null } = options;
  const code = locale.code || 'en';

  if (sourcePath === 'characters.html') {
    return updateIndex(html, code, meta);
  }

  const match = sourcePath.match(/^characters\/([^/]+)\.html$/);
  if (match) {
    const slug = match[1];
    if (meta && RELATION_UPDATE_SLUGS.has(slug)) {
      meta.dateModified = RELATION_UPDATE_DATE;
    }
    if (DECEMBER_PROFILE_REBUILD_SLUGS.has(slug)) {
      return updateProfilePage(html, slug, code, meta);
    }
  }

  return html;
}
