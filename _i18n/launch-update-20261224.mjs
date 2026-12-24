#!/usr/bin/env node
/* Dated pre-launch update blocks added on 24 Dec 2026. */

const URLS = {
  taptapWeibo: 'https://m.weibo.cn/detail/5379237297261097',
  taptapBilibili: 'https://www.bilibili.com/video/BV1zuUUz3Epx/',
  taptapForum: 'https://www.taptap.cn/app/383874/topic?os=android&page=4',
  officialPlaytest: 'https://ananta.163.com/news/activity/20261208/41315_1322250.html',
  appStoreTw: 'https://apps.apple.com/tw/app/%E7%84%A1%E9%99%90%E5%A4%A7/id6780335064',
  ithomePrices: 'http://news.qq.com/rain/a/20261221A048V000',
  psStore: 'https://www.playstation.com/zh-hans-cn/games/ananta/',
  alan: 'https://m.weibo.cn/detail/5378517656407154',
  hendrick: 'https://m.weibo.cn/detail/5378880072581991',
  lykaia: 'https://m.weibo.cn/detail/5379242503179282',
  baijing: 'https://m.weibo.cn/detail/5379604896548952',
  officialFab: 'https://ananta.163.com/fab/',
  ithomePreReg: 'https://m.ithome.com/html/1041650.htm',
  officialHome: 'https://ananta.163.com/'
};

const UI = {
  en: {
    kicker: 'Updated 24 Dec 2026',
    note: 'Verification note',
    sources: 'Sources',
    related: 'Related guides',
    sourceLabels: {
      taptapWeibo: 'TapTap announcement on Weibo',
      taptapBilibili: 'TapTap announcement on Bilibili',
      taptapForum: 'TapTap forum and event page',
      officialPlaytest: 'Official Shanghai playtest notice',
      appStoreTw: 'App Store listing (Taiwan)',
      ithomePrices: 'IT Home price report',
      psStore: 'PlayStation Store listing',
      alan: 'Official Alan profile',
      hendrick: 'Official Hendrick profile',
      lykaia: 'Official Lykaia profile',
      baijing: 'Official Bai Jing profile',
      officialFab: 'Official ANANTA site',
      ithomePreReg: 'IT Home pre-registration report',
      officialHome: 'Official ANANTA homepage'
    },
    relatedLabels: {
      release: 'Release tracker',
      beta: 'Beta and playtest tracker',
      prereg: 'Pre-registration guide',
      codes: 'Codes and rewards',
      monetization: 'Monetization guide',
      characters: 'Character index',
      database: 'Database',
      factions: 'Faction handbook'
    }
  },
  ja: {
    kicker: '2026年12月24日更新',
    note: '確認上の注意',
    sources: '出典',
    related: '関連ガイド',
    sourceLabels: {
      taptapWeibo: 'TapTapの告知（Weibo）',
      taptapBilibili: 'TapTapの告知（ビリビリ）',
      taptapForum: 'TapTapフォーラム・イベントページ',
      officialPlaytest: '公式上海プレイテスト告知',
      appStoreTw: 'App Storeストアページ（台湾）',
      ithomePrices: 'IT Homeの価格報道',
      psStore: 'PlayStation Storeページ',
      alan: '公式アラン紹介',
      hendrick: '公式ヘンドリック紹介',
      lykaia: '公式ライカイア紹介',
      baijing: '公式バイ・ジン紹介',
      officialFab: 'ANANTA公式サイト',
      ithomePreReg: 'IT Homeの事前登録報道',
      officialHome: 'ANANTA公式ホームページ'
    },
    relatedLabels: {
      release: '発売日トラッカー',
      beta: 'β・プレイテスト追跡',
      prereg: '事前登録ガイド',
      codes: 'コードと報酬',
      monetization: '課金ガイド',
      characters: 'キャラクター一覧',
      database: 'データベース',
      factions: '勢力ハンドブック'
    }
  },
  ko: {
    kicker: '2026년 12월 24일 업데이트',
    note: '검증 메모',
    sources: '출처',
    related: '관련 가이드',
    sourceLabels: {
      taptapWeibo: 'TapTap 공지(웨이보)',
      taptapBilibili: 'TapTap 공지(빌리빌리)',
      taptapForum: 'TapTap 포럼 및 이벤트 페이지',
      officialPlaytest: '공식 상하이 플레이테스트 공지',
      appStoreTw: 'App Store 페이지(대만)',
      ithomePrices: 'IT Home 가격 보도',
      psStore: 'PlayStation Store 페이지',
      alan: '공식 Alan 프로필',
      hendrick: '공식 Hendrick 프로필',
      lykaia: '공식 Lykaia 프로필',
      baijing: '공식 Bai Jing 프로필',
      officialFab: 'ANANTA 공식 사이트',
      ithomePreReg: 'IT Home 사전등록 보도',
      officialHome: 'ANANTA 공식 홈페이지'
    },
    relatedLabels: {
      release: '출시 추적',
      beta: '베타 및 플레이테스트 추적',
      prereg: '사전등록 가이드',
      codes: '코드 및 보상',
      monetization: '과금 가이드',
      characters: '캐릭터 색인',
      database: '데이터베이스',
      factions: '세력 핸드북'
    }
  },
  de: {
    kicker: 'Aktualisiert am 24. Dez. 2026',
    note: 'Hinweis zur Prüfung',
    sources: 'Quellen',
    related: 'Verwandte Guides',
    sourceLabels: {
      taptapWeibo: 'TapTap-Ankündigung auf Weibo',
      taptapBilibili: 'TapTap-Ankündigung auf Bilibili',
      taptapForum: 'TapTap-Forum und Eventseite',
      officialPlaytest: 'Offizielle Shanghai-Testankündigung',
      appStoreTw: 'App-Store-Eintrag (Taiwan)',
      ithomePrices: 'IT-Home-Preisbericht',
      psStore: 'PlayStation-Store-Eintrag',
      alan: 'Offizielles Alan-Profil',
      hendrick: 'Offizielles Hendrick-Profil',
      lykaia: 'Offizielles Lykaia-Profil',
      baijing: 'Offizielles Bai-Jing-Profil',
      officialFab: 'Offizielle ANANTA-Website',
      ithomePreReg: 'IT-Home-Bericht zur Vorregistrierung',
      officialHome: 'Offizielle ANANTA-Startseite'
    },
    relatedLabels: {
      release: 'Release-Tracker',
      beta: 'Beta- und Playtest-Tracker',
      prereg: 'Vorregistrierungs-Guide',
      codes: 'Codes und Belohnungen',
      monetization: 'Monetarisierungs-Guide',
      characters: 'Charakterindex',
      database: 'Datenbank',
      factions: 'Fraktionshandbuch'
    }
  },
  fr: {
    kicker: 'Mise à jour du 24 déc. 2026',
    note: 'Note de vérification',
    sources: 'Sources',
    related: 'Guides associés',
    sourceLabels: {
      taptapWeibo: 'Annonce TapTap sur Weibo',
      taptapBilibili: 'Annonce TapTap sur Bilibili',
      taptapForum: 'Forum et page d’événement TapTap',
      officialPlaytest: 'Annonce officielle du test de Shanghai',
      appStoreTw: 'Fiche App Store (Taïwan)',
      ithomePrices: 'Rapport de prix IT Home',
      psStore: 'Fiche PlayStation Store',
      alan: 'Profil officiel d’Alan',
      hendrick: 'Profil officiel d’Hendrick',
      lykaia: 'Profil officiel de Lykaia',
      baijing: 'Profil officiel de Bai Jing',
      officialFab: 'Site officiel d’ANANTA',
      ithomePreReg: 'Rapport IT Home sur les préinscriptions',
      officialHome: 'Page d’accueil officielle d’ANANTA'
    },
    relatedLabels: {
      release: 'Suivi de sortie',
      beta: 'Suivi bêta et playtests',
      prereg: 'Guide de préinscription',
      codes: 'Codes et récompenses',
      monetization: 'Guide économique',
      characters: 'Index des personnages',
      database: 'Base de données',
      factions: 'Manuel des factions'
    }
  },
  es: {
    kicker: 'Actualizado el 24 dic. 2026',
    note: 'Nota de verificación',
    sources: 'Fuentes',
    related: 'Guías relacionadas',
    sourceLabels: {
      taptapWeibo: 'Anuncio de TapTap en Weibo',
      taptapBilibili: 'Anuncio de TapTap en Bilibili',
      taptapForum: 'Foro y página del evento de TapTap',
      officialPlaytest: 'Aviso oficial del playtest de Shanghái',
      appStoreTw: 'Ficha de App Store (Taiwán)',
      ithomePrices: 'Informe de precios de IT Home',
      psStore: 'Ficha de PlayStation Store',
      alan: 'Perfil oficial de Alan',
      hendrick: 'Perfil oficial de Hendrick',
      lykaia: 'Perfil oficial de Lykaia',
      baijing: 'Perfil oficial de Bai Jing',
      officialFab: 'Sitio oficial de ANANTA',
      ithomePreReg: 'Informe de preregistro de IT Home',
      officialHome: 'Página oficial de ANANTA'
    },
    relatedLabels: {
      release: 'Seguimiento de lanzamiento',
      beta: 'Seguimiento beta y playtests',
      prereg: 'Guía de preregistro',
      codes: 'Códigos y recompensas',
      monetization: 'Guía de monetización',
      characters: 'Índice de personajes',
      database: 'Base de datos',
      factions: 'Manual de facciones'
    }
  },
  'pt-BR': {
    kicker: 'Atualizado em 24 de dez. de 2026',
    note: 'Nota de verificação',
    sources: 'Fontes',
    related: 'Guias relacionados',
    sourceLabels: {
      taptapWeibo: 'Anúncio da TapTap no Weibo',
      taptapBilibili: 'Anúncio da TapTap no Bilibili',
      taptapForum: 'Fórum e página do evento da TapTap',
      officialPlaytest: 'Aviso oficial do playtest de Xangai',
      appStoreTw: 'Ficha da App Store (Taiwan)',
      ithomePrices: 'Relatório de preços do IT Home',
      psStore: 'Ficha da PlayStation Store',
      alan: 'Perfil oficial de Alan',
      hendrick: 'Perfil oficial de Hendrick',
      lykaia: 'Perfil oficial de Lykaia',
      baijing: 'Perfil oficial de Bai Jing',
      officialFab: 'Site oficial da ANANTA',
      ithomePreReg: 'Relatório de pré-registro do IT Home',
      officialHome: 'Página inicial oficial da ANANTA'
    },
    relatedLabels: {
      release: 'Rastreador de lançamento',
      beta: 'Rastreador de beta e playtests',
      prereg: 'Guia de pré-registro',
      codes: 'Códigos e recompensas',
      monetization: 'Guia de monetização',
      characters: 'Índice de personagens',
      database: 'Banco de dados',
      factions: 'Manual de facções'
    }
  },
  'zh-Hant': {
    kicker: '2026 年 12 月 24 日更新',
    note: '查證提醒',
    sources: '資料來源',
    related: '相關指南',
    sourceLabels: {
      taptapWeibo: 'TapTap 微博公告',
      taptapBilibili: 'TapTap B 站公告',
      taptapForum: 'TapTap 論壇與活動頁',
      officialPlaytest: '官方上海試玩公告',
      appStoreTw: 'App Store 台服頁面',
      ithomePrices: 'IT之家價格報導',
      psStore: 'PlayStation Store 頁面',
      alan: '亞蘭官方角色資料',
      hendrick: '亨德里克官方角色資料',
      lykaia: '萊卡婭官方角色資料',
      baijing: '白靖官方角色資料',
      officialFab: '《無限大》官方網站',
      ithomePreReg: 'IT之家預約報導',
      officialHome: '《無限大》官方首頁'
    },
    relatedLabels: {
      release: '上市時間追蹤',
      beta: '測試與試玩追蹤',
      prereg: '預先註冊指南',
      codes: '兌換碼與獎勵',
      monetization: '付費模式指南',
      characters: '角色索引',
      database: '資料庫',
      factions: '勢力手冊'
    }
  }
};

