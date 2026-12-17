#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""satsync.py — بيعيد بناء صفحات الأقمار من data.json من غير ما يلمس التصميم.

الصفحات دي اتولّدت من بره الريبو، فمفيش مولّد جوه الريبو يرجّعها. السكربت ده
بيمسك الصفحة زي ما هي، وبيغيّر بس الحاجات اللي بتيجي من البيانات:

  - العنوان و<meta description> و og:* (الأرقام)
  - سطر الملخص تحت h1 (عدد الترددات والقنوات والقمر)
  - كروت الأرقام (kpis) وعدّاد «عرض» وعدّادات الفلترة في الشريط الجانبي
  - كروت القنوات (chgrid)
  - كروت الترددات (tpwrap) بتواريخها ومواصفاتها وقوايم قنواتها
  - تاريخ اللقطة في الملاحظة والفوتر

التصميم والـCSS والسكربتات والقوايم الثابتة (h1، الشرح، الأسئلة الشائعة)
مش بتتغيّر. لينكات صفحات القنوات اللي موجودة أصلًا في الصفحة بتتحفظ زي ما هي.

    python3 tools/satsync.py --check     # يتأكد إن القوالب بتطلّع نفس الصفحة الحالية بالحرف
    python3 tools/satsync.py --dry       # يقول الأرقام قبل/بعد من غير ما يكتب
    python3 tools/satsync.py             # يكتب الصفحات الخمسة
