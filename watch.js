/* تردد — زر «تابع تغيّر التردد» على صفحات الأقمار.
   بيكتب في نفس المكان اللي صفحة التنبيهات بتقرا منه: localStorage["watchlist"]،
   والشكل: { "اسم القناة": { f: "التردد الاستقطاب", at: وقت } }
   والتردد بيتقرا من الكارت وقت الضغط نفسه. */
(function () {
  'use strict';
  var KEY = 'watchlist';

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function write(w) {
    try { localStorage.setItem(KEY, JSON.stringify(w)); } catch (e) {}
  }
  function freqOf(card) {
    var tp = card.closest ? card.closest('.tp') : null;
    if (tp) {
      var n = tp.querySelector('.tp-freq .fnum');
      var p = tp.querySelector('.tp-freq .pol');
      if (n) return (n.textContent.trim() + ' ' + (p ? p.textContent.trim() : '')).trim();
    }
    // الكروت في الصفحات المتولدة مفيهاش .tp حوالين كل قناة، فالتردد جوه .sub نفسه
    var sub = card.querySelector('.sub');
    if (sub) {
      var m = sub.textContent.match(/(\d{4,5}(?:\.\d+)?)\s*([HV])\b/);
      if (m) return m[1] + ' ' + m[2];
    }
    return '';
  }
  function css() {
    if (document.getElementById('nq-watch-css')) return;
    var st = document.createElement('style');
    st.id = 'nq-watch-css';
    st.textContent = '.nq-watch{display:inline-flex;align-items:center;gap:5px;margin:4px 6px 0 0;padding:4px 9px;border-radius:999px;border:1px solid #0e7c6b55;background:#fff;color:#0e7c6b;font:600 11.5px/1.4 system-ui,"Segoe UI",Tahoma,sans-serif;cursor:pointer}'
      + '.nq-watch[data-on="1"]{background:#0e7c6b;color:#fff;border-color:#0e7c6b}'
      + '.nq-watch:focus-visible{outline:2px solid #0e7c6b;outline-offset:2px}';
    document.head.appendChild(st);
  }
  function label(btn, on) {
    btn.setAttribute('data-on', on ? '1' : '0');
    btn.textContent = on ? 'متابع · شيل' : 'تابع تغيّر التردد';
  }
  function build() {
    var cards = document.querySelectorAll('.chcard');
    if (!cards.length) return;
    css();
    var w = read();
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.querySelector('.nq-watch')) continue;
      var nm = card.querySelector('.nm');
      if (!nm) continue;
      var name = nm.textContent.trim();
      if (!name) continue;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'nq-watch';
      b.setAttribute('aria-pressed', w[name] ? 'true' : 'false');
      label(b, !!w[name]);
      (function (name, card, b) {
        b.addEventListener('click', function () {
          /* التردد بيتقرا وقت الضغط، عشان الأرقام الحيّة اللي بتتحدّث من data.json */
          var f = freqOf(card);
          var cur = read();
          if (cur[name]) { delete cur[name]; }
          else { cur[name] = { f: f, at: Date.now() }; }
          write(cur);
          label(b, !!cur[name]);
          b.setAttribute('aria-pressed', cur[name] ? 'true' : 'false');
          var note = document.getElementById('nq-watch-note');
          if (note) note.textContent = cur[name] ? 'اتحفظت في قنواتك على الجهاز. هتلاقيها في صفحة التنبيهات.' : 'اتشالت من قنواتك.';
        });
      })(name, card, b);
      var host = card.querySelector('.pills') || card.querySelector('.body') || card;
      host.appendChild(b);
    }
    if (!document.getElementById('nq-watch-note')) {
      var p = document.createElement('p');
      p.id = 'nq-watch-note';
      p.className = 'note';
      p.setAttribute('role', 'status');
      p.style.margin = '10px 0 0';
      p.textContent = 'اللي بتتابعه بيتحفظ على جهازك، وبيبان في صفحة التنبيهات.';
      var anchor = document.querySelector('main .wrap, main') || document.body;
      anchor.appendChild(p);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