const CONTENT = {
  en: {
    beta: {
      heading: '24 Dec update: two separate Shanghai January events',
      lead: 'TapTap announced an additional 10 January mobile offline session. It is not the same recruitment or platform event as the official 8–9 January Shanghai playtest.',
      headers: ['Event', 'What was announced', 'Access and verification boundary'],
      rows: [
        ['Official Shanghai playtest · 8–9 Jan', 'Official recruitment ran from 8–18 December for an invited in-person event. The notice said venue-recorded material could not be published before 15 January 2027.', 'Applications are closed. Invitations, attendance, NDA and recording rules from official channels remain authoritative.'],
        ['TapTap mobile session · 10 Jan', 'TapTap said it would host a Shanghai offline mobile playtest with about 3–4 hours of hands-on time and directed players to its recruitment page; announcements and event summaries listed 5 January as the application deadline.', 'Selection, exact venue, data wipe, recording and invitation terms are controlled by the TapTap survey and invitation. Do not assume it uses the same build or NDA as the 8–9 January event.'],
        ['Global beta or public client', 'No global online beta, preload client or public download was confirmed by this update.', 'Avoid third-party APKs, beta mirrors, account sellers and paid “guaranteed invitation” offers.']
      ],
      note: 'Submitting a survey does not guarantee selection. Do not pay a third party for an invitation, code or test account.',
      sources: ['taptapWeibo', 'taptapBilibili', 'taptapForum', 'officialPlaytest'],
      related: ['release', 'prereg', 'codes']
    },
    monetization: {
      heading: '24 Dec store update: iOS price list and random-purchase label',
      lead: 'The Taiwan App Store listing and 21 December media reports added concrete pre-launch purchase placeholders. The exact pass rewards, monthly benefits and random-item odds were still not documented in full.',
      headers: ['Store area', 'Listed items and prices', 'How to read it'],
      rows: [
        ['Taiwan App Store: Cosmix', '60 / 300 / 980 / 1,980 / 3,280 / 6,480 Cosmix were listed at NT$30 / 150 / 499 / 1,010 / 1,670 / 2,990.', 'These are pre-launch regional prices and may change with platform, tax or launch adjustments.'],
        ['Taiwan App Store: passes and monthly supply', 'Monthly Survey Supply NT$150; Pass Upgrade NT$305; Premium Pass NT$345; Deluxe Pass NT$650.', 'The listing names products but does not confirm reward tracks, duration, login requirements or whether all rewards are cosmetic.'],
        ['US-dollar reporting', 'Media reported Cosmix at US$0.95 / 4.59 / 14.99 / 30.49 / 50.90 / 99.99, Monthly Privilege at US$4.59, Premium Pass at US$9.99 and Extreme Pass at US$18.99.', 'US names and prices are store-region/media observations and may differ from Taiwan, console or mainland China listings.'],
        ['Random-purchase label', 'The Taiwan App Store page carried a gacha/random-purchase category, while platform reporting also noted random in-game purchase labels.', 'No character banner has been confirmed, but it would be inaccurate to claim that every paid item is a direct, non-random cosmetic purchase.'],
        ['Optional PS5 bundle', 'The PS5 Pre-Order Supply Pack remained listed around US$9.99 / HK$84 and contains consumables, upgrade materials and in-game currency.', 'It is not required to play the free game and is not a confirmed character unlock.']
      ],
      note: 'Before valuing a pass or monthly card, wait for the in-game duration, reward track, odds, pity, duplicate conversion and refund terms.',
      sources: ['appStoreTw', 'ithomePrices', 'psStore'],
      related: ['characters', 'codes', 'release']
    },
    characters: {
      heading: '21–24 Dec profiles: Alan, Hendrick, Lykaia and Bai Jing',
      lead: 'Official Chinese channels published four additional character cards. These are profile introductions; playable status, combat role and launch roster remain subject to the release client.',
      headers: ['Character', 'Official profile fields', 'Verification note'],
      rows: [
        ['Alan', '12 Dec 7 · Age 24 · Nova City', 'Official post on 21 December with a video-creation introduction.'],
        ['Hendrick', '8 Aug 3 · Age 24 · Nova City', 'Official post on 22 December with a party/nightlife introduction.'],
        ['Lykaia', '1 Jan 12 · Age 25 · Nova City', 'Official post on 23 December with a cooperation-themed introduction.'],
        ['Bai Jing', '10 Oct 27 · Age 24 · Chongxiao', 'Official post on 24 December with a driving-themed introduction.']
      ],
      note: 'A character card does not confirm a playable kit, rarity, banner, recruitment quest or launch availability. Keep localized names tied to the final client.',
      sources: ['alan', 'hendrick', 'lykaia', 'baijing'],
      related: ['database', 'factions', 'release']
    },
    release: {
      heading: '24 Dec store and build-status check',
      lead: 'The release date remains 15 January 2027. The latest store fields help with storage planning but do not replace final server, preload or PC specification announcements.',
      headers: ['Item', 'Latest checked information', 'Still unconfirmed'],
      rows: [
        ['iOS package', 'The Taiwan App Store listed a 1.2 GB initial package and iOS 15 or later.', 'First-launch assets, final mobile download size, Android requirements and preload timing.'],
        ['Unlock time', 'Checked PlayStation pages continued to show 15 January 2027 02:00 UTC as a store default.', 'The final server-open schedule for PC, mobile and regional accounts.'],
        ['PC requirements', 'Steam processor and graphics fields remained incomplete; test-era/reference PC specifications are not final launch requirements.', 'Final CPU, GPU, RAM, storage and SSD wording, plus the day-one patch size.']
      ],
      note: 'A platform store countdown is not necessarily the server-open time.',
      sources: ['appStoreTw', 'psStore', 'officialFab'],
      related: ['beta', 'monetization', 'prereg']
    },
    prereg: {
      heading: '24 Dec pre-registration milestone check',
      lead: 'The 30 million milestone was publicly reported in December, while the 35 million outfit goal should remain tracked until official completion and delivery confirmation.',
      headers: ['Milestone', 'Current verified wording', 'Claim boundary'],
      rows: [
        ['30 million', 'Mid-December reporting confirmed that global pre-registrations passed 30 million and connected the tier to 100 Spotlight Invitations.', 'Delivery can depend on platform, region, account and in-game mail timing.'],
        ['35 million goal', 'The 35 million target remained the next outfit-related goal in tracked official campaign material; no official completion announcement was found in this update.', 'Do not mark the outfit as unlocked until an official milestone post or in-game reward confirms it.']
      ],
      note: 'Live counters can change after this static update. Verify the current total and reward rules on the official site or first-party store.',
      sources: ['ithomePreReg', 'officialHome'],
      related: ['release', 'beta', 'codes']
    }
  }
};

