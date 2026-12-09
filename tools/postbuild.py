#!/usr/bin/env python3
"""postbuild.py — بيكمّل صفحات نطاق بعد build.py.

build.py بيولّد index.html وصفحات الأقمار من data.json، وأي تعديل بيتعمل على
الملفات المولّدة بيتمسح مع أول توليد جديد. السكربت ده بيحط الزيادات بتاعتنا
بشكل متكرر وآمن (لو موجودة ما يكرّرهاش):

  - وسوم اللغة البديلة (hreflang) للنسخة الإنجليزية
  - سكربتات fresh.js و extras.js
  - البحث بيقرا أحدث بيانات محفوظة على الجهاز بدل المدمجة القديمة
  - لينكات «English» و«حاسبة الطبق» في القائمة
  - قسم «إيه اللي بيميّز نطاق» فوق النتائج

الاستخدام بعد أي توليد:
    python3 build.py && python3 tools/postbuild.py
ولو السكربت اتشغّل أكتر من مرة، مش بيضيف حاجة مرتين.
"""

import os
import re
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://qalabi.github.io/channel-frequencies/"
MARK = "data-nitaq-extras"

HEAD_ADD = (
    f'<link rel="alternate" hreflang="en" href="{BASE}en.html">'
    f'<link rel="alternate" hreflang="ar" href="{BASE}">'
    '<script src="fresh.js"></script>'
    '<script src="extras.js" defer></script>'
)

NAV_ADD = '<a href="en.html">English</a><a href="dish.html">حاسبة الطبق</a>'

WHY = f"""
  <section class="why" id="why" {MARK}="1">
    <h2>إيه اللي بيميّز نطاق</h2>
    <ul>
      <li><b id="why-ch">—</b> قناة و<b id="why-tp">—</b> تردد على 5 أقمار، ببحث عربي بيفهم الاسم مهما اتكتب أو اتكتب غلط</li>
      <li>نسخة إنجليزية كاملة على نفس البيانات لأي حد بيشتغل مع الأقمار بره: <a href="en.html">English frequencies</a></li>
      <li>حاسبة توجيه الطبق: الاتجاه وزاوية الارتفاع ودوران الـLNB من مكانك: <a href="dish.html">افتح الحاسبة</a></li>
      <li>بيشتغل بدون نت بعد أول زيارة، وفيه تنبيهات لما تردد قناة يتغيّر</li>
      <li>الأرقام دي بتتحسب من البيانات نفسها وقت فتح الصفحة (آخر تحديث: <span id="why-date">—</span>)، مش مكتوبة بإيد</li>
    </ul>
    <p class="why-note" id="why-stale" hidden>الصفحة دي مبنية على بيانات أقدم من آخر تحديث، وبنحدّثها لك تلقائيًا.</p>
    <div class="why-links">
      <a href="en.html">English version</a>
      <a href="dish.html">حاسبة توجيه الطبق</a>
      <button type="button" id="why-install" hidden>ثبّت الصفحة على الشاشة</button>
      <span id="why-offline" hidden>جاهزة تشتغل أوفلاين</span>
    </div>
  </section>
"""


def patch_index(path):
    src = open(path, encoding="utf-8").read()
    out = src

    if "fresh.js" not in out:
        out = out.replace("</head>", HEAD_ADD + "</head>", 1)

    if 'href="en.html"' not in out:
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
