#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""catgen.py — صفحات التصنيفات + ربط كل صفحة قناة بتصنيفها.

ليه: كل صفحة قناة كانت موصولة من صفحة القمر بس، فالقناة طرف معلّق في صفحة واحدة
مش جزء من شبكة. هنا كل قناة بتتوصّل من تلات عائلات:
  1) صفحة القمر (زي ما هي)
  2) صفحة التصنيف (المولّدة هنا)
  3) الفهرس: قسم «تصنيفات» + قسم «آخر التغييرات» (بيتبني في build.py)

بيانات مشتركة بتتكتب لـ build.py:
  data/chanmap.json  {poskey|name: {"file": ..., "cat": ...}}
  data/cats.json     [{slug, name, ar, n}]

بيشتغل أكتر من مرة بأمان (idempotent).
"""
import json, os, re, glob, html, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
import sys
sys.path.insert(0, ROOT)
import build  # noqa: E402  (نستخدم head/esc/FOOT/CSS بتاعته عشان الشكل يبقى واحد)

AR = {
    'General': 'عامة', 'Various': 'منوّعة', 'Sport': 'رياضة', 'News': 'أخبار',
    'Movies': 'أفلام', 'Entertainment': 'ترفيه', 'Documentaries': 'وثائقية',
    'Children': 'أطفال', 'Religious': 'دينية', 'Music': 'موسيقى', 'Series': 'مسلسلات',
    'Regional': 'إقليمية', 'Business': 'أعمال واقتصاد', 'Cultural': 'ثقافية',
    'Lifestyle': 'أسلوب حياة', 'Cooking': 'طبخ', 'Presentations': 'عروض',
    'Politics': 'سياسة', 'History': 'تاريخ', 'Racing': 'سباقات', 'Travel': 'سفر',
    'Comedy': 'كوميديا', 'Game': 'ألعاب', 'Teleshopping': 'تسوّق',
    'Pay per View': 'دفع مقابل المشاهدة', 'Chat': 'دردشة', 'Real TV': 'تلفزيون الواقع',
    'Talk shows': 'برامج حوارية', 'Weather': 'طقس', 'Health': 'صحة',
}
SKIP = {'Adult', 'Erotic'}  # مش بنولّد صفحات عامة للمحتوى ده

def slug(cat):
    s = re.sub(r'[^a-z0-9]+', '-', cat.lower()).strip('-')
    return 'cat-' + (s or 'other')   # تصنيف عربي بحت (زي «بدون تصنيف») مالوش slug لاتيني

def page_index():
    """(poskey, name) -> filename من صفحات القنوات نفسها"""
    m = {}
    for f in glob.glob(os.path.join(ROOT, 'channels', '*.html')):
        h = open(f, encoding='utf-8').read()
        nm = re.search(r'<h1>تردد (.+?)</h1>', h)
        pos = re.search(r'<a href="\.\./([a-z0-9-]+)\.html">[^<]*</a> / <span>', h)
        if nm and pos:
            m[(pos.group(1), nm.group(1).strip())] = 'channels/' + os.path.basename(f)
    return m

AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']

def ar_date(iso):
    try:
        y, m, d = iso.split('-')
        return '%d %s %s' % (int(d), AR_MONTHS[int(m) - 1], y)
    except Exception:
        return iso

def main():
    data = json.load(open(os.path.join(ROOT, 'data.json'), encoding='utf-8'))
    build.gen = ar_date(data.get('generated') or '')
    pmap = page_index()

    # تصنيف كل قناة + تجميع
    cat_of, bycat = {}, {}
    for p in data['positions']:
        for t in p['transponders']:
            for c in t.get('ch', []):
                key = (p['key'], c['n'])
                cat = (c.get('cat') or '').strip() or 'بدون تصنيف'
                cat_of.setdefault(key, cat)
    # القنوات اللي خرجت من data.json لسه ليها صفحات — تصنيفها من شارة الصفحة نفسها
    for (poskey, name), f in pmap.items():
        cat = cat_of.get((poskey, name))
        if not cat:
            h = open(os.path.join(ROOT, f), encoding='utf-8').read()
            m = re.search(r'<div class="badges">\s*<span class="badge">([^<]+)</span>', h)
            cat = (m.group(1).strip() if m else '') or 'بدون تصنيف'
            cat_of[(poskey, name)] = cat
        bycat.setdefault(cat, []).append((name, f))

    cats = []
    for cat, rows in sorted(bycat.items(), key=lambda kv: -len(kv[1])):
        if cat in SKIP:
            continue
        by_name = {}
        for nm, f in rows:
            by_name.setdefault(nm, []).append(f)
        uniq = sorted(((nm, fs) for nm, fs in by_name.items()), key=lambda r: r[0].lower())
        cats.append({'slug': slug(cat), 'name': cat, 'ar': AR.get(cat, cat),
                     'n': len(uniq), 'rows': uniq})

    # ١) صفحات التصنيفات
    for c in cats:
        title = 'قنوات %s — %d قناة بتردداتها' % (c['ar'], c['n'])
        desc = ('قائمة قنوات تصنيف %s (%d قناة) على الأقمار: نايل سات وبدر وهوت بيرد وتركسات ويوتلسات. '
                'كل قناة بلينك صفحتها وترددها.' % (c['ar'], c['n']))
        body = [build.head(title, desc, c['slug'] + '.html')]
        items = ''.join(
            '<li><a href="../%s">%s</a>%s</li>' % (
                fs[0], html.escape(n),
                (' <span class="rmeta">(%d تردد)</span>' % len(fs)) if len(fs) > 1 else '')
            for n, fs in c['rows'])
        others = ''.join(
            '<li><a href="%s.html">%s <span class="rmeta">(%d)</span></a></li>' % (o['slug'], html.escape(o['ar']), o['n'])
            for o in cats if o['slug'] != c['slug'])[:6000]
        body.append("""