CONTENT.ja = {
  beta: {
    heading: '12月24日更新：1月の上海イベントは別々の2開催',
    lead: 'TapTapが1月10日のモバイル限定オフライン試遊会を追加発表しました。公式の1月8～9日上海プレイテストとは募集・主催・条件が異なります。',
    headers: ['イベント', '発表内容', 'アクセスと確認境界'],
    rows: [
      ['公式上海プレイテスト（1月8～9日）', '12月8～18日に募集された招待制の現地イベント。公式告知では会場で撮影した素材の公開は2027年1月15日以降とされました。', '募集は終了。招待、出席、NDA、撮影ルールは公式連絡を正とします。'],
      ['TapTapモバイル試遊会（1月10日）', 'TapTapは上海で約3～4時間のモバイル・オフライン試遊を開催すると発表し、募集ページへ誘導。告知まとめでは応募締切が1月5日とされています。', '当選、会場、データ消去、撮影、招待条件はTapTapのアンケートと招待通知に従います。1月8～9日と同じビルドやNDAとは限りません。'],
      ['グローバルβ・公開クライアント', 'この更新ではグローバルオンラインβや公開DLクライアントは確認されていません。', '非公式APK、βミラー、有料の招待・コード販売を避けてください。']
    ],
    note: 'アンケート送信は当選を保証しません。第三者に招待やコードの代金を支払わないでください。',
    sources: ['taptapWeibo', 'taptapBilibili', 'taptapForum', 'officialPlaytest'],
    related: ['release', 'prereg', 'codes']
  },
  monetization: {
    heading: '12月24日ストア更新：iOS価格とランダム購入表示',
    lead: '台湾App Storeのページと12月21日の報道で、発売前の課金項目と価格が具体的に表示されました。ただしパス報酬、月額特典、確率の詳細は未公開です。',
    headers: ['ストア区分', '表示された項目と価格', '読み方'],
    rows: [
      ['台湾App Store：Cosmix', '60/300/980/1,980/3,280/6,480 CosmixがNT$30/150/499/1,010/1,670/2,990と表示されました。', '発売前の地域価格であり、プラットフォームや税率、発売時調整で変わる可能性があります。'],
      ['台湾App Store：パスと月額補給', 'Monthly Survey Supply NT$150、Pass Upgrade NT$305、Premium Pass NT$345、Deluxe Pass NT$650。', '商品名だけでは報酬ライン、期間、ログイン条件、すべてがコスメかどうかは確認できません。'],
      ['米ドル報道', 'メディアはCosmixをUS$0.95/4.59/14.99/30.49/50.90/99.99、Monthly Privilege US$4.59、Premium Pass US$9.99、Extreme Pass US$18.99と報じました。', '米国ストア名・価格は地域報道であり、台湾・PS・中国本土の表示と一致しない場合があります。'],
      ['ランダム購入ラベル', '台湾App Storeにはガチャ/ランダム項目の区分があり、プラットフォーム報道でもランダム内課金ラベルが言及されました。', 'キャラクターバナーは未確認ですが、すべての課金が非ランダムな直販コスメと言い切ることはできません。'],
      ['任意のPS5バンドル', 'PS5 Pre-Order Supply PackはUS$9.99/HK$84前後で、消耗品・強化素材・ゲーム内通貨を含むとされています。', '基本プレイに必須ではなく、キャラクター解放も確認されていません。']
    ],
    note: 'パスや月額カードを評価する前に、期間、報酬、確率、天井、重複変換、返金規約を確認してください。',
    sources: ['appStoreTw', 'ithomePrices', 'psStore'],
    related: ['characters', 'codes', 'release']
  },
  characters: {
    heading: '12月21～24日プロフィール：Alan、Hendrick、Lykaia、白靖',
    lead: '中国公式チャンネルで4人のキャラクターカードが追加されました。これらは人物紹介であり、プレイアブル状況や戦闘役割、発売ロスターを確定するものではありません。',
    headers: ['キャラクター', '公式プロフィール', '確認上の注記'],
    rows: [
      ['Alan', '12月7日・24歳・新啓', '12月21日投稿。動画制作に関する紹介。'],
      ['Hendrick', '8月3日・24歳・新啓', '12月22日投稿。パーティー/夜の交流に関する紹介。'],
      ['Lykaia', '1月12日・25歳・新啓', '12月23日投稿。協力をテーマにした紹介。'],
      ['白靖', '10月27日・24歳・重霄', '12月24日投稿。運転・車両をテーマにした紹介。']
    ],
    note: 'キャラクターカードは性能、レアリティ、バナー、加入クエスト、発売時実装を証明しません。正式クライアントの名称を優先してください。',
    sources: ['alan', 'hendrick', 'lykaia', 'baijing'],
    related: ['database', 'factions', 'release']
  },
  release: {
    heading: '12月24日のストア・ビルド状況',
    lead: '発売日は2027年1月15日のままです。ストア情報は容量計画の参考になりますが、サーバー開始時刻、プリロード、最終PC要件の発表に代わるものではありません。',
    headers: ['項目', '最新確認内容', '未確認のままの点'],
    rows: [
      ['iOS容量', '台湾App Storeは初期パッケージ1.2GB、iOS 15以降を表示しています。', '初回追加データ、最終モバイル容量、Android要件、プリロード時期。'],
      ['解禁時刻', '確認したPS Storeでは1月15日02:00 UTCがストア既定時刻として表示されていました。', 'PC・モバイル・地域別アカウントの最終サーバー開始時刻。'],
      ['PC要件', 'SteamのCPU/GPU欄は未完成で、テスト時代の参考値は最終要件ではありません。', '最終CPU/GPU/RAM/容量、SSD表記、初日パッチ容量。']
    ],
    note: 'プラットフォームストアのカウントダウンがサーバー開放時刻とは限りません。',
    sources: ['appStoreTw', 'psStore', 'officialFab'],
    related: ['beta', 'monetization', 'prereg']
  },
  prereg: {
    heading: '12月24日の事前登録マイルストーン確認',
    lead: '3000万達成は12月に報道されました。3500万の衣装目標は、公式達成と配布確認があるまで追跡扱いとします。',
    headers: ['マイルストーン', '確認できる表現', '受け取りの境界'],
    rows: [
      ['3000万', '12月中旬の報道で世界事前登録が3000万を突破し、100枚のスポットライト招待状と関連付けられました。', '配布はプラットフォーム、地域、アカウント、ゲーム内メールのタイミングに依存します。'],
      ['3500万目標', '3500万は衣装関連の次の目標として追跡されていましたが、この更新では達成の公式発表を確認できませんでした。', '公式投稿またはゲーム内報酬で確認されるまで、衣装を解放済みとして扱わないでください。']
    ],
    note: '公開カウンターは変動します。最新値と規約は公式サイトまたは第一者ストアで確認してください。',
    sources: ['ithomePreReg', 'officialHome'],
    related: ['release', 'beta', 'codes']
  }
};

