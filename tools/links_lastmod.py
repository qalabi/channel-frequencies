#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""links_lastmod.py — شبكة روابط للفهرس + lastmod حقيقي في السايت ماب.

١) الفهرس: قسم «تصنيفات القنوات» + قسم «آخر التغييرات» (بلينكات لصفحات القنوات).
   ده العائلة التالتة اللي بتوصل كل قناة: القمر + التصنيف + الفهرس.
٢) السايت ماب: كل رابط ياخد تاريخ آخر تعديل حقيقي:
   - صفحة قناة  ← آخر تاريخ تغيير ليها في changes.json
   - صفحة قمر   ← أحدث تغيير في قنواته
   - صفحة تصنيف ← أحدث تغيير في قنواته
   - صفحة تانية ← تاريخ آخر كوميت ليها في git
   مفيش تواريخ متساوية بالمصادفة، ومفيش وقت رفع.

بيشتغل أكتر من مرة بأمان.
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://qalabi.github.io/channel-frequencies/'

def git_date(path):
    try:
        out = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', os.path.basename(path)],
                             cwd=ROOT, capture_output=True, text=True, timeout=20).stdout.strip()
        return out if re.match(r'^\d{4}-\d{2}-\d{2}$', out) else ''
    except Exception:
        return ''

def main():
    changes = json.load(open(os.path.join(ROOT, 'changes.json'), encoding='utf-8'))
    ch = changes.get('changes', [])
    per, per_pos, latest = {}, {}, ''
    for c in ch:
        dt = (c.get('date') or '').strip()
        if not dt:
            continue
        nm = (c.get('ch') or '').strip()
        for k in (c.get('to_key') or '', c.get('from_key') or c.get('key') or ''):
            if k and nm:
                per[(k, nm)] = max(per.get((k, nm), ''), dt)
                per_pos[k] = max(per_pos.get(k, ''), dt)
        latest = max(latest, dt)
    cmap = json.load(open(os.path.join(ROOT, 'data', 'chanmap.json'), encoding='utf-8'))
    # تاريخ مصدر التردد لكل قناة (لللي مالهاش سجل تغيير) — أدق من تاريخ الرفع
    data = json.load(open(os.path.join(ROOT, 'data.json'), encoding='utf-8'))
    tp_date = {}
    for p_ in data['positions']:
        for t in p_['transponders']:
            dt = (t.get('date') or '').strip()
            if not dt:
                continue
            for c in t.get('ch', []):
                k = (p_['key'], c['n'])
                tp_date[k] = max(tp_date.get(k, ''), dt)
    gen_date = (data.get('generated') or '').strip()
    cats = json.load(open(os.path.join(ROOT, 'data', 'cats.json'), encoding='utf-8'))
    pos_files = {}
    for key, v in cmap.items():
        pass
    # ملفات الأقمار من الصفحات نفسها
    for f in os.listdir(ROOT):
        m = re.fullmatch(r'([a-z0-9-]+)\.html', f)
        if m and m.group(1) in per_pos:
            pos_files[f] = m.group(1)

    # ---------- ١) الفهرس ----------
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    cat_ul = ''.join('<li><a href="%s.html">%s <span class="rmeta">(%d)</span></a></li>'
                     % (c['slug'], c['ar'], c['n']) for c in cats)
    def page_of(c):
        for k in (c.get('to_key') or '', c.get('from_key') or c.get('key') or ''):
            v = cmap.get('%s|%s' % (k, c.get('ch') or ''))
            if v:
                return v['file']
        return ''
    KIND = {'removed': 'خرج من البث', 'added': 'اتضاف', 'moved': 'انتقل تردد',
            'changed': 'اتغيّر تردده'}
    rows, seen_ch = [], set()
    for c in sorted(ch, key=lambda x: (x.get('date') or ''), reverse=True):
        f, nm = page_of(c), (c.get('ch') or '')
        link = '<a href="%s">%s</a>' % (f.replace('channels/', 'channels/'), nm) if f else nm
        if not f:
            continue          # التغيير لقناة مالهاش صفحة = مش رابط، مش بنعرضه هنا
        sig = ((c.get('ch') or ''), (c.get('pos') or c.get('from_pos') or ''))
        if sig in seen_ch:
            continue
        seen_ch.add(sig)
        if len(rows) >= 12:
            continue
        rows.append('<li>%s <span class="rmeta">%s · %s · %s</span></li>'
                    % (link, KIND.get(c.get('type') or '', 'اتغيّر'),
                       (c.get('pos') or c.get('from_pos') or ''), c.get('date') or ''))
    block = ('''  <!-- NETWORK -->\n'''
             '''  <section class="block" id="cats">\n    <h2>تصنيفات القنوات</h2>\n'''
             '''    <ul class="chans">''' + cat_ul + '''</ul>\n  </section>\n'''
             '''  <section class="block" id="latest">\n    <h2>آخر التغييرات</h2>\n'''
             '''    <ul class="chans">''' + ''.join(rows) + '''</ul>\n'''
             '''    <p><a href="changes.html">كل التغييرات</a></p>\n  </section>\n'''
             '''  <!-- /NETWORK -->\n''')
    if '<!-- NETWORK -->' in idx:
        idx = re.sub(r'  <!-- NETWORK -->.*?  <!-- /NETWORK -->\n', block, idx, count=1, flags=re.S)
    else:
        anchor = '  <section class="block">\n    <h2>لم تجد قناتك؟</h2>'
        if anchor in idx:
            idx = idx.replace(anchor, block + anchor, 1)
        else:
            idx = idx.replace('</main>', block + '</main>', 1)
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(idx)

    # ---------- ٢) السايت ماب ----------
    sm_path = os.path.join(ROOT, 'sitemap.xml')
    sm = open(sm_path, encoding='utf-8').read()
    blocks = re.findall(r'<url>.*?</url>', sm, re.S)
    def lastmod_of(url):
        rel = url[len(BASE):]
        if rel.startswith('channels/'):
            for key, v in cmap.items():
                if v['file'] == rel:
                    pos, nm = key.split('|', 1)
                    return per.get((pos, nm)) or tp_date.get((pos, nm)) or gen_date or per_pos.get(pos) or latest
            return latest
        if rel in pos_files:
            pk = pos_files[rel]
            ds = [tp_date.get(k, '') for k in tp_date if k[0] == pk]
            return per_pos.get(pk) or max([d for d in ds if d], default='') or gen_date or latest
        if rel.startswith('cat-'):
            ds = [per.get(tuple(k.split('|', 1)), '') for k, v in cmap.items()
                  if 'cat-' + re.sub(r'[^a-z0-9]+', '-', (v.get('cat') or '').lower()).strip('-') + '.html' == rel]
            ds2 = [tp_date.get(k, '') for k, v in cmap.items()
                   if 'cat-' + re.sub(r'[^a-z0-9]+', '-', (v.get('cat') or '').lower()).strip('-') + '.html' == rel]
            return max([d for d in ds + ds2 if d], default='') or gen_date or latest
        return git_date(os.path.join(ROOT, rel)) or latest
    out, seen = [], set()
    for b in blocks:
        loc = re.search(r'<loc>([^<]+)</loc>', b).group(1)
        rel_chk = loc[len(BASE):]
        if rel_chk.endswith('.html') and not os.path.exists(os.path.join(ROOT, rel_chk)):
            continue          # صفحة اتشالت من الريبو = تتشال من الخريطة
        seen.add(loc)
        b2 = re.sub(r'<lastmod>[^<]*</lastmod>', '<lastmod>%s</lastmod>' % lastmod_of(loc), b, count=1)
        out.append(b2)
    added = 0
    for c in cats:
        loc = BASE + c['slug'] + '.html'
        if loc in seen:
            continue
        ds = [per.get(tuple(k.split('|', 1)), '') for k, v in cmap.items()
              if 'cat-' + re.sub(r'[^a-z0-9]+', '-', (v.get('cat') or '').lower()).strip('-') + '.html' == c['slug'] + '.html']
        lm = max([d for d in ds if d], default=latest) or latest
        out.append('<url><loc>%s</loc><lastmod>%s</lastmod></url>' % (loc, lm))
        added += 1
    head = sm[:sm.index('<url>')]
    open(sm_path, 'w', encoding='utf-8').write(head + '\n'.join(out) + '\n</urlset>\n')

    # تقرير
    dates = {}
    for b in out:
        lm = re.search(r'<lastmod>([^<]*)</lastmod>', b).group(1)
        dates[lm] = dates.get(lm, 0) + 1
    print('روابط الخريطة: %d (+%d تصنيف) · توزيع التواريخ: %s' % (len(out), added,
          ' · '.join('%s:%d' % (k, v) for k, v in sorted(dates.items(), reverse=True)[:6])))
    print('الفهرس: تصنيفات %d · آخر تغييرات %d' % (len(cats), len(rows)))

if __name__ == '__main__':
    main()
