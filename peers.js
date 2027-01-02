/* تردد — قنوات نفس التردد + نسخ التردد جاهز للرسيفر.
   الفكرة من KingOfSat: صفحة التردد عندهم بتعرض كل قنواته، فالواحد بيتأكد إنه على التردد الصح
   وبيعرف إيه تاني المفروض يظهر لما يعمل بحث على الرسيفر.
   كل الحساب محلي من نفس بيانات الصفحة (window.__CH__) — مفيش أي طلب شبكة. */
(function () {
  'use strict';

  var LBL = 'قنوات التردد', COPY = 'نسخ', COPIED = 'تم النسخ';
  var MAX = 40;

  function txt(el) { return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* كل القنوات اللي على نفس القمر ونفس التردد */
  function peersOf(sat, freq, selfName) {
    var D = window.__CH__ || [], out = [];
    for (var i = 0; i < D.length; i++) {
      var c = D[i], occ = c[5] || [];
      for (var j = 0; j < occ.length; j++) {
        var o = occ[j];
        if (o[0] === sat && String(o[1]) === String(freq)) {
          out.push({ ar: c[1] || c[0], lat: c[0] || '', url: o[8] || '', enc: !!o[6], hd: !!c[3], self: (c[1] || c[0]) === selfName });
          break;
        }
      }
    }
    return out;
  }

  function listHTML(list, n) {
    var h = '<div class="peer-wrap"><p class="peer-head">على نفس التردد <b>' + n + '</b> قناة — هذه هي التي يُفترض أن تظهر عندما تبحث على الرسيفر:</p><ul class="peer-list">';
    var shown = 0;
    for (var i = 0; i < list.length && shown < MAX; i++) {
      var p = list[i];
      h += '<li' + (p.self ? ' class="peer-self"' : '') + '>' +
        '<a href="' + esc(p.url) + '">' + esc(p.ar) + '</a>' +
        (p.lat ? ' <span class="peer-lat">' + esc(p.lat) + '</span>' : '') +
        (p.hd ? ' <span class="peer-tag">HD</span>' : '') +
        ' <span class="peer-tag ' + (p.enc ? 'lock' : 'open') + '">' + (p.enc ? 'مشفّرة' : 'مفتوحة') + '</span>' +
        '</li>';
      shown++;
    }
    if (list.length > shown) h += '<li class="peer-more">و' + (list.length - shown) + ' قناة كمان على نفس التردد.</li>';
    return h + '</ul></div>';
  }

  function mkPeerBtn(n) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'peer-btn';
    b.setAttribute('aria-expanded', 'false');
    b.textContent = LBL + ' (' + n + ')';
    return b;
  }

  function mkCopyBtn() {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-btn';
    b.textContent = COPY;
    return b;
  }

  function decorate() {
    var body = document.getElementById('result-body');
    if (!body) return;
    var rows = body.querySelectorAll('tr');
    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (tr.classList.contains('peer-row') || tr.getAttribute('data-peers') === '1') continue;
      var nm = tr.querySelector('td.nm'), fc = tr.querySelector('td.f'), pos = tr.querySelector('td.pos');
      if (!nm || !fc || !pos) continue;
      var a = nm.querySelector('a');
      var selfUrl = a ? a.getAttribute('href') : '';
      var list = peersOf(txt(pos), txt(fc), a ? txt(a) : txt(nm));
      tr.setAttribute('data-peers', '1');

      /* نسخ التردد كامل زي ما بيتكتب في الرسيفر */
      if (!fc.querySelector('.copy-btn')) {
        var cells = tr.children;
        var line = [txt(fc)];
        for (var k = 2; k < 5 && k < cells.length; k++) { var v = txt(cells[k]); if (v && v !== '—') line.push(v); }
        var cb = mkCopyBtn(), val = line.join(' ');
        cb.addEventListener('click', function (v, b) {
          return function () {
            var done = function () { b.textContent = COPIED; setTimeout(function () { b.textContent = COPY; }, 1600); };
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, done);
            else done();
          };
        }(val, cb));
        fc.appendChild(cb);
      }

      /* قنوات نفس التردد — تفتح تحت الصف نفسه */
      if (list.length > 1 && !nm.querySelector('.peer-btn')) {
        var pb = mkPeerBtn(list.length);
        pb.addEventListener('click', function (btn, lst, row) {
          return function () {
            var open = btn.getAttribute('aria-expanded') === 'true';
            var next = row.nextElementSibling;
            if (open) {
              if (next && next.classList.contains('peer-row')) next.parentNode.removeChild(next);
              btn.setAttribute('aria-expanded', 'false');
              return;
            }
            var tr2 = document.createElement('tr');
            tr2.className = 'peer-row';
            var td = document.createElement('td');
            td.colSpan = row.children.length;
            td.innerHTML = listHTML(lst, lst.length);
            tr2.appendChild(td);
            row.parentNode.insertBefore(tr2, row.nextSibling);
            btn.setAttribute('aria-expanded', 'true');
          };
        }(pb, list, tr));
        nm.appendChild(pb);
      }
    }
  }

  function style() {
    if (document.getElementById('peer-css')) return;
    var s = document.createElement('style');
    s.id = 'peer-css';
    s.textContent =
      '.peer-btn{margin-inline-start:6px;border:1px solid #d6dae2;background:#f6f8fb;color:#1d4f4a;' +
      'border-radius:999px;padding:1px 8px;font:600 11px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;cursor:pointer}' +
      '.peer-btn[aria-expanded="true"]{background:#1d4f4a;border-color:#1d4f4a;color:#fff}' +
      '.copy-btn{margin-inline-start:6px;border:1px solid #d6dae2;background:#fff;color:#41505f;' +
      'border-radius:999px;padding:1px 7px;font:600 11px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;cursor:pointer}' +
      '.peer-row>td{background:#f7faf9;padding:0}' +
      '.peer-wrap{padding:10px 12px 12px}' +
      '.peer-head{margin:0 0 6px;font:600 12px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;color:#41505f}' +
      '.peer-list{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px 10px}' +
      '.peer-list li{font:400 13px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}' +
      '.peer-list a{color:#1d4f4a;text-decoration:none;border-bottom:1px solid rgba(29,79,74,.25)}' +
      '.peer-self a{font-weight:700}' +
      '.peer-lat{color:#8a8f99;font-size:11px}' +
      '.peer-tag{font:600 10px/1.6 system-ui,sans-serif;border-radius:6px;padding:0 5px;background:#eef2f6;color:#41505f}' +
      '.peer-tag.open{background:#e6f5ee;color:#12664a}.peer-tag.lock{background:#fdeee6;color:#8a3a12}' +
      '.peer-more{color:#8a8f99}';
    document.head.appendChild(s);
  }

  function start() {
    style();
    decorate();
    var body = document.getElementById('result-body');
    if (body && window.MutationObserver) {
      new MutationObserver(function () { decorate(); }).observe(body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