CONTENT.ko = {
  beta: {
    heading: '12월 24일 업데이트: 1월 상하이 행사는 별개입니다',
    lead: 'TapTap이 1월 10일 모바일 오프라인 시연회를 추가로 발표했습니다. 공식 1월 8~9일 상하이 플레이테스트와 모집, 플랫폼, 규칙이 다릅니다.',
    headers: ['행사', '발표 내용', '접근 및 검증 경계'],
    rows: [
      ['공식 상하이 플레이테스트 · 1월 8~9일', '12월 8~18일 모집한 초청형 오프라인 행사이며, 공식 공지에서 현장 촬영물 공개일을 2027년 1월 15일 이후로 안내했습니다.', '모집은 마감됐습니다. 초청, 참석, NDA, 촬영 규칙은 공식 안내가 우선입니다.'],
      ['TapTap 모바일 시연회 · 1월 10일', 'TapTap은 상하이에서 약 3~4시간 모바일 오프라인 시연을 연다고 밝히고 모집 페이지로 안내했으며, 요약 공지에서 신청 마감은 1월 5일로 표시됐습니다.', '선정, 장소, 데이터 초기화, 촬영 및 초청 조건은 TapTap 설문과 개별 안내를 따릅니다. 1월 8~9일과 같은 빌드/NDA라고 가정하지 마세요.'],
      ['글로벌 베타 또는 공개 클라이언트', '이번 업데이트에서 글로벌 온라인 베타나 공개 다운로드는 확인되지 않았습니다.', '제3자 APK, 베타 미러, 유료 초청/코드 판매를 피하세요.']
    ],
    note: '설문 제출이 당첨을 보장하지 않습니다. 초청이나 코드를 제3자에게 구매하지 마세요.',
    sources: ['taptapWeibo', 'taptapBilibili', 'taptapForum', 'officialPlaytest'],
    related: ['release', 'prereg', 'codes']
  },
  monetization: {
    heading: '12월 24일 스토어 업데이트: iOS 가격과 확률형 표시',
    lead: '대만 App Store와 12월 21일 보도에서 구체적인 사전 출시 인앱 결제 항목이 나타났습니다. 패스 보상, 월간 혜택, 확률 규칙은 아직 완전히 공개되지 않았습니다.',
    headers: ['스토어 구역', '표시된 항목과 가격', '해석 방법'],
    rows: [
      ['대만 App Store: Cosmix', '60/300/980/1,980/3,280/6,480 Cosmix가 NT$30/150/499/1,010/1,670/2,990로 표시됐습니다.', '사전 출시 지역 가격이며 세금, 플랫폼 정책, 출시 조정으로 바뀔 수 있습니다.'],
      ['대만 App Store: 패스와 월간 보급', 'Monthly Survey Supply NT$150, Pass Upgrade NT$305, Premium Pass NT$345, Deluxe Pass NT$650.', '상품명만으로 보상 트랙, 기간, 로그인 조건, 전체 외형 여부를 알 수 없습니다.'],
      ['미국 달러 보도', '매체는 Cosmix US$0.95/4.59/14.99/30.49/50.90/99.99, Monthly Privilege US$4.59, Premium Pass US$9.99, Extreme Pass US$18.99를 보도했습니다.', '미국 스토어 명칭과 가격은 지역/매체 관측치이며 대만, 콘솔, 중국 본토와 다를 수 있습니다.'],
      ['확률형 구매 라벨', '대만 App Store에 가챠/무작위 구매 분류가 있었고, 플랫폼 보도에서도 무작위 인앱 구매 라벨이 언급됐습니다.', '캐릭터 배너가 확인된 것은 아니지만 모든 유료 상품이 비확률 직판 외형이라고 단정할 수는 없습니다.'],
      ['선택 PS5 번들', 'PS5 사전 주문 보급 팩은 약 US$9.99/HK$84로 표시됐고 소모품, 강화 재료, 게임 재화를 포함합니다.', '무료 게임 실행에 필수가 아니며 확정 캐릭터 해금도 아닙니다.']
    ],
    note: '패스나 월간 카드를 평가하기 전 기간, 보상, 확률, 천장, 중복 변환, 환불 규칙을 확인하세요.',
    sources: ['appStoreTw', 'ithomePrices', 'psStore'],
    related: ['characters', 'codes', 'release']
  },
  characters: {
    heading: '12월 21~24일 프로필: Alan, Hendrick, Lykaia, Bai Jing',
    lead: '중국 공식 채널에서 캐릭터 카드 4장이 추가됐습니다. 이는 인물 소개이며 플레이 가능 여부, 전투 역할, 출시 로스터를 확정하지 않습니다.',
    headers: ['캐릭터', '공식 프로필 정보', '검증 메모'],
    rows: [
      ['Alan', '12월 7일 · 24세 · 신계', '12월 21일 공식 게시물, 영상 제작 주제 소개.'],
      ['Hendrick', '8월 3일 · 24세 · 신계', '12월 22일 공식 게시물, 파티/나이트라이프 주제.'],
      ['Lykaia', '1월 12일 · 25세 · 신계', '12월 23일 공식 게시물, 협력 주제 소개.'],
      ['Bai Jing', '10월 27일 · 24세 · 중소', '12월 24일 공식 게시물, 운전/차량 주제 소개.']
    ],
    note: '캐릭터 카드가 플레이 가능 키트, 희귀도, 배너, 영입 퀘스트, 출시 포함을 증명하지는 않습니다.',
    sources: ['alan', 'hendrick', 'lykaia', 'baijing'],
    related: ['database', 'factions', 'release']
  },
  release: {
    heading: '12월 24일 스토어 및 빌드 상태',
    lead: '출시일은 2027년 1월 15일로 유지됩니다. 스토어 용량 정보는 계획에 도움이 되지만 서버 오픈, 사전 다운로드, 최종 PC 사양 공지를 대체하지 않습니다.',
    headers: ['항목', '최신 확인 정보', '미확인 사항'],
    rows: [
      ['iOS 용량', '대만 App Store는 초기 패키지 1.2GB와 iOS 15 이상을 표시했습니다.', '최초 실행 추가 데이터, 최종 모바일 용량, Android 요구사항, 사전 다운로드 시기.'],
      ['해제 시각', '확인된 PlayStation 페이지는 스토어 기본값으로 1월 15일 02:00 UTC를 계속 표시했습니다.', 'PC, 모바일, 지역 계정의 최종 서버 오픈 시각.'],
      ['PC 사양', 'Steam CPU/GPU 필드는 미완성이며 테스트 시대 참고 사양은 최종 요구사항이 아닙니다.', '최종 CPU, GPU, RAM, 저장 공간, SSD 문구, 첫날 패치 크기.']
    ],
    note: '스토어 카운트다운이 서버 오픈 시각을 의미하지는 않습니다.',
    sources: ['appStoreTw', 'psStore', 'officialFab'],
    related: ['beta', 'monetization', 'prereg']
  },
  prereg: {
    heading: '12월 24일 사전등록 마일스톤 확인',
    lead: '3000만 달성은 12월에 보도됐습니다. 3500만 의상 목표는 공식 달성과 지급 확인 전까지 추적 상태로 둡니다.',
    headers: ['마일스톤', '확인된 표현', '수령 경계'],
    rows: [
      ['3000만', '12월 중순 보도에서 글로벌 사전등록 3000만 돌파와 100장의 Spotlight Invitation 보상이 연결됐습니다.', '지급은 플랫폼, 지역, 계정, 게임 내 우편 시점에 따라 달라질 수 있습니다.'],
      ['3500만 목표', '3500만은 의상 관련 다음 목표로 추적됐지만 이번 업데이트에서 달성 공식 발표는 없었습니다.', '공식 게시물이나 인게임 보상으로 확인되기 전까지 의상을 해금됨으로 표시하지 마세요.']
    ],
    note: '실시간 수치는 변할 수 있습니다. 최신 수치와 규칙은 공식 사이트 또는 제1자 스토어에서 확인하세요.',
    sources: ['ithomePreReg', 'officialHome'],
    related: ['release', 'beta', 'codes']
  }
};

CONTENT.de = {
  beta: {
    heading: 'Update 24. Dez.: zwei getrennte Shanghai-Termine im Januar',
    lead: 'TapTap hat eine zusätzliche mobile Offline-Session am 10. Januar angekündigt. Sie ist nicht mit dem offiziellen Shanghai-Playtest am 8.–9. Januar identisch.',
    headers: ['Ereignis', 'Ankündigung', 'Zugang und Grenzen'],
    rows: [
      ['Offizieller Shanghai-Playtest · 8.–9. Jan.', 'Die Bewerbungsphase lief vom 8.–18. Dezember; es handelt sich um ein eingeladenes Vor-Ort-Event. Aufnahmen vom Veranstaltungsort durften laut Hinweis erst ab 15. Januar 2027 veröffentlicht werden.', 'Bewerbungen sind geschlossen. Einladungen, NDA und Aufnahmeregeln der offiziellen Kanäle sind maßgeblich.'],
      ['TapTap-Mobile-Session · 10. Jan.', 'TapTap kündigte einen mobilen Offline-Playtest in Shanghai mit etwa 3–4 Stunden Spielzeit an und verwies auf seine Bewerbungsseite; Zusammenfassungen nannten den 5. Januar als Bewerbungsschluss.', 'Auswahl, Ort, Datenlöschung, Aufnahmen und Einladungsbedingungen folgen der TapTap-Umfrage. Gleiche Build oder NDA wie am 8.–9. Januar sind nicht garantiert.'],
      ['Globale Beta oder Client-Download', 'Keine globale Online-Beta und kein öffentlicher Client wurden bestätigt.', 'Drittanbieter-APKs, Beta-Spiegel und bezahlte Einladungen meiden.']
    ],
    note: 'Eine Umfrage garantiert keinen Platz. Zahle keine Drittanbieter für Einladungen, Codes oder Testkonten.',
    sources: ['taptapWeibo', 'taptapBilibili', 'taptapForum', 'officialPlaytest'],
    related: ['release', 'prereg', 'codes']
  },
  monetization: {
    heading: 'Store-Update 24. Dez.: iOS-Preise und Zufallskauf-Hinweis',
    lead: 'Der taiwanische App Store und Medienberichte vom 21. Dezember nannten konkrete Vorab-Preise. Pass-Belohnungen, Monatsvorteile und Wahrscheinlichkeiten waren weiterhin nicht vollständig dokumentiert.',
    headers: ['Bereich', 'Artikel und Preise', 'Einordnung'],
    rows: [
      ['App Store Taiwan: Cosmix', '60/300/980/1.980/3.280/6.480 Cosmix für NT$30/150/499/1.010/1.670/2.990.', 'Regionale Vorabpreise; Steuern, Plattform und Launch-Anpassungen können sie verändern.'],
      ['App Store Taiwan: Pässe und Monatsversorgung', 'Monthly Survey Supply NT$150; Pass Upgrade NT$305; Premium Pass NT$345; Deluxe Pass NT$650.', 'Die Produktnamen belegen keine Belohnungsstrecke, Dauer, Login-Regeln oder reine Kosmetik.'],
      ['US-Preisberichte', 'Medien nannten 0,95/4,59/14,99/30,49/50,90/99,99 US-Dollar für Cosmix, 4,59 Dollar Monthly Privilege, 9,99 Dollar Premium Pass und 18,99 Dollar Extreme Pass.', 'US-Namen und Preise sind regionale Medienbeobachtungen und können von Taiwan, Konsole oder Festlandchina abweichen.'],
      ['Zufallskauf-Label', 'Im taiwanischen App Store gab es eine Gacha-/Zufallskauf-Kategorie; auch Plattformberichte nannten entsprechende Hinweise.', 'Ein Charakter-Banner ist nicht bestätigt, aber nicht jeder bezahlte Artikel ist damit ein direkter, zufallsfreier Kosmetikkauf.'],
      ['Optionales PS5-Bundle', 'Das PS5 Pre-Order Supply Pack blieb für etwa 9,99 US-Dollar / 84 HK-Dollar gelistet und enthält Verbrauchsgüter, Materialien und Währung.', 'Es ist für den kostenlosen Einstieg nicht erforderlich und kein bestätigter Charakterfreischalt.']
    ],
    note: 'Prüfe vor einer Pass- oder Monatskartenbewertung Dauer, Belohnungen, Chancen, Mitleidssystem, Duplikatumwandlung und Erstattung.',
    sources: ['appStoreTw', 'ithomePrices', 'psStore'],
    related: ['characters', 'codes', 'release']
  },
  characters: {
    heading: 'Profile vom 21.–24. Dez.: Alan, Hendrick, Lykaia und Bai Jing',
    lead: 'Offizielle chinesische Kanäle veröffentlichten vier weitere Charakterkarten. Es sind Vorstellungen; Spielbarkeit, Kampfrolle und Launch-Kader bleiben vorbehalten.',
    headers: ['Charakter', 'Offizielle Profilangaben', 'Hinweis'],
    rows: [
      ['Alan', '7. Dez. · 24 · Nova City', 'Beitrag vom 21. Dezember mit Video-/Medien-Thema.'],
      ['Hendrick', '3. Aug. · 24 · Nova City', 'Beitrag vom 22. Dezember mit Party-/Nachtleben-Thema.'],
      ['Lykaia', '12. Jan. · 25 · Nova City', 'Beitrag vom 23. Dezember mit Kooperations-Thema.'],
      ['Bai Jing', '27. Okt. · 24 · Chongxiao', 'Beitrag vom 24. Dezember mit Fahr-/Fahrzeug-Thema.']
    ],
    note: 'Eine Karte bestätigt kein spielbares Kit, keine Seltenheit, Banner, Rekrutierungsquest oder Launch-Verfügbarkeit.',
    sources: ['alan', 'hendrick', 'lykaia', 'baijing'],
    related: ['database', 'factions', 'release']
  },
  release: {
    heading: 'Store- und Build-Stand am 24. Dez.',
    lead: 'Der Release bleibt der 15. Januar 2027. Store-Angaben helfen bei der Speicherplanung, ersetzen aber keine Server-, Preload- oder finalen PC-Systemanforderungen.',
    headers: ['Thema', 'Letzter geprüfter Stand', 'Weiterhin offen'],
    rows: [
      ['iOS-Paket', 'Der App Store Taiwan nannte 1,2 GB Anfangspaket und iOS 15 oder neuer.', 'Erststart-Assets, finale Mobilgröße, Android-Anforderungen und Preload-Termin.'],
      ['Freischaltzeit', 'Geprüfte PlayStation-Seiten zeigten weiterhin 15. Januar 2027, 02:00 UTC als Store-Standard.', 'Finale Serveröffnung für PC, Mobilgeräte und Regionalkonten.'],
      ['PC-Anforderungen', 'CPU- und GPU-Felder bei Steam waren unvollständig; Test-/Referenzwerte sind keine finalen Anforderungen.', 'Finale CPU, GPU, RAM, Speicher, SSD-Formulierung und Day-One-Patchgröße.']
    ],
    note: 'Ein Store-Countdown ist nicht zwangsläufig die Serveröffnung.',
    sources: ['appStoreTw', 'psStore', 'officialFab'],
    related: ['beta', 'monetization', 'prereg']
  },
  prereg: {
    heading: 'Meilenstein-Prüfung am 24. Dez.',
    lead: 'Die 30-Millionen-Marke wurde im Dezember berichtet. Das 35-Millionen-Kostümziel bleibt in Beobachtung, bis Abschluss und Zustellung offiziell bestätigt sind.',
    headers: ['Meilenstein', 'Bestätigte Aussage', 'Anspruchsgrenze'],
    rows: [
      ['30 Millionen', 'Berichte zur Monatsmitte bestätigten mehr als 30 Millionen globale Vorregistrierungen und verbanden die Stufe mit 100 Spotlight-Einladungen.', 'Zustellung kann nach Plattform, Region, Konto und Ingame-Post variieren.'],
      ['35-Millionen-Ziel', 'Das 35-Millionen-Ziel war weiterhin als Kostümziel gelistet; eine offizielle Abschlussmeldung lag in diesem Update nicht vor.', 'Kostüm nicht als freigeschaltet markieren, bevor es eine offizielle Meldung oder Ingame-Belohnung gibt.']
    ],
    note: 'Live-Zähler können sich ändern. Aktuelle Werte und Regeln auf der offiziellen Website oder im Erstanbieter-Store prüfen.',
    sources: ['ithomePreReg', 'officialHome'],
    related: ['release', 'beta', 'codes']
  }
};

