/* ==========================================================
   ANANTA Guide Hub — Squad Builder
   Pre-release team bonus tracker. Beta-reported values are
   unverified and should be replaced with live game data.
   ========================================================== */
(function () {
  'use strict';

  var SLOT_COUNT = 4;
  var STORAGE_KEY = 'ananta-squad-v1';
  var I18N = window.ANANTA_TOOLS_I18N || {};

  function t(key, vars) {
    var value = I18N[key];
    if (value === undefined || value === null || value === '') value = key;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        value = String(value).replace(new RegExp('\\{' + name + '\\}', 'g'), vars[name]);
      });
    }
    return value;
  }

  var siteRootMeta = document.querySelector('meta[name="site-root"]');
  var ASSET_BASE = siteRootMeta ? siteRootMeta.getAttribute('content') || '' : '';
  function asset(path) {
    // CSS custom-property URLs are resolved against the stylesheet URL.
    // Resolve asset paths against the page URL first so /css/ is never used.
    return new URL(ASSET_BASE + path, document.baseURI).href;
  }

  /* id, concept element, verifiable role-tag keys and face crop.
     --px/--py/--size control the square face crop of wide source
     screenshots (background-position alignment). */
  var AGENTS = [
    {
      id: 'captain',
      element: 'adaptive',
      color: '#a88cff',
      roleKey: 'squad.role.captain',
      coverKeys: ['command'],
      img: 'assets/captain.webp',
      px: '58%', py: '14%', size: '320%'
    },
    {
      id: 'taffy',
      element: 'electric',
      color: '#f5c542',
      roleKey: 'squad.role.taffy',
      coverKeys: ['mobility', 'melee', 'healing'],
      img: 'assets/taffy.webp',
      px: '33%', py: '21%', size: '320%'
    },
    {
      id: 'richie',
      element: 'wind',
      color: '#4ade80',
      roleKey: 'squad.role.richie',
      coverKeys: ['melee', 'control'],
      img: 'assets/richie.webp',
      px: '32%', py: '18%', size: '320%'
    },
    {
      id: 'seymour',
      element: 'fire',
      color: '#ff7a59',
      roleKey: 'squad.role.seymour',
      coverKeys: ['tech', 'recon'],
      img: 'assets/seymour.webp',
      px: '35%', py: '14%', size: '320%'
    }
  ];

  var COVERAGE = [
    'mobility', 'melee', 'healing', 'control', 'tech', 'recon', 'command'
  ];

  var ELEMENT_ORDER = ['electric', 'wind', 'fire', 'adaptive'];

  /* Pre-release bonus rules reported from beta/test gameplay and
     community notes. Detection follows element pairs, full squad,
     and distinct-element count; replace values after launch. */
  var SYNERGIES = [
    {
      mark: 'E+F',
      color: '#ff7a59',
      test: function (el) { return el.electric && el.fire; },
      titleKey: 'bonus.overload.title',
      descKey: 'bonus.overload.desc'
    },
    {
      mark: 'W+F',
      color: '#4ade80',
      test: function (el) { return el.wind && el.fire; },
      titleKey: 'bonus.tornado.title',
      descKey: 'bonus.tornado.desc'
    },
    {
      mark: 'E+W',
      color: '#f5c542',
      titleKey: 'bonus.kinetic.title',
      test: function (el) { return el.electric && el.wind; },
      descKey: 'bonus.kinetic.desc'
    },
    {
      mark: 'ACD',
      color: '#2ee3d2',
      test: function (el, team, filled) { return filled === SLOT_COUNT; },
      titleKey: 'bonus.acd.title',
      descKey: 'bonus.acd.desc'
    },
    {
      mark: '3+',
      color: '#a88cff',
      test: function (el, team, filled, distinct) { return distinct >= 3; },
      titleKey: 'bonus.diverse.title',
      descKey: 'bonus.diverse.desc'
    }
  ];

  var slotsEl = document.getElementById('sbSlots');
  var synEl = document.getElementById('sbSyn');
  var coverEl = document.getElementById('sbCover');
  var barEl = document.getElementById('sbBar');
  var legendEl = document.getElementById('sbLegend');
  var countEl = document.getElementById('sbCount');
  var resetBtn = document.getElementById('sbReset');
  var dlg = document.getElementById('sbPicker');
  var pickListEl = document.getElementById('sbPickList');
  var dlgTitleEl = document.getElementById('sbDlgTitle');
  var dlgCloseBtn = document.getElementById('sbDlgClose');

  if (!slotsEl || !synEl || !dlg) return;

  var byId = {};
  AGENTS.forEach(function (a) { byId[a.id] = a; });

  var team = loadTeam();
  var activeSlot = 0;

  function agentName(agent) {
    return agent ? t('squad.name.' + agent.id) : '';
  }

  function loadTeam() {
    var arr = new Array(SLOT_COUNT).fill(null);
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        if (Array.isArray(saved)) {
          for (var i = 0; i < SLOT_COUNT; i++) {
            if (typeof saved[i] === 'string' && byId[saved[i]]) arr[i] = byId[saved[i]];
          }
        }
      }
    } catch (e) { /* storage unavailable: in-memory only */ }
    return arr;
  }

  function saveTeam() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(team.map(function (a) {
        return a ? a.id : null;
      })));
    } catch (e) {}
  }

  function photoStyle(a) {
    return "--img:url('" + asset(a.img) + "');--px:" + a.px + ";--py:" + a.py + ";--size:" + a.size;
  }

  function renderSlots() {
    slotsEl.replaceChildren();
    team.forEach(function (agent, i) {
      var slotNumber = i + 1;
      var paddedNumber = String(slotNumber).padStart(2, '0');
      var name = agentName(agent);
      var slot = document.createElement('div');
      slot.className = 'sb-slot';

      var visual = document.createElement('div');
      visual.className = 'sb-visual';

      var main = document.createElement('button');
      main.type = 'button';
      main.className = 'sb-main ' + (agent ? 'filled' : 'empty');
      main.setAttribute('data-slot', String(i));
      main.setAttribute('aria-haspopup', 'dialog');
      main.setAttribute('aria-label', agent
        ? t('squad.aria.filled', { n: slotNumber, name: name })
        : t('squad.aria.empty', { n: slotNumber }));

      if (agent) {
        main.style.setProperty('--el', agent.color);
        var photo = document.createElement('span');
        photo.className = 'sb-photo';
        photo.setAttribute('role', 'img');
        photo.setAttribute('aria-label', name);
        photo.style.cssText = photoStyle(agent);
        main.appendChild(photo);

        var dot = document.createElement('span');
        dot.className = 'sb-dot';
        main.appendChild(dot);
      } else {
        var no = document.createElement('span');
        no.className = 'slot-no';
        no.textContent = paddedNumber;
        main.appendChild(no);

        var plus = document.createElement('span');
        plus.className = 'plus';
        plus.setAttribute('aria-hidden', 'true');
        plus.textContent = '+';
        main.appendChild(plus);
      }

      main.addEventListener('click', function () { openPicker(i); });
      visual.appendChild(main);

      if (agent) {
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'sb-rm';
        rm.setAttribute('data-remove', String(i));
        rm.setAttribute('aria-label', t('squad.aria.remove', { n: slotNumber, name: name }));
        rm.textContent = '×';
        rm.addEventListener('click', function (e) {
          e.stopPropagation();
          removeAgent(i);
        });
        visual.appendChild(rm);
      }

      slot.appendChild(visual);

      var nameEl = document.createElement('div');
      nameEl.className = 'sb-name' + (agent ? '' : ' is-empty');
      nameEl.textContent = agent ? name : t('squad.empty');
      slot.appendChild(nameEl);

      var elName = document.createElement('span');
      elName.className = 'sb-el-name';
      if (agent) {
        elName.style.color = agent.color;
        elName.textContent = t('element.' + agent.element);
      } else {
        elName.textContent = t('squad.slotShort', { n: paddedNumber });
      }
      slot.appendChild(elName);

      slotsEl.appendChild(slot);
    });

    var filled = team.filter(Boolean).length;
    if (countEl) countEl.textContent = filled + '/' + SLOT_COUNT;
  }

  function renderCoverage() {
    if (!coverEl) return;
    var owned = {};
    team.forEach(function (a) {
      if (a) a.coverKeys.forEach(function (tag) { owned[tag] = true; });
    });
    coverEl.replaceChildren();
    COVERAGE.forEach(function (tag) {
      var chip = document.createElement('span');
      chip.className = 'sb-chip' + (owned[tag] ? ' on' : '');
      chip.textContent = t('cover.' + tag);
      coverEl.appendChild(chip);
    });
  }

  function renderElements() {
    if (!barEl || !legendEl) return;

    var colorOf = {};
    AGENTS.forEach(function (a) { colorOf[a.element] = a.color; });
    var counts = {};
    ELEMENT_ORDER.forEach(function (e) { counts[e] = 0; });
    team.forEach(function (a) { if (a) counts[a.element]++; });
    var total = team.filter(Boolean).length;

    barEl.replaceChildren();
    barEl.classList.toggle('is-empty', total === 0);
    ELEMENT_ORDER.forEach(function (e) {
      if (counts[e] > 0) {
        var seg = document.createElement('i');
        seg.style.background = colorOf[e];
        seg.style.flexGrow = String(counts[e]);
        seg.title = t('squad.elementTitle', { element: t('element.' + e), count: counts[e] });
        barEl.appendChild(seg);
      }
    });

    legendEl.replaceChildren();
    ELEMENT_ORDER.forEach(function (e) {
      var item = document.createElement('span');
      var dot = document.createElement('i');
      dot.style.background = colorOf[e];
      var label = document.createTextNode(t('element.' + e) + ' ');
      var num = document.createElement('b');
      num.textContent = String(counts[e]);
      item.appendChild(dot);
      item.appendChild(label);
      item.appendChild(num);
      legendEl.appendChild(item);
    });
  }

  function renderSynergies() {
    synEl.replaceChildren();

    var filled = team.filter(Boolean).length;
    var elMap = {};
    var distinct = 0;
    team.forEach(function (a) {
      if (a && !elMap[a.element]) { elMap[a.element] = true; distinct++; }
    });

    var active = SYNERGIES.filter(function (s) {
      return s.test(elMap, team, filled, distinct);
    });

    if (!active.length) {
      var empty = document.createElement('div');
      empty.className = 'sb-syn-empty';
      var b = document.createElement('b');
      b.textContent = t('squad.emptyBonusTitle');
      empty.appendChild(b);
      var span = document.createElement('span');
      span.textContent = t('squad.emptyBonusDesc');
      empty.appendChild(span);
      synEl.appendChild(empty);
      return;
    }

    active.forEach(function (s) {
      var card = document.createElement('article');
      card.className = 'sb-syn';
      card.style.setProperty('--c', s.color);

      var ico = document.createElement('div');
      ico.className = 'sb-syn-ico';
      ico.textContent = s.mark;

      var body = document.createElement('div');
      var h = document.createElement('h4');
      h.textContent = t(s.titleKey);
      var p = document.createElement('p');
      p.textContent = t(s.descKey);
      body.appendChild(h);
      body.appendChild(p);

      card.appendChild(ico);
      card.appendChild(body);
      synEl.appendChild(card);
    });
  }

  function render() {
    renderSlots();
    renderCoverage();
    renderElements();
    renderSynergies();
    saveTeam();
  }

  function removeAgent(i) {
    team[i] = null;
    render();
    var btn = slotsEl.querySelector('[data-slot="' + i + '"]');
    if (btn) btn.focus();
  }

  /* Assign with swap: picking an agent already deployed moves it
     here, and the displaced occupant takes its old slot. */
  function assignAgent(agentId) {
    var picked = byId[agentId];
    if (!picked) return;

    var occupant = team[activeSlot];
    var from = -1;
    for (var i = 0; i < SLOT_COUNT; i++) {
      if (team[i] && team[i].id === agentId) { from = i; break; }
    }

    if (from === activeSlot) {
      closePicker();
      return;
    }
    if (from >= 0) team[from] = occupant || null;
    team[activeSlot] = picked;

    render();
    closePicker();
    var btn = slotsEl.querySelector('[data-slot="' + activeSlot + '"]');
    if (btn) btn.focus();
  }

  function renderPicker() {
    pickListEl.replaceChildren();
    AGENTS.forEach(function (a) {
      var deployedAt = -1;
      for (var i = 0; i < SLOT_COUNT; i++) {
        if (team[i] && team[i].id === a.id) { deployedAt = i; break; }
      }

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sb-pick' + (deployedAt >= 0 ? ' in' : '');
      btn.setAttribute('data-agent', a.id);

      var photo = document.createElement('span');
      photo.className = 'sb-photo';
      photo.setAttribute('role', 'img');
      photo.setAttribute('aria-label', agentName(a));
      photo.style.cssText = photoStyle(a);
      btn.appendChild(photo);

      var info = document.createElement('span');
      var name = document.createElement('b');
      name.textContent = agentName(a);
      info.appendChild(name);

      var sub = document.createElement('span');
      sub.className = 'sb-pick-sub';
      var dot = document.createElement('i');
      dot.style.background = a.color;
      sub.appendChild(dot);
      var subText = document.createTextNode(t('element.' + a.element) + ' · ' + t(a.roleKey));
      sub.appendChild(subText);
      info.appendChild(sub);
      btn.appendChild(info);

      var state = document.createElement('span');
      state.className = 'sb-pick-state';
      state.textContent = deployedAt >= 0
        ? t('squad.inSlot', { n: deployedAt + 1 })
        : t('squad.available');
      btn.appendChild(state);

      btn.addEventListener('click', function () { assignAgent(a.id); });
      pickListEl.appendChild(btn);
    });
  }

  function openPicker(i) {
    activeSlot = i;
    if (dlgTitleEl) {
      dlgTitleEl.textContent = t('squad.assignTitle', { n: i + 1 });
    }
    renderPicker();
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }

  function closePicker() {
    if (dlg.open && typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
  }

  if (dlgCloseBtn) dlgCloseBtn.addEventListener('click', closePicker);
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) closePicker();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      team = new Array(SLOT_COUNT).fill(null);
      render();
    });
  }

  render();
})();