<main class="wrap">
  <nav class="crumbs"><a href="index.html">الرئيسية</a> / <span>تصنيف: %s</span></nav>
  <h1>قنوات %s</h1>
  <p class="lede">%d قناة في هذا التصنيف، كل واحدة بلينك صفحتها التي فيها التردد ومعدل الترميز.</p>
  <section class="block">
    <h2>القنوات</h2>
    <ul class="chans">%s</ul>
  </section>
  <section class="block">
    <h2>تصنيفات تانية</h2>
    <ul class="chans">%s</ul>
  </section>
</main>
""" % (build.esc(c['ar']), build.esc(c['ar']), c['n'], items, others))
        body.append(build.FOOT.replace('{gen}', build.gen if hasattr(build, 'gen') else ''))
        body.append('</body>\n</html>\n')
        build.write_atomic(os.path.join(ROOT, c['slug'] + '.html'), ''.join(body))

    # ٢) ربط كل صفحة قناة بتصنيفها
    linked = 0
    for cat, rows in bycat.items():
        if cat in SKIP:
            continue
        c = next(x for x in cats if x['name'] == cat)
        for name, fs in rows:
            f = fs[0] if isinstance(fs, list) else fs
            path = os.path.join(ROOT, f)
            h = open(path, encoding='utf-8').read()
            block = ('<!-- CATLINK -->\n  <section class="block">\n'
                     '    <h2>التصنيف</h2>\n'
                     '    <p>القناة دي ضمن تصنيف <a href="../%s.html">%s</a> — '
                     'شوف كل قنوات التصنيف (%d قناة).</p>\n'
                     '  </section>\n  <!-- /CATLINK -->\n' % (c['slug'], build.esc(c['ar']), c['n']))
            if '<!-- CATLINK -->' in h:
                h = re.sub(r'<!-- CATLINK -->.*?<!-- /CATLINK -->\n', block, h, count=1, flags=re.S)
            else:
                h = h.replace('  <section class="block">', block + '  <section class="block">', 1)
            open(path, 'w', encoding='utf-8').write(h)
            linked += 1

    # ٣) بيانات مشتركة لـ build.py
    os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
    json.dump({('%s|%s' % k): {'file': v, 'cat': cat_of.get(k, '')} for k, v in pmap.items()},
              open(os.path.join(ROOT, 'data', 'chanmap.json'), 'w', encoding='utf-8'),
              ensure_ascii=False)
    json.dump([{k: c[k] for k in ('slug', 'name', 'ar', 'n')} for c in cats],
              open(os.path.join(ROOT, 'data', 'cats.json'), 'w', encoding='utf-8'),
              ensure_ascii=False)
    print('تصنيفات: %d · صفحات قنوات مربوطة: %d' % (len(cats), linked))

if __name__ == '__main__':
    main()