CONTENT.fr = {
  beta: {
    heading: 'Mise à jour du 24 déc. : deux événements distincts à Shanghai en janvier',
    lead: 'TapTap a annoncé une session mobile hors ligne supplémentaire le 10 janvier. Elle diffère du playtest officiel de Shanghai des 8–9 janvier.',
    headers: ['Événement', 'Annonce', 'Accès et limites'],
    rows: [
      ['Playtest officiel de Shanghai · 8–9 janv.', 'Candidatures du 8 au 18 décembre pour un événement physique sur invitation. Les images tournées sur place ne pouvaient être publiées qu’à partir du 15 janvier 2027.', 'Candidatures closes. Invitations, NDA, présence et règles d’enregistrement officielles font foi.'],
      ['Session mobile TapTap · 10 janv.', 'TapTap a annoncé un essai mobile hors ligne à Shanghai d’environ 3–4 heures et renvoyé vers sa page de recrutement ; des résumés indiquaient une clôture le 5 janvier.', 'Sélection, lieu, suppression des données, enregistrement et invitations dépendent du formulaire TapTap. Ne pas supposer le même build ou NDA que les 8–9 janvier.'],
      ['Bêta mondiale ou client public', 'Aucune bêta en ligne mondiale ni aucun téléchargement public n’était confirmé.', 'Évitez APK tiers, miroirs de bêta et invitations payantes.']
    ],
    note: 'Remplir un formulaire ne garantit pas une place. Ne payez pas de tiers pour une invitation, un code ou un compte de test.',
    sources: ['taptapWeibo', 'taptapBilibili', 'taptapForum', 'officialPlaytest'],
    related: ['release', 'prereg', 'codes']
  },
  monetization: {
    heading: 'Point boutique du 24 déc. : prix iOS et mention d’achats aléatoires',
    lead: 'La fiche App Store taïwanaise et des médias du 21 décembre ont affiché des prix préliminaires. Le détail des passes, avantages mensuels et probabilités restait incomplet.',
    headers: ['Zone', 'Articles et prix', 'Lecture'],
    rows: [
      ['App Store Taïwan : Cosmix', '60/300/980/1 980/3 280/6 480 Cosmix à NT$30/150/499/1 010/1 670/2 990.', 'Prix régionaux antérieurs au lancement, susceptibles d’évoluer avec taxes et plateforme.'],
      ['App Store Taïwan : passes et offre mensuelle', 'Monthly Survey Supply NT$150 ; Pass Upgrade NT$305 ; Premium Pass NT$345 ; Deluxe Pass NT$650.', 'Les noms ne confirment pas les récompenses, la durée, les conditions de connexion ni une nature purement cosmétique.'],
      ['Prix en dollars US rapportés', 'Des médias ont rapporté Cosmix à 0,95/4,59/14,99/30,49/50,90/99,99 US$, Monthly Privilege 4,59 US$, Premium Pass 9,99 US$ et Extreme Pass 18,99 US$.', 'Les noms et prix US sont des observations régionales et peuvent différer de Taïwan, des consoles ou de la Chine continentale.'],
      ['Mention d’achats aléatoires', 'La fiche taïwanaise comportait une catégorie gacha/achats aléatoires ; des signalements de plateforme mentionnaient aussi des étiquettes d’achats aléatoires.', 'Aucune bannière de personnages n’est confirmée, mais il serait faux d’affirmer que tout achat est cosmétique, direct et non aléatoire.'],
      ['Pack PS5 optionnel', 'Le pack de fournitures de précommande PS5 restait affiché autour de 9,99 US$ / 84 HK$ avec consommables, matériaux et monnaie.', 'Non requis pour jouer gratuitement et sans déblocage de personnage confirmé.']
    ],
    note: 'Avant d’évaluer une passe ou une carte mensuelle, vérifiez durée, récompenses, probabilités, pity, conversion des doublons et remboursement.',
    sources: ['appStoreTw', 'ithomePrices', 'psStore'],
    related: ['characters', 'codes', 'release']
  },
  characters: {
    heading: 'Profils du 21–24 déc. : Alan, Hendrick, Lykaia et Bai Jing',
    lead: 'Quatre nouvelles cartes ont été publiées sur les canaux chinois officiels. Ce sont des présentations, non une confirmation de jouabilité ou de rôle au lancement.',
    headers: ['Personnage', 'Champs officiels', 'Note'],
    rows: [
      ['Alan', '7 déc. · 24 ans · Nova City', 'Publication du 21 décembre sur le thème de la vidéo.'],
      ['Hendrick', '3 août · 24 ans · Nova City', 'Publication du 22 décembre sur le thème de la fête.'],
      ['Lykaia', '12 janv. · 25 ans · Nova City', 'Publication du 23 décembre sur le thème de la coopération.'],
      ['Bai Jing', '27 oct. · 24 ans · Chongxiao', 'Publication du 24 décembre sur le thème de la conduite.']
    ],
    note: 'Une carte ne confirme pas un kit jouable, une rareté, une bannière, une quête de recrutement ni une présence au lancement.',
    sources: ['alan', 'hendrick', 'lykaia', 'baijing'],
    related: ['database', 'factions', 'release']
  },
  release: {
    heading: 'Statut boutique et build du 24 déc.',
    lead: 'La date reste le 15 janvier 2027. Les informations de boutique aident à prévoir l’espace, mais ne remplacent pas les annonces de serveurs, préchargement ou configuration PC.',
    headers: ['Sujet', 'Dernier état vérifié', 'Encore non confirmé'],
    rows: [
      ['Package iOS', 'L’App Store taïwanais indiquait un package initial de 1,2 Go et iOS 15 ou ultérieur.', 'Ressources du premier lancement, taille mobile finale, exigences Android et préchargement.'],
      ['Heure d’ouverture', 'Les pages PlayStation vérifiées affichaient encore le 15 janvier 2027 à 02:00 UTC par défaut.', 'Heure d’ouverture finale pour PC, mobile et comptes régionaux.'],
      ['Configuration PC', 'Les champs CPU/GPU Steam étaient incomplets ; les repères de test ne sont pas les exigences finales.', 'CPU, GPU, RAM, stockage, mention SSD et taille du patch jour un.']
    ],
    note: 'Le compte à rebours d’une boutique n’est pas nécessairement l’ouverture des serveurs.',
    sources: ['appStoreTw', 'psStore', 'officialFab'],
    related: ['beta', 'monetization', 'prereg']
  },
  prereg: {
    heading: 'Vérification des paliers de préinscription du 24 déc.',
    lead: 'Le palier des 30 millions a été rapporté en décembre. L’objectif costume à 35 millions reste à suivre jusqu’à confirmation officielle et distribution.',
    headers: ['Palier', 'Formulation vérifiée', 'Limite de réclamation'],
    rows: [
      ['30 millions', 'Des rapports de mi-décembre confirmaient plus de 30 millions de préinscriptions mondiales et associaient 100 invitations Spotlight à ce palier.', 'La distribution peut dépendre de la plateforme, région, compte et courrier en jeu.'],
      ['Objectif 35 millions', 'Les 35 millions restaient l’objectif costume suivi ; aucune annonce officielle de réussite n’a été trouvée dans cette mise à jour.', 'Ne pas présenter le costume comme débloqué avant une annonce ou une récompense en jeu.']
    ],
    note: 'Le compteur en direct peut changer. Vérifiez le total et les règles sur le site officiel ou la boutique propriétaire.',
    sources: ['ithomePreReg', 'officialHome'],
    related: ['release', 'beta', 'codes']
  }
};

