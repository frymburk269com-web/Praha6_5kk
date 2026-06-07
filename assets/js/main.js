/* =====================================================================
   SIBO ESTATE — Praha 6 landing — vanilla JS
   Translations live in i18n.js (window.I18N).
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- image manifest ----------------------------------------
     Edit this list to add / reorder / rename photos.
     `span`: mosaic tile size (wide | tall | sq | 2). `key`: caption in i18n.js
  ------------------------------------------------------------------- */
  var IMAGES = [
    { file: 'living-1',   span: 'sq', key: 'cap.living_dining' },
    { file: 'living-2',   span: 'sq', key: 'cap.living' },
    { file: 'living-3',   span: 'sq', key: 'cap.living' },
    { file: 'dining-1',   span: 'sq', key: 'cap.dining' },
    { file: 'dining-2',   span: 'sq', key: 'cap.dining' },
    { file: 'kitchen-1',  span: 'sq', key: 'cap.kitchen' },
    { file: 'kitchen-2',  span: 'sq', key: 'cap.kitchen' },
    { file: 'bed1-1',     span: 'sq', key: 'cap.bedroom' },
    { file: 'bed1-2',     span: 'sq', key: 'cap.bedroom' },
    { file: 'bed2-1',     span: 'sq', key: 'cap.bedroom' },
    { file: 'bed2-2',     span: 'sq', key: 'cap.bedroom' },
    { file: 'bed3-1',     span: 'sq', key: 'cap.bedroom' },
    { file: 'bed3-2',     span: 'sq', key: 'cap.bedroom' },
    { file: 'study-1',    span: 'sq', key: 'cap.study' },
    { file: 'study-2',    span: 'sq', key: 'cap.study' },
    { file: 'bath-1',     span: 'sq', key: 'cap.bathroom' },
    { file: 'bath-2',     span: 'sq', key: 'cap.bathroom' },
    { file: 'wc',         span: 'sq', key: 'cap.wc' },
    { file: 'hall-1',     span: 'sq', key: 'cap.hall' },
    { file: 'hall-2',     span: 'sq', key: 'cap.hall' },
    { file: 'corridor',   span: 'sq', key: 'cap.corridor' },
    { file: 'balcony-1',  span: 'sq', key: 'cap.balcony' },
    { file: 'balcony-2',  span: 'sq', key: 'cap.balcony' },
    { file: 'garage',     span: 'sq', key: 'cap.garage' },
    { file: 'exterior',   span: 'sq', key: 'cap.exterior' },
    { file: 'aerial',     span: 'sq', key: 'cap.aerial' },
    { file: 'connectivity', span: 'sq', key: 'cap.connectivity' }
  ];
  var IMG_DIR = '/assets/images/gallery/';

  /* ---------- floor-plan rooms (reuse a subset of the gallery) ------- */
  var ROOMS = [
    { file: 'living-1',  key: 'cap.living_dining', meta: '' },
    { file: 'kitchen-1', key: 'room.kitchen_sep',  meta: '' },
    { file: 'bed1-1',    key: 'room.bed1',         meta: '' },
    { file: 'bed2-1',    key: 'room.bed2',         meta: '' },
    { file: 'bed3-1',    key: 'room.bed3',         meta: '' },
    { file: 'study-1',   key: 'room.study',        meta: '' },
    { file: 'bath-1',    key: 'cap.bathroom',      meta: '' },
    { file: 'wc',        key: 'room.wc',           meta: '' },
    { file: 'garage',    key: 'room.parking',      meta: '' }
  ];

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var I18N = window.I18N || { langs: [{ code: 'cs', label: 'Čeština', short: 'CZ' }], dict: { cs: {} } };

  /* =================================================================
     LANGUAGE
  ================================================================= */
  var LANG_KEY = 'sibo-lang';
  var SUPPORTED = I18N.langs.map(function (l) { return l.code; });
  var lang = localStorage.getItem(LANG_KEY);
  if (SUPPORTED.indexOf(lang) === -1) lang = 'cs';

  function t(key) {
    var d = I18N.dict[lang] || {};
    if (d[key] != null) return d[key];
    if (I18N.dict.cs && I18N.dict.cs[key] != null) return I18N.dict.cs[key]; // fallback
    return key;
  }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.body.setAttribute('data-lang', l);
    localStorage.setItem(LANG_KEY, l);

    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });

    // language switcher current label + selected state
    var cur = I18N.langs.filter(function (x) { return x.code === l; })[0];
    if (cur) $('.lang-short', langBtn).textContent = cur.short;
    $$('#langList [data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-lang-btn') === l ? 'true' : 'false');
    });

    paintGalleryCaptions();
    paintRoomLabels();
  }

  /* build the language dropdown from I18N.langs */
  var langBtn = $('#langBtn'), langList = $('#langList'), langMenu = $('#langMenu');
  I18N.langs.forEach(function (l) {
    var li = document.createElement('li');
    li.setAttribute('role', 'option');
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('data-lang-btn', l.code);
    b.innerHTML = '<span class="code">' + l.short + '</span> ' + l.label;
    b.addEventListener('click', function () { applyLang(l.code); closeLang(); });
    li.appendChild(b); langList.appendChild(li);
  });
  function openLang() { langMenu.classList.add('open'); langBtn.setAttribute('aria-expanded', 'true'); }
  function closeLang() { langMenu.classList.remove('open'); langBtn.setAttribute('aria-expanded', 'false'); }
  langBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    langMenu.classList.contains('open') ? closeLang() : openLang();
  });
  document.addEventListener('click', function (e) { if (!langMenu.contains(e.target)) closeLang(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLang(); });

  /* =================================================================
     NAV (scroll state + mobile drawer)
  ================================================================= */
  var nav = $('#nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = $('#burger'), drawer = $('#drawer');
  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setDrawer(!drawer.classList.contains('open')); });
  $$('#drawer a').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });

  /* =================================================================
     GALLERY + LIGHTBOX
  ================================================================= */
  var grid = $('#galleryGrid');
  IMAGES.forEach(function (im, i) {
    var fig = document.createElement('figure');
    fig.className = 'g-' + im.span;
    fig.setAttribute('data-index', i);
    var img = document.createElement('img');
    img.src = IMG_DIR + 'thumb/' + im.file + '.jpg';
    img.loading = 'lazy'; img.decoding = 'async'; img.alt = t(im.key);
    var cap = document.createElement('figcaption');
    fig.appendChild(img); fig.appendChild(cap);
    fig.addEventListener('click', function () { openLightbox(i); });
    grid.appendChild(fig);
  });

  function paintGalleryCaptions() {
    $$('#galleryGrid figure').forEach(function (fig) {
      var im = IMAGES[+fig.getAttribute('data-index')];
      $('figcaption', fig).textContent = t(im.key);
      $('img', fig).alt = t(im.key);
    });
  }

  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCount = $('#lbCount');
  var lbIndex = 0, lbMode = 'gallery'; // 'gallery' | 'plan'
  function openLightbox(i) {
    lbMode = 'gallery'; lbIndex = i; renderLb();
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  }
  function openPlan() {
    lbMode = 'plan'; lbImg.src = '/assets/images/floorplan.jpg'; lbImg.alt = t('fp.plan_caption');
    lbCount.textContent = t('fp.plan_caption');
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
  }
  function renderLb() {
    var im = IMAGES[lbIndex];
    lbImg.src = IMG_DIR + im.file + '.jpg';
    lbImg.alt = t(im.key);
    lbCount.textContent = (lbIndex + 1) + ' / ' + IMAGES.length;
  }
  function step(d) { if (lbMode !== 'gallery') return; lbIndex = (lbIndex + d + IMAGES.length) % IMAGES.length; renderLb(); }

  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', function () { step(-1); });
  $('#lbNext').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
  var tx = 0;
  lb.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  // floor plan → open large in lightbox
  var planImg = $('#planImg');
  if (planImg) { planImg.style.cursor = 'zoom-in'; planImg.addEventListener('click', openPlan); }

  /* =================================================================
     FLOOR PLAN (interactive room previews)
  ================================================================= */
  var fpRooms = $('#fpRooms'), fpStage = $('#fpStage');
  ROOMS.forEach(function (r, i) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'fp-room'; btn.setAttribute('data-index', i);
    btn.innerHTML = '<span><span class="idx">0' + (i + 1) + '</span> <span class="label"></span></span><span class="meta"></span>';
    btn.addEventListener('click', function () { setRoom(i); });
    btn.addEventListener('mouseenter', function () { setRoom(i); });
    fpRooms.appendChild(btn);

    var img = document.createElement('img');
    img.src = IMG_DIR + r.file + '.jpg';
    img.loading = 'lazy'; img.alt = t(r.key); img.setAttribute('data-index', i);
    fpStage.appendChild(img);
  });
  var fpCap = document.createElement('div');
  fpCap.className = 'fp-caption'; fpStage.appendChild(fpCap);

  function setRoom(i) {
    $$('#fpRooms .fp-room').forEach(function (b) { b.classList.toggle('active', +b.getAttribute('data-index') === i); });
    $$('#fpStage img').forEach(function (im) { im.classList.toggle('show', +im.getAttribute('data-index') === i); });
    fpCap.textContent = t(ROOMS[i].key);
  }
  function paintRoomLabels() {
    $$('#fpRooms .fp-room').forEach(function (b) {
      var r = ROOMS[+b.getAttribute('data-index')];
      $('.label', b).textContent = t(r.key);
      $('.meta', b).textContent = r.meta || '';
    });
    var active = $('#fpRooms .fp-room.active');
    if (active) fpCap.textContent = t(ROOMS[+active.getAttribute('data-index')].key);
  }
  setRoom(0);

  /* =================================================================
     LEAD FORM — AJAX submit to Netlify + success state
  ================================================================= */
  var form = $('#leadForm'), success = $('#formSuccess');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var data = new URLSearchParams(new FormData(form)).toString();
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data })
      .then(function () { showSuccess(); })
      .catch(function () { showSuccess(); });
  });
  function showSuccess() {
    form.style.display = 'none';
    success.classList.add('show');
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* =================================================================
     PRICE MODE  — set <div class="hero-price" data-mode="request">
                   to show "Cena na vyžádání" instead of the figure
  ================================================================= */
  (function () {
    var box = $('.hero-price'); if (!box) return;
    var request = box.getAttribute('data-mode') === 'request';
    $('.price-value', box).hidden = request;
    $('.price-request', box).hidden = !request;
  })();

  /* =================================================================
     REVEAL ON SCROLL
  ================================================================= */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* =================================================================
     MISC
  ================================================================= */
  $('#year').textContent = new Date().getFullYear();

  applyLang(lang); // init (after dynamic nodes exist)
})();
