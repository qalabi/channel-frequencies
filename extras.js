/* إضافات صفحة الترددات: أرقام حقيقية محسوبة من البيانات نفسها، وبيانات
   البحث دايمًا على آخر تحديث، وتسجيل العمل أوفلاين.
   كل حاجة هنا اختيارية: لو أي جزء فشل، الصفحة بتفضل زي ما هي. */
(function () {
  'use strict';

  /* أرقام لاتينية: الرقم العربي ٥ بيبان زي دايرة وبيتقرا غلط كصفر على الشاشات الصغيرة */
  var num = function (n) {
    var lang = window.CF_LANG || (document.documentElement && document.documentElement.lang) || 'ar';
    return window.CF_NUMBER ? window.CF_NUMBER(n, lang) : Number(n).toLocaleString('en-US');
  };

  function setText(id, v) { var el = document.getElementById(id); if (el) el.textContent = v; }

  /* HD من علم البيانات الأول، ومن اسم القناة لو العلم مش موجود */
  function hdOf(c) { return ('hd' in c) ? !!c.hd : /HD/i.test(c.n || ''); }

  /* الأرقام اللي فوق: أقمار، ترددات، قنوات، مفتوحة، HD */
  function paintStats(stats) {
    var b = document.querySelectorAll('.kpis .kpi b');
    if (b.length >= 5) {
      b[0].textContent = num(stats.sats);
      b[1].textContent = num(stats.tp);
      b[2].textContent = num(stats.ch);
      b[3].textContent = num(stats.open);
      b[4].textContent = num(stats.hd);
    }
    var lede = document.querySelector('.hero .lede');
    if (lede) {
      var summaryLang = window.CF_LANG || (document.documentElement && document.documentElement.lang) || 'ar';
      var summary = num(stats.tp) + ' تردد و' + num(stats.ch) + ' قناة على ' + num(stats.sats) + ' أقمار: نايل سات، بدر، هوت بيرد، تركسات ويوتلسات 8.';
      if (summaryLang !== 'ar' && window.CF_FMT_APPLY) {
        try { summary = window.CF_FMT_APPLY(summary, summaryLang) || summary; } catch (e) {}
      }
      lede.textContent = summary;
    }
    setText('why-ch', num(stats.ch));
    setText('why-tp', num(stats.tp));
    setText('why-date', stats.date || '—');
    var footDate = document.getElementById('foot-data-date');
    if (footDate && /^\d{4}-\d{2}-\d{2}$/.test(stats.date)) {
      var time = footDate.querySelector('time');
      if (time) { time.dateTime = stats.date; time.textContent = stats.date; footDate.hidden = false; }
    }
    var note = document.getElementById('why-stale');
    if (note && stats.inlineStale) note.hidden = false;
  }

  /* كروت الأقمار فوق: أعداد كل قمر من نفس البيانات، مش من وقت التوليد */
  function paintSats(data) {
    var per = {};
    (data.positions || []).forEach(function (p) {
      var ch = 0, open = 0, hd = 0;
      (p.transponders || []).forEach(function (t) {
        (t.ch || []).forEach(function (c) { ch++; if (!c.enc) open++; if (hdOf(c)) hd++; });
      });
      per[p.key] = { ch: ch, tp: (p.transponders || []).length, open: open, hd: hd };
    });
    document.querySelectorAll('a.satcard').forEach(function (a) {
      var key = (a.getAttribute('href') || '').replace(/\.html?$/i, '');
      var v = per[key];
      if (!v) return;
      var span = a.querySelector('span'), em = a.querySelector('em');
      if (span) span.textContent = num(v.ch) + ' قناة · ' + num(v.tp) + ' تردد';
      if (em) em.textContent = num(v.open) + ' مفتوحة · ' + num(v.hd) + ' HD';
    });
  }

  function computeStats(data) {
    var tp = 0, ch = 0, open = 0, hd = 0;
    (data.positions || []).forEach(function (p) {
      (p.transponders || []).forEach(function (t) {
        tp++;
        (t.ch || []).forEach(function (c) {
          ch++;
          if (!c.enc) open++;
          if (hdOf(c)) hd++;
        });
      });
    });
    return { sats: (data.positions || []).length, tp: tp, ch: ch, open: open, hd: hd, date: data.generated || '' };
  }

  /* نفس شكل __CH__ اللي الصفحة بتقرا منه، مبني من data.json */
  function toChArray(data) {
    var arr = [];
    (data.positions || []).forEach(function (p) {
      (p.transponders || []).forEach(function (t) {
        (t.ch || []).forEach(function (c) {
          var spec = [p.ar, String(t.f), t.pol, String(t.sr), t.fec || '', (t.std || '') + (t.mod ? ' ' + t.mod : ''), c.enc ? 1 : 0, t.date || '', ''];
          var found = null;
          for (var i = 0; i < arr.length; i++) if (arr[i][0] === c.n) { found = arr[i]; break; }
          if (found) { found[4].push(p.ar); found[5].push(spec); }
          else arr.push([c.n, c.cat || '', c.enc ? 1 : 0, 0, [p.ar], [spec]]);
        });
      });
    });
    return arr;
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        var b = document.getElementById('why-offline');
        if (b) b.hidden = false;
        return reg;
      }).catch(function () { /* بدون أوفلاين، الصفحة شغالة عادي */ });
    });
  }

  function installButton() {
    var btn = document.getElementById('why-install');
    if (!btn) return;
    var prompt = null;
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      prompt = e;
      btn.hidden = false;
    });
    btn.addEventListener('click', function () {
      if (!prompt) return;
      prompt.prompt();
      prompt = null;
      btn.hidden = true;
    });
  }

  registerSW();
  installButton();

  fetch('data.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var stats = computeStats(data);
      var inline = window.__CH__ || [];
      var fresh = window.__CH_FRESH__ || null;
      stats.inlineStale = false;

      var cachedDate = '';
      if (fresh) {
        try {
          var cached = JSON.parse(localStorage.getItem('nitaq:ch:v1') || 'null');
          cachedDate = cached && cached.date || '';
        } catch (e) {}
      }
      var cacheUpdated = false;
      if (fresh && /^\d{4}-\d{2}-\d{2}$/.test(stats.date) &&
          (!/^\d{4}-\d{2}-\d{2}$/.test(cachedDate) || stats.date > cachedDate)) {
        try {
          var updated = toChArray(data);
          localStorage.setItem('nitaq:ch:v1', JSON.stringify({ date: stats.date, arr: updated }));
          window.__CH_FRESH__ = updated;
          window.__CH__ = updated;
          fresh = updated;
          cacheUpdated = true;
        } catch (e) {}
      }

      /* البيانات المدمجة أقدم من data.json؟ بنحفظ الأحدث، وبنعيد تحميل الصفحة مرة واحدة
         لو الزائر لسه ما بدأش يكتب. بعد كده البحث بيفضل على أحدث نسخة من غير إعادة تحميل. */
      var currentPairs = 0;
      for (var i = 0; i < inline.length; i++) currentPairs += (inline[i][5] || []).length;
      var stale = (!fresh && Math.abs(currentPairs - stats.ch) > 0) || cacheUpdated;
      if (!fresh || cacheUpdated) {
        try {
          if (!fresh) {
            var arr = toChArray(data);
            localStorage.setItem('nitaq:ch:v1', JSON.stringify({ date: stats.date, arr: arr }));
          }
          var q = document.getElementById('q');
          var untouched = !q || (!q.value && document.activeElement !== q);
          if (stale && untouched && !sessionStorage.getItem('nitaq:reloaded')) {
            sessionStorage.setItem('nitaq:reloaded', '1');
            stats.inlineStale = true;
            paintStats(stats);
            location.reload();
            return;
          }
        } catch (e) { /* التخزين ممتلئ أو مقفول: بنكمل بالبيانات المدمجة */ }
      }
      if (fresh) stats.inlineStale = false;
      paintStats(stats);
      paintSats(data);
    })
    .catch(function () { /* البيانات مش متاحة: الأرقام المكتوبة في الصفحة بتفضل زي ما هي */ });
})();
