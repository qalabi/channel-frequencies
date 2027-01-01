#!/usr/bin/env python3
"""postbuild.py — بيكمّل صفحات تردد بعد build.py.

build.py بيولّد index.html وصفحات الأقمار من data.json، وأي تعديل بيتعمل على
الملفات المولّدة بيتمسح مع أول توليد جديد. السكربت ده بيحط الزيادات بتاعتنا
بشكل متكرر وآمن (لو موجودة ما يكرّرهاش):

  - وسوم اللغة البديلة (hreflang) للنسخة الإنجليزية
  - سكربتات fresh.js و extras.js
  - البحث بيقرا أحدث بيانات محفوظة على الجهاز بدل المدمجة القديمة
  - لينكات «English» و«حاسبة الطبق» في القائمة
  - قسم «إيه اللي بيميّز تردد» فوق النتائج

الاستخدام بعد أي توليد:
    python3 build.py && python3 tools/postbuild.py
ولو السكربت اتشغّل أكتر من مرة، مش بيضيف حاجة مرتين.
"""

import hashlib
import os
import re
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://qalabi.github.io/channel-frequencies/"
MARK = "data-nitaq-extras"


def hd_of(c):
    """HD من علم data.json الأول، ومن اسم القناة لو العلم مش موجود."""
    if "hd" in c:
        return bool(c["hd"])
    return "HD" in str(c.get("n", "")).upper()

HEAD_ADD = (
    f'<link rel="alternate" hreflang="en" href="{BASE}en/">'
    f'<link rel="alternate" hreflang="ar" href="{BASE}">'
    '<script src="fresh.js"></script>'
    '<script src="extras.js" defer></script>'
)

NAV_ADD = '<a href="en/">English</a><a href="dish.html">حاسبة الطبق</a>'

WHY = f"""
  <section class="why" id="why" {MARK}="1">
    <h2>إيه اللي بيميّز تردد</h2>
    <ul>
      <li><b id="why-ch">—</b> قناة و<b id="why-tp">—</b> تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط</li>
      <li>نسخة إنجليزية كاملة على نفس البيانات لأي حد بيشتغل مع الأقمار بره: <a href="en/">English frequencies</a></li>
      <li>حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك: <a href="dish.html">افتح الحاسبة</a></li>
      <li>بيشتغل بدون نت بعد أول زيارة، وفيه تنبيهات لما تردد قناة يتغيّر</li>
      <li>الأرقام دي بتتحسب من البيانات نفسها وقت فتح الصفحة (آخر تحديث: <span id="why-date">—</span>)، مش مكتوبة بإيد</li>
    </ul>
    <p class="why-note" id="why-stale" hidden>الصفحة دي مبنية على بيانات أقدم من آخر تحديث، وبنحدّثها لك تلقائيًا.</p>
    <div class="why-links">
      <a href="en/">English version</a>
      <a href="dish.html">حاسبة توجيه الطبق</a>
      <button type="button" id="why-install" hidden>ثبّت الصفحة على الشاشة</button>
      <span id="why-offline" hidden>جاهزة تشتغل أوفلاين</span>
    </div>
  </section>
"""


def stats_from_data():
    """الأرقام الحقيقية من data.json: أقمار، ترددات، قنوات، مفتوحة، HD."""
    import json
    with open(os.path.join(HERE, "data.json"), encoding="utf-8") as f:
        data = json.load(f)
    tp = ch = opn = hd = 0
    for p in data.get("positions", []):
        for t in p.get("transponders", []):
            tp += 1
            for c in t.get("ch", []):
                ch += 1
                if not c.get("enc"):
                    opn += 1
                if hd_of(c):
                    hd += 1
    return {"sats": len(data.get("positions", [])), "tp": tp, "ch": ch, "open": opn, "hd": hd}


