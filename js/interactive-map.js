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
      close: 'Close',
      copy: 'Copy share link',
      copied: 'Map link copied',
      found: 'Mark as checked',
      source: 'Accuracy & sources',
      sourceBody: 'Area rings and broad pins combine official district wording, guide directions and district-level locations visible in community maps of the September 2026 test build. They are not exact coordinates; places without a reliable area remain list entries only. Release positions may change.',
      editor: 'Calibration mode: click the map to copy percentage coordinates.',
      noResults: 'No matching locations.',
      link: {
        roaming: 'Read the roaming guide',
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
        roaming: 'ローミングガイドを読む',
        vehicles: '乗り物を見る',
        weapons: '武器を見る',
        character: 'キャラクタープロフィールを見る',
        city: '都市ガイドを見る'
      },
      accuracy: {
        area: 'おおよそのエリア',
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
        roaming: '로밍 가이드 읽기',
        vehicles: '차량 보기',
        weapons: '무기 보기',
        character: '캐릭터 프로필 보기',
        city: '도시 가이드 보기'
      },
      accuracy: {
        area: '근사 구역',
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
        roaming: 'Roaming-Guide lesen',
        vehicles: 'Fahrzeuge ansehen',
        weapons: 'Waffen ansehen',
        character: 'Charakterprofil ansehen',
        city: 'Stadtguide ansehen'
      },
      accuracy: {
        area: 'Ungefähres Gebiet',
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
        roaming: 'Lire le guide roaming',
        vehicles: 'Voir les véhicules',
        weapons: 'Voir les armes',
        character: 'Voir la fiche du personnage',
        city: 'Voir le guide de la ville'
      },
      accuracy: {
        area: 'Zone approximative',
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
        roaming: 'Leer la guía de roaming',
        vehicles: 'Ver vehículos',
        weapons: 'Ver armas',
        character: 'Ver perfil del personaje',
        city: 'Ver guía de la ciudad'
      },
      accuracy: {
        area: 'Área aproximada',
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
        roaming: 'Ler o guia de roaming',
        vehicles: 'Ver veículos',
        weapons: 'Ver armas',
        character: 'Ver perfil do personagem',
        city: 'Ver guia da cidade'
      },
      accuracy: {
        area: 'Área aproximada',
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
        roaming: '閱讀漫遊指南',
        vehicles: '查看載具',
        weapons: '查看武器',
        character: '查看角色檔案',
        city: '查看城市指南'
      },
      accuracy: {
        area: '近似區域',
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
  const categoryById = new Map(DATA.categories.map((c) => [c.id, c]));
  const cityById = new Map(DATA.cities.map((c) => [c.id, c]));
  const params = new URLSearchParams(location.search);
  const editorMode = params.get('editor') === '1';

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
          <aside class="imap-sidebar" data-sidebar>
            <div class="imap-search">
              <input type="search" data-search value="${state.query.replace(/"/g, '&quot;')}" placeholder="${t.search}" aria-label="${t.search}">
            </div>
            <div class="imap-progress">
              <div><strong data-found-count>0</strong><span> / <span data-total-count>0</span> ${t.visited}</span></div>
              <div class="imap-progress-bar"><i data-progress-bar></i></div>
            </div>
            <div class="imap-cities" role="tablist" aria-label="Cities">
              ${DATA.cities.map((city) => `<button type="button" data-city-tab="${city.id}" role="tab">${name(city)}</button>`).join('')}
            </div>
            <div class="imap-filters" data-filters></div>
            <div class="imap-list-head">
              <h3>${t.list}</h3>
              <span data-result-count></span>
            </div>
            <div class="imap-list" data-list></div>
          </aside>
          <div class="imap-stage">
            <button class="imap-browse" type="button" data-browse>${t.openList}</button>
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
    sidebar: root.querySelector('[data-sidebar]'),
    search: root.querySelector('[data-search]'),
    filters: root.querySelector('[data-filters]'),
    list: root.querySelector('[data-list]'),
    markers: root.querySelector('[data-markers]'),
    image: root.querySelector('[data-map-image]'),
    canvas: root.querySelector('[data-canvas]'),
    world: root.querySelector('[data-world]'),
    card: root.querySelector('[data-card]'),
    toast: root.querySelector('[data-toast]'),
    foundCount: root.querySelector('[data-found-count]'),
    totalCount: root.querySelector('[data-total-count]'),
    progressBar: root.querySelector('[data-progress-bar]'),
    resultCount: root.querySelector('[data-result-count]')
  };

  let toastTimer;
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
      button.addEventListener('click', () => selectPlace(button.dataset.id));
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

  function selectPlace(id) {
    const place = DATA.places.find((p) => p.id === id);
    if (!place || place.city !== state.city) return;
    state.selectedId = id;
    updateUrl();
    renderList(visiblePlaces());
    const isFound = Boolean(found[id]);
    els.card.hidden = false;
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
        <p class="imap-card-note">${t.sourceBody}</p>
        <div class="imap-card-actions">
          ${(place.links || []).map(linkFor).join('')}
        </div>
        <div class="imap-card-tools">
          <label><input type="checkbox" data-found ${isFound ? 'checked' : ''}> ${t.found}</label>
          <button type="button" data-copy>${t.copy}</button>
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
    if (window.matchMedia('(max-width: 900px)').matches) {
      root.querySelector('[data-sidebar]').classList.remove('open');
    }
  }

  function closeCard() {
    state.selectedId = '';
    els.card.hidden = true;
    updateUrl();
    renderList(visiblePlaces());
  }

  function resetView() {
    state.scale = 1;
    state.x = 0;
    state.y = 0;
    applyTransform();
  }

  function applyTransform() {
    els.world.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
  }

  function setCity(cityId) {
    state.city = cityId;
    state.selectedId = '';
    state.activeCats.clear();
    root.dataset.city = cityId;
    const city = cityById.get(cityId);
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
    updateUrl();
  });

  root.querySelector('[data-browse]').addEventListener('click', () => {
    els.sidebar.classList.toggle('open');
  });

  root.querySelector('[data-zoom-in]').addEventListener('click', () => {
    state.scale = Math.min(4, state.scale + 0.25);
    applyTransform();
  });
  root.querySelector('[data-zoom-out]').addEventListener('click', () => {
    state.scale = Math.max(0.7, state.scale - 0.25);
    applyTransform();
  });
  root.querySelector('[data-zoom-reset]').addEventListener('click', resetView);

  let drag = null;
  let suppressCanvasClick = false;
  els.canvas.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.imap-marker, button')) return;
    suppressCanvasClick = false;
    drag = { x: event.clientX, y: event.clientY, tx: state.x, ty: state.y, moved: false };
    els.canvas.setPointerCapture(event.pointerId);
    els.canvas.classList.add('dragging');
  });
  els.canvas.addEventListener('pointermove', (event) => {
    if (!drag) return;
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 5) drag.moved = true;
    state.x = drag.tx + event.clientX - drag.x;
    state.y = drag.ty + event.clientY - drag.y;
    applyTransform();
  });
  function endDrag() {
    if (drag?.moved) suppressCanvasClick = true;
    drag = null;
    els.canvas.classList.remove('dragging');
  }
  els.canvas.addEventListener('pointerup', endDrag);
  els.canvas.addEventListener('pointercancel', endDrag);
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
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.12 : 0.12;
    state.scale = Math.max(0.7, Math.min(4, state.scale + delta));
    applyTransform();
  }, { passive: false });

  const initialPlaceId = params.get('m') || '';
  setCity(state.city);
  if (initialPlaceId) {
    const selected = DATA.places.find((p) => p.id === initialPlaceId);
    if (selected && selected.city === state.city) selectPlace(initialPlaceId);
  }
})();
