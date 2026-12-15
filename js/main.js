/* ANANTA Guide Hub — shared behaviour */
(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* ---- theme (day / night) with persistence ---- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('ananta-theme'); } catch (e) {}
  if (saved === 'day' || saved === 'night') root.dataset.theme = saved;

  var themeBtn = document.getElementById('themeBtn');
  var i18n = window.ANANTA_HOME_I18N || window.ANANTA_TOOLS_I18N || {};
  /* the icon shows the mode you will switch TO, so the label names that mode */
  function syncThemeButton() {
    if (!themeBtn) return;
    var next = root.dataset.theme === 'night' ? 'day' : 'night';
    var text = next === 'day'
      ? (i18NTheme('theme.day', 'Switch to day mode'))
      : (i18NTheme('theme.night', 'Switch to night mode'));
    themeBtn.setAttribute('aria-label', text);
    themeBtn.setAttribute('title', text);
  }
  function i18NTheme(key, fallback) {
    return typeof i18n[key] === 'string' && i18n[key] ? i18n[key] : fallback;
  }
  syncThemeButton();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.dataset.theme === 'night' ? 'day' : 'night';
      root.dataset.theme = next;
      try { localStorage.setItem('ananta-theme', next); } catch (e) {}
      syncThemeButton();
    });
  }

  /* ---- mobile nav ---- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { nav.classList.toggle('show'); });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('show');
    });
  }

  /* ---- countdown to global launch ---- */
  var target = new Date('2027-01-15T00:00:00Z');
  var ids = { d: 'cdD', h: 'cdH', m: 'cdM', s: 'cdS' };
  function tick() {
    var diff = target.getTime() - Date.now();
    if (diff < 0) diff = 0;
    var d = Math.floor(diff / 86400000);
    var h = Math.floor((diff % 86400000) / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);
    var vals = { d: d, h: h, m: m, s: s };
    for (var k in ids) {
      var el = document.getElementById(ids[k]);
      if (el) el.textContent = String(vals[k]).padStart(2, '0');
    }
  }
  if (document.getElementById('cdD')) { tick(); setInterval(tick, 1000); }

  /* ---- news filters ---- */
  var newsFilters = document.querySelectorAll('.news-filter');
  if (newsFilters.length) {
    newsFilters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        newsFilters.forEach(function (b) { b.classList.toggle('active', b === btn); });
        var filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.news-row').forEach(function (row) {
          row.style.display = (filter === 'all' || row.getAttribute('data-category') === filter) ? '' : 'none';
        });
      });
    });
  }

  /* ---- official videos: open in an on-site modal, "Watch on YouTube" goes to source ---- */
  (function () {
    var modal = document.getElementById('videoModal');
    if (!modal || typeof modal.showModal !== 'function') return;
    var frame = modal.querySelector('[data-vm-frame]');
    var titleEl = modal.querySelector('[data-vm-title]');
    var channelEl = modal.querySelector('[data-vm-channel]');
    var watchEl = modal.querySelector('[data-vm-watch]');
    var closeBtn = modal.querySelector('[data-vm-close]');
    var opener = null;
    var currentHref = '';
    var currentPoster = null;
    var pendingTimer = null;
    var playToken = 0;

    /* YouTube refuses embeds from file://, localhost and private-network hosts
       (error 153). On those, skip the iframe entirely and show a clean poster. */
    function isLocalHost() {
      return location.protocol === 'file:' ||
        /^(localhost|127\.|10\.|192\.168\.|172\.)/i.test(location.hostname) ||
        location.hostname === '';
    }

    function showFallback() {
      if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
      frame.replaceChildren();
      var box = document.createElement('div');
      box.className = 'vm-fallback';
      if (currentPoster) {
        var img = currentPoster.cloneNode(true);
        img.removeAttribute('data-yt-fallback');
        img.removeAttribute('data-local');
        img.removeAttribute('loading');
        img.alt = '';
        box.appendChild(img);
      }
      var p = document.createElement('p');
      p.textContent = i18n['video.unavailable'] || 'This video can’t play here. Watch the original on YouTube:';
      var a = document.createElement('a');
      a.href = currentHref;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = i18n['video.watchYouTube'] || 'Watch on YouTube ↗';
      box.appendChild(p);
      box.appendChild(a);
      frame.appendChild(box);
    }

    window.addEventListener('message', function (e) {
      if (!modal.open) return;
      if (e.origin !== 'https://www.youtube-nocookie.com' &&
          e.origin !== 'https://www.youtube.com') return;
      var d = e.data;
      if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { return; } }
      if (!d) return;
      if (d.event === 'onReady') {
        if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
      } else if (d.event === 'onError') {
        showFallback();
      }
    });

    function closeModal() {
      if (modal.open) modal.close();
    }
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    modal.addEventListener('close', function () {
      if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
      frame.replaceChildren();
      currentHref = '';
      currentPoster = null;
      if (opener && opener.isConnected) opener.focus();
      opener = null;
    });
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || (e.button !== undefined && e.button !== 0) ||
          e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      var link = e.target.closest ? e.target.closest('a.vposter[data-yt]') : null;
      if (!link) return;
      var id = link.getAttribute('data-yt');
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
      e.preventDefault();
      var t = link.getAttribute('data-title') || 'ANANTA official video';
      var ch = link.getAttribute('data-channel') || '';
      titleEl.textContent = t;
      channelEl.textContent = ch;
      channelEl.hidden = !ch;
      watchEl.href = link.href;
      currentHref = link.href;
      currentPoster = link.querySelector('img');
      opener = link;
      if (!modal.open) modal.showModal();

      /* Local / private preview: no iframe — show poster + source link straight away. */
      if (isLocalHost()) { showFallback(); return; }

      /* Public domain: try the on-site embed, with a timeout safety net. */
      var token = ++playToken;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
        '?autoplay=1&rel=0&enablejsapi=1';
      f.title = t;
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      f.allowFullscreen = true;
      frame.replaceChildren(f);
      pendingTimer = setTimeout(function () {
        if (token === playToken) showFallback();
      }, 8000);
    });
  })();

  /* ---- official video posters: YouTube thumbnail, local frame as fallback ---- */
  function fallbackPoster(img) {
    var next = img.getAttribute('data-yt-fallback');
    if (next) {
      img.removeAttribute('data-yt-fallback');
      img.addEventListener('error', function () {
        img.src = img.getAttribute('data-local');
      }, { once: true });
      img.src = next;
      setTimeout(function () {
        if (img.naturalWidth === 0) img.src = img.getAttribute('data-local');
      }, 2500);
    } else {
      img.src = img.getAttribute('data-local');
    }
  }
  document.querySelectorAll('.vposter img[data-yt-fallback]').forEach(function (img) {
    var timer = setTimeout(function () {
      if (img.naturalWidth === 0) fallbackPoster(img);
    }, 2500);
    img.addEventListener('load', function () { clearTimeout(timer); }, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      clearTimeout(timer);
      fallbackPoster(img);
    } else {
      img.addEventListener('error', function () {
        clearTimeout(timer);
        fallbackPoster(img);
      }, { once: true });
    }
  });

  /* ---- scroll reveal (progressive enhancement) ---- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
  }
})();