def fix_numbers(html, stats):
    """الصفحة المولّدة بتحمل أرقاماً من وقت التوليد؛ بنكتب أرقام data.json الحالية
    عشان الصفحة تبقى صح حتى قبل ما السكربت يشتغل، أو لو السكربت فشل."""
    import re
    vals = [stats["sats"], stats["tp"], stats["ch"], stats["open"], stats["hd"]]
    m = re.search(r'<div class="kpis">.*?</div>\s*</div>', html, re.S)
    if not m:
        return html
    block = m.group(0)
    it = iter(vals)
    new_block = re.sub(r"<b>\d[\d,]*</b>", lambda _m: f"<b>{next(it, '').__str__()}</b>", block)
    html = html.replace(block, new_block, 1)
    lede = f'{stats["tp"]} تردد و{stats["ch"]} قناة على {stats["sats"]} أقمار: نايل سات، بدر، هوت بيرد، تركسات ويوتلسات 8.'
    html = re.sub(r'(<p class="lede">)[^<]*(</p>)', lambda _m: _m.group(1) + lede + _m.group(2), html, count=1)
    # الوصف اللي جوجل بيقراه تحت اللينك: الأرقام بتتحسب من data.json زي العدّادات
    desc_nums = f'{stats["ch"]} قناة على {stats["tp"]} تردد'
    html = re.sub(r'(content="[^"]*?)\d[\d,]* قناة على \d[\d,]* تردد([^"]*")',
                  lambda _m: _m.group(1) + desc_nums + _m.group(2), html)
    # نفس الجملة بترتيب معاكس جوه البيانات المنظّمة (JSON-LD) اللي جوجل بيقراها كمان
    ld_nums = f'{stats["tp"]} تردد و{stats["ch"]} قناة'
    html = re.sub(r'\d[\d,]* تردد و\d[\d,]* قناة',
                  lambda _m: ld_nums, html)
    # ملصقات الأرقام: تبقى مفهومة لوحدها من غير ما تقرا الباقي
    html = html.replace('<span>مفتوحة</span>', '<span>قناة مفتوحة</span>')
    html = html.replace('<span>HD</span>', '<span>قناة HD حسب KingOfSat</span>')
    return html


def fix_satcards(html):
    """كروت الأقمار: الأعداد بتتحسب من data.json الحالي بدل أعداد وقت التوليد."""
    import json, re
    with open(os.path.join(HERE, "data.json"), encoding="utf-8") as f:
        data = json.load(f)
    per = {}
    for pos in data.get("positions", []):
        ch = open_n = hd = 0
        for t in pos.get("transponders", []):
            for c in t.get("ch", []):
                ch += 1
                if not c.get("enc"):
                    open_n += 1
                if hd_of(c):
                    hd += 1
        per[pos.get("key")] = (ch, len(pos.get("transponders", [])), open_n, hd)

    def repl(m):
        href, mid = m.group(1), m.group(2)
        key = href[:-5] if href.endswith(".html") else href
        v = per.get(key)
        if not v:
            return m.group(0)
        ch, tp, open_n, hd = v
        return (f'<a class="satcard" href="{href}">{mid}<span>{ch} قناة · {tp} تردد</span>'
                f'<em>{open_n} مفتوحة · {hd} HD</em></a>')

    return re.sub(r'<a class="satcard" href="([^"]+)">(.*?)<span>[^<]*</span><em>[^<]*</em></a>', repl, html, flags=re.S)


def asset_version(name):
    """بصمة قصيرة من محتوى الملف، تتغيّر أول ما الملف يتغيّر."""
    try:
        with open(os.path.join(HERE, name), "rb") as f:
            return hashlib.sha256(f.read()).hexdigest()[:8]
    except OSError:
        return ""


def patch_index(path):
    src = open(path, encoding="utf-8").read()
    out = src

    try:
        out = fix_numbers(out, stats_from_data())
        out = fix_satcards(out)
    except Exception as exc:  # noqa: BLE001 - الأرقام تفضل زي ما هي لو الملف مش مقروء
        print(f"تعذّر تحديث الأرقام: {exc}", file=sys.stderr)

    if "counter.js" not in out:
        out = out.replace("</body>", '<script src="counter.js?v=1" defer></script>\n</body>', 1)

    if "fresh.js" not in out:
        out = out.replace("</head>", HEAD_ADD + "</head>", 1)

    # رقم نسخة على extras.js: زائر بياخد HTML جديد لازم ياخد الجافاسكريبت الجديد معاه
    v = asset_version("extras.js")
    if v:
        out = re.sub(r'src="extras\.js(\?v=[^"]*)?"', 'src="extras.js?v=%s"' % v, out)

    if 'href="en/"' not in out and f'href="{BASE}en/"' not in out:
        out = out.replace("</nav>", NAV_ADD + "</nav>", 1)

    if MARK not in out:
        out = out.replace('<section id="results"', WHY + '  <section id="results"', 1)

    # البحث يقرا النسخة الأحدث من بيانات القنوات لو موجودة على الجهاز
    if "window.__CH__=window.__CH_FRESH__||" not in out:
        out = out.replace("window.__CH__=", "window.__CH__=window.__CH_FRESH__||", 1)

    if out != src:
        open(path, "w", encoding="utf-8").write(out)
        return True
    return False


def main():
    changed = []
    for name in ("index.html",):
        p = os.path.join(HERE, name)
        if not os.path.exists(p):
            print(f"مش موجود: {p}", file=sys.stderr)
            continue
        if patch_index(p):
            changed.append(name)
    print("اتحدّث: " + (", ".join(changed) if changed else "مفيش تغيير (الزيادات موجودة بالفعل)"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
