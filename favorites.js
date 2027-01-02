/* Nitaq — favourites. Saved on the visitor's own device (localStorage), no account, no login. */
(function () {
  'use strict';
  var KEY = 'nitaq_favs_v1';
  var ON = '★', OFF = '☆';

  // Localize this module without relying on the removed global `T` helper.
  // The site language layer publishes CF_T, while the document lang is already
  // correct before the deferred language bootstrap runs.
  function T(ar, en) {
    var lang = window.CF_LANG || (document.documentElement && document.documentElement.lang) || 'ar';
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q && window.CF_LANGS && window.CF_LANGS.indexOf(q) >= 0) lang = q;
    } catch (e) {}
    if (lang === 'ar') return ar;
    if (typeof window.CF_T === 'function') {
      var translated = window.CF_T(ar, lang);
      if (translated && translated !== ar) return translated;
    }
    return en || ar;
  }

  function rd() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function wr(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function keyOf(o) { return (o.n || '') + '\u0000' + (o.s || '') + '\u0000' + (o.f || ''); }
  function indexOf(a, o) { var k = keyOf(o); for (var i = 0; i < a.length; i++) { if (keyOf(a[i]) === k) return i; } return -1; }
  function isFav(o) { return indexOf(rd(), o) >= 0; }

  function toggle(o) {
    var a = rd(), i = indexOf(a, o);
    if (i >= 0) { a.splice(i, 1); } else { a.push(o); }
    wr(a);
    sync();
  }

  function mkBtn(o, big) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'fav-btn' + (big ? ' fav-btn-lg' : '');
    b.setAttribute('data-k', keyOf(o));
    b.setAttribute('data-n', o.n || '');
    b.title = 'حفظ في المفضلة';
    b.setAttribute('aria-label', 'حفظ في المفضلة: ' + (o.n || ''));
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(o); });
    return b;
  }

  function paintBtn(b) {
    var o = { n: b.getAttribute('data-n') || '', s: b.getAttribute('data-s') || '', f: b.getAttribute('data-f') || '' };
    var on = false, a = rd();
    for (var i = 0; i < a.length; i++) { if ((a[i].n || '') === o.n && (a[i].s || '') === o.s && (a[i].f || '') === o.f) { on = true; break; } }
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (b.classList.contains('fav-btn-lg')) b.textContent = on ? ON + ' في المفضلة' : OFF + ' أضف للمفضلة';
    else b.textContent = on ? ON : OFF;
  }

  function text(el) { return (el ? el.textContent : '').replace(/\s+/g, ' ').trim(); }

  function decorateHome() {
    var rows = document.querySelectorAll('#result-body tr');
    for (var i = 0; i < rows.length; i++) {
      var nm = rows[i].querySelector('td.nm');
      if (!nm || nm.querySelector('.fav-btn')) continue;
      var a = nm.querySelector('a');
      var o = {
        n: text(a || nm),
        u: a ? a.getAttribute('href') : '',
        f: text(rows[i].querySelector('td.f')),
        s: text(rows[i].querySelector('td.pos'))
      };
      var b = mkBtn(o);
      b.setAttribute('data-s', o.s); b.setAttribute('data-f', o.f);
      nm.appendChild(b);
      paintBtn(b);
    }
  }

  function decorateSatellite() {
    var sat = text(document.querySelector('h1'));
    var items = document.querySelectorAll('.chans li');
    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      if (li.querySelector('.fav-btn')) continue;
      var a = li.querySelector('a');
      var tp = li.closest ? li.closest('.tp') : null;
      var fnum = tp ? tp.querySelector('.fnum') : null, pol = tp ? tp.querySelector('.pol') : null;
      var o = {
        n: text(a || li),
        u: a ? a.getAttribute('href') : '',
        f: fnum ? (text(fnum) + (pol ? ' ' + text(pol) : '')) : '',
        s: sat
      };
      var b = mkBtn(o);
      b.setAttribute('data-s', o.s); b.setAttribute('data-f', o.f);
      li.appendChild(b);
      paintBtn(b);
    }
  }

  function decorateChannel() {
    var hero = document.querySelector('.ch-hero');
    if (!hero || hero.querySelector('.fav-btn')) return;
    var h1 = hero.querySelector('h1');
    var kv = hero.querySelectorAll('.kv div'), f = '', s = '';
    for (var i = 0; i < kv.length; i++) {
      var kb = kv[i].querySelector('b'), kvv = kv[i].querySelector('span');
      if (!kb || !kvv) continue;
      if (/التردد/.test(text(kb))) f = text(kvv);
      if (/القمر/.test(text(kb))) s = text(kvv);
    }
    var o = { n: text(h1).replace(/^تردد\s*/, ''), u: '', f: f, s: s };
    var b = mkBtn(o, true);
    b.setAttribute('data-s', s); b.setAttribute('data-f', f);
    hero.appendChild(b);
    paintBtn(b);
  }

  function ensureUI() {
    if (!document.getElementById('fav-open')) {
      var nav = document.querySelector('nav.nav') || document.querySelector('.crumbs');
      var a = document.createElement('a');
      a.id = 'fav-open';
      a.href = '#';
      a.innerHTML = ON + ' ' + T('مفضلاتي','Favorites') + ' <b id="fav-count">0</b>';
      a.addEventListener('click', function (e) { e.preventDefault(); openPanel(); });
      if (nav) { nav.appendChild(a); }
      else { a.style.cssText = 'position:fixed;inset-block-end:14px;inset-inline-end:14px;z-index:150;background:#0d7c6b;color:#fff;padding:10px 14px;border-radius:999px;text-decoration:none;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.2)'; document.body.appendChild(a); }
    }
    if (!document.getElementById('fav-panel')) {
      var p = document.createElement('div');
      p.id = 'fav-panel';
      p.hidden = true;
      p.innerHTML = '<div class="fav-box" role="dialog" aria-modal="true" aria-label="' + T('مفضلاتي','Favorites') + '">' +
        '<div class="fav-head"><b>' + T('مفضلاتي','Favorites') + '</b><button type="button" id="fav-close" aria-label="' + T('إغلاق','Close') + '">×</button></div>' +
        '<div id="fav-list"></div></div>';
      document.body.appendChild(p);
      p.addEventListener('click', function (e) { if (e.target === p) closePanel(); });
      p.querySelector('#fav-close').addEventListener('click', closePanel);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePanel(); });
    }
  }

  function openPanel() { ensureUI(); renderPanel(); var p = document.getElementById('fav-panel'); if (p) p.hidden = false; }
  function closePanel() { var p = document.getElementById('fav-panel'); if (p) p.hidden = true; }

  function renderPanel() {
    var list = document.getElementById('fav-list');
    if (!list) return;
    var a = rd();
    list.innerHTML = '';
    if (!a.length) {
      var e = document.createElement('p');
      e.className = 'fav-empty';
      e.textContent = 'مفيش قنوات محفوظة لسه. دوس ☆ جنب أي قناة عشان تحفظها، وهتلاقيها هنا بعد أي تحديث للصفحة.';
      list.appendChild(e);
      return;
    }
    a.forEach(function (o, idx) {
      var row = document.createElement('div');
      row.className = 'fav-row';
      var nm = document.createElement(o.u ? 'a' : 'span');
      nm.textContent = o.n || '';
      if (o.u) nm.setAttribute('href', o.u); else nm.className = 'nm';
      var meta = document.createElement('span');
      meta.className = 'fav-meta';
      meta.textContent = [o.s, o.f].filter(Boolean).join(' · ');
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'fav-del';
      del.textContent = '×';
      del.setAttribute('aria-label', 'شيل من المفضلة: ' + (o.n || ''));
      del.addEventListener('click', function () { var arr = rd(); arr.splice(idx, 1); wr(arr); sync(); });
      row.appendChild(nm); row.appendChild(meta); row.appendChild(del);
      list.appendChild(row);
    });
  }

  function sync() {
    var n = rd().length;
    var c = document.getElementById('fav-count');
    if (c) c.textContent = String(n);
    var btns = document.querySelectorAll('.fav-btn');
    for (var i = 0; i < btns.length; i++) paintBtn(btns[i]);
    var p = document.getElementById('fav-panel');
    if (p && !p.hidden) renderPanel();
  }

  function start() {
    ensureUI();
    if (document.getElementById('result-body')) decorateHome();
    if (document.querySelector('.chans')) decorateSatellite();
    if (document.querySelector('.ch-hero')) decorateChannel();
    sync();
    var body = document.getElementById('result-body');
    if (body && window.MutationObserver) {
      new MutationObserver(function () { decorateHome(); sync(); }).observe(body, { childList: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