"""

import argparse
import datetime
import html
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.json")

PAGES = ["nilesat-7w", "eutelsat-8w", "badr-26e", "hotbird-13e", "turksat-42e"]

AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
             "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]

POL_AR = {"V": "رأسي V", "H": "أفقي H", "L": "دائري شمال L", "R": "دائري يمين R"}

# أسماء التصنيفات بالعربي زي ما هي في شريط الفلترة في الصفحات الحالية
CAT_AR = {
    "general": "عامة",
    "various": "منوّعة",
    "sport": "رياضة",
    "news": "أخبار",
    "movies": "أفلام",
    "religious": "دينية",
    "entertainment": "ترفيه",
    "children": "أطفال",
    "series": "مسلسلات",
    "documentaries": "وثائقيات",
    "music": "موسيقى",
    "business": "أعمال",
    "cooking": "طبخ",
    "cultural": "ثقافية",
    "lifestyle": "أسلوب حياة",
    "presentations": "عروض",
    "politics": "سياسة",
    "game": "ألعاب",
    "racing": "سباقات",
    "travel": "سفر",
    "history": "تاريخ",
    "talk shows": "برامج حوارية",
    "comedy": "كوميديا",
    "pay per view": "دفع مقابل المشاهدة",
    "regional": "محلية",
    "chat": "دردشة",
    "teleshopping": "تسوّق",
    "health": "صحة",
    "real tv": "واقع",
    "weather": "طقس",
    "adult": "للبالغين",
    "erotic": "إغرائي",
}

NO_CAT = "بدون تصنيف"

BADGE = {
    "fresh": "محدّث حديثًا",
    "old": "محتاج مراجعة",
    "unknown": "تاريخ غير مسجّل",
}


def esc(s):
    return html.escape(str(s), quote=True)


def fmt_f(f):
    return ("%.2f" % float(f)).rstrip("0").rstrip(".")


def ar_date(iso):
    try:
        y, m, d = [int(x) for x in str(iso).split("-")]
        return "%d %s %d" % (d, AR_MONTHS[m - 1], y)
    except Exception:  # noqa: BLE001
        return ""


def is_hd(name):
    return bool(re.search(r"(?<![A-Za-z])HD(?![A-Za-z])", str(name), re.I))


def hd_of(c):
    """علم HD من المصدر لو موجود، وإلا استنتاج من الاسم (بيانات قديمة)."""
    if "hd" in c:
        return bool(c["hd"])
    return is_hd(c["n"])


def pos_code(pos):
    return str(pos).replace(".", "").replace("°", "")


def badge_for(iso, gen):
    if not iso:
        return "unknown"
    try:
        d = datetime.date(*[int(x) for x in str(iso).split("-")])
    except Exception:  # noqa: BLE001
        return "unknown"
    return "fresh" if (gen - d).days <= 7 else "old"


# ---------------------------------------------------------------- الرسم

def render_card(c, key, links):
    cat_slug = (c.get("cat") or "").strip().lower()
    cat_ar = CAT_AR.get(cat_slug) or (c.get("cat") or "").strip()
    pkg = (c.get("pkg") or "").strip()
    if len(pkg) > 26:
        pkg = pkg[:26] + "…"
    sub = " · ".join([x for x in [cat_ar or NO_CAT, pkg,
                                  "%s %s" % (c["freq"], c["pol"])] if x])
    pills = ""
    if c["hd"]:
        pills += '<span class="pill hd">HD</span>'
    if c["enc"]:
        pills += '<span class="pill lock" title="قناة مشفّرة">🔒 مشفّرة</span>'
    else:
        pills += '<span class="pill open">مفتوحة</span>'
    attrs = ('data-enc="%s" data-hd="%s" data-cat="%s" data-sat="%s"'
             % ("enc" if c["enc"] else "open", "hd" if c["hd"] else "sd",
                esc(cat_slug), esc(key)))
    link = links.get(c["name"])
    if link:
        href, ar = link
        head = ('<a class="chcard" %s data-q="%s" href="%s"><span class="mono">%s</span>'
                % (attrs, esc(str(c["name"]).lower() + " " + ar), esc(href), esc(ar[:1] or "؟")))
        nm = '<b>%s</b> <span class="lat">%s</span>' % (esc(ar), esc(c["name"]))
        tail = "</a>"
    else:
        head = ('<div class="chcard" %s data-q="%s"><span class="mono">%s</span>'
                % (attrs, esc(str(c["name"]).lower() + " "), esc(str(c["name"])[:1] or "؟")))
        nm = esc(c["name"])
        tail = "</div>"
    return (head + '<span class="body"><span class="nm">' + nm
            + '</span><span class="sub">' + esc(sub) + '</span><span class="pills">' + pills
            + '</span></span>' + tail)


def render_tp(t, key, code, gen, links, anchor_suffix=""):
    chans = []
    for c in sorted(t["ch"], key=lambda x: str(x["n"]).lower()):
        lock = '<span class="lock" title="قناة مشفّرة">🔒</span>' if c.get("enc") else ""
        link = links.get(c["n"])
        if link:
            href, ar = link
            body = '<a href="%s"><b>%s</b> <span class="alias">%s</span></a>' % (
                esc(href), esc(ar), esc(c["n"]))
        else:
            body = esc(c["n"])
        badge = '<span class="badge">HD</span>' if c.get("hd", is_hd(c["n"])) else ""
        chans.append("<li>%s%s%s</li>" % (lock, body, badge))
    q = " ".join(str(c["n"]).lower() for c in t["ch"])
    enc = "1" if any(c.get("enc") for c in t["ch"]) else "0"
    hd = "1" if any(c.get("hd", is_hd(c["n"])) for c in t["ch"]) else "0"
    iso = t.get("date") or ""
    badge = badge_for(iso, gen)
    freq = fmt_f(t["f"])
    pol = t["pol"]
    # Match pagesync.py's one-decimal fragment format; changes.html links to it.
    anchor_freq = ("%.1f" % float(t["f"])).rstrip("0").rstrip(".")
    anchor = "tp-%s-%s-%s%s" % (code, anchor_freq, pol, anchor_suffix)
    sr = t.get("sr")
    if sr in (None, ""):
        sr = ""
    elif float(sr).is_integer():
        sr = int(sr)
    date_txt = ar_date(iso) if iso else "غير مسجّل"
    return (
        '<article class="tp" id="%s" data-enc="%s" data-hd="%s" data-q="%s">\n'
        '  <div class="tp-head">\n'
        '    <div class="tp-freq"><span class="fnum">%s</span> <span class="pol">%s</span></div>\n'
        '    <button class="copy" data-copy="%s" aria-label="انسخ التردد">نسخ</button>\n'
        '  </div>\n'
        '  <div class="tp-meta">\n'
        '    <span>آخر تحديث: %s</span>\n'
        '    <span class="badge %s">%s</span>\n'
        '    <button class="report" data-tp="%s-%s-%s">بلّغ إن التردد مش شغال</button>\n'
        '  </div>\n'
        '  <ul class="tp-specs">\n'
        '    <li><b>الاستقطاب</b> %s</li>\n'
        '    <li><b>معدل الترميز</b> %s</li>\n'
        '    <li><b>FEC</b> %s</li>\n'
        '    <li><b>النظام</b> %s %s</li>\n'
        '    <li><b>القمر</b> %s</li>\n'
        '  </ul>\n'
        '  <ul class="chans">%s</ul>\n'
        '</article>'
        % (esc(anchor), enc, hd, esc(q), esc(freq), esc(pol),
           esc(" · ".join(str(x) for x in [freq, pol, sr] if x != "")),
           esc(date_txt), badge, BADGE[badge], esc(code), esc(freq), esc(pol),
           POL_AR.get(pol, pol), esc(sr or "—"), esc(t.get("fec") or "—"),
           esc(t.get("std") or ""), esc(t.get("mod") or ""), esc(t.get("sat") or ""),
           "".join(chans))
    )


def render_rail(m):
    out = ['<div class="rail-head"><b>فلترة</b><span id="vcount">عرض %d</span></div>' % m["ch"]]
    out.append('<input id="rq" type="search" placeholder="ابحث باسم القناة…" aria-label="ابحث داخل النتائج">')
    out.append('<h3>القنوات</h3><div class="opts">')
    for slug, label, n in [("enc:open", "مفتوحة", m["open"]), ("enc:enc", "مشفّرة", m["ch"] - m["open"])]:
        out.append('<label><input type="checkbox" data-f="%s"> <span>%s</span><i class="n">%d</i></label>'
                   % (slug, label, n))
    out.append('</div><h3>الجودة</h3><div class="opts">')
    for slug, label, n in [("hd:hd", "HD", m["hd"]), ("hd:sd", "عادية", m["ch"] - m["hd"])]:
        out.append('<label><input type="checkbox" data-f="%s"> <span>%s</span><i class="n">%d</i></label>'
                   % (slug, label, n))
    out.append('</div><h3>التصنيف</h3><div class="opts">')
    for slug, label, n in m["cats"]:
        out.append('<label><input type="checkbox" data-f="cat:%s"> <span>%s</span><i class="n">%d</i></label>'
                   % (esc(slug), esc(label), n))
    out.append('</div>')
    return "".join(out)


def render_kpis(m):
    return ('<div class="kpi"><b>%d</b><span>تردد</span></div>'
            '<div class="kpi"><b>%d</b><span>قناة</span></div>'
            '<div class="kpi"><b>%d</b><span>مفتوحة</span></div>'
            '<div class="kpi"><b>%d</b><span>HD</span></div>'
            '<div class="kpi"><b>%d</b><span>تردد اتحدّث خلال 7 أيام</span></div>'
            % (m["tp"], m["ch"], m["open"], m["hd"], m["fresh"]))


def rebuild(page, m, links):
    """بيرجّع الصفحة بعد ما يبدّل فيها المناطق اللي بتيجي من البيانات."""
    out = page
    title = "تردد — ترددات %s %s — %d قناة مع فلترة" % (m["ar"], m["year"], m["ch"])
    desc = ("ترددات %s: %d تردد و%d قناة، فلترة بالقناة المفتوحة والمشفّرة والجودة والتصنيف،"
            " مع تاريخ آخر تحديث لكل تردد." % (m["ar"], m["tp"], m["ch"]))
    out = re.sub(r"<title>.*?</title>", lambda _m: "<title>%s</title>" % esc(title), out, count=1, flags=re.S)
    out = re.sub(r'(<meta name="description" content=")[^"]*(")',
                 lambda _m: _m.group(1) + esc(desc) + _m.group(2), out, count=1)
    out = re.sub(r'(<meta property="og:title" content=")[^"]*(")',
                 lambda _m: _m.group(1) + esc(title.split(" — ", 1)[-1]) + _m.group(2), out, count=1)
    out = re.sub(r'(<meta property="og:description" content=")[^"]*(")',
                 lambda _m: _m.group(1) + esc(desc) + _m.group(2), out, count=1)

    psub = "%s · %s · %d تردد · %d قناة" % (m["ar"], m["sat"], m["tp"], m["ch"])
    out = re.sub(r'<p class="psub">.*?</p>',
                 lambda _m: '<p class="psub">%s</p>' % esc(psub), out, count=1, flags=re.S)

    out = re.sub(r'(<div class="kpis">).*?(</div>\s*<div class="app">)',
                 lambda _m: _m.group(1) + render_kpis(m) + _m.group(2), out, count=1, flags=re.S)

    out = re.sub(r'(<aside class="rail">).*?(</aside>)',
                 lambda _m: _m.group(1) + render_rail(m) + _m.group(2), out, count=1, flags=re.S)

    cards = "".join(render_card(c, m["key"], links) for c in m["cards"])
    out = re.sub(r'(<div class="chgrid">).*?(</div>\s*<div id="grid-empty")',
                 lambda _m: _m.group(1) + cards + _m.group(2), out, count=1, flags=re.S)

    code = m.get("code") or pos_code(m["pos"])
    def anchor_for(t):
        f = ("%.1f" % float(t["f"])).rstrip("0").rstrip(".")
        return "tp-%s-%s-%s" % (code, f, t["pol"])

    anchor_counts = {}
    for t in m["tps"]:
        base = anchor_for(t)
        anchor_counts[base] = anchor_counts.get(base, 0) + 1
    ambiguous = [base for base, count in anchor_counts.items()
                 if count > 1 and any(t["ch"] for t in m["tps"] if anchor_for(t) == base)]
    if ambiguous:
        raise SystemExit("duplicate detail anchors have channels; pagesync links need disambiguation: %s"
                         % ", ".join(ambiguous))

    seen = {}
    rendered = []
    for t in m["tps"]:
        base = anchor_for(t)
        seen[base] = seen.get(base, 0) + 1
        suffix = "" if seen[base] == 1 else "-%d" % seen[base]
        rendered.append(render_tp(t, m["key"], code, m["gen"], links, suffix))
    arts = "".join(rendered)
    out = re.sub(r'(<details class="tps"><summary>)[^<]*(</summary>\s*<div class="tpwrap">).*?(</div>\s*</details>)',
                 lambda _m: (_m.group(1) + "تفاصيل الترددات (%d تردد) — معدل الترميز و FEC والنظام" % m["tp"]
                             + _m.group(2) + arts + _m.group(3)), out, count=1, flags=re.S)

    new_date = ar_date(m["gen"].isoformat())
    for pat in ("لقطة من %s", "مأخوذة بتاريخ %s", "لقطة ثابتة من %s"):
        out = re.sub(pat % r"[^<،.]*?\d{4}", lambda _m: pat % new_date, out, count=1)
    return out


# ---------------------------------------------------------------- القراءة

def read_links(page):
    """لينكات صفحات القنوات الموجودة في الصفحة: الاسم → (href، الاسم بالعربي)."""
    links = {}
    for href, ar, name in re.findall(
            r'<a href="(channels/[^"]+)"><b>([^<]*)</b> <span class="alias">([^<]*)</span></a>', page):
        links[html.unescape(name)] = (href, html.unescape(ar))
    return links


def parse_page(page, key):
    """نموذج من الصفحة الحالية — للتحقق من إن القوالب بتطلّع نفس الشكل."""
    def one(pat, flags=re.S):
        m = re.search(pat, page, flags)
        return m.group(1) if m else ""

    ar, sat = [x.strip() for x in one(r'<p class="psub">(.*?)</p>').split("·")[:2]]
    kp = re.findall(r"<b>(\d+)</b>", one(r'<div class="kpis">(.*?)</div>\s*<div class="app">'))
    rail = one(r'<aside class="rail">(.*?)</aside>')
    enc = dict((s, int(n)) for s, n in re.findall(
        r'data-f="enc:([a-z]+)"> <span>[^<]*</span><i class="n">(\d+)</i>', rail))
    hdc = dict((s, int(n)) for s, n in re.findall(
        r'data-f="hd:([a-z]+)"> <span>[^<]*</span><i class="n">(\d+)</i>', rail))
    cats = [(s, a, int(n)) for s, a, n in re.findall(
        r'data-f="cat:([^"]+)"> <span>([^<]*)</span><i class="n">(\d+)</i>', rail)]

    cards = []
    grid = one(r'<div class="chgrid">(.*?)</div>\s*<div id="grid-empty"')
    for c in re.findall(r'<(?:div|a) class="chcard".*?</(?:div|a)>', grid, re.S):
        a = dict(re.findall(r'data-([a-z]+)="([^"]*)"', c))
        nm_html = re.search(r'class="nm">(.*?)<span class="sub">', c, re.S).group(1)
        lat = re.search(r'class="lat">(.*?)</span>', nm_html, re.S)
        nm = html.unescape(lat.group(1) if lat else re.sub(r"<[^>]+>", "", nm_html))
        sub = html.unescape(re.search(r'class="sub">(.*?)</span>', c, re.S).group(1))
        parts = sub.split(" · ")
        fq = parts[-1]
        mid = parts[:-1]
        cards.append({"name": nm, "cat": a.get("cat", ""), "pkg": " · ".join(mid[1:]),
                      "freq": fq.rsplit(" ", 1)[0], "pol": fq.rsplit(" ", 1)[1],
                      "enc": a.get("enc") == "enc", "hd": a.get("hd") == "hd"})

    tps = []
    body = one(r'<div class="tpwrap">(.*?)</div>\s*</details>')
    for t in re.findall(r'<article class="tp".*?</article>', body, re.S):
        specs = [html.unescape(re.sub(r"<[^>]+>", "", x)).strip()
                 for x in re.findall(r"<li><b>.*?</b>([^<]*)</li>", t)]
        copy = html.unescape(re.search(r'data-copy="([^"]*)"', t).group(1)).split(" · ")
        date_txt = re.search(r"آخر تحديث: ([^<]*)<", t).group(1)
        chans = []
        for it in re.findall(r"<li>.*?</li>", re.search(r'<ul class="chans">(.*?)</ul>', t, re.S).group(1), re.S):
            lat = re.search(r'class="alias">([^<]*)</span>', it)
            plain = re.sub(r'<span class="(?:lock|badge)"[^>]*>.*?</span>', "", it)
            nm = html.unescape(lat.group(1) if lat else re.sub(r"<[^>]+>", "", plain)).strip()
            chans.append({"n": nm, "enc": '<span class="lock"' in it,
                          "hd": 'class="badge"' in it})
        dm = re.match(r"(\d+) ([^ ]+) (\d{4})", date_txt)
        iso = ("%s-%02d-%02d" % (dm.group(3), AR_MONTHS.index(dm.group(2)) + 1, int(dm.group(1)))
               if dm else "")
        tps.append({
            "f": float(re.search(r'class="fnum">([^<]*)<', t).group(1)),
            "pol": re.search(r'class="pol">([^<]*)<', t).group(1),
            "sr": (int(float(copy[2])) if len(copy) > 2 and copy[2].isdigit()
                   else (copy[2] if len(copy) > 2 else "")),
            "fec": specs[2] if len(specs) > 2 else "",
            "std": (specs[3].rsplit(" ", 1)[0] if len(specs) > 3 else ""),
            "mod": (specs[3].rsplit(" ", 1)[-1] if len(specs) > 3 else ""),
            "sat": (specs[4] if len(specs) > 4 else ""),
            "date": iso, "date_txt": date_txt,
            "ch": chans,
        })
    code = re.search(r'data-tp="([0-9A-Z]+)-', body)
    code = code.group(1) if code else ""

    snap = re.search(r"لقطة من (\d+) ([^ ]+) (\d{4})", page)
    gen = (datetime.date(int(snap.group(3)), AR_MONTHS.index(snap.group(2)) + 1, int(snap.group(1)))
           if snap else datetime.date.today())
    return {"key": key, "ar": ar, "sat": sat, "tp": int(kp[0]), "ch": int(kp[1]),
            "open": enc.get("open", 0), "hd": hdc.get("hd", 0),
            "fresh": int(kp[4]) if len(kp) > 4 else 0, "cats": cats,
            "cards": cards, "tps": tps, "year": gen.year, "gen": gen,
            "pos": "", "code": code}


def model_from_data(data, key, gen):
    pos = None
    for p in data["positions"]:
        if p["key"] == key:
            pos = p
    if pos is None:
        raise SystemExit("مفيش بيانات للقمر %s في data.json" % key)
    tps = sorted(pos["transponders"], key=lambda t: (float(t["f"]), t["pol"]))
    entries = [(t, c) for t in tps for c in t["ch"]]

    cards = []
    for t, c in entries:
        cards.append({"name": c["n"], "cat": (c.get("cat") or "").strip(),
                      "pkg": (c.get("pkg") or "").strip(),
                      "freq": fmt_f(t["f"]), "pol": t["pol"],
                      "enc": bool(c.get("enc")), "hd": hd_of(c)})

    cat_n, cat_order = {}, []
    for _t, c in entries:
        slug = (c.get("cat") or "").strip().lower()
        if not slug:
            continue
        if slug not in cat_n:
            cat_n[slug] = 0
            cat_order.append(slug)
        cat_n[slug] += 1
    cats = [(s, CAT_AR.get(s) or s.title(), cat_n[s])
            for s in sorted(cat_order, key=lambda s: (-cat_n[s], cat_order.index(s)))]

    sat_n = {}
    for t in tps:
        sat_n[t.get("sat") or ""] = sat_n.get(t.get("sat") or "", 0) + 1
    sat = max(sat_n, key=sat_n.get) if sat_n else ""
    return {"key": key, "ar": pos["ar"], "sat": sat, "pos": pos["pos"],
            "tp": len(tps), "ch": len(entries),
            "open": sum(1 for _t, c in entries if not c.get("enc")),
            "hd": sum(1 for _t, c in entries if hd_of(c)),
            "fresh": sum(1 for t in tps if badge_for(t.get("date"), gen) == "fresh"),
            "cats": cats, "cards": cards, "tps": tps, "year": gen.year, "gen": gen}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="تحقق من القوالب على الصفحات الحالية")
    ap.add_argument("--dry", action="store_true", help="من غير كتابة")
    args = ap.parse_args()

    with open(DATA, encoding="utf-8") as f:
        data = json.load(f)
    gen = datetime.date(*[int(x) for x in data["generated"].split("-")])

    if args.check:
        bad = 0
        for key in PAGES:
            path = os.path.join(ROOT, key + ".html")
            page = open(path, encoding="utf-8").read()
            m = parse_page(page, key)
            links = read_links(page)
            out = rebuild(page, m, links)
            # رقم العنوان في الصفحات الحالية قديم ومختلف عن باقي الصفحة،
            # فبنتجاهله في المقارنة (هو أصلًا اللي بنصلّحه)
            def norm(s):
                s = re.sub(r"<title>.*?</title>", "<title/>", s, flags=re.S)
                s = re.sub(r'(og:title" content=")[^"]*(")', r"\1\2", s)
                # data-q على كروت الترددات ترتيب أسماء داخلي مش جزء من الشكل
                s = re.sub(r'(<article class="tp"(?: id="[^"]*")? data-enc="\d" data-hd="\d" data-q=")[^"]*(")',
                           r"\1\2", s)
                return s

            def norm_old(s):
                # الصفحة القديمة كانت بتكتب الاستقطاب الدائري كـ«رأسي V» في المواصفات
                out = []
                for chunk in re.split(r'(?=<article class="tp")', s):
                    m = re.search(r'data-tp="[0-9A-Z]+-[\d.]+-([LVRH])"', chunk)
                    if m and m.group(1) in ("L", "R"):
                        chunk = chunk.replace("<li><b>الاستقطاب</b> رأسي V</li>",
                                              "<li><b>الاستقطاب</b> %s</li>" % POL_AR[m.group(1)])
                    out.append(chunk)
                return "".join(out)
            if norm(out) == norm(norm_old(page)):
                print("%s: القوالب مطابقة بالحرف (ما عدا رقم العنوان القديم)" % key)
            else:
                bad += 1
                a, b = norm(norm_old(page)), norm(out)
                i = next((i for i in range(min(len(a), len(b))) if a[i] != b[i]), min(len(a), len(b)))
                print("%s: فرق عند %d\n  الحالي: %r\n  الجديد: %r"
                      % (key, i, a[max(0, i - 120):i + 120], b[max(0, i - 120):i + 120]))
        return 1 if bad else 0

    for key in PAGES:
        path = os.path.join(ROOT, key + ".html")
        page = open(path, encoding="utf-8").read()
        links = read_links(page)
        m = model_from_data(data, key, gen)
        out = rebuild(page, m, links)
        old = parse_page(page, key)
        print("%s: ترددات %d→%d · قنوات %d→%d · مفتوحة %d→%d · HD %d→%d · كروت %d→%d · ترددات حديثة %d→%d"
              % (key, old["tp"], m["tp"], old["ch"], m["ch"], old["open"], m["open"],
                 old["hd"], m["hd"], len(old["cards"]), len(m["cards"]), old["fresh"], m["fresh"]))
        if not args.dry and out != page:
            open(path, "w", encoding="utf-8").write(out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
