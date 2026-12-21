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

  /* ---- navigation dropdowns and mobile nav ---- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');

  function closeNavMenus(root) {
    (root || document).querySelectorAll('.nav-menu.is-open').forEach(function (item) {
      item.classList.remove('is-open');
      var caret = item.querySelector('.nav-caret');
      if (caret) caret.setAttribute('aria-expanded', 'false');
    });
  }

  if (menuBtn && nav) {
    function closeMobileNav() {
      nav.classList.remove('show');
      closeNavMenus(nav);
    }
    menuBtn.addEventListener('click', function () {
      if (nav.classList.contains('show')) closeMobileNav();
      else nav.classList.add('show');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMobileNav();
    });
  }

  document.querySelectorAll('#nav .nav-caret').forEach(function (caret) {
    caret.addEventListener('click', function () {
      var menu = caret.closest('.nav-menu');
      if (!menu) return;
      var shouldOpen = !menu.classList.contains('is-open');
      closeNavMenus(document);
      menu.classList.toggle('is-open', shouldOpen);
      caret.setAttribute('aria-expanded', String(shouldOpen));
    });
  });

  document.addEventListener('click', function (event) {
    document.querySelectorAll('.nav-menu.is-open').forEach(function (menu) {
      if (!menu.contains(event.target)) {
        menu.classList.remove('is-open');
        var caret = menu.querySelector('.nav-caret');
        if (caret) caret.setAttribute('aria-expanded', 'false');
      }
    });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeNavMenus(document);
  });

  /* ---- countdown to global launch ---- */
  var target = new Date('2027-01-15T00:00:00Z');
  var ids = { d: 'cdD', h: 'cdH', m: 'cdM', s: 'cdS' };
  var lastSecond = null;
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
    /* subtle tick on the seconds cell of the homepage launch clock */
    if (lastSecond !== null && lastSecond !== s) {
      var secEl = document.getElementById('cdS');
      if (secEl) {
        secEl.classList.remove('flip');
        void secEl.offsetWidth;
        secEl.classList.add('flip');
      }
    }
    lastSecond = s;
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

  /* ---- official videos: lightweight YouTube embed in an on-site modal ---- */
  (function () {
    var modal = document.getElementById('videoModal');
    if (!modal || typeof modal.showModal !== 'function') return;
    var frame = modal.querySelector('[data-vm-frame]');
    var titleEl = modal.querySelector('[data-vm-title]');
    var channelEl = modal.querySelector('[data-vm-channel]');
    var watchEl = modal.querySelector('[data-vm-watch]');
    var closeBtn = modal.querySelector('[data-vm-close]');
    var opener = null;

    function closeModal() {
      if (modal.open) modal.close();
    }
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    modal.addEventListener('close', function () {
      frame.replaceChildren();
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
      opener = link;
      if (!modal.open) modal.showModal();

      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
        '?autoplay=1&rel=0';
      f.title = t;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      f.allowFullscreen = true;
      frame.replaceChildren(f);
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

  /* ---- compact mobile search toggle ---- */
  document.querySelectorAll('#siteSearch').forEach(function (input) {
    var box = input.closest('.search');
    if (!box || box.querySelector('.search-toggle')) return;

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'tbtn search-toggle';
    toggle.setAttribute('aria-label', 'Search');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.8-3.8"></path></svg>';
    box.parentNode.insertBefore(toggle, box);

    function setOpen(open) {
      box.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (open) setTimeout(function () { input.focus(); }, 0);
    }

    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      setOpen(!box.classList.contains('is-open'));
    });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });
    document.addEventListener('click', function (event) {
      if (!box.classList.contains('is-open')) return;
      if (box.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });
    window.matchMedia('(min-width: 681px)').addEventListener('change', function (query) {
      if (query.matches) setOpen(false);
    });
  });

  /* ---- guide rail order ----
     Long guide pages have additional sections after the first article grid.
     On mobile, move the rail to the end of <main>; restore it on desktop. */
  (function () {
    var layoutQuery = window.matchMedia('(max-width: 1000px)');

    function placeGuideRails() {
      document.querySelectorAll('.article').forEach(function (grid) {
        var aside = grid.querySelector('.aside');
        var article = grid.querySelector(':scope > article, :scope > .prose');
        if (!aside || !article) return;

        if (layoutQuery.matches) {
          if (aside.parentNode === grid) {
            var main = grid.closest('main') || document.body;
            var railWrap = document.createElement('div');
            railWrap.className = 'wrap guide-aside-mobile-wrap';
            main.appendChild(railWrap);
            railWrap.appendChild(aside);
          }
        } else if (aside.parentNode !== grid) {
          var mobileWrap = aside.closest('.guide-aside-mobile-wrap');
          grid.insertBefore(aside, article);
          if (mobileWrap && !mobileWrap.children.length) mobileWrap.remove();
        }
      });
    }

    placeGuideRails();
    if (layoutQuery.addEventListener) {
      layoutQuery.addEventListener('change', placeGuideRails);
    } else if (layoutQuery.addListener) {
      layoutQuery.addListener(placeGuideRails);
    }
  })();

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
