(() => {
  'use strict';

  const DATA = window.ANANTA_MAP_DATA;
  const root = document.getElementById('anantaMapRoot');
  if (!DATA || !root) return;

  const lang = document.documentElement.lang || 'en';
  const locale = ['ja', 'ko', 'de', 'fr', 'es', 'pt-BR', 'zh-Hant'].includes(lang) ? lang : 'en';
  const metaRoot = document.querySelector('meta[name="site-root"]')?.getAttribute('content') || '';
  const base = metaRoot ? metaRoot.replace(/\/?$/, '/') : '';
  const withBase = (path) => base + String(path).replace(/^\//, '');

  const I18N = {
    en: {
      eyebrow: 'Interactive map · first location index',
      title: 'ANANTA Map Location Browser',
      intro: 'Browse official districts and guide-verified shops and venues. Exact pins remain pending until release verification.',
      beta: 'Beta / approximate data',
      search: 'Search places or original names…',
      visited: 'Visited',
      reset: 'Reset filters',
      all: 'All',
      none: 'None',
      list: 'Location index',
      results: 'places',
      pending: 'Position pending',
      openList: 'Browse locations',
      browse: 'Browse',
      close: 'Close',
      copy: 'Copy share link',
      copied: 'Map link copied',
      found: 'Mark as checked',
      source: 'Accuracy & sources',
      sourceBody: 'Nova district labels are visually aligned with label positions in the September 2026 community reference map, but remain area-level. Shop and venue pins combine official district wording, guide directions and district-level community-map locations; broad directional entries and Chongxiao positions are approximate. Places without a reliable position stay in the list. All beta positions may change in the release build.',
      editor: 'Calibration mode: click the map to copy percentage coordinates.',
      noResults: 'No matching locations.',
      link: {
        roaming: 'View in Locations database',
        vehicles: 'View vehicles',
        weapons: 'View weapons',
        character: 'View character profile',
        city: 'View city guide'
      },
      accuracy: {
        area: 'Approximate area',
        direction: 'Broad directional clue',
        unlocated: 'Coordinate not verified'
      },
      category: {
        region: 'Districts',
        auto: 'Vehicle services',
        fun: 'Food & nightlife',
        weapon: 'Weapon shop',
        'character-venue': 'Character venue'
      }
    },
    ja: {
      eyebrow: 'インタラクティブマップ · 第1版ロケーション索引',
      title: 'ANANTA マップ・ロケーションブラウザー',
      intro: '公式地区と攻略ガイドで確認できる店舗・施設をまとめています。正確なピンはリリース後の検証まで保留します。',
      beta: 'β / おおよそのデータ',
      search: '地名または元の名称で検索…',
      visited: '確認済み',
      reset: '絞り込みをリセット',
      all: 'すべて',
      none: 'なし',
      list: 'ロケーション一覧',
      results: '件',
      pending: '座標未確認',
      openList: '場所を見る',
      close: '閉じる',
      copy: '共有リンクをコピー',
      copied: 'マップリンクをコピーしました',
      found: '確認済みにする',
      source: '精度と出典',
      sourceBody: 'エリア圈と概略ピンには、公式の地区名、攻略文の方向表現、2026年9月テストビルドのコミュニティマップで確認できる地区レベルの位置を使用しています。正確な座標ではなく、信頼できる地区がない項目はリストのみに残します。製品版で位置が変わる可能性があります。',
      editor: '校正モード：マップをクリックするとパーセント座標をコピーします。',
      noResults: '一致する場所がありません。',
      link: {
        roaming: 'ロケーションDBで見る',
        vehicles: '乗り物を見る',
        weapons: '武器を見る',
        character: 'キャラクタープロフィールを見る',
        city: '都市ガイドを見る'
      },
      accuracy: {
        area: '地区のおおよその中心',
        direction: '大まかな方向の手がかり',
        unlocated: '座標未検証'
      },
      category: {
        region: '地区',
        auto: '車両サービス',
        fun: '飲食・ナイトライフ',
        weapon: '武器店',
        'character-venue': 'キャラクター関連施設'
      }
    },
    ko: {
      eyebrow: '인터랙티브 지도 · 첫 위치 색인',
      title: 'ANANTA 지도 위치 브라우저',
      intro: '공식 구역과 가이드에서 확인된 상점 및 시설을 모았습니다. 정확한 핀은 출시 후 검증까지 보류합니다.',
      beta: '베타 / 근사 데이터',
      search: '장소 또는 원래 이름 검색…',
      visited: '확인함',
      reset: '필터 초기화',
      all: '전체',
      none: '없음',
      list: '위치 목록',
      results: '개 장소',
      pending: '위치 대기 중',
      openList: '위치 보기',
      close: '닫기',
      copy: '공유 링크 복사',
      copied: '지도 링크가 복사되었습니다',
      found: '확인됨으로 표시',
      source: '정확도 및 출처',
      sourceBody: '구역 링과 광범위한 핀은 공식 구역명, 가이드 방향 설명, 2026년 9월 테스트 빌드 커뮤니티 지도에서 확인되는 구역 수준 위치를 사용합니다. 정확한 좌표가 아니며 신뢰할 만한 구역이 없는 장소는 목록에만 남습니다. 출시 버전에서 위치가 바뀔 수 있습니다.',
      editor: '보정 모드: 지도를 클릭하면 백분율 좌표가 복사됩니다.',
      noResults: '일치하는 장소가 없습니다.',
      link: {
        roaming: '로케이션 DB에서 보기',
        vehicles: '차량 보기',
        weapons: '무기 보기',
        character: '캐릭터 프로필 보기',
        city: '도시 가이드 보기'
      },
      accuracy: {
        area: '근사 구역 중심',
        direction: '광범위한 방향 단서',
        unlocated: '좌표 미검증'
      },
      category: {
        region: '구역',
        auto: '차량 서비스',
        fun: '식사 및 나이트라이프',
        weapon: '무기 상점',
        'character-venue': '캐릭터 연계 장소'
      }
    },
    de: {
      eyebrow: 'Interaktive Karte · erster Ortsindex',
      title: 'ANANTA-Karten- und Ortsbrowser',
      intro: 'Durchsuche offizielle Bezirke sowie Läden und Lokale aus den Guides. Genaue Pins bleiben bis zur Prüfung in der Release-Version zurückgestellt.',
      beta: 'Beta / ungefähre Angaben',
      search: 'Orte oder Originalnamen suchen…',
      visited: 'Geprüft',
      reset: 'Filter zurücksetzen',
      all: 'Alle',
      none: 'Keine',
      list: 'Ortsindex',
      results: 'Orte',
      pending: 'Position offen',
      openList: 'Orte ansehen',
      close: 'Schließen',
      copy: 'Teilbaren Link kopieren',
      copied: 'Kartenlink kopiert',
      found: 'Als geprüft markieren',
      source: 'Genauigkeit und Quellen',
      sourceBody: 'Gebietsringe und grobe Pins kombinieren offizielle Bezirksnamen, Guide-Hinweise und auf Gemeinde-Karten zum Test-Build vom September 2026 sichtbare Positionen auf Bezirksebene. Es sind keine genauen Koordinaten; Orte ohne verlässliche Gebietsangabe bleiben nur Listeneinträge. Release-Positionen können sich ändern.',
      editor: 'Kalibrierungsmodus: Karte anklicken, um Prozentkoordinaten zu kopieren.',
      noResults: 'Keine passenden Orte.',
      link: {
        roaming: 'In der Ortsdatenbank ansehen',
        vehicles: 'Fahrzeuge ansehen',
        weapons: 'Waffen ansehen',
        character: 'Charakterprofil ansehen',
        city: 'Stadtguide ansehen'
      },
      accuracy: {
        area: 'Ungefähres Bezirkszentrum',
        direction: 'Grobe Richtung',
        unlocated: 'Koordinate nicht verifiziert'
      },
      category: {
        region: 'Bezirke',
        auto: 'Fahrzeugservice',
        fun: 'Essen & Nachtleben',
        weapon: 'Waffenladen',
        'character-venue': 'Charakterort'
      }
    },
    fr: {
      eyebrow: 'Carte interactive · premier index des lieux',
      title: 'Navigateur de lieux de la carte ANANTA',
      intro: 'Parcourez les quartiers officiels ainsi que les commerces et lieux vérifiés dans les guides. Les repères précis restent en attente de vérification à la sortie.',
      beta: 'Bêta / données approximatives',
      search: 'Rechercher un lieu ou son nom original…',
      visited: 'Consultés',
      reset: 'Réinitialiser les filtres',
      all: 'Tout',
      none: 'Aucun',
      list: 'Index des lieux',
      results: 'lieux',
      pending: 'Position en attente',
      openList: 'Parcourir les lieux',
      close: 'Fermer',
      copy: 'Copier le lien de partage',
      copied: 'Lien de carte copié',
      found: 'Marquer comme vérifié',
      source: 'Précision et sources',
      sourceBody: 'Les anneaux de zone et repères approximatifs combinent les noms officiels, les indications des guides et des positions à l’échelle du quartier visibles sur les cartes communautaires de la version de test de septembre 2026. Ce ne sont pas des coordonnées exactes ; les lieux sans zone fiable restent uniquement dans la liste. Les positions finales peuvent changer.',
      editor: 'Mode calibrage : cliquez sur la carte pour copier les coordonnées en pourcentage.',
      noResults: 'Aucun lieu correspondant.',
      link: {
        roaming: 'Voir dans la base des lieux',
        vehicles: 'Voir les véhicules',
        weapons: 'Voir les armes',
        character: 'Voir la fiche du personnage',
        city: 'Voir le guide de la ville'
      },
      accuracy: {
        area: 'Centre de quartier approximatif',
        direction: 'Indication directionnelle large',
        unlocated: 'Coordonnée non vérifiée'
      },
      category: {
        region: 'Quartiers',
        auto: 'Services véhicules',
        fun: 'Restaurants et nuit',
        weapon: 'Armurier',
        'character-venue': 'Lieu lié à un personnage'
      }
    },
    es: {
      eyebrow: 'Mapa interactivo · primer índice de ubicaciones',
      title: 'Buscador de ubicaciones del mapa de ANANTA',
      intro: 'Explora distritos oficiales y tiendas y locales verificados en las guías. Los pines exactos quedan pendientes de verificación en la versión final.',
      beta: 'Datos beta / aproximados',
      search: 'Buscar lugares o nombres originales…',
      visited: 'Visitados',
      reset: 'Restablecer filtros',
      all: 'Todo',
      none: 'Ninguno',
      list: 'Índice de lugares',
      results: 'lugares',
      pending: 'Posición pendiente',
      openList: 'Ver lugares',
      close: 'Cerrar',
      copy: 'Copiar enlace para compartir',
      copied: 'Enlace del mapa copiado',
      found: 'Marcar como revisado',
      source: 'Precisión y fuentes',
      sourceBody: 'Los anillos de zona y los pines aproximados combinan nombres oficiales, indicaciones de las guías y posiciones a escala de distrito visibles en mapas comunitarios de la beta de septiembre de 2026. No son coordenadas exactas; los lugares sin una zona fiable permanecen solo en la lista. Las posiciones finales pueden cambiar.',
      editor: 'Modo de calibración: haz clic en el mapa para copiar coordenadas porcentuales.',
      noResults: 'No hay lugares coincidentes.',
      link: {
        roaming: 'Ver en la base de lugares',
        vehicles: 'Ver vehículos',
        weapons: 'Ver armas',
        character: 'Ver perfil del personaje',
        city: 'Ver guía de la ciudad'
      },
      accuracy: {
        area: 'Centro de distrito aproximado',
        direction: 'Pista direccional amplia',
        unlocated: 'Coordenada no verificada'
      },
      category: {
        region: 'Distritos',
        auto: 'Servicios de vehículos',
        fun: 'Comida y vida nocturna',
        weapon: 'Tienda de armas',
        'character-venue': 'Lugar de personaje'
      }
    },
    'pt-BR': {
      eyebrow: 'Mapa interativo · primeiro índice de locais',
      title: 'Navegador de locais do mapa ANANTA',
      intro: 'Explore distritos oficiais e lojas e locais verificados nos guias. Pinos exatos permanecem pendentes de verificação no lançamento.',
      beta: 'Dados beta / aproximados',
      search: 'Buscar locais ou nomes originais…',
      visited: 'Verificados',
      reset: 'Redefinir filtros',
      all: 'Tudo',
      none: 'Nenhum',
      list: 'Índice de locais',
      results: 'locais',
      pending: 'Posição pendente',
      openList: 'Ver locais',
      close: 'Fechar',
      copy: 'Copiar link compartilhável',
      copied: 'Link do mapa copiado',
      found: 'Marcar como verificado',
      source: 'Precisão e fontes',
      sourceBody: 'Os anéis de área e os pinos aproximados combinam nomes oficiais de distritos, indicações dos guias e posições em escala de distrito visíveis em mapas comunitários da beta de setembro de 2026. Não são coordenadas exatas; locais sem uma área confiável permanecem apenas na lista. As posições finais podem mudar.',
      editor: 'Modo de calibragem: clique no mapa para copiar coordenadas percentuais.',
      noResults: 'Nenhum local correspondente.',
      link: {
        roaming: 'Ver no banco de locais',
        vehicles: 'Ver veículos',
        weapons: 'Ver armas',
        character: 'Ver perfil do personagem',
        city: 'Ver guia da cidade'
      },
      accuracy: {
        area: 'Centro de distrito aproximado',
        direction: 'Pista direcional ampla',
        unlocated: 'Coordenada não verificada'
      },
      category: {
        region: 'Distritos',
        auto: 'Serviços automotivos',
        fun: 'Alimentação e vida noturna',
        weapon: 'Loja de armas',
        'character-venue': 'Local de personagem'
      }
    },
    'zh-Hant': {
      eyebrow: '互動地圖 · 第一版地點索引',
      title: 'ANANTA 地圖地點瀏覽器',
      intro: '整理官方區域與攻略已核實的店鋪、娛樂場所；正式版坐標驗證前，不把推測位置標成精確圖釘。',
      beta: '測試版／近似資料',
      search: '搜尋地點或原始名稱…',
      visited: '已確認',
      reset: '重設篩選',
      all: '全部',
      none: '清除',
      list: '地點清單',
      results: '個地點',
      pending: '坐標待校正',
      openList: '瀏覽地點',
      close: '關閉',
      copy: '複製分享連結',
      copied: '地圖連結已複製',
      found: '標記為已確認',
      source: '精度與來源',
      sourceBody: '區域圈與概略圖釘綜合官方區域名稱、攻略方位，以及 2026 年 9 月測試版社群地圖可判讀的區域級位置；它們不是精確坐標，缺少可靠區域的地點仍只保留在列表中。正式版位置可能調整。',
      editor: '校正模式：點擊地圖可複製百分比坐標。',
      noResults: '沒有符合的地點。',
      link: {
        roaming: '在地點資料庫查看',
        vehicles: '查看載具',
        weapons: '查看武器',
        character: '查看角色檔案',
        city: '查看城市指南'
      },
      accuracy: {
        area: '近似區域中心',
        direction: '概略方位線索',
        unlocated: '坐標尚未驗證'
      },
      category: {
        region: '區域',
        auto: '載具服務',
        fun: '餐飲娛樂',
        weapon: '武器店',
        'character-venue': '角色關聯場所'
      }
    }
  };

  const t = I18N[locale];
  const name = (item) => item.name[locale] || item.name.en;
  const summary = (place) => {
    if (place.summary?.[locale]) return place.summary[locale];
    if (locale !== 'en') return '';
    if (!Number.isFinite(place.xPct)) return 'Listed in the guide; no reliable map coordinate is available yet.';
    if (place.accuracy === 'direction') return 'Broad directional clue; the exact position still needs in-game verification.';
    if (place.category === 'region') return 'District-level label for browsing; exact boundaries and coordinates remain pending.';
    if (place.category === 'auto') return 'Vehicle-service stop from the guide, with an area-level map position.';
    if (place.category === 'fun') return 'Food, nightlife or leisure stop from the guide, with an area-level map position.';
    if (place.category === 'weapon') return 'Weapon or pawn retailer from the guide, with an area-level map position.';
    return 'Guide-linked location with an area-level map position pending release verification.';
  };
  const categoryById = new Map(DATA.categories.map((c) => [c.id, c]));
  const cityById = new Map(DATA.cities.map((c) => [c.id, c]));
  const params = new URLSearchParams(location.search);
  const editorMode = params.get('editor') === '1';
  let blockMarkerClickUntil = 0;

  const state = {
    city: cityById.has(params.get('city')) ? params.get('city') : 'nova',
    activeCats: new Set((params.get('cats') || '').split(',').filter((id) => categoryById.has(id))),
    query: params.get('q') || '',
    selectedId: params.get('m') || '',
    sidebarOpen: false,
    scale: 1,
    x: 0,
    y: 0
  };

  let found = {};
  try {
    found = JSON.parse(localStorage.getItem('ananta-map-found-v1') || '{}');
  } catch {
    found = {};
  }

  const icons = {
    region: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    car: '<path d="M5 11l1.5-4.2A2 2 0 0 1 8.4 5.4h7.2a2 2 0 0 1 1.9 1.4L19 11v6h-2.2m-9.6 0H5v-6m2 6h10"/><circle cx="7.5" cy="14.5" r="1.5"/><circle cx="16.5" cy="14.5" r="1.5"/>',
    fun: '<path d="M7 8h10v4a5 5 0 0 1-10 0V8Z"/><path d="M7 10H4a3 3 0 0 0 3 3m10-3h3a3 3 0 0 1-3 3M9 3v3m6-3v3"/>',
    weapon: '<path d="M4 8h13l3 3-3 1H8l-4-4Z"/><path d="M9 12v4h3l1-4M15 8V6h3v3"/>',
    'character-venue': '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0"/>'
  };

  root.innerHTML = `
    <section class="imap-section" aria-label="${t.title}">
      <div class="wrap">
        <div class="imap-head">
          <div>
            <div class="kicker">${t.eyebrow}</div>
            <h2>${t.title}</h2>
            <p>${t.intro}</p>
          </div>
          <span class="imap-beta">${t.beta}</span>
        </div>
        <div class="imap" data-city="${state.city}">
          <aside class="imap-sidebar" id="anantaMapSidebar" data-sidebar>
            <div class="imap-sidebar-head">
              <strong>${t.openList}</strong>
              <button class="imap-sidebar-close" type="button" data-sidebar-close aria-label="${t.close}" title="${t.close}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>
              </button>
            </div>
            <div class="imap-search">
              <input type="search" data-search value="${state.query.replace(/"/g, '&quot;')}" placeholder="${t.search}" aria-label="${t.search}">
            </div>
            <div class="imap-progress">
              <div><strong data-found-count>0</strong><span> / <span data-total-count>0</span> ${t.visited}</span></div>
              <div class="imap-progress-bar"><i data-progress-bar></i></div>
            </div>
            <div class="imap-filters" data-filters></div>
            <div class="imap-list-head">
              <h3>${t.list}</h3>
              <span data-result-count></span>
            </div>
            <div class="imap-list" data-list></div>
          </aside>
          <div class="imap-stage">
            <div class="imap-cities imap-city-switch" role="tablist" aria-label="Cities">
              ${DATA.cities.map((city) => `<button type="button" data-city-tab="${city.id}" role="tab">${name(city)}</button>`).join('')}
            </div>
            <button class="imap-browse" type="button" data-browse aria-expanded="false" aria-controls="anantaMapSidebar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
              <span>${t.browse || t.openList}</span>
            </button>
            <div class="imap-canvas" data-canvas>
              <div class="imap-world" data-world>
                <img data-map-image alt="" draggable="false">
                <div class="imap-markers" data-markers></div>
              </div>
            </div>
            <div class="imap-zoom">
              <button type="button" data-zoom-in aria-label="+">+</button>
              <button type="button" data-zoom-reset aria-label="reset">⌂</button>
              <button type="button" data-zoom-out aria-label="−">−</button>
            </div>
            <div class="imap-toast" data-toast role="status" aria-live="polite"></div>
            <article class="imap-card" data-card hidden></article>
          </div>
          <div class="imap-scrim" data-sidebar-scrim></div>
        </div>
        <details class="imap-source">
          <summary>${t.source}</summary>
          <p>${t.sourceBody}</p>
          ${editorMode ? `<p class="imap-editor-hint">${t.editor}</p>` : ''}
        </details>
      </div>
    </section>
  `;

  const els = {
    shell: root.querySelector('.imap'),
    sidebar: root.querySelector('[data-sidebar]'),
    browse: root.querySelector('[data-browse]'),
    sidebarClose: root.querySelector('[data-sidebar-close]'),
    sidebarScrim: root.querySelector('[data-sidebar-scrim]'),
    search: root.querySelector('[data-search]'),
    filters: root.querySelector('[data-filters]'),
    list: root.querySelector('[data-list]'),
    markers: root.querySelector('[data-markers]'),
    image: root.querySelector('[data-map-image]'),
    canvas: root.querySelector('[data-canvas]'),
    stage: root.querySelector('.imap-stage'),
    world: root.querySelector('[data-world]'),
    card: root.querySelector('[data-card]'),
    toast: root.querySelector('[data-toast]'),
    foundCount: root.querySelector('[data-found-count]'),
    totalCount: root.querySelector('[data-total-count]'),
    progressBar: root.querySelector('[data-progress-bar]'),
    resultCount: root.querySelector('[data-result-count]')
  };

  let toastTimer;
  let panFrame = 0;
  let panToken = 0;

  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  function persistFound() {
    try { localStorage.setItem('ananta-map-found-v1', JSON.stringify(found)); } catch {}
  }

  function updateUrl() {
    const params = new URLSearchParams();
    params.set('city', state.city);
    if (state.activeCats.size) params.set('cats', [...state.activeCats].join(','));
    if (state.query.trim()) params.set('q', state.query.trim());
    if (state.selectedId) params.set('m', state.selectedId);
    const qs = params.toString();
    history.replaceState(null, '', `${location.pathname}?${qs}${editorMode ? '&editor=1' : ''}`);
  }

  function visiblePlaces() {
    const q = state.query.trim().toLowerCase();
    return DATA.places.filter((place) => {
      if (place.city !== state.city) return false;
      if (state.activeCats.size && !state.activeCats.has(place.category)) return false;
      if (!q) return true;
      const haystack = [name(place), place.original, place.id, place.category].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderFilters() {
    const counts = new Map(DATA.categories.map((c) => [c.id, 0]));
    DATA.places.forEach((p) => {
      if (p.city === state.city && counts.has(p.category)) counts.set(p.category, counts.get(p.category) + 1);
    });
    els.filters.innerHTML = DATA.categories
      .filter((c) => counts.get(c.id) > 0)
      .map((c) => {
        const active = state.activeCats.has(c.id);
        return `
          <button type="button" class="imap-filter ${active ? 'active' : ''}" data-cat="${c.id}" aria-pressed="${active}">
            <svg viewBox="0 0 24 24" aria-hidden="true">${icons[c.icon] || icons.region}</svg>
            <span>${t.category[c.id]}</span>
            <em>${counts.get(c.id)}</em>
          </button>`;
      }).join('');
  }

  function renderMarkers(places) {
    els.markers.innerHTML = '';
    places.filter((p) => Number.isFinite(p.xPct) && Number.isFinite(p.yPct)).forEach((place) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `imap-marker is-${place.accuracy} cat-${place.category}`;
      button.style.left = `${place.xPct}%`;
      button.style.top = `${place.yPct}%`;
      button.dataset.id = place.id;
      button.setAttribute('aria-label', name(place));
      button.innerHTML = place.category === 'region'
        ? `<span class="imap-region-label">${name(place)}</span>`
        : `<span class="imap-pin"><svg viewBox="0 0 24 24">${icons[categoryById.get(place.category)?.icon] || icons.region}</svg></span>`;
      button.addEventListener('click', (event) => {
        if (performance.now() < blockMarkerClickUntil) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        event.stopPropagation();
        selectPlace(place.id);
      });
      els.markers.appendChild(button);
    });
  }

  function renderList(places) {
    if (!places.length) {
      els.list.innerHTML = `<p class="imap-empty">${t.noResults}</p>`;
    } else {
      els.list.innerHTML = places.map((place) => `
        <button type="button" class="imap-list-item ${state.selectedId === place.id ? 'active' : ''}" data-id="${place.id}">
          <span class="imap-list-icon cat-${place.category}">
            <svg viewBox="0 0 24 24" aria-hidden="true">${icons[categoryById.get(place.category)?.icon] || icons.region}</svg>
          </span>
          <span>
            <strong>${name(place)}</strong>
            <small>${Number.isFinite(place.xPct) ? t.accuracy[place.accuracy] : t.pending}</small>
          </span>
          ${found[place.id] ? '<i class="imap-check">✓</i>' : ''}
        </button>
      `).join('');
    }
    els.resultCount.textContent = `${places.length} ${t.results}`;
    els.list.querySelectorAll('[data-id]').forEach((button) => {
      button.addEventListener('click', () => selectPlace(button.dataset.id, { focus: true }));
    });
  }

  function renderProgress() {
    const cityPlaces = DATA.places.filter((p) => p.city === state.city);
    const checked = cityPlaces.filter((p) => found[p.id]).length;
    els.foundCount.textContent = checked;
    els.totalCount.textContent = cityPlaces.length;
    els.progressBar.style.width = `${cityPlaces.length ? Math.round((checked / cityPlaces.length) * 100) : 0}%`;
  }

  function linkFor(link) {
    return `<a class="imap-card-link" href="${withBase(link.href)}">${t.link[link.type] || t.link.city} →</a>`;
  }

  function isNarrowCardLayout() {
    return window.matchMedia('(max-width: 900px)').matches;
  }

  function setSidebar(open) {
    const narrow = isNarrowCardLayout();
    state.sidebarOpen = Boolean(open);
    els.shell.classList.toggle('side-open', narrow && Boolean(open));
    els.browse.setAttribute('aria-expanded', String(narrow && Boolean(open)));
  }

  function selectedMarkerElement() {
    if (!state.selectedId) return null;
    return els.markers.querySelector(`[data-id="${CSS.escape(state.selectedId)}"]`);
  }

  function resetCardPosition() {
    delete els.card.dataset.placement;
    els.card.classList.remove('is-anchored', 'is-fixed-panel');
    els.card.style.left = '';
    els.card.style.top = '';
    els.card.style.right = '';
    els.card.style.bottom = '';
    els.card.style.maxHeight = '';
    els.card.style.transform = '';
  }

  function positionCard() {
    if (els.card.hidden || !state.selectedId) return;
    if (!isNarrowCardLayout()) {
      resetCardPosition();
      return;
    }

    const stageRect = els.stage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return;

    const cardWidth = els.card.offsetWidth;
    const cardHeight = els.card.offsetHeight;
    const marker = selectedMarkerElement();

    const topInset = isNarrowCardLayout() ? 58 : 12;
    els.card.classList.add('is-floating');
    els.card.style.transform = 'none';
    els.card.style.maxHeight = `min(56vh, ${stageRect.height - topInset - 12}px)`;

    if (!marker) {
      els.card.classList.remove('is-anchored');
      els.card.classList.add('is-fixed-panel');
      els.card.dataset.placement = 'fixed';
      els.card.style.left = `${Math.max(8, stageRect.width - cardWidth - 12)}px`;
      els.card.style.top = `${topInset}px`;
      return;
    }

    els.card.classList.remove('is-fixed-panel');
    els.card.classList.add('is-anchored');
    els.card.dataset.placement = 'above';

    const markerRect = marker.getBoundingClientRect();
    const anchorX = markerRect.left + markerRect.width / 2 - stageRect.left;
    const markerTop = markerRect.top - stageRect.top;
    const edge = 6;
    const gap = 12;
    const left = Math.min(
      Math.max(edge, anchorX - cardWidth / 2),
      Math.max(edge, stageRect.width - cardWidth - edge)
    );
    const top = markerTop - gap - cardHeight;

    els.card.style.left = `${left}px`;
    els.card.style.top = `${top}px`;
  }

  function cancelPanAnimation() {
    panToken += 1;
    if (panFrame) cancelAnimationFrame(panFrame);
    panFrame = 0;
  }

  function easeOutCubic(value) {
    return 1 - Math.pow(1 - value, 3);
  }

  function animatePanTo(targetX, targetY, duration = 400) {
    cancelPanAnimation();
    const token = panToken;
    const startX = state.x;
    const startY = state.y;
    const startedAt = performance.now();

    return new Promise((resolve) => {
      const frame = (now) => {
        if (token !== panToken) {
          resolve(false);
          return;
        }

        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = easeOutCubic(progress);
        state.x = startX + (targetX - startX) * eased;
        state.y = startY + (targetY - startY) * eased;
        applyTransform();

        if (progress < 1) {
          panFrame = requestAnimationFrame(frame);
        } else {
          panFrame = 0;
          resolve(true);
        }
      };
      panFrame = requestAnimationFrame(frame);
    });
  }

  function cardOverflowDelta() {
    const stageRect = els.stage.getBoundingClientRect();
    const cardRect = els.card.getBoundingClientRect();
    const edge = 6;
    const topEdge = isNarrowCardLayout() ? 58 : edge;
    let dx = 0;
    let dy = 0;

    if (cardRect.left < stageRect.left + edge) {
      dx = stageRect.left + edge - cardRect.left;
    } else if (cardRect.right > stageRect.right - edge) {
      dx = stageRect.right - edge - cardRect.right;
    }

    if (cardRect.top < stageRect.top + topEdge) {
      dy = stageRect.top + topEdge - cardRect.top;
    } else if (cardRect.bottom > stageRect.bottom - edge) {
      dy = stageRect.bottom - edge - cardRect.bottom;
    }

    return { dx, dy };
  }

  async function settleCardInView(duration = 400) {
    if (!isNarrowCardLayout() || els.card.hidden || !selectedMarkerElement()) return false;
    positionCard();
    const { dx, dy } = cardOverflowDelta();
    if (!dx && !dy) return true;
    return animatePanTo(state.x + dx, state.y + dy, duration);
  }

  function focusSelectedMarker() {
    if (!isNarrowCardLayout()) return Promise.resolve(false);
    const marker = selectedMarkerElement();
    if (!marker) return Promise.resolve(false);

    const stageRect = els.stage.getBoundingClientRect();
    const markerRect = marker.getBoundingClientRect();
    const currentX = markerRect.left + markerRect.width / 2 - stageRect.left;
    const currentY = markerRect.top + markerRect.height / 2 - stageRect.top;
    const targetX = state.x + stageRect.width / 2 - currentX;
    const targetY = state.y + stageRect.height / 2 - currentY;

    return animatePanTo(targetX, targetY, 600);
  }

  function selectPlace(id, options = {}) {
    const { focus = false } = options;
    const place = DATA.places.find((p) => p.id === id);
    if (!place || place.city !== state.city) return;
    state.selectedId = id;
    updateUrl();
    renderList(visiblePlaces());
    const isFound = Boolean(found[id]);
    els.card.hidden = false;
    els.card.classList.toggle('has-image', Boolean(place.image));
    els.card.dataset.category = place.category;
    els.card.innerHTML = `
      <button class="imap-card-close" type="button" data-close aria-label="${t.close}">×</button>
      ${place.image ? `<img class="imap-card-image is-${place.category}" src="${withBase(place.image)}" alt="" loading="lazy"${place.imagePosition ? ` style="object-position:${place.imagePosition}"` : ''}>` : ''}
      <div class="imap-card-body">
        <div class="imap-card-badges">
          <span>${t.category[place.category]}</span>
          <span class="is-${place.accuracy}">${Number.isFinite(place.xPct) ? t.accuracy[place.accuracy] : t.pending}</span>
        </div>
        <h3>${name(place)}</h3>
        ${place.original && locale !== 'zh-Hant' && locale !== 'ja' ? `<p class="imap-original">${place.original}</p>` : ''}
        ${summary(place) ? `<p class="imap-card-summary">${summary(place)}</p>` : ''}
        <div class="imap-card-actions">
          ${(place.links || []).map(linkFor).join('')}
        </div>
        <div class="imap-card-tools">
          <label><input type="checkbox" data-found ${isFound ? 'checked' : ''}> ${t.found}</label>
          <button type="button" data-copy aria-label="${t.copy}" title="${t.copy}">${t.copy}</button>
        </div>
      </div>
    `;
    els.card.querySelector('[data-close]').addEventListener('click', closeCard);
    els.card.querySelector('[data-found]').addEventListener('change', (event) => {
      if (event.target.checked) found[id] = { at: new Date().toISOString() };
      else delete found[id];
      persistFound();
      renderProgress();
      renderList(visiblePlaces());
    });
    els.card.querySelector('[data-copy]').addEventListener('click', async () => {
      updateUrl();
      try {
        await navigator.clipboard.writeText(location.href);
        toast(t.copied);
      } catch {
        toast(location.href);
      }
    });
    els.markers.querySelectorAll('.imap-marker').forEach((marker) => {
      marker.classList.toggle('is-selected', marker.dataset.id === id);
    });

    if (isNarrowCardLayout()) {
      setSidebar(false);
      positionCard();

      if (focus) {
        requestAnimationFrame(async () => {
          const moved = await focusSelectedMarker();
          if (moved) await settleCardInView(400);
        });
      } else {
        requestAnimationFrame(() => settleCardInView(400));
      }
    } else {
      positionCard();
    }
  }

  function closeCard() {
    cancelPanAnimation();
    state.selectedId = '';
    els.card.hidden = true;
    resetCardPosition();
    els.markers.querySelectorAll('.imap-marker.is-selected').forEach((marker) => {
      marker.classList.remove('is-selected');
    });
    updateUrl();
    renderList(visiblePlaces());
  }

  function resetView() {
    cancelPanAnimation();
    state.scale = 1;
    state.x = 0;
    state.y = 0;
    applyTransform();
  }

  function applyTransform() {
    els.world.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
    els.world.style.setProperty('--imap-marker-inverse', String(1 / state.scale));
    positionCard();
  }

  const MIN_MAP_SCALE = 0.7;
  const MAX_MAP_SCALE = 4;
  function clampMapScale(scale) {
    return Math.max(MIN_MAP_SCALE, Math.min(MAX_MAP_SCALE, scale));
  }

  function updateZoomStateAt(clientX, clientY, nextScale) {
    const oldScale = state.scale;
    const scale = clampMapScale(nextScale);
    const canvasRect = els.canvas.getBoundingClientRect();
    const worldRect = els.world.getBoundingClientRect();
    const baseWidth = els.world.offsetWidth;
    const baseHeight = els.world.offsetHeight;
    const baseCenterX = els.world.offsetLeft + baseWidth / 2;
    const baseCenterY = els.world.offsetTop + baseHeight / 2;
    const anchorX = worldRect.width ? (clientX - worldRect.left) / worldRect.width : 0.5;
    const anchorY = worldRect.height ? (clientY - worldRect.top) / worldRect.height : 0.5;
    const localCenterX = (0.5 - anchorX) * baseWidth * scale;
    const localCenterY = (0.5 - anchorY) * baseHeight * scale;

    state.scale = scale;
    state.x = clientX - canvasRect.left + localCenterX - baseCenterX;
    state.y = clientY - canvasRect.top + localCenterY - baseCenterY;
    return scale !== oldScale;
  }

  function zoomAt(clientX, clientY, nextScale) {
    updateZoomStateAt(clientX, clientY, nextScale);
    applyTransform();
  }

  function setCity(cityId) {
    state.city = cityId;
    state.selectedId = '';
    state.activeCats.clear();
    root.dataset.city = cityId;
    const city = cityById.get(cityId);
    const mapWidth = Number(city.width) || 1905;
    const mapHeight = Number(city.height) || 2062;
    els.world.style.aspectRatio = `${mapWidth} / ${mapHeight}`;
    els.image.width = mapWidth;
    els.image.height = mapHeight;
    els.image.src = withBase(city.image);
    els.image.alt = name(city);
    root.querySelectorAll('[data-city-tab]').forEach((button) => {
      const active = button.dataset.cityTab === cityId;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    resetView();
    renderFilters();
    const places = visiblePlaces();
    renderMarkers(places);
    renderList(places);
    renderProgress();
    els.card.hidden = true;
    resetCardPosition();
    updateUrl();
  }

  root.querySelectorAll('[data-city-tab]').forEach((button) => {
    button.addEventListener('click', () => setCity(button.dataset.cityTab));
  });

  els.search.addEventListener('input', (event) => {
    state.query = event.target.value;
    const places = visiblePlaces();
    renderMarkers(places);
    renderList(places);
    requestAnimationFrame(positionCard);
    updateUrl();
  });

  els.filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cat]');
    if (!button) return;
    const id = button.dataset.cat;
    if (state.activeCats.has(id)) state.activeCats.delete(id);
    else state.activeCats.add(id);
    const places = visiblePlaces();
    renderFilters();
    renderMarkers(places);
    renderList(places);
    requestAnimationFrame(positionCard);
    updateUrl();
  });

  const sidebarMedia = window.matchMedia('(max-width: 900px)');
  function handleSidebarBreakpointChange(event) {
    setSidebar(!event.matches);
    if (state.selectedId) requestAnimationFrame(positionCard);
  }
  if (sidebarMedia.addEventListener) sidebarMedia.addEventListener('change', handleSidebarBreakpointChange);
  else sidebarMedia.addListener(handleSidebarBreakpointChange);

  window.addEventListener('resize', () => {
    if (state.selectedId) positionCard();
  });

  els.image.addEventListener('load', () => {
    if (state.selectedId) positionCard();
  });

  els.browse.addEventListener('click', () => {
    setSidebar(!state.sidebarOpen);
  });
  els.sidebarClose.addEventListener('click', () => setSidebar(false));
  els.sidebarScrim.addEventListener('click', () => setSidebar(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isNarrowCardLayout() && state.sidebarOpen) setSidebar(false);
  });

  function zoomCanvasButton(nextScale) {
    cancelPanAnimation();
    const rect = els.canvas.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, nextScale);
  }

  root.querySelector('[data-zoom-in]').addEventListener('click', () => {
    zoomCanvasButton(state.scale + 0.25);
  });
  root.querySelector('[data-zoom-out]').addEventListener('click', () => {
    zoomCanvasButton(state.scale - 0.25);
  });
  root.querySelector('[data-zoom-reset]').addEventListener('click', resetView);

  let drag = null;
  let suppressCanvasClick = false;
  const activePointers = new Map();
  let pinch = null;
  let pinchStart = null;
  let pinchMoved = false;

  function pinchMetrics() {
    const points = [...activePointers.values()].slice(0, 2);
    if (points.length < 2) return null;
    const [a, b] = points;
    return {
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2,
      distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
    };
  }

  els.canvas.addEventListener('pointerdown', (event) => {
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (activePointers.size === 1) {
      pinch = null;
      pinchStart = null;
      pinchMoved = false;
      suppressCanvasClick = false;

      const startsOnInteractiveElement = event.target.closest('.imap-marker,button,a,input,label');
      if (!startsOnInteractiveElement) {
        cancelPanAnimation();
        drag = { x: event.clientX, y: event.clientY, tx: state.x, ty: state.y, moved: false };
        try { els.canvas.setPointerCapture(event.pointerId); } catch {}
        els.canvas.classList.add('dragging');
      } else {
        drag = null;
      }
      return;
    }

    if (activePointers.size >= 2) {
      cancelPanAnimation();
      drag = null;
      pinch = pinchMetrics();
      pinchStart = pinch ? { ...pinch } : null;
      pinchMoved = false;
      els.canvas.classList.add('dragging');
    }
  });

  els.canvas.addEventListener('pointermove', (event) => {
    if (!activePointers.has(event.pointerId)) return;
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (activePointers.size >= 2) {
      const next = pinchMetrics();
      if (!next) return;
      if (!pinch) {
        pinch = next;
        pinchStart = { ...next };
      }

      const midpointX = next.x - pinch.x;
      const midpointY = next.y - pinch.y;
      const distanceRatio = next.distance / pinch.distance;

      if (
        pinchStart &&
        (Math.hypot(next.x - pinchStart.x, next.y - pinchStart.y) > 8 ||
          Math.abs(next.distance - pinchStart.distance) > 10)
      ) {
        pinchMoved = true;
      }

      updateZoomStateAt(pinch.x, pinch.y, state.scale * distanceRatio);
      state.x += midpointX;
      state.y += midpointY;
      applyTransform();
      pinch = next;
      return;
    }

    if (!drag) return;
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 5) drag.moved = true;
    state.x = drag.tx + event.clientX - drag.x;
    state.y = drag.ty + event.clientY - drag.y;
    applyTransform();
  });

  function endPointer(event) {
    const wasPinch = activePointers.size >= 2 || Boolean(pinch);
    activePointers.delete(event.pointerId);

    if (wasPinch) {
      if (pinchMoved) {
        suppressCanvasClick = true;
        blockMarkerClickUntil = performance.now() + 500;
      }
      if (activePointers.size < 2) {
        pinch = null;
        pinchStart = null;
      }
      drag = null;
      if (activePointers.size === 0) {
        pinchMoved = false;
        els.canvas.classList.remove('dragging');
      }
      return;
    }

    if (drag?.moved) suppressCanvasClick = true;
    drag = null;
    if (activePointers.size === 0) els.canvas.classList.remove('dragging');
  }

  els.canvas.addEventListener('pointerup', endPointer);
  els.canvas.addEventListener('pointercancel', endPointer);
  els.canvas.addEventListener('click', (event) => {
    if (event.target.closest('.imap-marker, button, a, input, label')) return;
    if (suppressCanvasClick) {
      suppressCanvasClick = false;
      return;
    }
    if (state.selectedId) closeCard();

    if (editorMode) {
      const rect = els.image.getBoundingClientRect();
      const xPct = ((event.clientX - rect.left) / rect.width) * 100;
      const yPct = ((event.clientY - rect.top) / rect.height) * 100;
      if (xPct >= 0 && xPct <= 100 && yPct >= 0 && yPct <= 100) {
        const text = `{ xPct: ${xPct.toFixed(1)}, yPct: ${yPct.toFixed(1)} }`;
        try { navigator.clipboard.writeText(text); } catch {}
        toast(text);
      }
    }
  });
  els.canvas.addEventListener('wheel', (event) => {
    cancelPanAnimation();
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.12 : 0.12;
    zoomAt(event.clientX, event.clientY, state.scale + delta);
  }, { passive: false });

  const initialPlaceId = params.get('m') || '';
  setSidebar(!initialPlaceId);
  setCity(state.city);
  if (initialPlaceId) {
    const selected = DATA.places.find((p) => p.id === initialPlaceId);
    if (selected && selected.city === state.city) {
      requestAnimationFrame(() => selectPlace(initialPlaceId, { focus: true }));
    }
  }
})();
