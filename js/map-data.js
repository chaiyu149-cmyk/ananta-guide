/* ANANTA Guide Hub — first-party map index data.
 * Coordinates are percentages against the supplied local map images.
 * Nova district labels are registered against the local coastline and label
 * positions visible in the September 2026 community reference map. Venue pins
 * remain area-level until in-game coordinates can be verified.
 * Null coordinates mean the location is documented but not yet pinned.
 */
window.ANANTA_MAP_DATA = {
  version: '2026-12-24-region-label-calibration-5',
  cities: [
    {
      id: 'nova',
      image: 'assets/maps/nova-city.jpg',
      width: 1905,
      height: 2062,
      name: {
        en: 'Nova City',
        ja: '新啓',
        ko: '신계',
        de: 'Nova City',
        fr: 'Nova City',
        es: 'Nova City',
        'pt-BR': 'Nova City',
        'zh-Hant': '新啟'
      }
    },
    {
      id: 'chongxiao',
      image: 'assets/maps/chongxiao.jpg',
      width: 1311,
      height: 2048,
      name: {
        en: 'Chongxiao / Lingyun',
        ja: '重霄／凌雲',
        ko: '중소 / 능운',
        de: 'Chongxiao / Lingyun',
        fr: 'Chongxiao / Lingyun',
        es: 'Chongxiao / Lingyun',
        'pt-BR': 'Chongxiao / Lingyun',
        'zh-Hant': '重霄／凌雲'
      }
    }
  ],
  categories: [
    { id: 'region', group: 'world', icon: 'region' },
    { id: 'auto', group: 'services', icon: 'car' },
    { id: 'fun', group: 'life', icon: 'fun' },
    { id: 'weapon', group: 'gear', icon: 'weapon' },
    { id: 'character-venue', group: 'characters', icon: 'character' }
  ],
  places: [
    {
      id: 'downtown',
      city: 'nova',
      category: 'region',
      accuracy: 'area',
      xPct: 64.6,
      yPct: 40.8,
      image: 'assets/area-downtown.webp',
      name: {
        en: 'Downtown',
        ja: '城中区',
        ko: 'Downtown',
        de: 'Downtown',
        fr: 'Downtown',
        es: 'Downtown',
        'pt-BR': 'Downtown',
        'zh-Hant': '城中區'
      },
      original: '城中区',
      links: [{ type: 'city', href: 'cities/nova-city.html#official-areas' }]
    },
    {
      id: 'veluxity-zone',
      city: 'nova',
      category: 'region',
      accuracy: 'area',
      xPct: 61.2,
      yPct: 34.0,
      image: 'assets/area-veluxity.webp',
      name: {
        en: 'Veluxity Zone',
        ja: '夕速区',
        ko: 'Veluxity Zone',
        de: 'Veluxity Zone',
        fr: 'Veluxity Zone',
        es: 'Veluxity Zone',
        'pt-BR': 'Veluxity Zone',
        'zh-Hant': '夕速區'
      },
      original: '夕速区',
      links: [{ type: 'city', href: 'cities/nova-city.html#official-areas' }]
    },
    {
      id: 'portview-lane',
      city: 'nova',
      category: 'region',
      accuracy: 'area',
      xPct: 54.4,
      yPct: 40.9,
      name: {
        en: 'Portview Lane',
        'zh-Hant': '千泊巷'
      },
      original: '千泊巷',
      links: [{ type: 'city', href: 'cities/nova-city.html' }]
    },
    {
      id: 'coastal-zone',
      city: 'nova',
      category: 'region',
      accuracy: 'area',
      xPct: 53.2,
      yPct: 57.9,
      name: {
        en: 'Coastal Zone',
        'zh-Hant': '濱海區'
      },
      original: '滨海区',
      links: [{ type: 'city', href: 'cities/nova-city.html' }]
    },
    {
      id: 'future-port',
      city: 'nova',
      category: 'region',
      accuracy: 'area',
      xPct: 52.0,
      yPct: 63.9,
      name: {
        en: 'Future Port',
        'zh-Hant': '未來港'
      },
      original: '未来港',
      links: [{ type: 'city', href: 'cities/nova-city.html' }]
    },
    {
      id: 'azure-sector',
      city: 'nova',
      category: 'region',
      accuracy: 'area',
      xPct: 61.2,
      yPct: 64.7,
      name: {
        en: 'Azure Sector',
        'zh-Hant': '新岸區'
      },
      original: '新岸区',
      links: [{ type: 'city', href: 'cities/nova-city.html' }]
    },
    {
      id: 'pebble-bay-island',
      city: 'nova',
      category: 'region',
      accuracy: 'area',
      xPct: 30.4,
      yPct: 12.9,
      name: {
        en: 'Pebble Bay Island',
        'zh-Hant': '礫灣島'
      },
      original: '砾湾岛',
      links: [{ type: 'city', href: 'cities/nova-city.html' }]
    },
    {
      id: 'whale-song-islands',
      city: 'nova',
      category: 'region',
      accuracy: 'area',
      xPct: 80.8,
      yPct: 77.2,
      name: {
        en: 'Whale Song Islands',
        'zh-Hant': '鯨語群島'
      },
      original: '鲸语群岛',
      links: [{ type: 'city', href: 'cities/nova-city.html' }]
    },
    {
      id: 'mingpu-district',
      city: 'chongxiao',
      category: 'region',
      accuracy: 'area',
      xPct: 60,
      yPct: 58,
      image: 'assets/area-mingpu.webp',
      name: {
        en: 'Mingpu District',
        ja: '明浦区',
        ko: 'Mingpu District',
        de: 'Mingpu District',
        fr: 'Mingpu District',
        es: 'Mingpu District',
        'pt-BR': 'Mingpu District',
        'zh-Hant': '明浦區'
      },
      original: '明浦区',
      links: [{ type: 'city', href: 'cities/chongxiao.html#official-areas' }]
    },
    {
      id: 'weilan-lake',
      city: 'chongxiao',
      category: 'region',
      accuracy: 'area',
      xPct: 52,
      yPct: 33,
      image: 'assets/area-weilan.webp',
      name: {
        en: 'Weilan Lake',
        ja: '未瀾湖',
        ko: 'Weilan Lake',
        de: 'Weilan Lake',
        fr: 'Weilan Lake',
        es: 'Weilan Lake',
        'pt-BR': 'Weilan Lake',
        'zh-Hant': '未瀾湖'
      },
      original: '未澜湖',
      links: [{ type: 'city', href: 'cities/chongxiao.html#official-areas' }]
    },
    {
      id: 'longqi-village',
      city: 'chongxiao',
      category: 'region',
      accuracy: 'area',
      xPct: 30,
      yPct: 24,
      image: 'assets/area-longqi.webp',
      name: {
        en: 'Longqi Village',
        ja: '龍棲村',
        ko: 'Longqi Village',
        de: 'Longqi Village',
        fr: 'Longqi Village',
        es: 'Longqi Village',
        'pt-BR': 'Longqi Village',
        'zh-Hant': '龍棲村'
      },
      original: '龙栖村',
      links: [{ type: 'city', href: 'cities/chongxiao.html#official-areas' }]
    },
    {
      id: 'wanning-district',
      city: 'chongxiao',
      category: 'region',
      accuracy: 'area',
      xPct: 61,
      yPct: 40,
      name: {
        en: 'Wanning District',
        'zh-Hant': '萬寧區'
      },
      original: '万宁区',
      links: [{ type: 'city', href: 'cities/chongxiao.html' }]
    },
    {
      id: 'wutong-district',
      city: 'chongxiao',
      category: 'region',
      accuracy: 'area',
      xPct: 78,
      yPct: 34,
      name: {
        en: 'Wutong District',
        'zh-Hant': '烏桐區'
      },
      original: '乌桐区',
      links: [{ type: 'city', href: 'cities/chongxiao.html' }]
    },
    {
      id: 'ruian-new-town',
      city: 'chongxiao',
      category: 'region',
      accuracy: 'area',
      xPct: 53,
      yPct: 46,
      name: {
        en: 'Rui’an New Town',
        'zh-Hant': '瑞安新城'
      },
      original: '瑞安新城',
      links: [{ type: 'city', href: 'cities/chongxiao.html' }]
    },
    {
      id: 'westside-district',
      city: 'chongxiao',
      category: 'region',
      accuracy: 'area',
      xPct: 70,
      yPct: 47,
      name: {
        en: 'Westside District',
        'zh-Hant': '西城區'
      },
      original: '西城区',
      links: [{ type: 'city', href: 'cities/chongxiao.html' }]
    },
    {
      id: 'east-harbor-district',
      city: 'chongxiao',
      category: 'region',
      accuracy: 'area',
      xPct: 69,
      yPct: 55,
      name: {
        en: 'East Harbor District',
        'zh-Hant': '東港區'
      },
      original: '东港区',
      links: [{ type: 'city', href: 'cities/chongxiao.html' }]
    },
    {
      id: 'speed-dust-garage',
      city: 'nova',
      category: 'auto',
      accuracy: 'area',
      xPct: 60,
      yPct: 31,
      image: 'assets/roaming/speed-dust-garage.jpg',
      name: {
        en: 'Speed Dust Auto Shop',
        ja: 'スピードダスト・オートショップ',
        ko: '스피드 더스트 오토 숍',
        de: 'Speed Dust Autowerkstatt',
        fr: 'Garage Speed Dust',
        es: 'Taller Speed Dust',
        'pt-BR': 'Oficina Speed Dust',
        'zh-Hant': '疾速煙塵'
      },
      original: '疾速烟尘',
      summary: { en: 'Vehicle shop for repairs, purchases and performance customization.' },
      links: [
        { type: 'roaming', href: 'locations.html#entry-speed-dust-garage' },
        { type: 'vehicles', href: 'vehicles.html' }
      ]
    },
    {
      id: 'yanfeng-auto',
      city: 'nova',
      category: 'auto',
      accuracy: 'direction',
      xPct: 29,
      yPct: 21,
      image: 'assets/roaming/yanfeng-auto.jpg',
      name: {
        en: 'Yanfeng Auto Shop',
        ja: '焱風オートショップ',
        ko: '옌펑 오토 숍',
        de: 'Yanfeng-Autowerkstatt',
        fr: 'Garage Yanfeng',
        es: 'Taller Yanfeng',
        'pt-BR': 'Oficina Yanfeng',
        'zh-Hant': '焱風車行'
      },
      original: '焱风车行',
      summary: { en: 'A seaside repair shop in northern Nova known more for troublemaking than good reviews.' },
      links: [
        { type: 'roaming', href: 'locations.html#entry-yanfeng-auto' },
        { type: 'vehicles', href: 'vehicles.html' }
      ]
    },
    {
      id: 'zero-gravity',
      city: 'nova',
      category: 'fun',
      accuracy: 'area',
      xPct: 49,
      yPct: 61,
      image: 'assets/roaming/zero-gravity.jpg',
      name: {
        en: 'Zero Gravity',
        ja: 'ゼログラビティ',
        ko: '제로 그래비티',
        de: 'Zero Gravity',
        fr: 'Zero Gravity',
        es: 'Zero Gravity',
        'pt-BR': 'Zero Gravity',
        'zh-Hant': '零重力'
      },
      original: '零重力',
      summary: { en: 'Casual bowling venue built around quick matches with friends.' },
      links: [{ type: 'roaming', href: 'locations.html#entry-zero-gravity' }]
    },
    {
      id: 'overclock-coast',
      city: 'nova',
      category: 'fun',
      accuracy: 'unlocated',
      xPct: null,
      yPct: null,
      image: 'assets/roaming/overclock-coast.jpg',
      name: {
        en: 'Overclock Coast',
        ja: 'オーバークロック・コースト',
        ko: '오버클록 코스트',
        de: 'Overclock Coast',
        fr: 'Overclock Coast',
        es: 'Overclock Coast',
        'pt-BR': 'Overclock Coast',
        'zh-Hant': '超頻海岸'
      },
      original: '超频海岸',
      summary: { en: 'Nightlife spot known for its rhythm-focused dance floor.' },
      links: [{ type: 'roaming', href: 'locations.html#entry-overclock-coast' }]
    },
    {
      id: 'drowning-dog-club',
      city: 'nova',
      category: 'fun',
      accuracy: 'area',
      xPct: 57,
      yPct: 28,
      image: 'assets/roaming/drowning-dog-club.jpg',
      name: {
        en: 'Drowning Dog Club',
        ja: 'ドラウニング・ドッグ・クラブ',
        ko: '드라우닝 독 클럽',
        de: 'Drowning Dog Club',
        fr: 'Drowning Dog Club',
        es: 'Drowning Dog Club',
        'pt-BR': 'Drowning Dog Club',
        'zh-Hant': '落水狗俱樂部'
      },
      original: '落水狗俱乐部',
      summary: { en: 'Kuangbei club combining a bar, fight matches and a gritty street atmosphere.' },
      links: [{ type: 'roaming', href: 'locations.html#entry-drowning-dog-club' }]
    },
    {
      id: 'qianjitiao-street',
      city: 'nova',
      category: 'fun',
      accuracy: 'area',
      xPct: 60,
      yPct: 51,
      image: 'assets/roaming/qianjitiao-street.jpg',
      name: {
        en: 'Qianjitiao Shopping Street',
        ja: '千集條商店街',
        ko: '치엔지티아오 쇼핑 거리',
        de: 'Qianjitiao-Einkaufsstraße',
        fr: 'Rue commerçante de Qianjitiao',
        es: 'Calle comercial Qianjitiao',
        'pt-BR': 'Rua Comercial Qianjitiao',
        'zh-Hant': '千集條商業街'
      },
      original: '千集条商业街',
      summary: { en: 'Long-established shopping street with small shops and a merchant-led revival program.' },
      links: [{ type: 'roaming', href: 'locations.html#entry-qianjitiao-street' }]
    },
    {
      id: 'solution-pawn',
      city: 'nova',
      category: 'weapon',
      accuracy: 'unlocated',
      xPct: null,
      yPct: null,
      image: 'assets/wpn-shop-trident.webp',
      name: {
        en: 'Solution Pawn',
        ja: 'Solution Pawn',
        ko: 'Solution Pawn',
        de: 'Solution Pawn',
        fr: 'Solution Pawn',
        es: 'Solution Pawn',
        'pt-BR': 'Solution Pawn',
        'zh-Hant': 'Solution Pawn 武器店'
      },
      summary: { en: 'Weapon and pawn retailer shown in official gameplay; the exact map position remains unverified.' },
      links: [{ type: 'weapons', href: 'weapons.html#guns' }]
    },
    {
      id: 'dream-garden',
      city: 'nova',
      category: 'character-venue',
      accuracy: 'area',
      xPct: 58,
      yPct: 44,
      image: 'assets/aileen.webp',
      imagePosition: 'center 17%',
      name: {
        en: 'Dream Garden',
        ja: 'Dream Garden',
        ko: 'Dream Garden',
        de: 'Dream Garden',
        fr: 'Dream Garden',
        es: 'Dream Garden',
        'pt-BR': 'Dream Garden',
        'zh-Hant': 'Dream Garden 女僕咖啡廳'
      },
      summary: { en: 'Aileen’s maid café and neutral meeting spot between factions.' },
      links: [{ type: 'character', href: 'characters/aileen.html' }]
    }
  ]
};
