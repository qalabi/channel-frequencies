#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""pagesync.py — يخلّي الصفحات الثابتة مطابقة لآخر data.json.

الصفحات المولّدة فيها بيانات وأعداد متجمّدة وقت التوليد. التحديث اليومي
(refresh.py) بيكتب data.json وchanges.json بس، فالصفحات الثابتة بتفضل على
توليد قديم. السكربت ده بيحدّث في مكانه من غير ما يلمس التصميم:

  index.html   window.__CH__ (بيانات البحث المدمجة) + وصف الميتا وog
               + أعداد كروت الأقمار
  changes.html جدول «آخر التغييرات»: أحدث 200 تردد فيها قنوات من data.json

    python3 tools/pagesync.py            # يحدّث الصفحتين
    python3 tools/pagesync.py --dry      # يقول هيعمل إيه من غير كتابة
    python3 tools/pagesync.py --only index|changes

لو data.json مش موجود أو مش مفهوم، بيقف بخطأ وبيسيب الصفحات زي ما هي.
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.json")
INDEX = os.path.join(ROOT, "index.html")
CHANGES = os.path.join(ROOT, "changes.html")

AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
             "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]

PAGE_FILE = {
    "nilesat-7w": "nilesat-7w.html",
    "eutelsat-8w": "eutelsat-8w.html",
    "badr-26e": "badr-26e.html",
    "hotbird-13e": "hotbird-13e.html",
    "turksat-42e": "turksat-42e.html",
}

CHANGES_LIMIT = 200

# ستايل الموبايل لجدول «آخر التغييرات»: تحت 600px كل صف يبقى كارت والعمود
# بيبان كسطر «التسمية ← القيمة»، بدل ما الجدول يبقى 760px جوه شاشة 390.
MOBILE_CSS_ID = "pagesync-mobile-css"
MOBILE_CSS = """
@media (max-width:600px){
  .rtable-wrap{overflow:visible;background:transparent;border:0;border-radius:0}
  table.rtable{min-width:0;width:100%;font-size:13px}
  table.rtable thead{display:none}
  table.rtable,table.rtable tbody,table.rtable tr,table.rtable td{display:block;width:auto}
  table.rtable tr{background:#fff;border:1px solid var(--line);border-radius:12px;
    margin:0 0 10px;padding:8px 12px}
  table.rtable td{border:0;padding:3px 0;white-space:normal;display:flex;
    justify-content:space-between;gap:12px;text-align:right;font-size:13px}
  table.rtable td::before{color:var(--muted);font-size:11.5px;font-weight:600;flex:0 0 auto}
  table.rtable td.dt{font-weight:600;border-bottom:1px solid var(--line);
    padding-bottom:6px;margin-bottom:4px}
  table.rtable td.dt::before{content:"آخر تحديث"}
  table.rtable td.pos::before{content:"القمر"}
  table.rtable td.f::before{content:"التردد"}
  table.rtable td:nth-child(4)::before{content:"معدل الترميز"}
  table.rtable td:nth-child(5)::before{content:"FEC"}
  table.rtable td.std::before{content:"النظام"}
  table.rtable td:nth-child(7)::before{content:"قنوات"}
  table.rtable td:nth-child(8)::before{content:"مفتوحة"}
  table.rtable td:nth-child(9){padding-top:6px}
  table.rtable td:nth-child(9)::before{content:""}
  table.rtable td:nth-child(9) a{width:100%;text-align:center;background:var(--soft);
    border-radius:8px;padding:6px 0;font-weight:600}
}
"""


def fmt_freq(f):
    """10815.0 -> '10815' و10834.3 -> '10834.3'."""
    try:
        return ("%.1f" % float(f)).rstrip("0").rstrip(".")
    except (TypeError, ValueError):
        return str(f or "")


def ar_date(iso):
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})$", str(iso or ""))
    if not m:
        return "غير مسجّل"
    y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
    if not 1 <= mo <= 12:
        return "غير مسجّل"
    return "%d %s %d" % (d, AR_MONTHS[mo - 1], y)


