#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""طبقة الفهرسة لترددات: hreflang متبادل لكل صفحة + بدائل اللغات في السايت ماب.

الدلائل الضخمة بتفضل على ?lang=xx (مفيش ملف لكل لغة)، فالتخطيط كده:
  - العربي على رابطه الأصلي، وكل لغة على نفس الرابط + ?lang=xx
  - 13 سطر hreflang في كل صفحة: الـ12 لغة + x-default = العربي (كل نسخة بتشاور على نفسها)
  - السايت ماب: كل رابط ومعاه نفس الـ13 بديل

بيشتغل على الملفات المولّدة نفسها (البناء الأصلي مش شغال من غير data.json جديد)،
وبيدعم التكرار: بيشيل أي hreflang قديم الأول. ونفس المنطق مضاف في build.py
لأي بناء جاي.
"""
import glob
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = 'https://qalabi.github.io/channel-frequencies/'
LANGS = ['ar', 'en', 'fr', 'es', 'de', 'pt', 'ru', 'zh', 'hi', 'id', 'tr', 'ur']


def alt_url(path, lang):
    if lang == 'ar':
        return BASE + path
    sep = '&' if '?' in path else '?'
    return BASE + path + sep + 'lang=' + lang


def links(path):
    out = []
    for l in LANGS:
        out.append('<link rel="alternate" hreflang="%s" href="%s">' % (l, alt_url(path, l)))
    out.append('<link rel="alternate" hreflang="x-default" href="%s">' % alt_url(path, 'ar'))
    return ''.join(out)


def main():
    files = [f for f in glob.glob(os.path.join(HERE, '*.html'))] + \
            [f for f in glob.glob(os.path.join(HERE, 'channels', '*.html'))]
    n = 0
    for f in files:
        s = open(f, encoding='utf-8').read()
        m = re.search(r'<link rel="canonical" href="([^"]+)">', s)
        if not m:
            continue
        canon = m.group(1)
        if not canon.startswith(BASE):
            continue
        path = canon[len(BASE):] or ''
        s2 = re.sub(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">', '', s)
        s2 = s2.replace(m.group(0), m.group(0) + links(path), 1)
        if s2 != s:
            open(f, 'w', encoding='utf-8').write(s2)
            n += 1

    # السايت ماب: نفس الروابط + بدائل اللغات
    smp = os.path.join(HERE, 'sitemap.xml')
    if os.path.exists(smp):
        sm = open(smp, encoding='utf-8').read()
        locs = re.findall(r'<loc>([^<]+)</loc>', sm)
        out = ['<?xml version="1.0" encoding="UTF-8"?>',
               '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
        for loc in locs:
            path = loc[len(BASE):] if loc.startswith(BASE) else loc
            lastmod = ''
            mm = re.search(re.escape(loc) + r'</loc><lastmod>([^<]+)</lastmod>', sm)
            if mm:
                lastmod = '<lastmod>%s</lastmod>' % mm.group(1)
            line = '<url><loc>%s</loc>%s' % (loc, lastmod)
            for l in LANGS:
                line += '<xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % (l, alt_url(path, l))
            line += '<xhtml:link rel="alternate" hreflang="x-default" href="%s"/>' % alt_url(path, 'ar')
            out.append(line + '</url>')
        out.append('</urlset>')
        open(smp, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
        print('sitemap urls:', len(locs))
    print('pages updated:', n, 'of', len(files))


if __name__ == '__main__':
    main()
