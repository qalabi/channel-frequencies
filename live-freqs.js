/* تردد — الترددات الحيّة على صفحات الأقمار.
   بيقرا data.json (اللي بيتحدّث كل يوم) وقت فتح الصفحة، ويصحّح التردد
   والاستقطاب اللي مكتوبين في كارت كل قناة، وتاريخ ومواصفات كل تردد.
   مبيلمسش التصميم ولا الترتيب، ولو التحميل فشل الصفحة بتفضل زي ما هي
   بالأرقام المدمجة فيها. */
(function () {
  'use strict';

  /* لينكات النسخة الإنجليزية وحاسبة توجيه الطبق في قائمة كل صفحة قمر.
     بتتحط هنا عشان الصفحات دي بتتولّد من build.py، والتعديل المباشر عليها بيتمسح. */
  try {
    var nav = document.querySelector('.topbar .nav');
    if (nav && !nav.querySelector('a[href="en/"]')) {
      var en = document.createElement('a');
      en.href = 'en/';
      en.textContent = 'English';
      nav.appendChild(en);
      var dish = document.createElement('a');
      dish.href = 'dish.html';
      dish.textContent = 'حاسبة الطبق';
      nav.appendChild(dish);
    }
  } catch (e) { /* القائمة مش موجودة: مفيش مشكلة */ }

  var POS = (location.pathname.split('/').pop() || '').replace(/\.html?$/i, '');
  if (!/^(nilesat-7w|eutelsat-8w|badr-26e|hotbird-13e|turksat-42e)$/.test(POS)) return;

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
                'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var POL_AR = { V: 'رأسي V', H: 'أفقي H', L: 'دائري شمال L', R: 'دائري يمين R' };
  var DAY = 864e5;

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]/g, '');
  }
  function r2(f) { return Math.round(f * 100) / 100; }
  function num(f) { return String(r2(f)); }
  function arDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    return m ? (+m[3]) + ' ' + MONTHS[+m[2] - 1] + ' ' + m[1] : '';
  }
  function ageDays(iso, base) {
    if (!iso || !base) return 1e9;
    return (base - Date.parse(iso + 'T00:00:00Z')) / DAY;
  }

  function apply(data) {
    var pos = null, i, j;
    var list = (data && data.positions) || [];
    for (i = 0; i < list.length; i++) if (list[i].key === POS) pos = list[i];
    if (!pos) return;

    var byName = {}, tps = {}, byFreq = {};
    (pos.transponders || []).forEach(function (t) {
      var f = r2(t.f), pol = t.pol;
      tps[f + pol] = t;
      (byFreq[f] = byFreq[f] || []).push(t);
      (t.ch || []).forEach(function (c) {
        var k = norm(c.n);
        if (!k) return;
        (byName[k] = byName[k] || []).push({ f: f, pol: pol });
      });
    });

    /* 1) كروت القنوات: التردد والاستقطاب */
    var cards = document.querySelectorAll('.chgrid .chcard');
    var changed = 0, polOnly = 0;
    for (i = 0; i < cards.length; i++) {
      var card = cards[i];
      var sub = card.querySelector('.sub');
      if (!sub) continue;
      var lat = card.querySelector('.lat'), nm = card.querySelector('.nm');
      var name = (lat ? lat.textContent : (nm ? nm.textContent : '')).trim();
      var cands = byName[norm(name)];
      if (!cands || !cands.length) continue;
      var m = /(\d{3,5}(?:\.\d+)?)\s*([HVLR])\s*$/.exec(sub.textContent);
      if (!m) continue;
      var curF = parseFloat(m[1]), curPol = m[2], pick = null, sameF = [];
      for (j = 0; j < cands.length; j++) if (Math.abs(cands[j].f - curF) < 0.02) sameF.push(cands[j]);
      for (j = 0; j < sameF.length; j++) if (sameF[j].pol === curPol) pick = sameF[j];
      if (!pick && sameF.length) pick = sameF[0];            /* نفس التردد، الاستقطاب اتصلّح */
      if (!pick && cands.length === 1) pick = cands[0];
      if (!pick) {                                            /* قناة على أكتر من تردد: الأقرب */
        pick = cands[0];
        for (j = 1; j < cands.length; j++) if (Math.abs(cands[j].f - curF) < Math.abs(pick.f - curF)) pick = cands[j];
      }
      var want = num(pick.f) + ' ' + pick.pol;
      if (num(curF) + ' ' + curPol === want) continue;
      sub.textContent = sub.textContent.replace(/(\d{3,5}(?:\.\d+)?)\s*([HVLR])\s*$/, want);
      card.setAttribute('data-fq', want);
      changed++;
      if (Math.abs(pick.f - curF) < 0.02) polOnly++;
    }

    /* 2) كروت الترددات: التاريخ والحالة والمواصفات */
    var gen = data.generated ? Date.parse(data.generated + 'T00:00:00Z') : 0;
    var arts = document.querySelectorAll('article.tp');
    for (i = 0; i < arts.length; i++) {
      var a = arts[i];
      var rep = a.querySelector('button.report');
      var mm = /^[0-9A-Z]+-([\d.]+)-([HVLR])$/.exec((rep && rep.getAttribute('data-tp')) || '');
      if (!mm) continue;
      var af = r2(parseFloat(mm[1])), apol = mm[2];
      var t = tps[af + apol];
      if (!t && byFreq[af] && byFreq[af].length === 1) {          /* نفس التردد، الاستقطاب اتصلّح */
        t = byFreq[af][0];
        var polEl = a.querySelector('.tp-freq .pol');
        if (polEl) polEl.textContent = t.pol;
      }
      var meta = a.querySelector('.tp-meta');
      if (!meta) continue;
      var dateSpan = meta.querySelector('span'), badge = meta.querySelector('.badge');
      if (!t) {
        if (mm[2] !== 'L' && mm[2] !== 'R' && badge) {
          badge.className = 'badge unknown';
          badge.textContent = 'غير موجود في تحديث المصدر';
        }
        continue;
      }
      var iso = t.date || '';
      if (dateSpan) dateSpan.textContent = 'آخر تحديث: ' + (iso ? arDate(iso) : 'غير مسجّل');
      if (badge) {
        if (!iso) { badge.className = 'badge unknown'; badge.textContent = 'تاريخ غير مسجّل'; }
        else if (ageDays(iso, gen) <= 7) { badge.className = 'badge fresh'; badge.textContent = 'محدّث حديثًا'; }
        else { badge.className = 'badge old'; badge.textContent = 'محتاج مراجعة'; }
      }
      var lis = a.querySelectorAll('.tp-specs li');
      var vals = [POL_AR[t.pol] || t.pol, String(t.sr || ''),
                  t.fec || '', (t.std || '') + (t.mod ? ' ' + t.mod : ''), t.sat || ''];
      for (j = 0; j < lis.length && j < vals.length; j++) {
        if (!vals[j]) continue;
        var b = lis[j].querySelector('b');
        if (b) lis[j].innerHTML = '<b>' + b.textContent + '</b> ' + vals[j];
      }
    }

    /* 3) العدّاد اللي فوق: كام تردد اتحدّث خلال 7 أيام */
    var kpis = document.querySelectorAll('.kpis .kpi');
    if (kpis.length && gen) {
      var fresh = 0;
      (pos.transponders || []).forEach(function (t) { if (ageDays(t.date, gen) <= 7) fresh++; });
      var b2 = kpis[kpis.length - 1].querySelector('b');
      if (b2) b2.textContent = fresh;
    }

    /* 4) الملاحظة اللي فوق: التاريخ العام، مع توضيح العزل على بدر فقط */
    var note = document.querySelector('p.note');
    if (note && data.generated) {
      var noteText = 'آخر تحديث لبيانات الترددات على KingOfSat هو <b>'
        + arDate(data.generated) + '</b>';
      var quarantine = data.quarantined_positions && data.quarantined_positions[POS];
      if (POS === 'badr-26e' && quarantine && quarantine.status === 'quarantined') {
        noteText += '، ونُبقي بيانات بدر من اللقطة السابقة لأن تغييرات تردداته لم تتأكد بعد';
      }
      note.innerHTML = noteText + '.';
    }

    /* 5) الفوتر: يعرض تاريخ التحديث اليومي */
    var d = arDate(data.generated);
    var fn = document.querySelector('footer .foot-note');
    if (fn) {
      fn.innerHTML = 'البيانات من كتالوج <a href="https://en.kingofsat.tv/" target="_blank" rel="nofollow noopener">KingOfSat</a>'
        + ' (en.kingofsat.tv)، آخر تحديث للمصدر <b>' + d + '</b>.'
        + ' تتغيّر الترددات عندما تعدّل القنوات بثّها، والتاريخ المكتوب على كل تردد هو تاريخ آخر تعديل مسجّل عند المصدر لا تاريخ تجربة شخصية.';
    }
    var fm = document.querySelector('footer .foot-meta');
    if (fm) {
      fm.innerHTML = 'بيانات الترددات من KingOfSat بتتحدّث يوميًا (آخر تحديث: <b>' + d + '</b>)،'
        + ' وقايمة القنوات وعددها من لقطة الصفحة الأصلية.'
        + ' التغييرات التي حدثت بعد ذلك في <a href="alerts.html">تنبيهات الترددات</a>'
        + ' · <a href="index.html">كل الأقمار</a> · <a href="guide.html">دليل الرسيفر</a>';
    }

    document.documentElement.setAttribute('data-fq-live', '1');
    window.__fqLive = { ok: true, pos: POS, generated: data.generated, changed: changed, polOnly: polOnly };
  }

  function start() {
    if (!window.fetch) return;
    fetch('data.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d) apply(d); else window.__fqLive = { ok: false, pos: POS }; })
      .catch(function () { window.__fqLive = { ok: false, pos: POS }; });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