CONTENT.es = {
  beta: {
    heading: 'Actualización del 24 dic.: dos eventos de Shanghái en enero',
    lead: 'TapTap anunció una sesión móvil presencial adicional el 10 de enero. No es la misma convocatoria que el playtest oficial de Shanghái del 8–9 de enero.',
    headers: ['Evento', 'Anuncio', 'Acceso y límites'],
    rows: [
      ['Playtest oficial de Shanghái · 8–9 ene.', 'La inscripción fue del 8 al 18 de diciembre para un evento presencial por invitación. El aviso indicó que el material grabado en el recinto no podía publicarse antes del 15 de enero de 2027.', 'Inscripción cerrada. Invitaciones, NDA, asistencia y grabación se rigen por los canales oficiales.'],
      ['Sesión móvil de TapTap · 10 ene.', 'TapTap anunció un playtest móvil presencial en Shanghái de unas 3–4 horas y enlazó a su convocatoria; resúmenes del evento indicaron el 5 de enero como cierre.', 'Selección, lugar, borrado de datos, grabación e invitaciones dependen del formulario de TapTap. No asumir el mismo build o NDA que el 8–9 de enero.'],
      ['Beta global o cliente público', 'No se confirmó una beta online global ni una descarga pública.', 'Evita APK de terceros, espejos de beta e invitaciones pagadas.']
    ],
    note: 'Enviar un formulario no garantiza plaza. No pagues a terceros por invitaciones, códigos o cuentas de prueba.',
    sources: ['taptapWeibo', 'taptapBilibili', 'taptapForum', 'officialPlaytest'],
    related: ['release', 'prereg', 'codes']
  },
  monetization: {
    heading: 'Estado de tienda del 24 dic.: precios en iOS y etiqueta aleatoria',
    lead: 'La App Store de Taiwán y reportes del 21 de diciembre mostraron compras preliminares. Las recompensas del pase, beneficios mensuales y probabilidades aún no estaban completamente documentados.',
    headers: ['Zona', 'Artículos y precios', 'Lectura'],
    rows: [
      ['App Store Taiwán: Cosmix', '60/300/980/1.980/3.280/6.480 Cosmix por NT$30/150/499/1.010/1.670/2.990.', 'Precios regionales previos al lanzamiento, sujetos a impuestos, plataforma y ajustes.'],
      ['App Store Taiwán: pases y suministro mensual', 'Monthly Survey Supply NT$150; Pass Upgrade NT$305; Premium Pass NT$345; Deluxe Pass NT$650.', 'Los nombres no confirman sendas de recompensa, duración, requisitos de conexión ni que todo sea cosmético.'],
      ['Precios en dólares reportados', 'Medios reportaron Cosmix a US$0,95/4,59/14,99/30,49/50,90/99,99, Monthly Privilege US$4,59, Premium Pass US$9,99 y Extreme Pass US$18,99.', 'Los nombres y precios de EE. UU. son observaciones regionales y pueden diferir de Taiwán, consolas o China continental.'],
      ['Etiqueta de compra aleatoria', 'La ficha taiwanesa incluía una categoría gacha/compras aleatorias; reportes de plataforma también mencionaron etiquetas de objetos aleatorios.', 'No se confirmó un banner de personajes, pero no puede afirmarse que todo pago sea cosmético directo y no aleatorio.'],
      ['Paquete PS5 opcional', 'El Pre-Order Supply Pack de PS5 seguía listado cerca de US$9,99/HK$84 con consumibles, materiales y moneda.', 'No es necesario para jugar y no es un desbloqueo confirmado de personaje.']
    ],
    note: 'Antes de valorar un pase o tarjeta mensual, revisa duración, recompensas, probabilidades, pity, conversión de duplicados y reembolsos.',
    sources: ['appStoreTw', 'ithomePrices', 'psStore'],
    related: ['characters', 'codes', 'release']
  },
  characters: {
    heading: 'Perfiles del 21–24 dic.: Alan, Hendrick, Lykaia y Bai Jing',
    lead: 'Los canales oficiales chinos publicaron cuatro fichas. Son presentaciones, no confirmación de jugabilidad, rol de combate o plantel de lanzamiento.',
    headers: ['Personaje', 'Datos oficiales', 'Nota'],
    rows: [
      ['Alan', '7 dic. · 24 · Nova City', 'Publicación del 21 de diciembre sobre creación de video.'],
      ['Hendrick', '3 ago. · 24 · Nova City', 'Publicación del 22 de diciembre sobre fiesta y vida nocturna.'],
      ['Lykaia', '12 ene. · 25 · Nova City', 'Publicación del 23 de diciembre sobre cooperación.'],
      ['Bai Jing', '27 oct. · 24 · Chongxiao', 'Publicación del 24 de diciembre sobre conducción y vehículos.']
    ],
    note: 'Una ficha no confirma un kit jugable, rareza, banner, misión de reclutamiento ni disponibilidad en el lanzamiento.',
    sources: ['alan', 'hendrick', 'lykaia', 'baijing'],
    related: ['database', 'factions', 'release']
  },
  release: {
    heading: 'Estado de tienda y build del 24 dic.',
    lead: 'La fecha sigue siendo el 15 de enero de 2027. Los datos de tienda ayudan con el almacenamiento, pero no sustituyen anuncios de servidores, precarga o requisitos finales de PC.',
    headers: ['Tema', 'Último estado verificado', 'Pendiente'],
    rows: [
      ['Paquete iOS', 'La App Store de Taiwán listó un paquete inicial de 1,2 GB e iOS 15 o posterior.', 'Recursos del primer inicio, tamaño móvil final, requisitos Android y precarga.'],
      ['Hora de desbloqueo', 'Las páginas de PlayStation revisadas mostraban 15 de enero de 2027, 02:00 UTC como valor de tienda.', 'Hora final de apertura para PC, móvil y cuentas regionales.'],
      ['Requisitos PC', 'Los campos de CPU/GPU de Steam seguían incompletos; las referencias de prueba no son requisitos finales.', 'CPU, GPU, RAM, almacenamiento, mención de SSD y parche del primer día.']
    ],
    note: 'La cuenta regresiva de una tienda no es necesariamente la apertura de servidores.',
    sources: ['appStoreTw', 'psStore', 'officialFab'],
    related: ['beta', 'monetization', 'prereg']
  },
  prereg: {
    heading: 'Revisión de hitos de preregistro del 24 dic.',
    lead: 'El hito de 30 millones fue reportado en diciembre. La meta del atuendo a 35 millones sigue en seguimiento hasta confirmar cumplimiento y entrega.',
    headers: ['Hito', 'Afirmación verificada', 'Límite de reclamación'],
    rows: [
      ['30 millones', 'Reportes de mediados de diciembre confirmaron más de 30 millones de preregistros globales y vincularon 100 Spotlight Invitations al hito.', 'La entrega puede variar por plataforma, región, cuenta y correo dentro del juego.'],
      ['Meta de 35 millones', 'Los 35 millones seguían como objetivo de atuendo; no se encontró anuncio oficial de cumplimiento en esta actualización.', 'No marques el atuendo como desbloqueado hasta un anuncio oficial o recompensa dentro del juego.']
    ],
    note: 'El contador en vivo puede cambiar. Verifica el total y las reglas en el sitio oficial o la tienda de primera parte.',
    sources: ['ithomePreReg', 'officialHome'],
    related: ['release', 'beta', 'codes']
  }
};

