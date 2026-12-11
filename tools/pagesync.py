#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""pagesync.py — يخلّي النسخة الثابتة من index.html مطابقة لآخر data.json.

الصفحة فيها نسخة بيانات مدمجة (window.__CH__) ووصف ميتا فيه أعداد، الاتنين
بيتجمّدوا وقت التوليد. التحديث اليومي (refresh.py) بيكتب data.json بس، فالزائر
اللي بجافاسكريبت بياخد داتا صح (extras.js بيقرا data.json)، لكن اللي من غير JS
وجوجل بيقروا نسخة قديمة. السكربت ده بيحدّث في مكانه، بنفس شكل المصفوفة اللي
extras.js بيبنيها (toChArray):

  - window.__CH__ (بيانات البحث المدمجة)
  - وصف الميتا و og:description (أعداد القنوات/الترددات)
  - أعداد كروت الأقمار الثابتة (قناة · تردد · مفتوحة · HD)
  - عدّادات المقدمة (سطر lede وصندوق kpis)

مش بيلمس التصميم ولا السكربتات ولا الترتيب: استبدال نصي محدود بس.

    python3 tools/pagesync.py           # يحدّث index.html
    python3 tools/pagesync.py --dry     # يقول هيعمل إيه من غير كتابة

لو data.json مش موجود أو مش مفهوم، بيقف بخطأ وبيسيب الصفحة زي ما هي.
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.json")
PAGE = os.path.join(ROOT, "index.html")

AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
             "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]

PAGE_FILE = {
    "nilesat-7w": "nilesat-7w.html",
    "eutelsat-8w": "eutelsat-8w.html",
    "badr-26e": "badr-26e.html",
    "hotbird-13e": "hotbird-13e.html",
    "turksat-42e": "turksat-42e.html",
}


def fmt_freq(f):
    """10815.0 -> '10815' و10834.3 -> '10834.3'."""
    try:
        return ("%.1f" % float(f)).rstrip("0").rstrip(".")
    except (TypeError, ValueError):
        return str(f or "")


def ar_date(iso):
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})$", str(iso or ""))
    if not m:
        return str(iso or "")
    y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
    if not 1 <= mo <= 12:
        return str(iso)
    return "%d %s %d" % (d, AR_MONTHS[mo - 1], y)


def hd_of(c):
    """علم HD من المصدر لو موجود في data.json، وإلا استنتاج من الاسم."""
    if "hd" in c:
        return bool(c["hd"])
    return bool(re.search(r"hd", c.get("n", ""), re.I))


def stats(data):
    tp = ch = open_ch = hd = 0
    for p in data.get("positions", []):
        for t in p.get("transponders", []):
            tp += 1
            for c in t.get("ch", []):
                ch += 1
                if not c.get("enc"):
                    open_ch += 1
                if hd_of(c):
                    hd += 1
    return {"sats": len(data.get("positions", [])), "tp": tp, "ch": ch,
            "open": open_ch, "hd": hd, "date": data.get("generated", "")}


def ch_array(data):
    """نفس شكل toChArray في extras.js: قناة واحدة لكل اسم وتحتها كل تردداتها."""
    arr, index = [], {}
    for p in data.get("positions", []):
        short = p.get("ar", "")
        page = PAGE_FILE.get(p.get("key"), "")
        for t in p.get("transponders", []):
            std = (t.get("std", "") + (" " + t["mod"] if t.get("mod") else "")).strip()
            for c in t.get("ch", []):
                name = c.get("n", "")
                spec = [short, fmt_freq(t.get("f")), t.get("pol", ""),
                        str(t.get("sr", "")), t.get("fec", ""), std,
                        1 if c.get("enc") else 0, ar_date(t.get("date")), page]
                if name in index:
                    e = arr[index[name]]
                    if short not in e[4]:
                        e[4].append(short)
                    e[5].append(spec)
                else:
                    index[name] = len(arr)
                    arr.append([name, c.get("cat", ""), 1 if c.get("enc") else 0,
                                0, [short], [spec]])
    return arr


