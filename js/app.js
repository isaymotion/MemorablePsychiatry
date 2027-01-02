/* Psychiatry Mnemonic Reviewer - app shell: router, menu, search, theme, text size, language, backup, What's new.
   Plain ES5 in one IIFE, no build step. To add a screen: add one entry to VIEWS and one to NAV
   (see "APP VIEWS" below). Patterns come from the isaymotion Companion apps (Stahl / DSMVapp),
   MSEtrainer and sheatrainer. */
(function () {
  'use strict';

  /* ===== Storage (try/catch so the app works with storage blocked) ===== */
  var PREFIX = 'mp:v1:';
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(PREFIX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ }
    },
    del: function (k) { try { localStorage.removeItem(PREFIX + k); } catch (e) {} }
  };

  /* ===== Key migration (for restyled apps whose storage PREFIX changed, so saved progress survives).
     map = { 'old:prefix:': 'sub-prefix' | function (rest, oldKey) { return 'new-suffix'; } }.
     Every localStorage key starting with an old prefix is copied under PREFIX, then the old key is removed.
     A string value is put in front of the rest of the key ('' just swaps the prefix); a function returns the new
     suffix (a falsy result skips that key). An existing key under PREFIX is never overwritten. ===== */
  function migrateKeys(map) {
    try {
      if (!map || typeof map !== 'object') return;
      var keys = [], i;
      for (i = 0; i < localStorage.length; i++) { var k0 = localStorage.key(i); if (k0) keys.push(k0); }
      Object.keys(map).forEach(function (oldP) {
        if (!oldP) return;
        var to = map[oldP], growing = PREFIX.indexOf(oldP) === 0;   // new prefix extends the old one: do not re-migrate
        keys.forEach(function (k) {
          if (k.indexOf(oldP) !== 0) return;
          if (growing && k.indexOf(PREFIX) === 0) return;
          var rest = k.slice(oldP.length), suffix = typeof to === 'function' ? to(rest, k) : (typeof to === 'string' ? to + rest : null);
          if (typeof suffix !== 'string' || !suffix) return;
          var nk = PREFIX + suffix;
          if (nk === k) return;
          try {
            if (localStorage.getItem(nk) == null) localStorage.setItem(nk, localStorage.getItem(k));
            localStorage.removeItem(k);
          } catch (e) { /* leave the old key in place */ }
        });
      });
    } catch (e) { /* storage unavailable */ }
  }
  if (window.MIGRATE_KEYS) migrateKeys(window.MIGRATE_KEYS);

  var META = window.APP_META || {};
  var CHANGELOG = window.APP_CHANGELOG || [];
  var ATTRIBUTION = META.attribution || '';
  var APP_NAME = META.name || document.title;
  var APP_LINKS = window.APP_LINKS || [];

  /* ===== Language: 'en' (default) or 'tl' (Tagalog). Shell UI strings live in data/strings.js. ===== */
  var STRINGS = window.STRINGS || {};
  var lang = store.get('lang', 'en') === 'tl' ? 'tl' : 'en';
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function t(key) {
    var s = STRINGS[lang] && has(STRINGS[lang], key) ? STRINGS[lang][key] : null;
    if (typeof s !== 'string' || !s) s = STRINGS.en && has(STRINGS.en, key) ? STRINGS.en[key] : null;
    return typeof s === 'string' && s ? s : key;
  }
  function tf(key, vars) { return t(key).replace(/\{(\w+)\}/g, function (m, k) { return vars && has(vars, k) ? String(vars[k]) : m; }); }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[\[(.+?)\]\]/g, '<kbd>$1</kbd>'); }   // **bold** and [[key]] in strings
  function locale() { return lang === 'tl' ? 'fil' : undefined; }

  /* ===== Helpers ===== */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso));
    if (!m) return String(iso);
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(locale(), { month: 'long', day: 'numeric', year: 'numeric' });
  }

  var main = document.getElementById('main');
  var sidenav = document.getElementById('sidenav');
  var backdrop = document.getElementById('nav-backdrop');
  var menuBtn = document.getElementById('menu-btn');
  var tabMenu = document.getElementById('tab-menu');
  var qInput = document.getElementById('q');
  var suggestBox = document.getElementById('suggest');

  /* ===== Icons (inline SVG, 24x24, stroke = currentColor). NAV items refer to these by key. ===== */
  var ICONS = {
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8M12 16.8v.2"/>',
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    news: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h6M9 16h6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    star: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'nav-ico') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.star) + '</svg>';
  }

  /* ===== NAV: one entry per screen. Builds the sidenav (grouped by `group`) and the home tiles.
     {label, href, icon, group}  Optional: tile:false (keep off the home grid), badge:'news' (unseen What's new count),
     tkey:'nav.x' (label comes from data/strings.js). The "Other apps" group is added after these from window.APP_LINKS. ===== */
  var NAV = [
    { label: 'Home', tkey: 'nav.home', href: '#/', icon: 'home', group: 'Start', tile: false },
    /* ===== add your screens' NAV entries here, e.g. { label: 'Birthdays', href: '#/birthdays', icon: 'calendar', group: 'Screens' }, ===== */
    { label: 'How to Use', href: '#/how-to-use', icon: 'help', group: 'App', tile: false },
    { label: 'What’s new', tkey: 'nav.whatsNew', href: '#/whats-new', icon: 'news', group: 'App', tile: false, badge: 'news' },
    { label: 'About', tkey: 'nav.about', href: '#/about', icon: 'info', group: 'App', tile: false }
  ];
  var NAV_GROUPS = { Start: 'nav.start', Screens: 'nav.screens', App: 'nav.app' };   // group name -> strings key
  function navLabel(n) { return n.tkey ? t(n.tkey) : n.label; }

  /* ===== Search index: fill with {title, text, href, kind}. Rebuild it from your own data if you like.
     The shell's own entries (What's new, About) are added by shellIndex() so they follow the language. ===== */
  var SEARCH_INDEX = [
    /* { title: 'Example', text: 'Words people might search for.', href: '#/example', kind: 'Screen' } */
  ];
  function shellIndex() {
    return [
      { title: t('nav.whatsNew'), text: t('search.newsText'), href: '#/whats-new', kind: t('nav.app') },
      { title: t('nav.about'), text: t('search.aboutText'), href: '#/about', kind: t('nav.app') }
    ];
  }

  /* ===== Theme: auto (match device) / light / dark. No data-theme attribute = match device. ===== */
  var THEME_ICONS = {
    auto: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
    dark: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    light: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  var darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function getTheme() {
    var cur = store.get('theme', 'auto');
    return cur === 'light' || cur === 'dark' ? cur : 'auto';
  }
  function applyTheme(mode) {
    var root = document.documentElement;
    if (mode === 'light' || mode === 'dark') root.setAttribute('data-theme', mode); else root.removeAttribute('data-theme');
    var dark = mode === 'dark' || (mode !== 'light' && darkMQ && darkMQ.matches);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0E1F20' : '#1C676E');
    var btn = document.getElementById('theme-btn');
    if (btn) {
      var label = tf('theme.label', { name: t('theme.' + mode) });
      btn.innerHTML = THEME_ICONS[mode];
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
    var opts = document.querySelectorAll('[data-theme-opt]');
    for (var i = 0; i < opts.length; i++) opts[i].setAttribute('aria-pressed', opts[i].getAttribute('data-theme-opt') === mode ? 'true' : 'false');
    var radios = document.querySelectorAll('input[name="theme"],input[name="panelTheme"]');   // Theme segments: About page and Display panel
    for (var j = 0; j < radios.length; j++) radios[j].checked = radios[j].value === mode;
  }
  function setTheme(mode) {
    if (mode !== 'light' && mode !== 'dark') mode = 'auto';
    if (mode === 'auto') store.del('theme'); else store.set('theme', mode);
    applyTheme(mode);
  }
  applyTheme(getTheme());
  /* ===== Colour themes (js/skins.js, shared across the isaymotion apps) ===== */
  if (window.Skins) Skins.init({ get: function () { return store.get('skin', 'app'); }, set: function (v) { if (v === 'app') store.del('skin'); else store.set('skin', v); } });
  (function () {
    var btn = document.getElementById('theme-btn');
    if (btn) btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'auto';
      setTheme({ auto: 'light', light: 'dark', dark: 'auto' }[cur]);
    });
    function onDeviceChange() { applyTheme(document.documentElement.getAttribute('data-theme') || 'auto'); }
    if (darkMQ) { if (darkMQ.addEventListener) darkMQ.addEventListener('change', onDeviceChange); else if (darkMQ.addListener) darkMQ.addListener(onDeviceChange); }
  })();

  /* ===== Header height -> --top ===== */
  function headerH() { var t = document.querySelector('.topbar'); return t ? t.offsetHeight : 64; }
  function setTopVar() { document.documentElement.style.setProperty('--top', headerH() + 'px'); }
  window.addEventListener('resize', setTopVar);
  setTopVar();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setTopVar);

  /* ===== Text size (Aa panel) ===== */
  var TEXT_SIZES = [['90', 'textsize.smaller'], ['100', 'textsize.default'], ['112.5', 'textsize.larger'], ['125', 'textsize.largest']];   // [value, strings key]
  function syncSizeRadios(v) {   // the text-size segment on the About page
    var radios = document.querySelectorAll('input[name="aboutTextSize"]');
    for (var i = 0; i < radios.length; i++) radios[i].checked = radios[i].value === v;
  }
  function applyTextSize(v) {
    var ok = TEXT_SIZES.some(function (z) { return z[0] === v; });
    document.documentElement.style.fontSize = ok && v !== '100' ? v + '%' : '';
    setTopVar();
  }
  (function () {
    var btn = document.getElementById('textSizeBtn');
    if (!btn) return;
    var panel = document.createElement('div');
    panel.className = 'text-size-panel'; panel.id = 'textSizePanel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', t('textsize.title'));
    document.body.appendChild(panel);
    function build() {
      var cur = String(store.get('textSize', '100'));
      var th = document.documentElement.getAttribute('data-theme') || 'auto';
      panel.setAttribute('aria-label', t('display.title'));
      panel.innerHTML = '<div class="sheet__grip" aria-hidden="true"></div><div class="sheet__head"><h2 class="sheet__title">' + esc(t('display.title')) + '</h2><button type="button" class="btn sheet__done" data-close-panel>' + esc(t('display.done')) + '</button></div>' +
        '<p class="text-size-panel__title">' + esc(t('textsize.title')) + '</p><div class="seg">' + TEXT_SIZES.map(function (z, i) {
        return '<label><input type="radio" name="textSize" value="' + z[0] + '"' + (cur === z[0] ? ' checked' : '') + '><span style="font-size:' + (0.82 + i * 0.1).toFixed(2) + 'rem">' + esc(t(z[1])) + '</span></label>';
      }).join('') + '</div>' +
        '<p class="text-size-panel__title">' + esc(t('theme.title')) + '</p><div class="seg">' + ['auto', 'light', 'dark'].map(function (m) {
        return '<label><input type="radio" name="panelTheme" value="' + m + '"' + (th === m ? ' checked' : '') + '><span>' + esc(t('theme.' + m)) + '</span></label>';
      }).join('') + '</div>' + (window.Skins ? Skins.pickerHTML(t('skin.title')) : '');
    }
    function open() { build(); panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); var f = panel.querySelector('input:checked'); if (f) f.focus(); }
    function close() { if (panel.hidden) return; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); if (panel.hidden) open(); else close(); });
    panel.addEventListener('click', function (e) { if (e.target.closest('[data-close-panel]')) { close(); btn.focus(); } });
    window.openDisplayPanel = function () { setTimeout(open, 0); };
    panel.addEventListener('change', function (e) {
      if (e.target.name === 'skin' && window.Skins) Skins.set(e.target.value);
      if (e.target.name === 'panelTheme') setTheme(e.target.value);
      if (e.target.name === 'textSize') { store.set('textSize', e.target.value); applyTextSize(e.target.value); syncSizeRadios(e.target.value); }
    });
    document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && e.target !== btn && !btn.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
    window.addEventListener('hashchange', close);
  })();

  /* ===== In-app back/forward buttons (index-stamped history) ===== */
  var HIST_KEY = PREFIX + 'hist';
  var hist = (function () { try { return JSON.parse(sessionStorage.getItem(HIST_KEY)) || { cur: 0, max: 0 }; } catch (e) { return { cur: 0, max: 0 }; } })();
  function saveHist() { try { sessionStorage.setItem(HIST_KEY, JSON.stringify(hist)); } catch (e) {} }
  function stamp(i) { try { history.replaceState({ spIdx: i }, ''); } catch (e) {} }
  function syncHist() {
    var st = history.state;
    if (st && typeof st.spIdx === 'number') {
      hist.cur = st.spIdx;
      if (hist.cur > hist.max) hist.max = hist.cur;
    } else {
      hist.cur = hist.cur + 1;     // a new page: anything that was ahead is discarded
      hist.max = hist.cur;
      stamp(hist.cur);
    }
    saveHist(); paintHist();
  }
  function paintHist() {
    var b = document.getElementById('nav-back'), f = document.getElementById('nav-fwd');
    if (b) b.disabled = hist.cur <= 0;
    if (f) f.disabled = hist.cur >= hist.max;
  }
  (function initHist() {
    var st = history.state;
    if (st && typeof st.spIdx === 'number') { hist.cur = st.spIdx; if (hist.max < hist.cur) hist.max = hist.cur; }
    else { hist = { cur: 0, max: 0 }; stamp(0); }
    saveHist(); paintHist();
    var b = document.getElementById('nav-back'), f = document.getElementById('nav-fwd');
    if (b) b.addEventListener('click', function () { if (!b.disabled) history.back(); });
    if (f) f.addEventListener('click', function () { if (!f.disabled) history.forward(); });
  })();

  /* Alt+Left / Alt+Right (ignores typing in fields and other modifiers) */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if (e.altKey && !typing && !e.ctrlKey && !e.metaKey && !e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      if (e.key === 'ArrowLeft') history.back(); else history.forward();
    }
  });

  /* ===== Scroll restoration (only on back/forward, not on ordinary link clicks) ===== */
  var scrollMemo = {}, scrollKey = location.hash || '#/', fromHistory = false, scrollPending = false;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('scroll', function () {
    if (scrollPending) return;
    scrollPending = true;
    setTimeout(function () { scrollPending = false; scrollMemo[scrollKey] = window.scrollY; }, 120);
  }, { passive: true });
  window.addEventListener('popstate', function (e) { fromHistory = !!(e.state && typeof e.state.spIdx === 'number'); });

  /* ===== Menu: docked sidebar on desktop, drawer on phones/tablets ===== */
  function isDrawerMode() { return window.matchMedia('(max-width: 1099px)').matches; }
  function setMenuExpanded(v) { [menuBtn, tabMenu].forEach(function (b) { if (b) b.setAttribute('aria-expanded', v ? 'true' : 'false'); }); }
  function openDrawer() {
    if (!isDrawerMode()) return;
    document.body.classList.add('drawer-open');
    backdrop.hidden = false;
    setMenuExpanded(true);
    var target = sidenav.querySelector('.sidenav__close');
    setTimeout(function () { if (target) target.focus(); }, 60);
  }
  function closeDrawer() {
    if (!document.body.classList.contains('drawer-open')) return;
    document.body.classList.remove('drawer-open');
    backdrop.hidden = true;
    setMenuExpanded(false);
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { openDrawer(); });
  if (tabMenu) tabMenu.addEventListener('click', function () { if (document.body.classList.contains('drawer-open')) closeDrawer(); else openDrawer(); });
  document.getElementById('nav-close').addEventListener('click', function () { closeDrawer(); if (menuBtn) menuBtn.focus(); });
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) { closeDrawer(); if (menuBtn) menuBtn.focus(); } });
  sidenav.addEventListener('click', function (e) {
    var m = e.target.closest('[data-more]');
    if (!m) return;
    closeDrawer();
    if (m.getAttribute('data-more') === 'display' && window.openDisplayPanel) window.openDisplayPanel();
    if (m.getAttribute('data-more') === 'backup') { var bk = document.getElementById('backup'); if (bk) bk.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
  sidenav.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && a.getAttribute('href') === location.hash) closeDrawer(); });
  /* ---------- Sidebar button: three views on iPad and desktop ----------
     Wide screens (sidebar docked, 1100px and up): sidebar shown -> sidebar hidden -> full screen -> shown.
     Tablets (721-1099px, where the sidebar is a drawer): normal -> full screen -> normal.
     Full screen hides the top bar, sidebar, bottom tabs and chapter contents rail so only the page shows.
     A small floating button in the top-right corner (or Esc) brings everything back, out of the way of
     the page's own buttons. Full screen is never remembered across reloads: the app
     always opens with its navigation in place. */
  var viewRoot = document.documentElement;
  var collapseBtn = document.getElementById('collapse-btn');
  var wideNav = window.matchMedia('(min-width: 1100px)');
  var ICON_PANEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 5v14" stroke="currentColor" stroke-width="2"/></svg>';
  var ICON_EXPAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_SHRINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var focusExit = document.createElement('button');
  focusExit.type = 'button'; focusExit.className = 'focus-exit'; focusExit.id = 'focus-exit'; focusExit.hidden = true;
  focusExit.innerHTML = ICON_SHRINK;
  document.body.appendChild(focusExit);
  var collapsedBeforeFocus = false, focusIdle = null;
  function inFocus() { return viewRoot.classList.contains('focus-mode'); }
  function nextView() {
    if (inFocus()) return 'show';
    if (wideNav.matches && !viewRoot.classList.contains('nav-collapsed')) return 'hide';
    return 'focus';
  }
  function labelCollapse() {
    var n = nextView(), key = n === 'hide' ? 'sidebar.hide' : n === 'focus' ? 'sidebar.focus' : 'sidebar.show';
    collapseBtn.setAttribute('aria-label', t(key));
    collapseBtn.setAttribute('title', t(key));
    collapseBtn.setAttribute('aria-expanded', String(!viewRoot.classList.contains('nav-collapsed') && !inFocus()));
    collapseBtn.innerHTML = n === 'hide' ? ICON_PANEL : ICON_EXPAND;
    focusExit.setAttribute('aria-label', t('focus.exit'));
    focusExit.setAttribute('title', t('focus.exit') + ' (Esc)');
  }
  function topPx() { return parseFloat(viewRoot.style.getPropertyValue('--top')) || 0; }
  /* Keep the line you were reading in the same place while the bars come and go. */
  function keepPlace(change) {
    var main = document.getElementById('main') || document.body, el = null, before = 0, gap = 0;
    if (window.scrollY > 0) {
      var r = main.getBoundingClientRect(), y0 = topPx();
      el = document.elementFromPoint(Math.min(Math.max(r.left + r.width / 2, 1), window.innerWidth - 1), y0 + 12);
      if (el && el.closest('.topbar, .sidenav, .focus-exit, .tabbar')) el = null;
      if (el) { before = el.getBoundingClientRect().top; gap = before - y0; }
    }
    change();
    if (el && el.isConnected) {
      var diff = el.getBoundingClientRect().top - (topPx() + gap);
      if (Math.abs(diff) > 1) window.scrollTo({ top: window.scrollY + diff, behavior: 'instant' });
    }
  }
  var standaloneApp = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function enterBrowserFullscreen() {   // also hides the browser's own bars where the browser allows it
    if (standaloneApp || fsElement()) return;
    var go = viewRoot.requestFullscreen || viewRoot.webkitRequestFullscreen;
    if (!go) return;
    try { var p = go.call(viewRoot); if (p && p.catch) p.catch(function () {}); } catch (e) { /* not allowed here: in-app full screen still works */ }
  }
  function leaveBrowserFullscreen() {
    if (!fsElement()) return;
    var stop = document.exitFullscreen || document.webkitExitFullscreen;
    try { var p = stop.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) { /* already left */ }
  }
  function wakeExit() {
    if (!inFocus()) return;
    focusExit.classList.remove('is-idle');
    clearTimeout(focusIdle);
    focusIdle = setTimeout(function () { focusExit.classList.add('is-idle'); }, 2500);
  }
  function setNavView(v) {
    keepPlace(function () {
      if (v === 'focus') {
        if (document.body.classList.contains('drawer-open') && typeof closeDrawer === 'function') closeDrawer();
        collapsedBeforeFocus = viewRoot.classList.contains('nav-collapsed');
        viewRoot.classList.add('focus-mode', 'nav-collapsed');
        focusExit.hidden = false;
      } else {
        var collapsed = v === 'hidden' || (v === 'restore' && collapsedBeforeFocus);
        viewRoot.classList.remove('focus-mode');
        viewRoot.classList.toggle('nav-collapsed', collapsed);
        store.set('navCollapsed', collapsed);
        focusExit.hidden = true;
        focusExit.classList.remove('is-idle');
      }
      setTopVar();
    });
    if (v === 'focus') { enterBrowserFullscreen(); wakeExit(); } else leaveBrowserFullscreen();
    labelCollapse();
  }
  /* Leaving full screen: back to "sidebar shown" on wide screens (end of the cycle); elsewhere, as it was. */
  function exitFocus() { setNavView(wideNav.matches ? 'shown' : 'restore'); }
  collapseBtn.addEventListener('click', function () {
    var n = nextView();
    setNavView(n === 'hide' ? 'hidden' : n === 'focus' ? 'focus' : 'shown');
  });
  focusExit.addEventListener('click', function () { exitFocus(); collapseBtn.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !inFocus() || document.body.matches('.drawer-open, .presenting, .is-teaching') || document.querySelector('dialog[open]')) return;
    exitFocus(); collapseBtn.focus();
  });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (!fsElement() && inFocus()) exitFocus(); });   // browser's own Esc / X
  });
  ['mousemove', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, wakeExit, { passive: true }); });
  if (wideNav.addEventListener) wideNav.addEventListener('change', labelCollapse); else if (wideNav.addListener) wideNav.addListener(labelCollapse);
  labelCollapse();
  /* Keyboard: Ctrl/Cmd+\ presses the sidebar button (shown -> hidden -> full screen -> shown). */
  document.addEventListener('keydown', function (e) {
    if (e.key !== '\\' || !(e.ctrlKey || e.metaKey) || e.altKey) return;
    if (inFocus()) { e.preventDefault(); exitFocus(); }
    else if (collapseBtn.offsetParent !== null) { e.preventDefault(); collapseBtn.click(); }
  });

  /* APP_LINKS minus this app's own entry (matched on the repo slug at the end of the URL). Menu only: never tiles, search or tabs. */
  function otherApps() {
    if (!window.SHOW_OTHER_APPS) return [];   // off until she is ready to interlink the apps (data/app-meta.js)
    var me = String(META.repo || '').toLowerCase();
    return APP_LINKS.filter(function (a) {
      if (!a || !a.name || !/^https?:\/\//i.test(String(a.href || ''))) return false;
      var slug = String(a.href).replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop().toLowerCase();
      return !me || slug !== me;
    });
  }
  function currentKey() { var p = parts(); return p.length ? p[0] : 'home'; }
  function buildNav() {
    var cur = location.hash || '#/';
    if (cur === '#') cur = '#/';
    var groups = [], byName = {};
    NAV.forEach(function (n) {
      var g = n.group || 'Menu';
      if (!byName[g]) { byName[g] = { label: g, items: [] }; groups.push(byName[g]); }
      byName[g].items.push(n);
    });
    var html = groups.map(function (g) {
      return '<div class="nav-group"><div class="nav-label">' + esc(NAV_GROUPS[g.label] ? t(NAV_GROUPS[g.label]) : g.label) + '</div><ul>' + g.items.map(function (n) {
        var active = n.href === cur || (n.href !== '#/' && cur.indexOf(n.href + '/') === 0 && !NAV.some(function (o) { return o !== n && o.href.length > n.href.length && (cur === o.href || cur.indexOf(o.href + '/') === 0); }));
        return '<li><a class="nav-item' + (active ? ' is-active' : '') + '" href="' + esc(n.href) + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(n.icon) + '<span>' + esc(navLabel(n)) + '</span>' +
          (n.badge ? '<span class="badge" data-badge="' + esc(n.badge) + '" hidden></span>' : '') + '</a></li>';
      }).join('') + '</ul></div>';
    }).join('');
    var others = otherApps();
    if (others.length) {
      html += '<div class="nav-group"><div class="nav-label">' + esc(t('nav.otherApps')) + '</div><ul>' + others.map(function (a) {
        return '<li><a class="nav-item" href="' + esc(a.href) + '" target="_blank" rel="noopener">' + icon('external') + '<span>' + esc(a.name) + '</span><span class="sr-only"> ' + esc(t('nav.newTab')) + '</span></a></li>';
      }).join('') + '</ul></div>';
    }
    html += '<div class="nav-group nav-group--more"><ul>' +
      '<li><button type="button" class="nav-item" data-more="display"><span class="nav-item__aa" aria-hidden="true">A<small>A</small></span><span>' + esc(t('more.display')) + '</span></button></li>' +
      '<li><button type="button" class="nav-item" data-more="backup"><svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0l-4-4m4 4l4-4M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + esc(t('more.backup')) + '</span></button></li>' +
      '</ul></div>';
    document.getElementById('sidenav-body').innerHTML = html;
    var tabs = document.querySelectorAll('.tabbar [data-tab]');
    var key = currentKey();
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === key;
      if (tabs[i].tagName === 'A') { tabs[i].classList.toggle('is-active', on); if (on) tabs[i].setAttribute('aria-current', 'page'); else tabs[i].removeAttribute('aria-current'); }
    }
  }

  /* ===== What's new: unseen badge keyed on the version string ===== */
  function latestNewsVersion() { return CHANGELOG.length ? String(CHANGELOG[0].version) : ''; }
  function seenNewsVersion() {
    var s = store.get('seenNews', null);
    if (s == null) { s = latestNewsVersion(); store.set('seenNews', s); }   // brand-new visitors start up to date
    return s;
  }
  function unseenNews() {
    var seen = seenNewsVersion(), out = [];
    for (var i = 0; i < CHANGELOG.length; i++) {
      if (String(CHANGELOG[i].version) === seen) return out;
      out.push(CHANGELOG[i]);
    }
    return out;
  }
  function updateNavBadges() {
    var n = unseenNews().length;
    var els = document.querySelectorAll('[data-badge="news"]');
    for (var i = 0; i < els.length; i++) { els[i].textContent = n; els[i].hidden = !n; }
  }

  /* ===== Search ===== */
  var sugIndex = -1, sugTimer = null, searchKind = '';
  function terms(q) { return String(q).toLowerCase().replace(/[^\p{L}\p{N}\-\s.]/gu, ' ').split(/\s+/).filter(function (t) { return t.length > 0; }); }
  function runSearch(q) {
    var ts = terms(q);
    if (!ts.length) return [];
    var out = [];
    shellIndex().concat(window.HowTo ? HowTo.searchEntries().map(function (e) { e.kind = 'Guide'; return e; }) : [], SEARCH_INDEX).forEach(function (e) {
      var t = String(e.title || '').toLowerCase(), x = String(e.text || '').toLowerCase(), score = 0, ok = true;
      ts.forEach(function (w) {
        var iT = t.indexOf(w), iX = x.indexOf(w);
        if (iT < 0 && iX < 0) { ok = false; return; }
        if (iT >= 0) score += iT === 0 ? 6 : 4;
        if (iX >= 0) score += 1;
      });
      if (ok) out.push({ e: e, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.map(function (r) { return r.e; });
  }
  function highlight(text, ts) {
    text = String(text == null ? '' : text);
    if (!ts.length) return esc(text);
    var re = new RegExp('(' + ts.map(escRe).join('|') + ')', 'gi');
    return text.split(re).map(function (seg, i) { return i % 2 ? '<mark>' + esc(seg) + '</mark>' : esc(seg); }).join('');
  }
  function snippet(text, ts, len) {
    text = String(text || '');
    if (text.length <= len) return text;
    var low = text.toLowerCase(), at = -1;
    for (var i = 0; i < ts.length && at < 0; i++) at = low.indexOf(ts[i]);
    var start = Math.max(0, (at < 0 ? 0 : at) - 40);
    return (start > 0 ? '…' : '') + text.slice(start, start + len) + (start + len < text.length ? '…' : '');
  }
  function openSuggest(q) {
    q = String(q || '').trim();
    if (!q) { closeSuggest(); return; }
    var ts = terms(q), res = runSearch(q), shown = res.slice(0, 6);
    sugIndex = -1;
    qInput.removeAttribute('aria-activedescendant');
    if (!shown.length) {
      suggestBox.innerHTML = '<div class="suggest__empty">' + esc(tf('search.noMatches', { q: q })) + '</div>';
    } else {
      suggestBox.innerHTML = shown.map(function (e, i) {
        return '<a class="suggest__item" role="option" id="sug-' + i + '" href="' + esc(e.href) + '" aria-selected="false"><span class="suggest__meta"><span class="kind">' + esc(e.kind || '') + '</span><span>' + highlight(e.title, ts) + '</span></span><span class="suggest__text">' + highlight(snippet(e.text, ts, 140), ts) + '</span></a>';
      }).join('') + '<a class="suggest__item suggest__all" role="option" id="sug-all" href="#/search/' + encodeURIComponent(q) + '" aria-selected="false">' + esc(tf(res.length === 1 ? 'search.seeAll1' : 'search.seeAllN', { n: res.length })) + '</a>';
    }
    suggestBox.hidden = false;
    qInput.setAttribute('aria-expanded', 'true');
  }
  function closeSuggest() {
    if (!suggestBox) return;
    suggestBox.hidden = true; sugIndex = -1;
    qInput.setAttribute('aria-expanded', 'false');
    qInput.removeAttribute('aria-activedescendant');
  }
  function moveSug(d) {
    var items = suggestBox.querySelectorAll('.suggest__item');
    if (!items.length) return;
    sugIndex = (sugIndex + d + items.length) % items.length;
    items.forEach(function (it, i) { it.setAttribute('aria-selected', String(i === sugIndex)); });
    qInput.setAttribute('aria-activedescendant', items[sugIndex].id);
    items[sugIndex].scrollIntoView({ block: 'nearest' });
  }
  qInput.addEventListener('input', function () {
    clearTimeout(sugTimer);
    sugTimer = setTimeout(function () { openSuggest(qInput.value); }, 110);
  });
  qInput.addEventListener('focus', function () { if (qInput.value.trim()) openSuggest(qInput.value); });
  qInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (suggestBox.hidden) openSuggest(qInput.value); moveSug(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSug(-1); }
    else if (e.key === 'Escape') { closeSuggest(); qInput.blur(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      var items = suggestBox.querySelectorAll('.suggest__item');
      var target = sugIndex > -1 && items[sugIndex] ? items[sugIndex].getAttribute('href') : (qInput.value.trim() ? '#/search/' + encodeURIComponent(qInput.value.trim()) : null);
      closeSuggest();
      if (target) { if (location.hash === target) route(); else location.hash = target; qInput.blur(); }
    }
  });
  suggestBox.addEventListener('mousedown', function (e) { e.preventDefault(); });
  /* Phones: the search field lives behind the top bar's search icon and opens full screen */
  function isPhone() { return window.matchMedia('(max-width: 720px)').matches; }
  function openSearch() { document.body.classList.add('search-open'); qInput.focus(); if (qInput.value.trim()) openSuggest(qInput.value); }
  function closeSearch() { document.body.classList.remove('search-open'); closeSuggest(); }
  window.openSearch = function () { if (inFocus()) exitFocus(); if (isPhone()) openSearch(); else { qInput.focus(); qInput.select(); } };
  var searchBtn = document.getElementById('search-btn'), searchCancel = document.getElementById('search-cancel');
  if (searchBtn) searchBtn.addEventListener('click', function () { openSearch(); });
  if (searchCancel) searchCancel.addEventListener('click', function () { qInput.value = ''; closeSearch(); if (searchBtn) searchBtn.focus(); });
  qInput.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('search-open')) closeSearch(); });
  window.addEventListener('hashchange', function () { if (document.body.classList.contains('search-open')) closeSearch(); });
  qInput.addEventListener('blur', function () { setTimeout(closeSuggest, 120); });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !(e.target.matches && e.target.matches('input, textarea, select'))) { e.preventDefault(); window.openSearch(); qInput.select(); }
  });

  /* ===== Views ===== */
  var VIEWS = {};
  VIEWS['how-to-use'] = function (id) { return HowTo.page(id); };   // js/tour.js + data/howto.js
  var AFTER = {};      // optional: AFTER.myScreen = function (arg) { ...wire events after render... }
  var TITLES = { home: '' };   // key -> page title (the shell's own titles come from SHELL_TITLES)
  var SHELL_TITLES = { 'whats-new': 'nav.whatsNew', about: 'nav.about', search: 'search.title' };

  /* Home: eyebrow + headline, search field, optional Resume card, hub tiles, one What's-new line.
     Resume: define window.RESUME = function () { return { href, title, meta } or null; } in your screens section
     (e.g. the last unfinished draft or chapter). Tile status line: give a NAV entry meta: 'text' or meta: function () { return 'text'; }.
     A NAV entry with soon: true renders as a dashed "coming" tile. */
  function crumb(href, label) { return '<p class="crumb"><a href="' + href + '">' + icon('back', 'crumb__ico') + esc(label) + '</a></p>'; }
  VIEWS.home = function () {
    var tiles = NAV.filter(function (n) { return n.tile !== false && n.href !== '#/'; });
    var latest = CHANGELOG[0], unseen = unseenNews().length;
    var resume = typeof window.RESUME === 'function' ? window.RESUME() : null;
    function meta(n) { var m = typeof n.meta === 'function' ? n.meta() : n.meta; return m ? '<span class="hub__m">' + esc(m) + '</span>' : ''; }
    return '<div class="wrap home2">' +
      '<div class="home2__head"><p class="home2__eyebrow">' + esc(META.tagline || '') + '</p><h1 class="home2__h">Small blocks. Big recall.</h1></div>' +
      '<button type="button" class="home2__search" data-open-search><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>' + esc(t('search.placeholder')) + '</span></button>' +
      (resume ? '<a class="resume" href="' + esc(resume.href) + '"><span class="resume__ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="resume__body"><span class="resume__k">' + esc(t('home.resume')) + '</span><span class="resume__t">' + esc(resume.title) + '</span>' + (resume.meta ? '<span class="resume__m">' + esc(resume.meta) + '</span>' : '') + '</span>' + icon('chevron', 'resume__go') + '</a>' : '') +
      (tiles.length
        ? '<div class="hubs">' + tiles.map(function (n) {
            return '<a class="hub' + (n.soon ? ' hub--soon' : '') + '" href="' + esc(n.href) + '">' + icon(n.soon ? 'clock' : n.icon, 'hub__ico') + '<span class="hub__t">' + esc(navLabel(n)) + '</span>' + meta(n) + '</a>';
          }).join('') + '</div>'
        : '<div class="empty"><h2>' + esc(t('home.emptyTitle')) + '</h2><p>' + esc(t('home.emptyText')) + '</p></div>') +
      (latest ? '<a class="home2__news" href="#/whats-new">' + (unseen ? '<span class="home2__dot" aria-hidden="true"></span>' : '') + '<span>' + esc(tf('home.newIn', { version: latest.version, title: latest.title })) + '</span><span class="home2__see">' + esc(t('home.see')) + '</span></a>' : '') +
    '</div>';
  };
  AFTER.home = function () {
    var b = document.querySelector('[data-open-search]');
    if (b) b.addEventListener('click', function () { if (window.openSearch) window.openSearch(); });
  };

  VIEWS['whats-new'] = function () {
    var unseen = {};
    unseenNews().forEach(function (e) { unseen[String(e.version)] = true; });
    var html = '<div class="wrap page news"><header class="page__head"><h1>' + esc(t('nav.whatsNew')) + '</h1><p>' + esc(t('news.intro1')) + '<span class="news__new">' + esc(t('news.new')) + '</span>' + esc(t('news.intro2')) + '</p></header>' +
      CHANGELOG.map(function (e) {
        var isNew = !!unseen[String(e.version)];
        return '<article class="news__entry' + (isNew ? ' is-new' : '') + '"><div class="news__date"><time datetime="' + esc(e.date) + '">' + esc(fmtDate(e.date)) + '</time><span class="news__ver">' + esc(tf('news.version', { v: e.version })) + '</span>' + (isNew ? '<span class="news__new">' + esc(t('news.new')) + '</span>' : '') + '</div>' +
          '<div class="news__body"><h2>' + esc(e.title) + '</h2>' + (e.summary ? '<p>' + esc(e.summary) + '</p>' : '') + '<ul>' +
          (e.items || []).map(function (it) {
            var ty = String(it.type || 'feature'), tyLabel = t('news.type.' + ty);
            if (tyLabel === 'news.type.' + ty) tyLabel = ty.charAt(0).toUpperCase() + ty.slice(1);
            return '<li><span class="news__type news__type--' + esc(ty) + '">' + esc(tyLabel) + '</span><span class="news__text">' + esc(it.text) + (it.href ? ' <a href="' + esc(it.href) + '">' + esc(t('news.open')) + '</a>' : '') + '</span></li>';
          }).join('') + '</ul></div></article>';
      }).join('') +
      '<p class="news__note">' + esc(t('news.note')) + '<a href="mailto:isaymotion@gmail.com">isaymotion@gmail.com</a>.</p></div>';
    store.set('seenNews', latestNewsVersion());   // opening the page marks everything as seen
    return html;
  };

  function segGroup(name, label, opts, cur) {   // opts: [[value, label], ...]; radios inside the shared .seg control
    return '<fieldset class="setting"><legend>' + esc(label) + '</legend><div class="seg">' + opts.map(function (o) {
      return '<label><input type="radio" name="' + esc(name) + '" value="' + esc(o[0]) + '"' + (cur === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  VIEWS.about = function () {
    var sizes = TEXT_SIZES.map(function (z) { return [z[0], t(z[1])]; });
    return '<div class="wrap page"><header class="page__head"><h1>' + esc(t('nav.about')) + '</h1><p>' + esc(META.tagline || '') + '</p></header>' +
      '<div class="prose"><p><strong>' + esc(APP_NAME) + '</strong> · ' + esc(t('about.version')) + ' ' + esc(META.version || '') + '</p><p>' + esc(ATTRIBUTION) + '</p></div>' +
      '<h2>' + esc(t('about.settings')) + '</h2><div class="card">' +
        segGroup('lang', t('about.language'), [['en', t('about.langEn')], ['tl', t('about.langTl')]], lang) +
        segGroup('theme', t('theme.title'), [['auto', t('theme.auto')], ['light', t('theme.light')], ['dark', t('theme.dark')]], getTheme()) +
        segGroup('aboutTextSize', t('textsize.title'), sizes, String(store.get('textSize', '100'))) +
        (window.Skins ? Skins.pickerHTML(t('skin.title')) : '') +
      '</div>' +
      '<h2>' + esc(t('about.tips')) + '</h2><div class="card"><ul class="prose" style="margin:0;padding-left:1.2em">' +
        [1, 2, 3, 4, 5].map(function (i) { return '<li>' + rich(t('about.tip' + i)) + '</li>'; }).join('') +
      '</ul></div></div>';
  };

  VIEWS.search = function (q) {
    q = String(q || '');
    var ts = terms(q), res = runSearch(q);
    var kinds = [];
    res.forEach(function (e) { var k = e.kind || ''; if (k && kinds.indexOf(k) < 0) kinds.push(k); });
    if (searchKind && kinds.indexOf(searchKind) < 0) searchKind = '';
    var shown = searchKind ? res.filter(function (e) { return e.kind === searchKind; }) : res;
    return '<div class="wrap page search-page"><header class="page__head"><h1>' + esc(t('search.title')) + '</h1><p>' +
        esc(q ? tf(shown.length === 1 ? 'search.count1' : 'search.countN', { n: shown.length, q: q }) : t('search.prompt')) + '</p></header>' +
      (kinds.length > 1 ? '<div class="filters" role="group" aria-label="' + esc(t('search.filterBy')) + '"><button type="button" class="filter" data-kind="" aria-pressed="' + (!searchKind) + '">' + esc(t('search.all')) + '</button>' +
        kinds.map(function (k) { return '<button type="button" class="filter" data-kind="' + esc(k) + '" aria-pressed="' + (searchKind === k) + '">' + esc(k) + '</button>'; }).join('') + '</div>' : '') +
      (shown.length
        ? '<div class="results">' + shown.map(function (e) {
            return '<div class="result"><a href="' + esc(e.href) + '"><span class="result__meta"><span class="kind">' + esc(e.kind || '') + '</span></span><span class="result__title">' + highlight(e.title, ts) + '</span><span class="result__text">' + highlight(snippet(e.text, ts, 220), ts) + '</span></a></div>';
          }).join('') + '</div>'
        : (q ? '<div class="empty"><h2>' + esc(t('search.noneTitle')) + '</h2><p>' + esc(t('search.noneText')) + '</p></div>' : ''))
      + '</div>';
  };
  AFTER.search = function (q) { if (qInput && document.activeElement !== qInput) qInput.value = q || ''; };

  function missingView() {
    return '<div class="wrap page"><div class="empty"><h2>' + esc(t('notfound.title')) + '</h2><p>' + esc(t('notfound.text')) + '</p><p><a class="btn btn--solid" href="#/">' + esc(t('notfound.home')) + '</a></p></div></div>';
  }

  /* ===== APP VIEWS: Psychiatry Mnemonic Reviewer =====
     Data: window.MNEMONICS (data/mnemonics.js). Each entry keeps the source fields (entry, heading, expansion,
     category, sourcePage, auditStatus) and has a `card` that says how flashcards and the quiz show it:
       card.mode 'recall' = front is the topic, recall the mnemonic (back);
       card.mode 'expand' = front is the mnemonic, recall what it stands for (points).
     card.skip keeps section headings and duplicates out of decks (they stay in Browse).
     Learner data (all under PREFIX, so the backup panel covers it): reviews, hearts, quiz, session, quizSession. */
  var MN = window.MNEMONICS || [];
  var SOURCES = window.MNEMONIC_SOURCES || {};
  var SRC_KEYS = Object.keys(SOURCES).map(Number).sort(function (a, b) { return a - b; });
  var BY_ID = {};
  MN.forEach(function (m) { BY_ID[m.id] = m; });
  var DECK = MN.filter(function (m) { return !(m.card && m.card.skip); });
  var PD_SET = 6, DSM_SET = 7, KAD_SET = 8;

  var reviews = store.get('reviews', {}) || {};
  var hearts = store.get('hearts', []) || [];
  var quizStats = store.get('quiz', null) || { attempts: 0, best: 0, lastScore: null, lastTotal: 0, missed: [] };
  function saveReviews() { store.set('reviews', reviews); }
  function saveHearts() { store.set('hearts', hearts); }
  function saveQuiz() { store.set('quiz', quizStats); }
  function isHearted(id) { return hearts.indexOf(Number(id)) >= 0; }
  function toggleHeart(id) {
    id = Number(id);
    var i = hearts.indexOf(id);
    if (i >= 0) hearts.splice(i, 1); else hearts.push(id);
    saveHearts();
    return i < 0;
  }

  /* Spaced repetition: same intervals as before the redesign (so saved ratings keep their meaning).
     Hard = 1 day, Medium = 2x previous (min 3), Easy = 3x previous (min 7). */
  function dayStart(d) { var x = d ? new Date(d) : new Date(); x.setHours(0, 0, 0, 0); return x; }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function isDue(id) { var r = reviews[id]; return !r || !r.nextReview || new Date(r.nextReview) <= dayStart(); }
  function statusOf(id) {
    var r = reviews[id];
    if (!r) return 'New';
    if (new Date(r.nextReview) <= dayStart()) return 'Due';
    if (r.rating === 'hard') return 'Learning';
    return r.interval >= 21 ? 'Mastered' : 'Learning';
  }
  function rate(id, rating) {
    var old = reviews[id], interval;
    if (rating === 'hard') interval = 1;
    else if (rating === 'medium') interval = Math.max(3, ((old && old.interval) || 3) * 2);
    else interval = Math.max(7, ((old && old.interval) || 7) * 3);
    var now = new Date();
    reviews[id] = { rating: rating, interval: interval, lastReviewed: now.toISOString(), nextReview: addDays(now, interval).toISOString(), reviewCount: ((old && old.reviewCount) || 0) + 1 };
    saveReviews();
  }
  function counts(list) {
    list = list || DECK;
    var c = { total: list.length, due: 0, fresh: 0, hard: 0, mastered: 0, reviewed: 0, hearted: 0 };
    list.forEach(function (m) {
      var r = reviews[m.id];
      if (!r) c.fresh++; else c.reviewed++;
      if (r && isDue(m.id)) c.due++;
      if (r && r.rating === 'hard') c.hard++;
      if (statusOf(m.id) === 'Mastered') c.mastered++;
      if (isHearted(m.id)) c.hearted++;
    });
    return c;
  }
  function streak() {
    var days = {};
    Object.keys(reviews).forEach(function (k) { var r = reviews[k]; if (r && r.lastReviewed) days[dayStart(r.lastReviewed).toDateString()] = true; });
    var d = dayStart(), n = 0;
    if (!days[d.toDateString()]) d = addDays(d, -1);
    while (days[d.toDateString()]) { n++; d = addDays(d, -1); }
    return n;
  }

  /* ----- card text helpers ----- */
  function srcLabel(n) { var s = SOURCES[n]; return s ? s.label : 'Page ' + n; }
  function srcTitle(n) { var s = SOURCES[n]; return s ? s.title : ''; }
  function topicOf(m) { var c = m.card; return c.mode === 'expand' ? (c.clue || m.category) : c.front; }
  function mnemOf(m) { var c = m.card; return c.mode === 'expand' ? c.front : (c.back || (c.points[0] || '')); }
  function summaryOf(m) {   // one line for lists
    var c = m.card;
    if (c.letters) return (c.mode === 'recall' ? c.back + ' · ' : '') + c.letters.map(function (l) { return l[1]; }).join(' · ');
    if (c.mode === 'expand') return c.points.map(function (p) { return p.replace(/^\S{1,4} — /, ''); }).join(' · ');
    return [c.back].concat(c.points).filter(Boolean).join(' · ');
  }
  function pointHTML(p) {
    var mm = /^(\S{1,4}) — (.+)$/.exec(p);   // "S — Sleep" -> letter chip + text
    if (mm && mm[1].length <= 4 && !/\d{2}/.test(mm[1]) && mm[1] !== 'Dan' && mm[1] !== 'Bro') return '<li class="pt"><span class="pt__k">' + esc(mm[1]) + '</span><span>' + esc(mm[2]) + '</span></li>';
    var nn = /^(Dan|Bro|EGADS|MISERA|STUDENTS|Fear C's) — (.+)$/.exec(p);
    if (nn) return '<li class="pt"><span class="pt__k pt__k--w">' + esc(nn[1]) + '</span><span>' + esc(nn[2]) + '</span></li>';
    return '<li class="pt pt--plain"><span>' + esc(p) + '</span></li>';
  }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function lettersHTML(c, compact) {
    return '<ul class="pts pts--rich' + (!compact && c.letters.length > 6 ? ' pts--cols' : '') + '">' + c.letters.map(function (l) {
      return '<li class="pt"><span class="pt__k' + (l[0].length > 2 ? ' pt__k--w' : '') + '">' + esc(l[0]) + '</span><span><b>' + esc(l[1]) + '</b>' + (l[2] ? '<span class="pt__d">' + esc(l[2]) + '</span>' : '') + '</span></li>';
    }).join('') + '</ul>';
  }
  function answerHTML(m, compact) {
    var c = m.card;
    if (c.letters) return (c.back ? '<p class="mn-a">' + esc(c.back) + '</p>' : '') +
      (c.rule ? '<p class="mn-rule">' + esc(c.rule) + '</p>' : '') + lettersHTML(c, compact) +
      (c.caveat ? '<p class="mn-note mn-note--dsm">' + md(c.caveat) + '</p>' : '') +
      (!compact ? '<p class="mn-src">' + (c.src ? 'Source: ' + esc(c.src) : 'Written for the DSM-5-TR Study app') + '</p>' : '');
    return (c.back ? '<p class="mn-a">' + esc(c.back) + '</p>' : '') +
      (c.points.length ? '<ul class="pts' + (c.points.length > 6 ? ' pts--cols' : '') + '">' + c.points.map(pointHTML).join('') + '</ul>' : '') +
      (c.note ? '<p class="mn-note">' + esc(c.note) + '</p>' : '') +
      (c.here && !compact ? '<p class="mn-here__h">Spelled out in this app</p><p class="mn-here">' + c.here.map(function (id) { var x = BY_ID[id]; return x ? '<a class="filter" href="#/m/' + id + '">' + esc(mnemOf(x)) + '</a>' : ''; }).join('') + '</p>' : '') +
      (c.src && !compact ? '<p class="mn-src">Source: ' + esc(c.src) + '</p>' : '');
  }
  function askLine(m) { return m.card.mode === 'expand' ? 'What does it stand for?' : (m.card.back ? 'What is the mnemonic?' : 'What do you remember about it?'); }
  function heartBtn(id) {
    var on = isHearted(id);
    return '<button type="button" class="heart' + (on ? ' is-on' : '') + '" data-heart="' + id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove from your Hearted deck' : 'Add to your Hearted deck') + '" title="' + (on ? 'Remove from Hearted' : 'Add to Hearted') + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>';
  }
  function statusPill(id) { var s = statusOf(id); return '<span class="st st--' + s.toLowerCase() + '">' + s + '</span>'; }
  function setPill(n) { return '<span class="set set--' + n + '">' + esc(srcLabel(n)) + '</span>'; }
  function toast(msg) {
    var tEl = document.getElementById('mp-toast');
    if (!tEl) { tEl = document.createElement('div'); tEl.id = 'mp-toast'; tEl.className = 'toast'; tEl.setAttribute('role', 'status'); tEl.setAttribute('aria-live', 'polite'); document.body.appendChild(tEl); }
    tEl.textContent = msg; tEl.classList.add('is-on');
    clearTimeout(toast._t); toast._t = setTimeout(function () { tEl.classList.remove('is-on'); }, 2600);
  }
  function rerender() { route({ keepScroll: true }); }

  /* ----- NAV, tiles, search ----- */
  ICONS.cards = '<rect x="3" y="6" width="14" height="14" rx="2.5"/><path d="M7 3h11.5A2.5 2.5 0 0 1 21 5.5V17"/>';
  ICONS.quiz = '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4M12 17h.01"/>';
  ICONS.browse = '<path d="M4 5h6v14H4zM14 5h6v14h-6zM4 9h6M14 9h6"/>';
  ICONS.chart = '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>';
  ICONS.print = '<path d="M7 9V3h10v6M7 17H4v-7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7h-3M7 14h10v7H7z"/>';
  ICONS.heart = '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>';
  ICONS.dsm = '<path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h8M8 18h5"/>';
  ICONS.mask = '<path d="M4 5c3 1.5 13 1.5 16 0v6a8 8 0 0 1-16 0z"/><path d="M8.5 10.5h2M13.5 10.5h2M9 15c1.8 1.2 4.2 1.2 6 0"/>';
  NAV.splice(1, 0,
    { label: 'Flashcards', href: '#/cards', icon: 'cards', group: 'Study', meta: function () { var c = counts(); return c.due + ' due · ' + c.fresh + ' new'; } },
    { label: 'Quiz', href: '#/quiz', icon: 'quiz', group: 'Study', meta: function () { return quizStats.attempts ? 'Best ' + (quizStats.best || 0) + '% · ' + (quizStats.missed || []).length + ' to retry' : '10 quick questions'; } },
    { label: 'Browse', href: '#/browse', icon: 'browse', group: 'Study', meta: function () { return MN.length + ' entries · ' + SRC_KEYS.length + ' sets'; } },
    { label: 'Personality disorders', href: '#/browse/' + PD_SET, icon: 'mask', group: 'Study', meta: function () { var n = MN.filter(function (m) { return m.sourcePage === PD_SET; }).length; return n + ' DSM criteria mnemonics'; } },
    { label: 'DSM-5-TR criteria', href: '#/browse/' + DSM_SET, icon: 'dsm', group: 'Study', meta: function () { var n = MN.filter(function (m) { return m.sourcePage === DSM_SET; }).length; return n + ' mnemonics from the DSM-5-TR app'; } },
    { label: 'Progress', href: '#/progress', icon: 'chart', group: 'Study', meta: function () { var c = counts(); return Math.round(c.reviewed / Math.max(1, c.total) * 100) + '% reviewed · ' + c.hearted + ' hearted'; } },
    { label: 'Study sheets', href: '#/sheets', icon: 'print', group: 'Educator', meta: 'Print two-column sheets' }
  );
  NAV_GROUPS.Study = 'Study'; NAV_GROUPS.Educator = 'Educator';
  TITLES.cards = 'Flashcards'; TITLES.quiz = 'Quiz'; TITLES.browse = 'Browse'; TITLES.m = 'Mnemonic'; TITLES.progress = 'Progress'; TITLES.sheets = 'Study sheets';
  MN.forEach(function (m) {
    var c = m.card;
    SEARCH_INDEX.push({
      title: c.mode === 'expand' ? c.front + ' — ' + (c.clue || m.category) : c.front + (c.back ? ' — ' + c.back : ''),
      text: [summaryOf(m), m.entry, m.heading, m.expansion, m.category].join(' · '),
      href: '#/m/' + m.id,
      kind: (SOURCES[m.sourcePage] || {}).short || srcLabel(m.sourcePage)
    });
  });

  /* Home: Continue card */
  window.RESUME = function () {
    var s = store.get('session', null);
    if (s && s.ids && s.idx < s.ids.length) return { href: '#/cards/session', title: 'Continue ' + deckName(s.mode).toLowerCase(), meta: 'Card ' + (s.idx + 1) + ' of ' + s.ids.length };
    var c = counts();
    if (c.due) return { href: '#/cards/start/due', title: 'Review ' + c.due + ' due card' + (c.due === 1 ? '' : 's'), meta: 'Spaced repetition · ' + c.hearted + ' hearted' };
    if (c.fresh) return { href: '#/cards/start/new', title: 'Study new cards', meta: c.fresh + ' you have not seen yet' };
    return null;
  };

  /* ----- Flashcards ----- */
  var DECKS = [
    ['due', 'Due today', 'Cards whose review date has come, oldest first.'],
    ['new', 'New cards', 'Cards you have never rated.'],
    ['hard', 'Hard cards', 'Cards you last rated Hard.'],
    ['random', 'Random', 'A shuffled mix of every card.'],
    ['hearted', 'Hearted', 'Your own deck: tap ♥ on any card.'],
    ['hearted-due', 'Hearted + due', 'Hearted cards that are due.'],
    ['hearted-hard', 'Hearted + hard', 'Hearted cards you rated Hard.']
  ];
  function deckName(mode) { for (var i = 0; i < DECKS.length; i++) if (DECKS[i][0] === mode) return DECKS[i][1]; return mode === 'set' ? 'Set' : 'Cards'; }
  var cardSets = store.get('cardSets', null);   // null = all sets
  function inSets(m) { return !cardSets || cardSets.indexOf(m.sourcePage) >= 0; }
  function buildDeck(mode, set) {
    var pool = DECK.filter(function (m) { return set ? m.sourcePage === Number(set) : inSets(m); });
    var f = {
      due: function (m) { return isDue(m.id) && !!reviews[m.id]; },
      'new': function (m) { return !reviews[m.id]; },
      hard: function (m) { return reviews[m.id] && reviews[m.id].rating === 'hard'; },
      hearted: function (m) { return isHearted(m.id); },
      'hearted-due': function (m) { return isHearted(m.id) && isDue(m.id); },
      'hearted-hard': function (m) { return isHearted(m.id) && reviews[m.id] && reviews[m.id].rating === 'hard'; }
    }[mode];
    if (f) pool = pool.filter(f);
    if (mode === 'due') {
      pool.sort(function (a, b) { return new Date(reviews[a.id].nextReview) - new Date(reviews[b.id].nextReview); });
      // nothing rated yet: "due" falls back to new cards in source order
    } else if (mode === 'set') {
      // keep source order
    } else pool = shuffle(pool);
    return pool.map(function (m) { return m.id; });
  }
  var flipped = false;
  VIEWS.cards = function (a, b) {
    if (a === 'start') {
      var mode = b || 'due', set = mode === 'set' ? arguments[2] : null;
      var ids = buildDeck(mode, set);
      if (mode === 'due' && !ids.length) { ids = buildDeck('new'); if (ids.length) mode = 'new'; }
      if (ids.length) {
        store.set('session', { mode: mode, ids: ids, idx: 0, set: set || null, done: 0 });
        flipped = false;
        setTimeout(function () { location.replace('#/cards/session'); }, 0);
        return '<div class="wrap page"></div>';
      }
      setTimeout(function () { toast(mode.indexOf('hearted') === 0 ? 'No hearted cards for this deck yet. Tap ♥ on a card to add it.' : mode === 'hard' ? 'No Hard cards yet.' : 'Nothing here right now.'); }, 50);
      return cardsHome();
    }
    if (a === 'session') return cardSession();
    return cardsHome();
  };
  function cardsHome() {
    var c = counts(DECK.filter(inSets));
    var n = { due: c.due, 'new': c.fresh, hard: c.hard, random: c.total, hearted: c.hearted };
    var hc = counts(DECK.filter(function (m) { return inSets(m) && isHearted(m.id); }));
    n['hearted-due'] = DECK.filter(function (m) { return inSets(m) && isHearted(m.id) && isDue(m.id); }).length; n['hearted-hard'] = hc.hard;
    var s = store.get('session', null);
    return '<div class="wrap page">' +
      '<header class="page__head"><h1>Flashcards</h1><p>See the front, say the answer out loud, then flip and rate how well you knew it. Hard cards come back tomorrow; easy ones wait longer.</p></header>' +
      (s && s.ids && s.idx < s.ids.length ? '<a class="resume" href="#/cards/session"><span class="resume__ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="resume__body"><span class="resume__k">Continue</span><span class="resume__t">' + esc(deckName(s.mode)) + '</span><span class="resume__m">Card ' + (s.idx + 1) + ' of ' + s.ids.length + '</span></span>' + icon('chevron', 'resume__go') + '</a>' : '') +
      '<h2 class="sec-h">Sets in your decks</h2>' + setFilter('cardset', cardSets) +
      '<h2 class="sec-h">Choose a deck</h2><div class="decks">' + DECKS.map(function (d) {
        return '<a class="deck' + (d[0].indexOf('hearted') === 0 ? ' deck--heart' : '') + (n[d[0]] ? '' : ' is-empty') + '" href="#/cards/start/' + d[0] + '"><span class="deck__n">' + (n[d[0]] || 0) + '</span><span class="deck__t">' + esc(d[1]) + '</span><span class="deck__m">' + esc(d[2]) + '</span></a>';
      }).join('') + '</div>' +
      '<h2 class="sec-h">Study one set in order</h2><div class="rows">' + SRC_KEYS.map(function (k) {
        var cnt = DECK.filter(function (m) { return m.sourcePage === k; }).length;
        return '<a class="row" href="#/cards/start/set/' + k + '"><span class="row__num">' + (k === PD_SET ? 'PD' : k === DSM_SET ? 'DSM' : k) + '</span><span><h3>' + esc(srcTitle(k)) + '</h3><p>' + cnt + ' cards · ' + esc(srcLabel(k)) + '</p></span>' + icon('chevron', 'row__go') + '</a>';
      }).join('') + '</div>' +
      '<p class="kbd-help">Keyboard: <kbd>Space</kbd> flip · <kbd>1</kbd> Hard · <kbd>2</kbd> Medium · <kbd>3</kbd> Easy · <kbd>H</kbd> heart · <kbd>←</kbd> <kbd>→</kbd> previous / next</p>' +
    '</div>';
  }
  function setFilter(name, sel) {
    return '<div class="filters" role="group" aria-label="Sets">' +
      '<button type="button" class="filter" data-' + name + '="all" aria-pressed="' + (!sel) + '">All sets</button>' +
      SRC_KEYS.map(function (k) {
        var on = !sel || sel.indexOf(k) >= 0;
        return '<button type="button" class="filter" data-' + name + '="' + k + '" aria-pressed="' + (!!sel && on) + '" title="' + esc(srcTitle(k)) + '">' + esc(k === PD_SET ? 'Personality disorders' : srcLabel(k) === SOURCES[k].short ? srcLabel(k) : srcLabel(k) + ' · ' + SOURCES[k].short) + '</button>';
      }).join('') + '</div>';
  }
  function toggleSet(sel, v) {
    if (v === 'all') return null;
    v = Number(v);
    var cur = sel ? sel.slice() : [];
    var i = cur.indexOf(v);
    if (i >= 0) cur.splice(i, 1); else cur.push(v);
    return cur.length && cur.length < SRC_KEYS.length ? cur : null;
  }
  function cardSession() {
    var s = store.get('session', null);
    if (!s || !s.ids || !s.ids.length) return cardsHome();
    if (s.idx >= s.ids.length) return sessionDone(s);
    var m = BY_ID[s.ids[s.idx]];
    if (!m) { s.idx++; store.set('session', s); return cardSession(); }
    var c = m.card, total = s.ids.length, pos = s.idx + 1;
    return '<div class="wrap page play">' + crumb('#/cards', 'Flashcards') +
      '<div class="play__bar"><span class="play__deck">' + esc(deckName(s.mode)) + (s.set ? ' · ' + esc(srcTitle(s.set)) : '') + '</span><span class="play__pos">' + pos + ' / ' + total + '</span></div>' +
      '<div class="meter__bar play__meter"><span style="width:' + Math.round(s.idx / total * 100) + '%"></span></div>' +
      '<article class="fc' + (flipped ? ' is-flipped' : '') + '" id="fc" aria-live="polite">' +
        '<div class="fc__top">' + setPill(m.sourcePage) + (c.clue !== m.category ? '<span class="fc__cat">' + esc(m.category) + '</span>' : '') + statusPill(m.id) + heartBtn(m.id) + '</div>' +
        '<div class="fc__front">' +
          (c.clue ? '<p class="fc__clue">' + esc(c.clue) + '</p>' : '') +
          '<p class="fc__q' + (c.front.length > 60 ? ' fc__q--long' : '') + '">' + esc(c.front) + '</p>' +
          '<p class="fc__ask">' + esc(askLine(m)) + '</p>' +
        '</div>' +
        (flipped ? '<div class="fc__back"><p class="fc__k">Answer</p>' + answerHTML(m) + '<p class="fc__src"><a href="#/m/' + m.id + '">As printed in the source</a></p></div>'
                 : '<button type="button" class="btn btn--solid fc__flip" data-flip>Show answer</button>') +
      '</article>' +
      '<div class="play__nav">' +
        '<button type="button" class="btn" data-step="-1"' + (s.idx === 0 ? ' disabled' : '') + '>' + icon('back', 'btn__ico') + '<span>Back</span></button>' +
        (flipped ? '<div class="rate" role="group" aria-label="How well did you know it?"><button type="button" class="btn rate__b rate__b--hard" data-rate="hard"><span>Hard</span><small>1 day</small></button><button type="button" class="btn rate__b rate__b--med" data-rate="medium"><span>Medium</span><small>' + nextLabel(m.id, 'medium') + '</small></button><button type="button" class="btn rate__b rate__b--easy" data-rate="easy"><span>Easy</span><small>' + nextLabel(m.id, 'easy') + '</small></button></div>'
                 : '<span class="play__hint">Say it first, then flip.</span>') +
        '<button type="button" class="btn" data-step="1">' + '<span>Skip</span>' + icon('chevron', 'btn__ico') + '</button>' +
      '</div></div>';
  }
  function nextLabel(id, rating) {
    var old = reviews[id];
    var d = rating === 'medium' ? Math.max(3, ((old && old.interval) || 3) * 2) : Math.max(7, ((old && old.interval) || 7) * 3);
    return d >= 30 ? Math.round(d / 30) + ' mo' : d + ' days';
  }
  function sessionDone(s) {
    var c = counts();
    return '<div class="wrap page"><div class="done">' +
      '<p class="done__k">Deck finished</p><h1>Nice work.</h1><p>You went through ' + s.ids.length + ' card' + (s.ids.length === 1 ? '' : 's') + ' in ' + esc(deckName(s.mode).toLowerCase()) + '.</p>' +
      '<div class="stats"><div class="stat"><b>' + (s.done || 0) + '</b><span>Rated</span></div><div class="stat"><b>' + c.due + '</b><span>Still due</span></div><div class="stat"><b>' + c.mastered + '</b><span>Mastered</span></div></div>' +
      '<p class="done__act"><a class="btn btn--solid" href="#/cards/start/due">Review due cards</a> <a class="btn" href="#/cards">Choose another deck</a> <a class="btn" href="#/quiz">Take a quiz</a></p>' +
    '</div></div>';
  }
  function step(d) {
    var s = store.get('session', null); if (!s) return;
    s.idx = Math.max(0, Math.min(s.ids.length, s.idx + d)); flipped = false;
    store.set('session', s); route({ keepScroll: false });
  }
  AFTER.cards = function () {
    var fc = document.getElementById('fc');
    if (fc && !flipped) fc.addEventListener('click', function (e) { if (!e.target.closest('button, a')) { flipped = true; rerender(); } });
  };

  /* ----- Quiz ----- */
  var QUIZ_MODES = [
    ['mixed', 'Mixed', 'Both directions, 10 questions.'],
    ['name', 'Name the mnemonic', 'See the topic, pick its mnemonic.'],
    ['meaning', 'What is it for?', 'See the mnemonic, pick its topic.'],
    ['hearted', 'Hearted', 'Questions from your ♥ deck.'],
    ['missed', 'Missed', 'Retry what you got wrong.']
  ];
  var quizSets = store.get('quizSets', null);
  function pickDistractors(m, field, n) {
    var right = field(m), seen = {}; seen[right.toLowerCase()] = true;
    var topicR = topicOf(m).toLowerCase();
    function ok(x) { var v = field(x); return v && !seen[v.toLowerCase()] && topicOf(x).toLowerCase() !== topicR && mnemOf(x).toLowerCase() !== mnemOf(m).toLowerCase(); }
    var near = shuffle(DECK.filter(function (x) { return x.id !== m.id && x.category === m.category && ok(x); }));
    var far = shuffle(DECK.filter(function (x) { return x.id !== m.id && x.sourcePage === m.sourcePage && x.category !== m.category && ok(x); }));
    var any = shuffle(DECK.filter(function (x) { return x.id !== m.id && ok(x); }));
    var out = [];
    near.concat(far, any).forEach(function (x) { var v = field(x); if (out.length < n && !seen[v.toLowerCase()]) { seen[v.toLowerCase()] = true; out.push(v); } });
    return out;
  }
  function makeQ(m, type) {
    if (type === 'name') {
      var r = mnemOf(m);
      return { id: m.id, type: type, label: 'Name the mnemonic', prompt: topicOf(m), sub: m.card.mode === 'expand' || m.card.clue === '' ? m.category : m.card.clue, correct: r, options: shuffle([r].concat(pickDistractors(m, mnemOf, 3))) };
    }
    var t2 = topicOf(m);
    return { id: m.id, type: type, label: 'What is it for?', prompt: mnemOf(m), sub: '', correct: t2, options: shuffle([t2].concat(pickDistractors(m, topicOf, 3))) };
  }
  function buildQuiz(mode) {
    var pool = DECK.filter(function (m) { return !quizSets || quizSets.indexOf(m.sourcePage) >= 0; });
    if (mode === 'hearted') pool = pool.filter(function (m) { return isHearted(m.id); });
    if (mode === 'missed') { var miss = quizStats.missed || []; pool = DECK.filter(function (m) { return miss.indexOf(m.id) >= 0; }); }
    pool = shuffle(pool).slice(0, 10);
    return pool.map(function (m, i) {
      var type = mode === 'name' || mode === 'meaning' ? mode : (i % 2 ? 'meaning' : 'name');
      var q = makeQ(m, type);
      return q.options.length >= 2 ? q : makeQ(m, type === 'name' ? 'meaning' : 'name');
    });
  }
  VIEWS.quiz = function (a, b) {
    if (a === 'start') {
      var items = buildQuiz(b || 'mixed');
      if (items.length) {
        store.set('quizSession', { mode: b || 'mixed', items: items, idx: 0, score: 0, picked: null, missed: [] });
        setTimeout(function () { location.replace('#/quiz/session'); }, 0);
        return '<div class="wrap page"></div>';
      }
      setTimeout(function () { toast(b === 'missed' ? 'No missed questions yet.' : b === 'hearted' ? 'Your Hearted deck is empty. Tap ♥ on a card to add it.' : 'No questions for these sets.'); }, 50);
    }
    if (a === 'session') return quizSession();
    var q = store.get('quizSession', null);
    return '<div class="wrap page"><header class="page__head"><h1>Quiz</h1><p>Ten multiple-choice questions. Wrong answers go to your Missed list so you can retry them.</p></header>' +
      (q && q.items && q.idx < q.items.length ? '<a class="resume" href="#/quiz/session"><span class="resume__ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="resume__body"><span class="resume__k">Continue</span><span class="resume__t">' + esc(quizModeName(q.mode)) + ' quiz</span><span class="resume__m">Question ' + (q.idx + 1) + ' of ' + q.items.length + '</span></span>' + icon('chevron', 'resume__go') + '</a>' : '') +
      '<h2 class="sec-h">Sets in the quiz</h2>' + setFilter('quizset', quizSets) +
      '<h2 class="sec-h">Choose a quiz</h2><div class="decks">' + QUIZ_MODES.map(function (d) {
        var n = d[0] === 'hearted' ? hearts.length : d[0] === 'missed' ? (quizStats.missed || []).length : null;
        return '<a class="deck' + (d[0] === 'hearted' ? ' deck--heart' : '') + (n === 0 ? ' is-empty' : '') + '" href="#/quiz/start/' + d[0] + '">' + (n !== null ? '<span class="deck__n">' + n + '</span>' : '<span class="deck__n">10</span>') + '<span class="deck__t">' + esc(d[1]) + '</span><span class="deck__m">' + esc(d[2]) + '</span></a>';
      }).join('') + '</div>' +
      '<div class="stats"><div class="stat"><b>' + (quizStats.attempts || 0) + '</b><span>Quizzes taken</span></div><div class="stat"><b>' + (quizStats.best || 0) + '%</b><span>Best score</span></div><div class="stat"><b>' + (quizStats.lastScore == null ? '—' : quizStats.lastScore + '%') + '</b><span>Last score</span></div></div>' +
    '</div>';
  };
  function quizModeName(k) { for (var i = 0; i < QUIZ_MODES.length; i++) if (QUIZ_MODES[i][0] === k) return QUIZ_MODES[i][1]; return 'Mixed'; }
  function quizSession() {
    var s = store.get('quizSession', null);
    if (!s || !s.items) return VIEWS.quiz();
    if (s.idx >= s.items.length) return quizDone(s);
    var q = s.items[s.idx], m = BY_ID[q.id], answered = s.picked !== null;
    var keys = 'ABCD';
    return '<div class="wrap page play">' + crumb('#/quiz', 'Quiz') +
      '<div class="play__bar"><span class="play__deck">' + esc(quizModeName(s.mode)) + '</span><span class="play__pos">' + (s.idx + 1) + ' / ' + s.items.length + ' · ' + s.score + ' right</span></div>' +
      '<div class="meter__bar play__meter"><span style="width:' + Math.round(s.idx / s.items.length * 100) + '%"></span></div>' +
      '<article class="qz"><div class="fc__top"><span class="qz__label">' + esc(q.label) + '</span>' + (m ? setPill(m.sourcePage) : '') + (m ? heartBtn(m.id) : '') + '</div>' +
        (q.type === 'name' ? '<p class="fc__clue">' + esc(q.sub || '') + '</p><p class="qz__q">Which mnemonic goes with <strong>' + esc(q.prompt) + '</strong>?</p>'
                           : '<p class="qz__q"><strong>' + esc(q.prompt) + '</strong> is the mnemonic for…</p>') +
        '<ol class="choices">' + q.options.map(function (o, i) {
          var cls = '';
          if (answered && o === q.correct) cls = ' is-correct'; else if (answered && o === s.picked) cls = ' is-wrong';
          return '<li><button type="button" class="choice' + cls + '" data-pick="' + i + '"' + (answered ? ' disabled' : '') + '><span class="choice__key">' + keys[i] + '</span><span>' + esc(o) + '</span></button></li>';
        }).join('') + '</ol>' +
        (answered ? '<div class="qz__fb"><p class="verdict ' + (s.picked === q.correct ? 'is-right">Correct' : 'is-wrong">Not quite') + '</p>' + (m ? '<div class="qz__card"><p class="fc__k">' + esc(m.card.front) + '</p>' + answerHTML(m) + '</div>' : '') +
          '<p><button type="button" class="btn btn--solid" data-qnext>' + (s.idx + 1 === s.items.length ? 'See your score' : 'Next question') + '</button></p></div>' : '') +
      '</article></div>';
  }
  function quizDone(s) {
    var total = s.items.length, pct = total ? Math.round(s.score / total * 100) : 0;
    if (!s.saved) {
      quizStats.attempts = (quizStats.attempts || 0) + 1; quizStats.lastScore = pct; quizStats.lastTotal = total; quizStats.best = Math.max(quizStats.best || 0, pct);
      var miss = quizStats.missed || [];
      s.items.forEach(function (q) { var i = miss.indexOf(q.id); if (s.missed.indexOf(q.id) >= 0) { if (i < 0) miss.push(q.id); } else if (i >= 0) miss.splice(i, 1); });
      quizStats.missed = miss; saveQuiz(); s.saved = true; store.set('quizSession', s);
    }
    return '<div class="wrap page"><div class="done"><p class="done__k">Quiz finished</p><h1>' + s.score + ' of ' + total + '</h1><p>' + (pct === 100 ? 'Perfect recall.' : (total - s.score) + ' question' + (total - s.score === 1 ? '' : 's') + ' saved to Missed.') + '</p>' +
      '<div class="stats"><div class="stat"><b>' + pct + '%</b><span>This quiz</span></div><div class="stat"><b>' + quizStats.best + '%</b><span>Best</span></div><div class="stat"><b>' + (quizStats.missed || []).length + '</b><span>To retry</span></div></div>' +
      '<p class="done__act"><a class="btn btn--solid" href="#/quiz/start/' + esc(s.mode === 'missed' ? 'missed' : s.mode) + '">Another quiz</a> ' + ((quizStats.missed || []).length ? '<a class="btn" href="#/quiz/start/missed">Retry missed</a> ' : '') + '<a class="btn" href="#/quiz">Quiz menu</a></p></div></div>';
  }

  /* ----- Browse + detail ----- */
  var browseQ = '', browseCat = '';
  VIEWS.browse = function (set) {
    var n = set ? Number(set) : null;
    if (n && !SOURCES[n]) n = null;
    var base = n ? MN.filter(function (m) { return m.sourcePage === n; }) : MN;
    var cats = []; base.forEach(function (m) { if (cats.indexOf(m.category) < 0) cats.push(m.category); });
    if (browseCat && cats.indexOf(browseCat) < 0) browseCat = '';
    var src = n ? SOURCES[n] : null;
    return '<div class="wrap page">' + (n ? crumb('#/browse', 'Browse') : '') +
      '<header class="page__head"><h1>' + esc(n ? src.title : 'Browse') + '</h1><p>' + (n ? (src.cite ? esc(src.cite) : esc(src.label) + ' of the consolidated mnemonic sheets') : 'Every mnemonic, by set and topic. Tap one to see it in full and as printed in the source.') + '</p></header>' +
      (n ? '' : '<div class="setgrid">' + SRC_KEYS.map(function (k) {
        var cnt = MN.filter(function (m) { return m.sourcePage === k; }).length;
        return '<a class="hub" href="#/browse/' + k + '">' + icon(k === PD_SET ? 'mask' : k === DSM_SET ? 'dsm' : 'book', 'hub__ico') + '<span class="hub__t">' + esc(srcTitle(k)) + '</span><span class="hub__m">' + esc(srcLabel(k)) + ' · ' + cnt + ' entries</span></a>';
      }).join('') + '</div>') +
      (n ? '<p class="set-act"><a class="btn btn--solid" href="#/cards/start/set/' + n + '">' + icon('cards', 'btn__ico') + '<span>Study this set as flashcards</span></a></p>' : '') +
      '<div class="toolbar2"><label class="sr-only" for="bq">Filter these mnemonics</label><input id="bq" class="field" type="search" placeholder="Filter these mnemonics" value="' + esc(browseQ) + '" autocomplete="off">' +
      '<label class="sr-only" for="bcat">Topic</label><select id="bcat" class="field"><option value="">All topics (' + cats.length + ')</option>' + cats.map(function (c) { return '<option' + (c === browseCat ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></div>' +
      '<p class="muted" id="bcount"></p><div class="mlist" id="blist">' + base.map(function (m) {
        var c = m.card;
        return '<a class="mrow" href="#/m/' + m.id + '" data-cat="' + esc(m.category) + '" data-text="' + esc([c.front, c.back, summaryOf(m), m.entry, m.heading, m.expansion, m.category].join(' ').toLowerCase()) + '">' +
          '<span class="mrow__top">' + (n ? '' : setPill(m.sourcePage)) + '<span class="mrow__cat">' + esc(m.category) + '</span>' + (c.skip ? '<span class="st">Not in decks</span>' : statusPill(m.id)) + (isHearted(m.id) ? '<span class="mrow__h" aria-label="Hearted">♥</span>' : '') + '</span>' +
          '<span class="mrow__t">' + esc(c.front) + (c.mode === 'expand' && c.clue && c.clue !== m.category ? ' <span class="mrow__clue">· ' + esc(c.clue) + '</span>' : '') + '</span>' +
          '<span class="mrow__s">' + esc(summaryOf(m) || m.heading) + '</span></a>';
      }).join('') + '</div></div>';
  };
  function filterBrowse() {
    var list = document.getElementById('blist'); if (!list) return;
    var ts = terms(browseQ), shown = 0, rows = list.children;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i], txt = r.getAttribute('data-text');
      var ok = (!browseCat || r.getAttribute('data-cat') === browseCat) && ts.every(function (t1) { return txt.indexOf(t1) >= 0; });
      r.hidden = !ok; if (ok) shown++;
    }
    var bc = document.getElementById('bcount'); if (bc) bc.textContent = shown + ' of ' + rows.length + ' shown';
  }
  AFTER.browse = function () {
    var q = document.getElementById('bq'), cat = document.getElementById('bcat');
    if (q) q.addEventListener('input', function () { browseQ = q.value; filterBrowse(); });
    if (cat) cat.addEventListener('change', function () { browseCat = cat.value; filterBrowse(); });
    filterBrowse();
  };
  VIEWS.m = function (id) {
    var m = BY_ID[Number(id)];
    if (!m) return missingView();
    var list = MN.filter(function (x) { return x.sourcePage === m.sourcePage; }), i = list.indexOf(m), prev = list[i - 1], next = list[i + 1];
    var c = m.card, r = reviews[m.id];
    TITLES.m = c.front;
    return '<div class="wrap page">' + crumb('#/browse/' + m.sourcePage, srcTitle(m.sourcePage)) +
      '<article class="fc is-flipped detail"><div class="fc__top">' + setPill(m.sourcePage) + '<span class="fc__cat">' + esc(m.category) + '</span>' + (c.skip ? '<span class="st">Not in decks</span>' : statusPill(m.id)) + heartBtn(m.id) + '</div>' +
        '<div class="fc__front">' + (c.clue ? '<p class="fc__clue">' + esc(c.clue) + '</p>' : '') + '<h1 class="fc__q">' + esc(c.front) + '</h1></div>' +
        '<div class="fc__back">' + answerHTML(m) + '</div></article>' +
      '<details class="src"><summary>As printed in the source</summary><dl>' +
        '<dt>Entry</dt><dd>' + esc(m.entry) + '</dd><dt>Heading</dt><dd>' + esc(m.heading) + '</dd><dt>Expansion</dt><dd>' + (esc(m.expansion) || '—') + '</dd>' +
        '<dt>Set</dt><dd>' + esc(srcLabel(m.sourcePage)) + ' · ' + esc(srcTitle(m.sourcePage)) + '</dd><dt>Audit</dt><dd>' + esc(m.auditStatus) + '</dd>' + (c.skip ? '<dt>Decks</dt><dd>' + esc(c.skip) + '</dd>' : '') +
      '</dl></details>' +
      (r ? '<p class="muted">Last rated ' + esc(r.rating) + ' on ' + esc(fmtDate(r.lastReviewed.slice(0, 10))) + ' · next review ' + esc(fmtDate(r.nextReview.slice(0, 10))) + '</p>' : '') +
      '<div class="pager">' + (prev ? '<a class="btn" href="#/m/' + prev.id + '">' + icon('back', 'btn__ico') + '<span>Previous</span></a>' : '<span></span>') + '<span class="muted">' + (i + 1) + ' of ' + list.length + '</span>' + (next ? '<a class="btn" href="#/m/' + next.id + '"><span>Next</span>' + icon('chevron', 'btn__ico') + '</a>' : '<span></span>') + '</div></div>';
  };

  /* ----- Progress ----- */
  VIEWS.progress = function () {
    var c = counts(), pct = Math.round(c.reviewed / Math.max(1, c.total) * 100);
    var recent = DECK.filter(function (m) { return reviews[m.id]; }).sort(function (a, b) { return new Date(reviews[b.id].lastReviewed) - new Date(reviews[a.id].lastReviewed); }).slice(0, 8);
    return '<div class="wrap page"><header class="page__head"><h1>Progress</h1><p>Saved only in this browser. Use “Back up your data” at the bottom of the page to move it to another device.</p></header>' +
      '<div class="prog"><div class="ring" style="--p:' + pct + '"><b>' + pct + '%</b><span>reviewed</span></div><div><p class="prog__h">' + c.reviewed + ' of ' + c.total + ' cards reviewed</p><p class="muted">' + streak() + '-day streak · ' + c.mastered + ' mastered (interval 3 weeks or more)</p></div></div>' +
      '<div class="decks">' +
        [['due', c.due, 'Due today', '#/cards/start/due'], ['new', c.fresh, 'New', '#/cards/start/new'], ['hard', c.hard, 'Marked Hard', '#/cards/start/hard'], ['hearted', c.hearted, 'Hearted', '#/cards/start/hearted']].map(function (d) {
          return '<a class="deck' + (d[0] === 'hearted' ? ' deck--heart' : '') + (d[1] ? '' : ' is-empty') + '" href="' + d[3] + '"><span class="deck__n">' + d[1] + '</span><span class="deck__t">' + d[2] + '</span><span class="deck__m">Study these</span></a>';
        }).join('') + '</div>' +
      '<h2 class="sec-h">By set</h2><div class="card">' + SRC_KEYS.map(function (k) {
        var cc = counts(DECK.filter(function (m) { return m.sourcePage === k; })), p = Math.round(cc.reviewed / Math.max(1, cc.total) * 100);
        return '<div class="pp"><div class="pp__h"><a href="#/browse/' + k + '">' + esc(srcTitle(k)) + '</a><b>' + p + '%</b></div><div class="meter__bar"><span style="width:' + p + '%"></span></div><p class="muted">' + cc.reviewed + '/' + cc.total + ' reviewed · ' + cc.mastered + ' mastered · ' + cc.due + ' due</p></div>';
      }).join('') + '</div>' +
      '<h2 class="sec-h">Quiz</h2><div class="stats"><div class="stat"><b>' + (quizStats.attempts || 0) + '</b><span>Quizzes</span></div><div class="stat"><b>' + (quizStats.best || 0) + '%</b><span>Best</span></div><div class="stat"><b>' + (quizStats.missed || []).length + '</b><span>To retry</span></div></div>' +
      '<h2 class="sec-h">Recently reviewed</h2>' + (recent.length ? '<div class="mlist">' + recent.map(function (m) {
        var r = reviews[m.id];
        return '<a class="mrow" href="#/m/' + m.id + '"><span class="mrow__top">' + setPill(m.sourcePage) + statusPill(m.id) + '<span class="mrow__cat">Next ' + esc(fmtDate(r.nextReview.slice(0, 10))) + '</span></span><span class="mrow__t">' + esc(m.card.front) + '</span></a>';
      }).join('') + '</div>' : '<div class="empty"><p>No cards reviewed yet.</p><p><a class="btn btn--solid" href="#/cards/start/new">Start with new cards</a></p></div>') +
      '<p class="reset"><button type="button" class="link-btn" data-reset>Reset all flashcard, hearted and quiz progress…</button></p></div>';
  };

  /* ----- Study sheets (educator) ----- */
  var sheet = { sets: null, cat: '', notes: false };
  VIEWS.sheets = function () {
    var sel = sheet.sets || SRC_KEYS;
    var base = DECK.filter(function (m) { return sel.indexOf(m.sourcePage) >= 0 && (!sheet.cat || m.category === sheet.cat); });
    var cats = []; DECK.forEach(function (m) { if (sel.indexOf(m.sourcePage) >= 0 && cats.indexOf(m.category) < 0) cats.push(m.category); }); cats.sort();
    return '<div class="wrap page"><header class="page__head"><h1>Study sheets</h1><p>A print-friendly two-column sheet for teaching or a quick review before rounds. Choose the sets, then Print or Save as PDF.</p></header>' +
      setFilter('sheetset', sheet.sets) +
      '<div class="toolbar2"><label class="sr-only" for="scat">Topic</label><select id="scat" class="field"><option value="">All topics</option>' + cats.map(function (c) { return '<option' + (c === sheet.cat ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select>' +
      '<label class="check"><input type="checkbox" id="snotes"' + (sheet.notes ? ' checked' : '') + '> Include source notes</label>' +
      '<button type="button" class="btn btn--solid" data-print>' + icon('print', 'btn__ico') + '<span>Print or save as PDF</span></button></div>' +
      '<div class="sheet" id="printSheet"><header class="sheet__head"><div><h2>Psychiatry Mnemonic Reviewer</h2><p>' + base.length + ' mnemonics · ' + sel.map(function (k) { return esc(srcLabel(k)); }).join(' · ') + (sheet.cat ? ' · ' + esc(sheet.cat) : '') + '</p></div></header>' +
        '<div class="sheet__cols">' + base.map(function (m) {
          var c = m.card;
          return '<section class="sheet__item"><h3>' + esc(c.front) + (c.clue ? ' <small>' + esc(c.clue) + '</small>' : '') + '</h3>' + answerHTML({ card: { back: c.back, points: c.points, note: sheet.notes ? c.note : '', letters: c.letters, rule: c.rule, caveat: sheet.notes ? c.caveat : '' } }, true) + '</section>';
        }).join('') + '</div><footer class="sheet__foot">' + esc(ATTRIBUTION) + (sel.indexOf(PD_SET) >= 0 && SOURCES[PD_SET] ? ' Personality disorder mnemonics: ' + esc(SOURCES[PD_SET].cite) : '') + (sel.indexOf(DSM_SET) >= 0 && SOURCES[DSM_SET] ? ' DSM-5-TR set: ' + esc(SOURCES[DSM_SET].cite) : '') + (sel.indexOf(KAD_SET) >= 0 && SOURCES[KAD_SET] ? ' Kadiyala set: ' + esc(SOURCES[KAD_SET].cite) : '') + '</footer></div></div>';
  };
  AFTER.sheets = function () {
    var sc = document.getElementById('scat'), sn = document.getElementById('snotes');
    if (sc) sc.addEventListener('change', function () { sheet.cat = sc.value; rerender(); });
    if (sn) sn.addEventListener('change', function () { sheet.notes = sn.checked; rerender(); });
  };

  /* ----- About: the app's own section on top of the shell's settings ----- */
  var shellAbout = VIEWS.about;
  VIEWS.about = function () {
    var h = shellAbout();
    var mine = '<h2>Sources</h2><div class="prose"><p>Pages 1–5 are the consolidated five-page psychiatry mnemonic resource (' + MN.filter(function (m) { return m.sourcePage <= 5; }).length + ' entries). The personality disorder set adds the DSM criteria mnemonics from ' + esc(SOURCES[PD_SET] ? SOURCES[PD_SET].cite : '') + '</p>' +
      (SOURCES[DSM_SET] ? '<p>The DSM-5-TR set (' + MN.filter(function (m) { return m.sourcePage === DSM_SET; }).length + ' mnemonics, by chapter) comes from the DSM-5-TR Study app. ' + esc(SOURCES[DSM_SET].cite) + '</p>' : '') +
      (SOURCES[KAD_SET] ? '<p>' + esc(SOURCES[KAD_SET].title) + ': ' + esc(SOURCES[KAD_SET].cite) + '</p>' : '') +
      '<p>The source wording is kept as printed (open any mnemonic and tap “As printed in the source”). Flashcards only decide which part goes on the front and which on the back. The mnemonics are memory aids, not clinical references: check doses, criteria and levels against the DSM-5-TR and current guidelines.</p>' +
      '<p>' + (MN.length - DECK.length) + ' entries stay in Browse but out of the decks: section headings with no mnemonic, duplicates, and mnemonics known by name only.</p></div>';
    return h.replace('<h2>', mine + '<h2>');
  };

  /* ----- Events for the study screens ----- */
  main.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-heart]'))) { var on = toggleHeart(el.getAttribute('data-heart')); toast(on ? 'Added to Hearted' : 'Removed from Hearted'); rerender(); return; }
    if (e.target.closest('[data-flip]')) { flipped = true; rerender(); var b = document.querySelector('.rate__b--med'); if (b) b.focus({ preventScroll: true }); return; }
    if ((el = e.target.closest('[data-rate]'))) {
      var s = store.get('session', null); if (!s) return;
      rate(s.ids[s.idx], el.getAttribute('data-rate')); s.done = (s.done || 0) + 1; s.idx++; flipped = false; store.set('session', s);
      route({}); return;
    }
    if ((el = e.target.closest('[data-step]'))) { step(Number(el.getAttribute('data-step'))); return; }
    if ((el = e.target.closest('[data-pick]'))) {
      var q = store.get('quizSession', null); if (!q || q.picked !== null) return;
      var it = q.items[q.idx], o = it.options[Number(el.getAttribute('data-pick'))];
      q.picked = o; if (o === it.correct) q.score++; else q.missed.push(it.id);
      store.set('quizSession', q); rerender(); return;
    }
    if (e.target.closest('[data-qnext]')) { var q2 = store.get('quizSession', null); if (!q2) return; q2.idx++; q2.picked = null; store.set('quizSession', q2); route({}); return; }
    if ((el = e.target.closest('[data-cardset]'))) { cardSets = toggleSet(cardSets, el.getAttribute('data-cardset')); if (cardSets) store.set('cardSets', cardSets); else store.del('cardSets'); rerender(); return; }
    if ((el = e.target.closest('[data-quizset]'))) { quizSets = toggleSet(quizSets, el.getAttribute('data-quizset')); if (quizSets) store.set('quizSets', quizSets); else store.del('quizSets'); rerender(); return; }
    if ((el = e.target.closest('[data-sheetset]'))) { sheet.sets = toggleSet(sheet.sets, el.getAttribute('data-sheetset')); rerender(); return; }
    if (e.target.closest('[data-print]')) {
      document.documentElement.classList.add('printing');
      var done = function () { document.documentElement.classList.remove('printing'); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done);
      setTimeout(function () { window.print(); }, 80);
      return;
    }
    if (e.target.closest('[data-reset]')) {
      if (window.confirm('Reset all flashcard ratings, hearted cards and quiz scores on this device? Export a backup first if you might want them back.')) {
        reviews = {}; hearts = []; quizStats = { attempts: 0, best: 0, lastScore: null, lastTotal: 0, missed: [] };
        saveReviews(); saveHearts(); saveQuiz(); store.del('session'); store.del('quizSession');
        toast('Progress reset.'); rerender();
      }
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.matches && e.target.matches('input, textarea, select')) return;
    var key = currentKey(), p = parts();
    if (key === 'cards' && p[1] === 'session') {
      var s = store.get('session', null); if (!s || s.idx >= s.ids.length) return;
      if (e.key === ' ' || e.key === 'Enter') { if (!flipped && !(e.target.closest && e.target.closest('a, button'))) { e.preventDefault(); flipped = true; rerender(); } }
      else if (flipped && (e.key === '1' || e.key === '2' || e.key === '3')) { var b = document.querySelector('[data-rate="' + ['hard', 'medium', 'easy'][Number(e.key) - 1] + '"]'); if (b) b.click(); }
      else if (e.key === 'h' || e.key === 'H') { var hb = document.querySelector('.fc [data-heart]'); if (hb) hb.click(); }
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft' && s.idx > 0) step(-1);
    } else if (key === 'quiz' && p[1] === 'session') {
      var i = 'abcd1234'.indexOf(e.key.toLowerCase());
      if (i >= 0) { var c = document.querySelector('[data-pick="' + (i % 4) + '"]'); if (c && !c.disabled) c.click(); }
      else if (e.key === 'Enter') { var n = document.querySelector('[data-qnext]'); if (n) { e.preventDefault(); n.click(); } }
    }
  });

  /* ===== Router ===== */
  function parts() {
    var h = location.hash.replace(/^#\/?/, '');
    return h.split('/').filter(Boolean).map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
  }
  function titleFor(key) {
    if (has(TITLES, key)) return TITLES[key];
    if (has(SHELL_TITLES, key)) return t(SHELL_TITLES[key]);
    for (var i = 0; i < NAV.length; i++) if (NAV[i].href === '#/' + key) return navLabel(NAV[i]);
    return key;
  }
  function setView(key, html, title) {
    main.innerHTML = html;
    document.title = title ? title + ' — ' + APP_NAME : APP_NAME;
    buildNav();
    updateNavBadges();
  }
  function route(opts) {
    opts = opts || {};
    closeSuggest(); closeDrawer();
    var p = parts(), key = p.length ? p[0] : 'home', restoreY = null;
    if (!opts.keepScroll) {
      scrollMemo[scrollKey] = window.scrollY;                 // the page we are leaving
      scrollKey = location.hash || '#/';
      restoreY = fromHistory && scrollMemo.hasOwnProperty(scrollKey) ? scrollMemo[scrollKey] : null;
      fromHistory = false;
    }
    var html, title, args = p.slice(1);
    if (key !== 'missing' && Object.prototype.hasOwnProperty.call(VIEWS, key) && typeof VIEWS[key] === 'function') {
      html = VIEWS[key].apply(null, args); title = titleFor(key);
    } else {
      key = 'missing'; html = missingView(); title = t('notfound.title');
    }
    setView(key, html, title);
    if (AFTER[key]) AFTER[key].apply(null, args);
    if (opts.focus) main.focus({ preventScroll: true });
    if (opts.keepScroll) return;
    if (restoreY !== null) { window.requestAnimationFrame(function () { window.scrollTo(0, restoreY); }); return; }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { syncHist(); route({ focus: true }); });
  main.addEventListener('change', function (e) {   // About > Settings
    var n = e.target && e.target.name, v = e.target && e.target.value;
    if (n === 'lang') { setLang(v); var again = main.querySelector('input[name="lang"]:checked'); if (again) again.focus(); }
    else if (n === 'theme') setTheme(v);
    else if (n === 'skin' && window.Skins) Skins.set(v);
    else if (n === 'aboutTextSize') { store.set('textSize', v); applyTextSize(v); }
  });
  main.addEventListener('click', function (e) {
    var f = e.target.closest ? e.target.closest('.search-page .filter[data-kind]') : null;
    if (f) { searchKind = f.getAttribute('data-kind'); route({ keepScroll: true }); }
  });

  /* ===== Mobile tab bar: hides on scroll down, shows on scroll up ===== */
  (function initTabbar() {
    var lastY = window.scrollY, hold = 0, ticking = false;
    // Guard both: classList.add/remove rewrite the attribute even when nothing changes,
    // which would re-fire the MutationObserver below forever.
    function show() { if (document.body.classList.contains('tabbar-hidden')) document.body.classList.remove('tabbar-hidden'); }
    function hide() { if (!document.body.classList.contains('tabbar-hidden')) document.body.classList.add('tabbar-hidden'); }
    function update() {
      ticking = false;
      var y = window.scrollY, dy = y - lastY, max = document.documentElement.scrollHeight - window.innerHeight;
      var a = document.activeElement;
      var typing = !!(a && a.matches && a.matches('input, textarea, select'));
      if (Date.now() < hold || document.body.classList.contains('drawer-open') || typing || y < 80 || y > max - 80) { show(); lastY = y; }
      else if (dy > 10) { hide(); lastY = y; }
      else if (dy < -6) { show(); lastY = y; }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('hashchange', function () { hold = Date.now() + 700; show(); });
    document.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches('input, textarea, select')) show(); });
    new MutationObserver(function () { if (document.body.classList.contains('drawer-open')) show(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  })();

  /* ===== Backup: export / import / undo (everything stored under PREFIX) ===== */
  var BK_APP = 'memorablepsychiatry', BK_UNDO = BK_APP + ':undo-import';
  function bkCollect() {
    var data = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(PREFIX) === 0) data[k.slice(PREFIX.length)] = localStorage.getItem(k);
      }
    } catch (e) {}
    return data;
  }
  function bkReplace(data) {
    var keys = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PREFIX) === 0) keys.push(k); }
    keys.forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(data).forEach(function (k) { localStorage.setItem(PREFIX + k, data[k]); });
  }
  function bkSummary(data) {
    var n = Object.keys(data || {}).filter(function (k) { return k !== 'lastBackup'; }).length;
    return n ? tf(n === 1 ? 'backup.item1' : 'backup.itemN', { n: n }) : t('backup.nothing');
  }
  function bkDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString(locale(), { year: 'numeric', month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' });
  }
  function bkStatus(msg, isErr) {
    var el = document.getElementById('bk-status');
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('is-error', !!isErr);
  }
  function bkPaint() {
    var meta = document.getElementById('bk-meta'), un = document.getElementById('bk-undo');
    var last = store.get('lastBackup', null);
    if (meta) meta.textContent = tf('backup.onDevice', { summary: bkSummary(bkCollect()) }) + ' ' + (last && bkDate(last) ? tf('backup.lastExported', { date: bkDate(last) }) : t('backup.notExported'));
    var has = false;
    try { has = !!localStorage.getItem(BK_UNDO); } catch (e) {}
    if (un) un.hidden = !has;
  }
  function bkExport() {
    var now = new Date();
    store.set('lastBackup', now.toISOString());
    var data = bkCollect();
    var payload = { app: BK_APP, format: 1, exported: now.toISOString(), attribution: ATTRIBUTION, summary: bkSummary(data), data: data };
    var name = BK_APP + '-backup-' + now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate()) + '.json';
    var json = JSON.stringify(payload, null, 1);
    var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    var file = null;
    try { file = new File([json], name, { type: 'application/json' }); } catch (e) {}
    if (standalone && file && navigator.canShare && navigator.canShare({ files: [file] })) {
      // Installed apps on phones cannot always download files; the share sheet can save to Files or send it on.
      navigator.share({ files: [file], title: tf('backup.shareTitle', { app: APP_NAME }) }).then(function () {
        bkStatus(t('backup.shared')); bkPaint();
      }).catch(function () { bkStatus(t('backup.exportCancelled')); });
      return;
    }
    var url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    var a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    bkStatus(tf('backup.saved', { name: name }));
    bkPaint();
  }
  function bkImport(file) {
    if (!file) return;
    var reader = new FileReader();
    var bad = tf('backup.notBackup', { app: APP_NAME });
    reader.onerror = function () { bkStatus(t('backup.unreadable'), true); };
    reader.onload = function () {
      var p;
      try { p = JSON.parse(reader.result); } catch (e) { bkStatus(bad, true); return; }
      var ok = p && p.app === BK_APP && p.data && typeof p.data === 'object' &&
        Object.keys(p.data).every(function (k) { return typeof p.data[k] === 'string' && k.length < 80; });
      if (ok) Object.keys(p.data).forEach(function (k) { try { JSON.parse(p.data[k]); } catch (e) { ok = false; } });
      if (!ok) { bkStatus(bad, true); return; }
      var msg = tf('backup.confirmImport', { date: bkDate(p.exported) || t('backup.unknownDate'), backup: bkSummary(p.data), device: bkSummary(bkCollect()) });
      if (!window.confirm(msg)) { bkStatus(t('backup.importCancelled')); return; }
      try {
        localStorage.setItem(BK_UNDO, JSON.stringify({ saved: new Date().toISOString(), data: bkCollect() }));
        bkReplace(p.data);
      } catch (e) { bkStatus(t('backup.importFailed'), true); return; }
      bkStatus(t('backup.imported'));
      setTimeout(function () { location.reload(); }, 700);
    };
    reader.readAsText(file);
  }
  function bkUndo() {
    var snap; try { snap = JSON.parse(localStorage.getItem(BK_UNDO)); } catch (e) {}
    if (!snap || !snap.data) { bkPaint(); return; }
    if (!window.confirm(tf('backup.confirmUndo', { summary: bkSummary(snap.data) }))) return;
    try { bkReplace(snap.data); localStorage.removeItem(BK_UNDO); } catch (e) { bkStatus(t('backup.undoFailed'), true); return; }
    bkStatus(t('backup.restored'));
    setTimeout(function () { location.reload(); }, 700);
  }
  (function initBackup() {
    var ex = document.getElementById('bk-export'), fi = document.getElementById('bk-file'), un = document.getElementById('bk-undo');
    if (!ex || !fi) return;
    ex.addEventListener('click', bkExport);
    fi.addEventListener('change', function () { bkImport(fi.files && fi.files[0]); fi.value = ''; });
    if (un) un.addEventListener('click', bkUndo);
    bkPaint();
  })();

  /* ===== Language switching: static markup (data-i18n / data-i18n-attr in index.html), then re-render ===== */
  function applyStatic() {
    document.documentElement.setAttribute('lang', lang);
    var els = document.querySelectorAll('[data-i18n]'), i, v;
    for (i = 0; i < els.length; i++) { v = t(els[i].getAttribute('data-i18n')); if (v !== els[i].getAttribute('data-i18n')) els[i].textContent = v; }
    els = document.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < els.length; i++) {
      var pairs = els[i].getAttribute('data-i18n-attr').split(';');
      for (var j = 0; j < pairs.length; j++) {
        var at = pairs[j].indexOf(':'), key = pairs[j].slice(at + 1);
        if (at > 0 && t(key) !== key) els[i].setAttribute(pairs[j].slice(0, at), t(key));
      }
    }
    var brand = document.querySelector('.brand');
    if (brand) brand.setAttribute('aria-label', tf('brand.home', { name: APP_NAME }));
    var panel = document.getElementById('textSizePanel');
    if (panel) panel.setAttribute('aria-label', t('textsize.title'));
    labelCollapse();
    applyTheme(getTheme());
  }
  function setLang(l) {
    lang = l === 'tl' ? 'tl' : 'en';
    store.set('lang', lang);
    applyStatic();
    bkPaint();
    var panel = document.getElementById('textSizePanel');
    if (panel && !panel.hidden) { panel.hidden = true; var tb = document.getElementById('textSizeBtn'); if (tb) tb.setAttribute('aria-expanded', 'false'); }
    route({ keepScroll: true });   // re-render the current view and the menu in the new language
  }

  /* ===== Start ===== */
  applyStatic();
  route();

  /* ===== Service worker (https or localhost only) ===== */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