CONTENT['pt-BR'] = {
  beta: {
    heading: 'Atualização de 24 de dez.: dois eventos separados em Xangai em janeiro',
    lead: 'A TapTap anunciou uma sessão mobile presencial adicional em 10 de janeiro. Ela não é a mesma convocação do playtest oficial de Xangai de 8–9 de janeiro.',
    headers: ['Evento', 'Anúncio', 'Acesso e limites'],
    rows: [
      ['Playtest oficial de Xangai · 8–9 jan.', 'As inscrições ocorreram de 8 a 18 de dezembro para um evento presencial por convite. O aviso disse que gravações do local só poderiam ser publicadas após 15 de janeiro de 2027.', 'Inscrições encerradas. Convites, NDA, presença e regras de gravação oficiais prevalecem.'],
      ['Sessão mobile da TapTap · 10 jan.', 'A TapTap anunciou um playtest mobile presencial em Xangai com cerca de 3–4 horas e direcionou para a página de recrutamento; resumos indicaram 5 de janeiro como prazo.', 'Seleção, local, wipe, gravação e convites seguem o formulário da TapTap. Não assuma o mesmo build ou NDA de 8–9 de janeiro.'],
      ['Beta global ou cliente público', 'Nenhum beta online global ou download público foi confirmado.', 'Evite APKs de terceiros, mirrors de beta e convites pagos.']
    ],
    note: 'Enviar o formulário não garante vaga. Não pague a terceiros por convite, código ou conta de teste.',
    sources: ['taptapWeibo', 'taptapBilibili', 'taptapForum', 'officialPlaytest'],
    related: ['release', 'prereg', 'codes']
  },
  monetization: {
    heading: 'Atualização da loja em 24 de dez.: preços no iOS e rótulo aleatório',
    lead: 'A App Store de Taiwan e relatos de 21 de dezembro mostraram compras preliminares. Recompensas do passe, benefícios mensais e probabilidades ainda não estavam totalmente documentados.',
    headers: ['Área', 'Itens e preços', 'Leitura'],
    rows: [
      ['App Store Taiwan: Cosmix', '60/300/980/1.980/3.280/6.480 Cosmix por NT$30/150/499/1.010/1.670/2.990.', 'Preços regionais de pré-lançamento, sujeitos a impostos, plataforma e ajustes.'],
      ['App Store Taiwan: passes e suprimento mensal', 'Monthly Survey Supply NT$150; Pass Upgrade NT$305; Premium Pass NT$345; Deluxe Pass NT$650.', 'Os nomes não confirmam trilha de recompensas, duração, login ou que tudo seja cosmético.'],
      ['Preços em dólar relatados', 'A mídia relatou Cosmix a US$0,95/4,59/14,99/30,49/50,90/99,99, Monthly Privilege US$4,59, Premium Pass US$9,99 e Extreme Pass US$18,99.', 'Nomes e preços dos EUA são observações regionais e podem diferir de Taiwan, consoles ou China continental.'],
      ['Rótulo de compra aleatória', 'A página taiwanesa tinha categoria gacha/compras aleatórias; relatos de plataforma também mencionaram itens aleatórios.', 'Nenhum banner de personagem foi confirmado, mas não é correto dizer que todo pagamento é cosmético direto e não aleatório.'],
      ['Pacote PS5 opcional', 'O Pre-Order Supply Pack de PS5 permanecia por cerca de US$9,99/HK$84 com consumíveis, materiais e moeda.', 'Não é obrigatório para jogar e não é desbloqueio confirmado de personagem.']
    ],
    note: 'Antes de avaliar passe ou cartão mensal, confira duração, recompensas, chances, pity, conversão de duplicatas e reembolso.',
    sources: ['appStoreTw', 'ithomePrices', 'psStore'],
    related: ['characters', 'codes', 'release']
  },
  characters: {
    heading: 'Perfis de 21–24 de dez.: Alan, Hendrick, Lykaia e Bai Jing',
    lead: 'Canais oficiais chineses publicaram quatro fichas. São apresentações, não confirmação de jogabilidade, função de combate ou elenco de lançamento.',
    headers: ['Personagem', 'Dados oficiais', 'Nota'],
    rows: [
      ['Alan', '7 dez. · 24 · Nova City', 'Post de 21 de dezembro com tema de vídeo.'],
      ['Hendrick', '3 ago. · 24 · Nova City', 'Post de 22 de dezembro com tema de festa.'],
      ['Lykaia', '12 jan. · 25 · Nova City', 'Post de 23 de dezembro com tema de cooperação.'],
      ['Bai Jing', '27 out. · 24 · Chongxiao', 'Post de 24 de dezembro com tema de direção/veículos.']
    ],
    note: 'Uma ficha não confirma kit jogável, raridade, banner, missão de recrutamento ou presença no lançamento.',
    sources: ['alan', 'hendrick', 'lykaia', 'baijing'],
    related: ['database', 'factions', 'release']
  },
  release: {
    heading: 'Status de loja e build em 24 de dez.',
    lead: 'A data continua 15 de janeiro de 2027. Dados de loja ajudam no armazenamento, mas não substituem anúncios de servidores, pré-download ou requisitos finais de PC.',
    headers: ['Item', 'Status verificado', 'Pendente'],
    rows: [
      ['Pacote iOS', 'A App Store de Taiwan listou pacote inicial de 1,2 GB e iOS 15 ou posterior.', 'Recursos do primeiro login, tamanho mobile final, requisitos Android e pré-download.'],
      ['Horário de unlock', 'Páginas de PlayStation verificadas mostravam 15 de janeiro de 2027, 02:00 UTC como padrão da loja.', 'Horário final de abertura para PC, mobile e contas regionais.'],
      ['Requisitos PC', 'Campos de CPU/GPU da Steam seguiam incompletos; referências de teste não são requisitos finais.', 'CPU, GPU, RAM, armazenamento, menção a SSD e tamanho do patch do primeiro dia.']
    ],
    note: 'A contagem regressiva da loja não é necessariamente a abertura dos servidores.',
    sources: ['appStoreTw', 'psStore', 'officialFab'],
    related: ['beta', 'monetization', 'prereg']
  },
  prereg: {
    heading: 'Checagem de marcos de pré-registro em 24 de dez.',
    lead: 'O marco de 30 milhões foi relatado em dezembro. A meta de roupa de 35 milhões segue em acompanhamento até confirmação e entrega.',
    headers: ['Marco', 'Afirmação verificada', 'Limite de resgate'],
    rows: [
      ['30 milhões', 'Relatos de meados de dezembro confirmaram mais de 30 milhões de pré-registros globais e ligaram 100 Spotlight Invitations ao marco.', 'A entrega pode variar por plataforma, região, conta e correio no jogo.'],
      ['Meta de 35 milhões', 'Os 35 milhões seguiam como meta de roupa; não houve anúncio oficial de conclusão nesta atualização.', 'Não marque a roupa como desbloqueada antes de anúncio oficial ou recompensa no jogo.']
    ],
    note: 'O contador ao vivo pode mudar. Verifique total e regras no site oficial ou na loja de primeira parte.',
    sources: ['ithomePreReg', 'officialHome'],
    related: ['release', 'beta', 'codes']
  }
};