def main(argv=None):
    ap = argparse.ArgumentParser(
        description="تحديث النسخة الثابتة من index.html من data.json")
    ap.add_argument("--dry", action="store_true", help="بس يقول، ما بيكتبش")
    args = ap.parse_args(argv)

    for path, what in ((DATA, "data.json"), (PAGE, "index.html")):
        if not os.path.exists(path):
            print("مفيش %s — وقفت" % what, file=sys.stderr)
            return 1
    with open(DATA, encoding="utf-8") as f:
        data = json.load(f)
    if not data.get("positions"):
        print("data.json مفيهوش positions — وقفت", file=sys.stderr)
        return 1

    st = stats(data)
    arr = ch_array(data)
    pairs = sum(len(e[5]) for e in arr)
    with open(PAGE, encoding="utf-8") as f:
        html = f.read()
    before = html

    # 1) بيانات البحث المدمجة
    new_js = "window.__CH__=window.__CH_FRESH__||" + json.dumps(
        arr, ensure_ascii=False, separators=(",", ":")) + ";"
    html, n1 = re.subn(r"window\.__CH__=window\.__CH_FRESH__\|\|\[.*?\];",
                       lambda m: new_js, html, count=1, flags=re.S)
    if not n1:
        print("مفيش window.__CH__ في index.html — وقفت", file=sys.stderr)
        return 1

    # 2) وصف الميتا و og:description
    desc = ("دليل ترددات القنوات العربية محدّث: %d قناة على %d تردد، نايل سات 7 غرب، "
            "بدر 26 شرق، هوت بيرد 13 شرق، تركسات 42 شرق. ابحث باسم القناة وانسخ التردد."
            % (st["ch"], st["tp"]))
    html, n2 = re.subn(r'<meta name="description" content="[^"]*"',
                       '<meta name="description" content="%s"' % desc, html, count=1)
    html, n3 = re.subn(r'<meta property="og:description" content="[^"]*"',
                       '<meta property="og:description" content="%s"' % desc, html, count=1)

    # 3) أعداد كروت الأقمار الثابتة
    def card_fix(m):
        p = next((x for x in data["positions"] if x["key"] == m.group("key")), None)
        if not p:
            return m.group(0)
        tps = p.get("transponders", [])
        ch = sum(len(t.get("ch", [])) for t in tps)
        oc = sum(1 for t in tps for c in t.get("ch", []) if not c.get("enc"))
        hd = sum(1 for t in tps for c in t.get("ch", []) if hd_of(c))
        out = m.group(0)
        out = out.replace(m.group("ch"), "%d قناة" % ch)
        out = out.replace(m.group("tp"), "%d تردد" % len(tps))
        out = out.replace(m.group("oc"), "%d مفتوحة" % oc)
        out = out.replace(m.group("hd"), "%d HD" % hd)
        return out

    html, n4 = re.subn(
        r'href="(?P<key>[a-z0-9-]+)\.html"><b>[^<]*</b>'
        r'<span>(?P<ch>[\d,]+ قناة) · (?P<tp>[\d,]+ تردد)</span>'
        r'<em>(?P<oc>[\d,]+ مفتوحة) · (?P<hd>[\d,]+ HD)</em>',
        card_fix, html)

    # 4) عدّادات المقدمة: سطر lede وصندوق kpis
    lede = "%d تردد و%d قناة على %d أقمار" % (st["tp"], st["ch"], st["sats"])
    html, n5 = re.subn(r'<p class="lede">[\d,]+ تردد و[\d,]+ قناة على \d+ أقمار',
                       '<p class="lede">' + lede, html, count=1)
    kpis = ('<div class="kpis"><div class="kpi"><b>%d</b><span>أقمار</span></div>'
            '<div class="kpi"><b>%d</b><span>تردد</span></div>'
            '<div class="kpi"><b>%d</b><span>قناة</span></div>'
            '<div class="kpi"><b>%d</b><span>قناة مفتوحة</span></div>'
            '<div class="kpi"><b>%d</b><span>قناة HD</span></div></div>'
            % (st["sats"], st["tp"], st["ch"], st["open"], st["hd"]))
    html, n6 = re.subn(r'<div class="kpis">[^\n]*?</div></div>', kpis, html, count=1)

    print("data.json: %s · %d قناة · %d تردد · %d مفتوحة · %d HD"
          % (st["date"], st["ch"], st["tp"], st["open"], st["hd"]))
    print("مصفوفة البحث: %d قناة / %d صف تردد" % (len(arr), pairs))
    print("ميتا: %s · og: %s · كروت: %d · lede: %d · kpis: %d"
          % ("اتحدّثت" if n2 else "مفيش", "اتحدّث" if n3 else "مفيش",
             n4, n5, n6))

    if args.dry:
        print("--dry: مفيش كتابة")
        return 0
    if html != before:
        with open(PAGE, "w", encoding="utf-8") as f:
            f.write(html)
        print("اتكتب: index.html (%d بايت)" % len(html))
    else:
        print("index.html مطابق أصلًا — مفيش تغيير")
    return 0


if __name__ == "__main__":
    sys.exit(main())
