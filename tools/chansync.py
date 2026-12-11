#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""chansync.py — يخلّي صفحات channels/*.html مطابقة لآخر data.json.

زي satsync.py بالظبط: بيستبدل مناطق البيانات بس وبيسيب التصميم والسكربتات
زي ما هي:

  - العنوان ووصف الميتا و og (اسم القناة، التردد، آخر تحديث)
  - شارات التصنيف/التشفير/HD من صف القناة نفسه
  - صندوق القمر/التردد/معدل الترميز/FEC/النظام
  - زر «تابع تغيّر التردد» (data-name / data-cur)
  - صفوف جدول «كل الترددات المسجّلة للقناة»
  - «قنوات على نفس التردد»: بيضيف اللي ناقص، وما بيحذفش حد
    (الصفحات فيها قنوات راديو مش موجودة في data.json، فالحذف بيفقدها)

التردد الأساسي (اللي في الصندوق والزر) بيفضل زي ما هو طول ما لسه موجود
للقناة على نفس القمر؛ لو اتمسح، بياخد أول صف من data.json.

    python3 tools/chansync.py --check   # يقول اللي هيختلف، ما بيكتبش
    python3 tools/chansync.py           # يكتب
    python3 tools/chansync.py --only al-mayadeen.html
"""
import argparse
import datetime
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.json")
CHDIR = os.path.join(ROOT, "channels")

sys.path.insert(0, HERE)
from satsync import fmt_f, ar_date, hd_of  # noqa: E402

LOCK = " \U0001F512"


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def build_index(data):
    """(pos_key, name) -> [(transponder, channel)] بترتيب data.json."""
    idx = {}
    for p in data.get("positions", []):
        for t in p.get("transponders", []):
            for c in t.get("ch", []):
                idx.setdefault((p["key"], c["n"]), []).append((t, c))
    return idx


def page_map(files):
    """(pos_key, name) -> اسم الملف، للربط بين الصفحات."""
    out = {}
    for path in files:
        h = read(path)
        nm = re.search(r"<h1>تردد (.+?)</h1>", h)
        pos = re.search(r'<a href="\.\./([a-z0-9-]+)\.html">[^<]*</a> / <span>', h)
        if nm and pos:
            out.setdefault((pos.group(1), nm.group(1).strip()),
                           os.path.basename(path))
    return out


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def status_of(t, gen):
    d = (t.get("date") or "").strip()
    if not d:
        return ("unknown", "تاريخ غير مسجّل")
    try:
        days = (gen - datetime.date.fromisoformat(d)).days
    except ValueError:
        return ("unknown", "تاريخ غير مسجّل")
    if days <= 7:
        return ("fresh", "محدّث حديثًا")
    return ("old", "محتاج مراجعة")


def freq_key(t):
    return "%s %s" % (fmt_f(t.get("f")), t.get("pol", ""))


def sr_of(t):
    sr = t.get("sr", "")
    return "" if sr in (None, "") else str(sr)


def std_of(t):
    return (str(t.get("std", "")) + (" " + str(t["mod"]) if t.get("mod") else "")).strip()


def row_html(pos_ar, t, gen):
    cls, txt = status_of(t, gen)
    return ("<tr><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td>"
            "<td>%s</td><td><span class=\"badge %s\">%s</span></td></tr>"
            % (pos_ar, freq_key(t), sr_of(t), t.get("fec", ""), std_of(t),
               ar_date(t.get("date")), cls, txt))


def desc_html(name, pos_ar, t):
    sr = sr_of(t)
    mid = "، معدل ترميز %s" % sr if sr else ""
    return ("تردد قناة %s على %s: %s%s، آخر تحديث %s."
            % (name, pos_ar, freq_key(t), mid, ar_date(t.get("date"))))


def sync_page(path, data, idx, pmap, gen, only_check):
    h = read(path)
    before = h
    nm = re.search(r"<h1>تردد (.+?)</h1>", h)
    pos = re.search(r'<a href="\.\./([a-z0-9-]+)\.html">([^<]*)</a> / <span>', h)
    if not (nm and pos):
        return None, "مش فاهم الصفحة"
    name, poskey, pos_ar = nm.group(1).strip(), pos.group(1), pos.group(2).strip()
    occ = idx.get((poskey, name))
    if not occ:
        return None, "القناة مش في data.json"

    cur = re.search(r'<div><b>التردد</b><span>([^<]*)</span></div>', h)
    cur_f = cur.group(1).strip() if cur else ""
    primary = next((o for o in occ if freq_key(o[0]) == cur_f), occ[0])
    pt, pc = primary

    # 1) العنوان والميتا
    title = "تردد %s — %s" % (name, pos_ar)
    desc = desc_html(name, pos_ar, pt)
    h = re.sub(r"<title>.*?</title>", "<title>%s</title>" % title, h, count=1, flags=re.S)
    h = re.sub(r'<meta name="description" content="[^"]*"',
               '<meta name="description" content="%s"' % desc, h, count=1)
    h = re.sub(r'<meta property="og:title" content="[^"]*"',
               '<meta property="og:title" content="%s"' % title, h, count=1)
    h = re.sub(r'<meta property="og:description" content="[^"]*"',
               '<meta property="og:description" content="%s"' % desc, h, count=1)

    # 2) الشارات
    cat = (pc.get("cat") or "").strip() or "بدون تصنيف"
    enc = "مشفّرة" if pc.get("enc") else "مفتوحة"
    hd = "      <span class=\"badge\">HD</span>" if hd_of(pc) else "      "
    badges = ("      <span class=\"badge\">%s</span>\n"
              "      <span class=\"badge\">%s</span>\n%s" % (cat, enc, hd))
    h, nb = re.subn(r'(<div class="badges">\n)(.*?)(\n    </div>)',
                    lambda m: m.group(1) + badges + m.group(3), h, count=1, flags=re.S)

    # 3) صندوق المواصفات
    kv = "\n".join([
        "      <div><b>القمر</b><span>%s</span></div>" % pt.get("sat", ""),
        "      <div><b>التردد</b><span>%s</span></div>" % freq_key(pt),
        "      <div><b>معدل الترميز</b><span>%s</span></div>" % sr_of(pt),
        "      <div><b>FEC</b><span>%s</span></div>" % pt.get("fec", ""),
        "      <div><b>النظام</b><span>%s</span></div>" % std_of(pt),
    ])
    h, nk = re.subn(r'(<div class="kv">\n)(.*?)(\n    </div>)',
                    lambda m: m.group(1) + kv + m.group(3), h, count=1, flags=re.S)

    # 4) زر المتابعة
    cur_attr = "%s %s" % (freq_key(pt), sr_of(pt))
    h, nw = re.subn(r'(<button class="watch" id="watch" data-name=")[^"]*(" data-cur=")[^"]*(")',
                    lambda m: m.group(1) + name + m.group(2) + cur_attr.strip() + m.group(3),
                    h, count=1)

    # 5) صفوف الجدول: تحديث الموجود، وإضافة الناقص
    body = re.search(r"<tbody>(.*?)</tbody>", h, re.S)
    nrow_add = nrow_upd = nrow_keep = 0
    if body:
        rows = re.findall(r"<tr>.*?</tr>", body.group(1), re.S)
        byf = {freq_key(t): (t, c) for t, c in occ}
        seen = set()
        out = []
        for r in rows:
            m = re.search(r"<td>([^<]*)</td>", r)
            m2 = re.search(r"</td><td>([^<]*)</td>", r)
            f = m2.group(1).strip() if m2 else ""
            if f in byf:
                new = row_html(pos_ar, byf[f][0], gen)
                out.append(new)
                seen.add(f)
                nrow_upd += (new != r)
                nrow_keep += (new == r)
            else:
                out.append(r)      # تردد مش في data.json: بنسيبه زي ما هو
                nrow_keep += 1
        for f, (t, c) in byf.items():
            if f not in seen:
                out.append(row_html(pos_ar, t, gen))
                nrow_add += 1
        h = h[:body.start(1)] + "".join(out) + h[body.end(1):]

    # 6) قنوات على نفس التردد: إضافة الناقص بس
    ul = re.search(r'(<ul class="chans">)(.*?)(</ul>)', h, re.S)
    nadd = 0
    if ul:
        items = re.findall(r"<li>(.*?)</li>", ul.group(2), re.S)
        have = set()
        for it in items:
            txt = re.sub(r"<[^>]+>", "", it).strip()
            if txt.endswith(LOCK.strip()):
                txt = txt[:-len(LOCK.strip())].strip()
            have.add(txt)
            have.add(txt.split("\n")[0].strip())   # اسم فيه سطر زيادة
        add = []
        for t, c in occ:
            for cc in t.get("ch", []):
                nn = cc["n"]
                if nn == name or nn in have:
                    continue
                have.add(nn)
                txt = nn + (LOCK if cc.get("enc") else "")
                page = pmap.get((poskey, nn))
                add.append("<li><a href=\"%s\">%s</a></li>" % (page, txt) if page
                           else "<li>%s</li>" % txt)
        nadd = len(add)
        if add:
            h = h[:ul.start(2)] + ul.group(2) + "".join(add) + h[ul.end(2):]

    changed = h != before
    if changed and not only_check:
        with open(path, "w", encoding="utf-8") as f:
            f.write(h)
    return {"name": name, "pos": poskey, "changed": changed, "badges": nb,
            "kv": nk, "watch": nw, "rows_added": nrow_add,
            "rows_updated": nrow_upd, "list_added": nadd,
            "primary_moved": cur_f != freq_key(pt)}, None


def main(argv=None):
    ap = argparse.ArgumentParser(description="مزامنة صفحات القنوات مع data.json")
    ap.add_argument("--check", action="store_true", help="قول اللي هيختلف، ما تكتبش")
    ap.add_argument("--only", help="صفحة واحدة بالاسم")
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args(argv)

    data = load(DATA)
    gen = datetime.date.fromisoformat(data["generated"])
    idx = build_index(data)
    files = sorted(os.path.join(CHDIR, f) for f in os.listdir(CHDIR)
                   if f.endswith(".html") and f != "index.html")
    if args.only:
        files = [f for f in files if os.path.basename(f) == args.only]
    pmap = page_map(files if not args.only else
                    [os.path.join(CHDIR, f) for f in os.listdir(CHDIR)
                     if f.endswith(".html") and f != "index.html"])

    changed, skipped, tot = 0, [], {"rows_added": 0, "rows_updated": 0, "list_added": 0}
    for path in files:
        res, err = sync_page(path, data, idx, pmap, gen, args.check)
        if err:
            skipped.append((os.path.basename(path), err))
            continue
        if res["changed"]:
            changed += 1
            if not args.quiet:
                print("%-44s rows+%d rows~%d list+%d%s"
                      % (os.path.basename(path), res["rows_added"],
                         res["rows_updated"], res["list_added"],
                         "  (التردد الأساسي اتغيّر)" if res["primary_moved"] else ""))
        for k in tot:
            tot[k] += res[k]

    print("\n%d صفحة · %d فيها تغيير · صفوف جديدة %d · صفوف اتحدّثت %d · قنوات مضافة %d"
          % (len(files), changed, tot["rows_added"], tot["rows_updated"], tot["list_added"]))
    if skipped:
        print("اتخطّت %d:" % len(skipped))
        for n, e in skipped:
            print("  %s — %s" % (n, e))
    if args.check:
        print("--check: مفيش كتابة")
    return 0


if __name__ == "__main__":
    sys.exit(main())