CONTENT['zh-Hant'] = {
  beta: {
    heading: '12 月 24 日更新：1 月上海兩場活動要分開看',
    lead: 'TapTap 新增 1 月 10 日行動端線下試玩會；它與官方 1 月 8–9 日上海試玩會不是同一場招募、平台範圍或保密規則。',
    headers: ['活動', '已公布內容', '資格與查證邊界'],
    rows: [
      ['官方上海試玩 · 1 月 8–9 日', '官方於 12 月 8–18 日招募邀請制線下活動，並說明場內拍攝素材需至 2027 年 1 月 15 日後發布。', '報名已截止；入選、出席、保密與拍攝規則以官方通知為準。'],
      ['TapTap 行動端試玩 · 1 月 10 日', 'TapTap 宣布在上海舉辦約 3–4 小時的行動端線下試玩，並引導至 TapTap 招募頁；活動整理資訊顯示報名至 1 月 5 日。', '入選、地點、刪檔、拍攝與邀請條款以 TapTap 問卷和通知為準，不能預設與 1 月 8–9 日為同一版本或 NDA。'],
      ['全球 Beta 或公開客戶端', '本次更新未確認全球線上 Beta、預載客戶端或公開下載。', '避免第三方 APK、Beta 鏡像、付費保證邀請或測試帳號。']
    ],
    note: '提交問卷不等於入選；不要向第三方購買邀請、序號或測試帳號。',
    sources: ['taptapWeibo', 'taptapBilibili', 'taptapForum', 'officialPlaytest'],
    related: ['release', 'prereg', 'codes']
  },
  monetization: {
    heading: '12 月 24 日商店更新：iOS 價格與隨機購買標籤',
    lead: '台服 App Store 頁面與 12 月 21 日媒體報導列出上線前內購項目；但通行證獎勵、月卡權益與機率細節尚未完整公布。',
    headers: ['商店區域', '列出的項目與價格', '解讀方式'],
    rows: [
      ['台服 App Store：寰宇幣', '60 / 300 / 980 / 1,980 / 3,280 / 6,480 寰宇幣，分別為 NT$30 / 150 / 499 / 1,010 / 1,670 / 2,990。', '屬上線前地區價格，可能因稅金、平台規則或正式上線調整而變動。'],
      ['台服 App Store：通行證與月度補給', '月度調查補給 NT$150；通行證升級 NT$305；進階通行證 NT$345；典藏通行證 NT$650。', '商品名稱不能證明獎勵軌道、持續天數、登入條件，也不能證明全部都是外觀。'],
      ['美區美元報導', '媒體整理寰宇幣為 US$0.95 / 4.59 / 14.99 / 30.49 / 50.90 / 99.99，月度特權 US$4.59，高級通行證 US$9.99，極限通行證 US$18.99。', '美區名稱與價格是地區商店/媒體觀察，可能與台服、PS 或中國大陸版本不同。'],
      ['隨機購買標籤', '台服 App Store 頁面出現轉蛋/隨機項目分類，平台資料也提到隨機內購標籤。', '目前沒有確認角色卡池，但不能再寫成「所有付費都是直售外觀、完全沒有隨機機制」。'],
      ['PS5 選購組合包', 'PS5 預購補給包仍約 US$9.99 / HK$84，包含消耗品、強化素材與遊戲幣。', '它不是遊玩免費本體的必要門票，也不是已確認的角色解鎖。']
    ],
    note: '評估通行證或月卡前，請等待正式版的天數、獎勵軌道、機率、保底、重複轉換與退款規則。',
    sources: ['appStoreTw', 'ithomePrices', 'psStore'],
    related: ['characters', 'codes', 'release']
  },
  characters: {
    heading: '12 月 21–24 日角色資料：亞蘭、亨德里克、萊卡婭、白靖',
    lead: '官方中文渠道再公布四張角色卡。它們屬於人物介紹；是否可操作、戰鬥定位與首發陣容仍以正式遊戲為準。',
    headers: ['角色', '官方資料欄位', '查證備註'],
    rows: [
      ['亞蘭 Alan', '12 月 7 日 · 24 歲 · 新啟', '12 月 21 日官方貼文，影片創作主題介紹。'],
      ['亨德里克 Hendrick', '8 月 3 日 · 24 歲 · 新啟', '12 月 22 日官方貼文，派對與都市社交主題。'],
      ['萊卡婭 Lykaia', '1 月 12 日 · 25 歲 · 新啟', '12 月 23 日官方貼文，合作主題介紹。'],
      ['白靖 Bai Jing', '10 月 27 日 · 24 歲 · 重霄', '12 月 24 日官方貼文，駕駛與載具主題介紹。']
    ],
    note: '角色卡不等於已確認可操作、稀有度、卡池、加入任務或首發實裝；正式客戶端名稱仍需最終核對。',
    sources: ['alan', 'hendrick', 'lykaia', 'baijing'],
    related: ['database', 'factions', 'release']
  },
  release: {
    heading: '12 月 24 日商店與版本狀態',
    lead: '上市日期仍為 2027 年 1 月 15 日。商店欄位可用於容量規劃，但不能替代開服時間、預載與最終 PC 配備公告。',
    headers: ['項目', '最新查證狀態', '尚未確認'],
    rows: [
      ['iOS 安裝包', '台服 App Store 列出初始包體 1.2 GB，需求為 iOS 15 或以上。', '首次進入遊戲的追加資源、最終行動端容量、Android 需求與預載時間。'],
      ['解鎖時間', '查證的 PlayStation 頁面仍顯示 2027 年 1 月 15 日 02:00 UTC 的商店預設時間。', 'PC、行動端與各地區帳號的最終開服時間。'],
      ['PC 配備', 'Steam 的 CPU、顯卡欄位仍未完整；測試期參考配備不是最終需求。', '最終 CPU、GPU、記憶體、儲存空間、SSD 說明與首日更新大小。']
    ],
    note: '商店倒數不一定等同伺服器正式開放時間。',
    sources: ['appStoreTw', 'psStore', 'officialFab'],
    related: ['beta', 'monetization', 'prereg']
  },
  prereg: {
    heading: '12 月 24 日預約里程碑檢查',
    lead: '3000 萬達成已於 12 月媒體報導；3500 萬服裝目標在官方確認達成與發放前，仍應標為追蹤中。',
    headers: ['里程碑', '目前可查證說法', '領取邊界'],
    rows: [
      ['3000 萬', '12 月中旬報導確認全球預約突破 3000 萬，並連結 100 張特輯邀請函獎勵。', '實際發放可能受平台、地區、帳號與遊戲內郵件時間影響。'],
      ['3500 萬目標', '3500 萬仍是服裝相關下一階段目標；本次更新未找到已達成的官方公告。', '在官方里程碑貼文或遊戲內獎勵確認前，不要寫成服裝已解鎖。']
    ],
    note: '即時預約數可能變動，最新數字與規則請以官網或第一方商店為準。',
    sources: ['ithomePreReg', 'officialHome'],
    related: ['release', 'beta', 'codes']
  }
};

const ROUTE_MAP = {
  'guides/beta-tests.html': 'beta',
  'guides/gacha-monetization.html': 'monetization',
  'characters.html': 'characters',
  'guides/release-date-platforms.html': 'release',
  'guides/pre-registration.html': 'prereg'
};

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pathFor(key, sourcePath) {
  const inGuides = sourcePath.startsWith('guides/');
  const guidePrefix = inGuides ? '' : 'guides/';
  const rootPrefix = inGuides ? '../' : '';
  const map = {
    release: `${guidePrefix}release-date-platforms.html`,
    beta: `${guidePrefix}beta-tests.html`,
    prereg: `${guidePrefix}pre-registration.html`,
    codes: `${rootPrefix}codes.html`,
    monetization: `${guidePrefix}gacha-monetization.html`,
    characters: `${rootPrefix}characters.html`,
    database: `${rootPrefix}database.html`,
    factions: `${rootPrefix}nova-factions.html`
  };
  return map[key] || '#';
}

function refreshStructuredDates(html, key) {
  let next = html.replace(
    /("dateModified":")2026-\d{2}-\d{2}(?:T[^"]*)?(")/g,
    (_match, prefix, suffix) => `${prefix}2026-12-24T00:00:00+08:00${suffix}`
  );

  if (key === 'characters' && !/"dateModified":"2026-12-24/.test(next)) {
    next = next.replace(
      /("datePublished":"2026-12-20")/,
      '$1,"dateModified":"2026-12-24"'
    );
  }

  return next;
}

function refreshOldDates(html, code) {
  const replacements = [
    [/19 December 2026/g, '24 December 2026'],
    [/2026\s*年\s*12\s*月\s*19\s*日/g, '2026 年 12 月 24 日'],
    [/2026년\s*12월\s*19일/g, '2026년 12월 24일'],
    [/19\.\s*Dez(?:ember)?\s*2026/g, '24. Dez. 2026'],
    [/19\s+déc(?:embre)?\s+2026/gi, '24 déc. 2026'],
    [/19\s+de\s+diciembre\s+de\s+2026/gi, '24 de dic. de 2026'],
    [/19\s+de\s+dez(?:embro)?(?:\s+de)?\s+2026/gi, '24 de dez. de 2026']
  ];
  return replacements.reduce((next, [pattern, value]) => next.replace(pattern, value), html);
}

function renderBlock(block, ui, sourcePath, marker) {
  const headers = block.headers.map((h) => `<th>${esc(h)}</th>`).join('');
  const rows = block.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('');
  const sources = block.sources.map((key) => {
    const label = ui.sourceLabels[key] || key;
    return `<a href="${URLS[key]}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  }).join(' · ');
  const related = (block.related || []).map((key) => {
    const label = ui.relatedLabels[key] || key;
    return `<a class="inline" href="${pathFor(key, sourcePath)}">${esc(label)}</a>`;
  }).join(' · ');

  return `
<section class="catblock launch-refresh launch-update-20261224" data-launch-update="${marker}">
  <div class="wrap"><div class="prose">
    <p class="launch-update-kicker"><strong>${esc(ui.kicker)}</strong></p>
    <h2>${esc(block.heading)}</h2>
    <p>${esc(block.lead)}</p>
    <div class="tblwrap"><table class="dt">
      <thead><tr>${headers}</tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <div class="note warn"><span class="ntitle">${esc(ui.note)}</span>${esc(block.note)}</div>
    <p class="launch-update-related"><strong>${esc(ui.related)}:</strong> ${related}</p>
    <p class="launch-sources"><strong>${esc(ui.sources)}:</strong> ${sources}</p>
  </div></div>
</section>`;
}

function insertSection(html, section) {
  const faq = html.search(/<section\b[^>]*id="faq-preview"/i);
  if (faq >= 0) return html.slice(0, faq) + section + html.slice(faq);
  const tieband = html.indexOf('<section class="tieband"');
  if (tieband >= 0) return html.slice(0, tieband) + section + html.slice(tieband);
  if (/<\/main>/i.test(html)) return html.replace(/<\/main>/i, `${section}\n</main>`);
  return html + section;
}

export function enhanceLaunchUpdateBlocks(html, options = {}) {
  const { sourcePath = '', locale = {} } = options;
  const key = ROUTE_MAP[sourcePath];
  if (!key) return html;

  const code = locale.code || 'en';
  const content = CONTENT[code] || CONTENT.en;
  const block = content[key];
  if (!block) return html;

  const marker = `2026-12-24-${key}`;
  if (html.includes(`data-launch-update="${marker}"`)) return html;

  let next = refreshOldDates(html, code);
  next = refreshStructuredDates(next, key);
  const ui = UI[code] || UI.en;
  const section = renderBlock(block, ui, sourcePath, marker);
  return insertSection(next, section);
}