def esc(s):
    return (str(s if s is not None else "")
            .replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def update_changes_footer_date(html, generated):
    """Set changes.html's visible data date from data.json.generated."""
    date = ar_date(generated)
    if date == "غير مسجّل":
        return html, 0
    return re.subn(
        r'(<p class="foot-meta">تاريخ تحديث بيانات الموقع: )[^<·]*( ·)',
        lambda m: m.group(1) + esc(date) + m.group(2),
        html, count=1)


def dash(v):
    """قيمة آمنة للجدول: None أو فاضي → شرطة."""
    s = "" if v is None else str(v).strip()
    return s if s else "—"


def hd_of(c):
    """HD من علم data.json الأول، ومن اسم القناة لو العلم مش موجود."""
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
            std = " ".join(x for x in (t.get("std") or "", t.get("mod") or "") if x).strip()
            for c in t.get("ch", []):
                name = c.get("n", "")
                spec = [short, fmt_freq(t.get("f")), t.get("pol", ""),
                        str(t.get("sr") if t.get("sr") is not None else ""), t.get("fec") or "", std,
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


def sync_sat_ids(data, dry):
    """صفحات الأقمار: id="tp-<data-tp>" على كارت كل تردد عشان لينك «التفاصيل» يوصل."""
    total = 0
    for key, fname in PAGE_FILE.items():
        path = os.path.join(ROOT, fname)
        if not os.path.exists(path):
            continue
        with open(path, encoding="utf-8") as f:
            html = f.read()
        before = html

        def add_id(m):
            attrs, body = m.group(1), m.group(2)
            if "id=\"tp-" in attrs:
                return m.group(0)
            t = re.search(r'data-tp="([^"]+)"', body)
            if not t:
                return m.group(0)
            return '<article class="tp" id="tp-%s"%s>%s</article>' % (t.group(1), attrs, body)

        html, n = re.subn(r'<article class="tp"([^>]*)>(.*?)</article>',
                          add_id, html, flags=re.S)

        # لينك «التفاصيل» بيقفز لكارت التردد، والهيدر لازق فوق — من غير
        # scroll-margin الكارت بيدخل تحت الهيدر وأوله بيتقص.
        anchor_css = ('<style id="pagesync-anchor">article.tp{scroll-margin-top:110px}</style>')
        if 'pagesync-anchor' in html:
            html = re.sub(r'<style id="pagesync-anchor">.*?</style>',
                          lambda m: anchor_css, html, count=1, flags=re.S)
        else:
            html = html.replace('</head>', anchor_css + '</head>', 1)
        if n:
            total += n
            if html != before and not dry:
                with open(path, "w", encoding="utf-8") as f:
                    f.write(html)
    print("satellite ids: %d كارت تردد%s" % (total, " (dry)" if dry else ""))
    return 0


def sync_index(data, dry):
    """index.html: بيانات البحث المدمجة + الميتا + كروت الأقمار."""
    if not os.path.exists(INDEX):
        print("مفيش index.html — تخطيت", file=sys.stderr)
        return 1
    st = stats(data)
    arr = ch_array(data)
    pairs = sum(len(e[5]) for e in arr)
    with open(INDEX, encoding="utf-8") as f:
        html = f.read()
    before = html

    new_js = "window.__CH__=window.__CH_FRESH__||" + json.dumps(
        arr, ensure_ascii=False, separators=(",", ":")) + ";"
    html, n1 = re.subn(r"window\.__CH__=window\.__CH_FRESH__\|\|\[.*?\];",
                       lambda m: new_js, html, count=1, flags=re.S)
    if not n1:
        print("مفيش window.__CH__ في index.html — وقفت", file=sys.stderr)
        return 1

    desc = ("دليل ترددات القنوات العربية محدّث: %d قناة على %d تردد، نايل سات 7 غرب، "
            "بدر 26 شرق، هوت بيرد 13 شرق، تركسات 42 شرق. ابحث باسم القناة وانسخ التردد."
            % (st["ch"], st["tp"]))
    html, n2 = re.subn(r'<meta name="description" content="[^"]*"',
                       '<meta name="description" content="%s"' % desc, html, count=1)
    html, n3 = re.subn(r'<meta property="og:description" content="[^"]*"',
                       '<meta property="og:description" content="%s"' % desc, html, count=1)

    jsonld_desc = ("ترددات القنوات على نايل سات وبدر وهوت بيرد وتركسات ويوتلسات 8: "
                   "%d تردد و%d قناة، بحث بالاسم العربي، وتاريخ آخر تحديث لكل تردد."
                   % (st["tp"], st["ch"]))
    jsonld = re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)', html, flags=re.S)
    if not jsonld:
        print("مفيش JSON-LD في index.html — وقفت", file=sys.stderr)
        return 1
    try:
        ld_obj = json.loads(jsonld.group(2))
    except (TypeError, ValueError) as exc:
        print("JSON-LD مش مفهوم — وقفت: %s" % exc, file=sys.stderr)
        return 1
    if not isinstance(ld_obj, dict) or ld_obj.get("@type") != "WebApplication":
        print("JSON-LD مش WebApplication — وقفت", file=sys.stderr)
        return 1
    ld_obj["description"] = jsonld_desc
    html = html[:jsonld.start(2)] + json.dumps(ld_obj, ensure_ascii=False) + html[jsonld.end(2):]

    # ملصق رقم HD: يقول مصدره، عشان الرقم ما يتقريش كأنه تقدير مننا
    html = html.replace('<span>قناة HD</span>', '<span>قناة HD حسب KingOfSat</span>')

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

    print("index.html: %s · %d قناة · %d تردد · %d مفتوحة"
          % (st["date"], st["ch"], st["tp"], st["open"]))
    print("  مصفوفة البحث: %d قناة / %d صف تردد" % (len(arr), pairs))
    print("  ميتا: %s · og: %s · كروت: %d"
          % ("اتحدّثت" if n2 else "مفيش", "اتحدّث" if n3 else "مفيش", n4))
    if dry:
        print("  --dry: مفيش كتابة")
        return 0
    if html != before:
        with open(INDEX, "w", encoding="utf-8") as f:
            f.write(html)
        print("  اتكتب: index.html (%d بايت)" % len(html))
    else:
        print("  index.html مطابق أصلًا — مفيش تغيير")
    return 0


def sync_changes(data, dry):
    """changes.html: أحدث 200 تردد فيها قنوات من data.json."""
    if not os.path.exists(CHANGES):
        print("مفيش changes.html — تخطيت", file=sys.stderr)
        return 1
    rows = []
    for p in data.get("positions", []):
        page = PAGE_FILE.get(p.get("key"), "")
        pos = p.get("pos", "")
        anchor = pos.replace(".", "").replace("°", "")
        for t in p.get("transponders", []):
            chs = t.get("ch", [])
            if not chs:
                continue
            f = fmt_freq(t.get("f"))
            pol = t.get("pol", "")
            rows.append({
                "date": t.get("date") or "",
                "pos": p.get("ar", ""),
                "f": f,
                "pol": pol,
                "sr": "" if t.get("sr") is None else str(t.get("sr")),
                "fec": t.get("fec") or "",
                "std": " ".join(x for x in (t.get("std") or "", t.get("mod") or "") if x).strip(),
                "n": len(chs),
                "open": sum(1 for c in chs if not c.get("enc")),
                "href": "%s#tp-%s-%s-%s" % (page, anchor, f, pol),
            })
    rows.sort(key=lambda r: (r["date"] or "0000-00-00", -len(r["f"])), reverse=True)
    rows = rows[:CHANGES_LIMIT]

    html_rows = []
    for r in rows:
        html_rows.append(
            '<tr><td class="dt">%s</td><td class="pos">%s</td><td class="f">%s %s</td>'
            '<td>%s</td><td>%s</td><td class="std">%s</td><td>%d</td><td>%d</td>'
            '<td><a href="%s">التفاصيل</a></td></tr>'
            % (esc(ar_date(r["date"])), esc(r["pos"]), esc(r["f"]), esc(r["pol"]),
               esc(dash(r["sr"])), esc(dash(r["fec"])), esc(dash(r["std"])), r["n"], r["open"],
               esc(r["href"])))
    new_body = "<tbody>" + "".join(html_rows) + "</tbody>"

    with open(CHANGES, encoding="utf-8") as f:
        html = f.read()
    before = html
    html, n = re.subn(r"<tbody>.*?</tbody>", lambda m: new_body, html, count=1, flags=re.S)
    if not n:
        print("مفيش tbody في changes.html — وقفت", file=sys.stderr)
        return 1

    html, n_date = update_changes_footer_date(html, data.get("generated", ""))
    if not n_date:
        print("مفيش تاريخ صالح في تذييل changes.html — وقفت", file=sys.stderr)
        return 1

    # ستايل الموبايل (idempotent: بيتحدّث لو موجود، وبيتضاف لو مش موجود)
    css_block = '<style id="%s">%s</style>' % (MOBILE_CSS_ID, MOBILE_CSS)
    if MOBILE_CSS_ID in html:
        html = re.sub(r'<style id="%s">.*?</style>' % MOBILE_CSS_ID,
                      lambda m: css_block, html, count=1, flags=re.S)
    else:
        html = html.replace("</head>", css_block + "</head>", 1)

    newest = rows[0]["date"] if rows else "—"
    print("changes.html: %d صف · أحدث تاريخ %s" % (len(rows), newest))
    if dry:
        print("  --dry: مفيش كتابة")
        return 0
    if html != before:
        with open(CHANGES, "w", encoding="utf-8") as f:
            f.write(html)
        print("  اتكتب: changes.html (%d بايت)" % len(html))
    else:
        print("  changes.html مطابق أصلًا — مفيش تغيير")
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(
        description="تحديث الصفحات الثابتة (index.html وchanges.html) من data.json")
    ap.add_argument("--dry", action="store_true", help="بس يقول، ما بيكتبش")
    ap.add_argument("--only", default="", choices=["", "index", "changes"],
                    help="صفحة واحدة بس")
    args = ap.parse_args(argv)

    if not os.path.exists(DATA):
        print("مفيش data.json — وقفت", file=sys.stderr)
        return 1
    with open(DATA, encoding="utf-8") as f:
        data = json.load(f)
    if not data.get("positions"):
        print("data.json مفيهوش positions — وقفت", file=sys.stderr)
        return 1

    rc = 0
    if args.only in ("", "index"):
        rc = max(rc, sync_index(data, args.dry))
    if args.only in ("", "changes"):
        rc = max(rc, sync_changes(data, args.dry))
    if args.only in ("", "changes"):
        rc = max(rc, sync_sat_ids(data, args.dry))
    return rc


if __name__ == "__main__":
    sys.exit(main())
