#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
نطاق — تحديث ترددات القنوات من KingOfSat وبناء خلاصة التغييرات.

بيشتغل بـ Python 3 لوحده (مفيش مكتبات خارجية) عشان يشتغل في GitHub Actions.

    python3 tools/refresh.py           # يحدّث data.json + changes.json + last-seen.json
    python3 tools/refresh.py --dry     # يقول هيعمل إيه من غير ما يكتب أي ملف
    python3 tools/refresh.py --only nilesat-7w

القاعدة: لو المصدر رجّع صفحة مش مفهومة، السكربت بيقف بخطأ وبيسيب كل الملفات
زي ما هي. مفيش بيانات مخترعة، ومفيش «تحديث» وهمي لما مفيش تغيير حقيقي.
"""
import argparse
import datetime
import json
import os
import re
import sys
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.json")
CHANGES = os.path.join(ROOT, "changes.json")
SEEN = os.path.join(HERE, "last-seen.json")
FREQS = os.path.join(ROOT, "freqs.json")
TG = os.path.join(ROOT, "tg.json")

UA = ("Mozilla/5.0 (compatible; nitaq-frequency-bot/1.0; "
      "+https://qalabi.github.io/channel-frequencies/)")

POSITIONS = [
    ("nilesat-7w", "7W", "نايل سات 7° غرب"),
    ("eutelsat-8w", "8W", "يوتلسات 8° غرب"),
    ("badr-26e", "26E", "بدر 26° شرق"),
    ("hotbird-13e", "13E", "هوت بيرد 13° شرق"),
    ("turksat-42e", "42E", "تركسات 42° شرق"),
]

TAG = re.compile(r"<[^>]+>")
AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
             "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]


def txt(s):
    return re.sub(r"\s+", " ", TAG.sub("", s or "")).strip()


def ar_date(iso):
    try:
        y, m, d = [int(x) for x in iso.split("-")]
        return "%d %s %d" % (d, AR_MONTHS[m - 1], y)
    except Exception:  # noqa: BLE001
        return iso


def fmt_f(f):
    return ("%.2f" % float(f)).rstrip("0").rstrip(".")


def fetch(url, tries=3):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={
                "User-Agent": UA,
                "Accept": "text/html,application/xhtml+xml",
                "Accept-Language": "en",
            })
            with urllib.request.urlopen(req, timeout=45) as r:
                body = r.read()
                status = r.status
            if status != 200:
                raise RuntimeError("HTTP %s" % status)
            h = body.decode("utf-8", "replace")
            if "frequencies-table" not in h:
                raise RuntimeError("صفحة مش متوقّعة (مفيش جدول ترددات)")
            return h
        except Exception as e:  # noqa: BLE001
            last = e
            if i + 1 < tries:
                time.sleep(3 * (i + 1))
    raise RuntimeError("فشل تحميل %s: %s" % (url, last))


def parse_pos(html):
    """بيرجّع الترددات والقنوات (قنوات التلفزيون بس — الراديو مش في الصفحة)."""
    tps = []
    marks = [m.start() for m in re.finditer(r'<tr data-frequency-id="\d+"[^>]*>', html)]
    if not marks:
        raise RuntimeError("مفيش صفوف ترددات في الصفحة")
    for n, start in enumerate(marks):
        end = marks[n + 1] if n + 1 < len(marks) else len(html)
        seg = html[start:end]
        head = seg.split("</tr></table>")[0]

        m = re.search(r'<td class="(?:bld|nbld)">\s*([\d.]+)\s+([HVLR])\s*</td>', head)
        if not m:
            continue
        freq, pol = float(m.group(1)), m.group(2)

        m = re.search(r'<td><a class="bld">([^<]+)</a>', head)
        sat = txt(m.group(1)) if m else ""
        m = re.search(r'<td class="pos"[^>]*>([^<]*)</td>', head)
        pos = txt(m.group(1)).replace("&deg;", "°") if m else ""
        m = re.search(r'<a class="bld" href="beams\.php[^"]*">([^<]+)</a>', head)
        beam = txt(m.group(1)) if m else ""
        m = re.search(r'<span class="[^"]*kos-standard[^"]*">([^<]+)</span>', head)
        std = txt(m.group(1)) if m else ""
        mods = re.findall(r"</span></td><td>([A-Z0-9/]+)</td>", head)
        mod = mods[0] if mods else ""
        nums = re.findall(r'<td><a class="bld">([\d/]+)</a></td>', head)
        sr = int(nums[0]) if nums and nums[0].isdigit() else None
        fec = nums[1] if len(nums) > 1 else ""
        m = re.search(r'<td class="stream-date[^"]*"[^>]*>\s*([\d-]{10})\s*</td>', head)
        date = m.group(1) if m else ""

        chans = []
        for cm in re.finditer(r'<tr data-channel-id="(\d*)"[^>]*>(.*?)</tr>', seg, re.S):
            if not cm.group(1):
                continue            # راديو (مالوش صفحة قناة) — مش في صفحات الموقع
            row = cm.group(2)
            nm = re.search(r'<td class="ch">\s*(?:<a[^>]*>)?([^<]+)', row, re.I)
            if not nm:
                continue
            name = txt(nm.group(1))
            if not name or name == "Name":
                continue
            cm2 = re.search(r'<td class="[^"]*pays">([^<]*)</td>', row)
            cm3 = re.search(r'<td class="[^"]*genre">([^<]*)</td>', row)
            cm4 = re.search(r'<td class="[^"]*bq">([^<]*)</td>', row)
            cm5 = re.search(r'<td class="s">([^<]*)</td>', row)
            cm6 = re.search(r'encryption-label">([^<]*)<', row)
            cm7 = re.search(r'class="maj">.*?(\d{4}-\d{2}-\d{2})', row, re.S)
            chans.append({
                "n": name,
                "c": (txt(cm2.group(1)) if cm2 else "") or "undefined",
                "cat": txt(cm3.group(1)) if cm3 else "",
                "pkg": txt(cm4.group(1)) if cm4 else "",
                "enc": bool(cm6) and txt(cm6.group(1)).lower() not in ("clear", ""),
                # علم HD من المصدر نفسه: أيقونة «High Definition» جنب الـ vpid
                "hd": bool(re.search(r'title="High Definition"', row)),
                "sid": txt(cm5.group(1)) if cm5 else "",
                "upd": cm7.group(1) if cm7 else "",
            })

        tps.append({"pos": pos, "sat": sat, "f": freq, "pol": pol, "sr": sr,
                    "fec": fec, "std": std, "mod": mod, "beam": beam,
                    "date": date, "ch": chans})
    if not tps:
        raise RuntimeError("الصفحة فيها صفوف بس مفيش ولا تردد اتفهم")
    return tps


def build_snapshot(positions=None):
    out = []
    for key, code, ar in (positions or POSITIONS):
        url = "https://en.kingofsat.net/pos-%s" % code
        tps = parse_pos(fetch(url))
        nch = sum(len(t["ch"]) for t in tps)
        print("  %-14s %3d تردد · %4d قناة" % (key, len(tps), nch))
        out.append({"key": key, "ar": ar, "pos": tps[0]["pos"] if tps else "",
                    "transponders": tps})
        time.sleep(2)
    return {"generated": datetime.date.today().isoformat(),
            "source": "KingOfSat", "source_url": "https://en.kingofsat.net/",
            "positions": out}


def snapshot_freqs(snap):
    """{key: {channel: "10815 H"}} — القناة اللي على أكتر من تردد بتتكتب "a|b"."""
    out = {}
    for p in snap.get("positions", []):
        d = out.setdefault(p["key"], {})
        for t in p.get("transponders", []):
            label = "%s %s" % (fmt_f(t["f"]), t["pol"])
            for c in t.get("ch", []):
                name = c.get("n", "").strip()
                if not name:
                    continue
                have = set(x for x in d.get(name, "").split("|") if x)
                have.add(label)
                d[name] = "|".join(sorted(have))
    return out


def snapshot_dates(snap):
    out = {}
    for p in snap.get("positions", []):
        for t in p.get("transponders", []):
            for c in t.get("ch", []):
                name = c.get("n", "").strip()
                if name:
                    out.setdefault((p["key"], name), (c.get("upd") or "", t.get("date") or ""))
    return out


def diff(old_freqs, new_freqs, dates, ar_names, today):
    """التغيير = القناة كانت على تردد، ومبقتش عليه في المصدر."""
    out = []
    for key, chans in old_freqs.items():
        now = new_freqs.get(key, {})
        for name, before in chans.items():
            after = now.get(name)
            if not after:
                continue
            old_set = set(x for x in before.split("|") if x)
            new_set = set(x for x in after.split("|") if x)
            if old_set & new_set:
                continue          # لسه على نفس التردد (حتى لو على تردد تاني كمان)
            before, after = sorted(old_set)[0], sorted(new_set)[0]
            upd, tpdate = dates.get((key, name), ("", ""))
            date, src = (tpdate or upd), "source"
            if not date:
                date, src = today, "run"
            out.append({
                "ch": name, "key": key, "pos": ar_names.get(key, key),
                "from": before, "to": after,
                "date": date, "date_src": src,
            })
    out.sort(key=lambda c: (c["date"], c["ch"]), reverse=True)
    return out


def merge_feed(existing, fresh, generated):
    by_key = {}
    for c in (existing or []):
        by_key[(c["key"], c["ch"], c["to"])] = c
    for c in fresh:
        by_key[(c["key"], c["ch"], c["to"])] = c
    merged = sorted(by_key.values(), key=lambda c: (c["date"], c["ch"]), reverse=True)
    return merged[:2000]


def telegram_block():
    try:
        with open(TG, encoding="utf-8") as f:
            t = json.load(f)
        return {"enabled": bool(t.get("enabled")), "bot": t.get("bot") or None}
    except Exception:  # noqa: BLE001
        return {"enabled": False, "bot": None}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--only", default="")
    ap.add_argument("--no-pages", action="store_true",
                    help="ما بيحدّثش النسخة الثابتة من index.html بعد التحديث")
    args = ap.parse_args()

    only = [p for p in POSITIONS if p[0] == args.only] if args.only else POSITIONS
    print("بنجيب من KingOfSat…")
    snap = build_snapshot(only)
    new_freqs = snapshot_freqs(snap)
    ar_names = {p["key"]: p["ar"] for p in snap["positions"]}

    old_freqs = {}
    if os.path.exists(SEEN):
        with open(SEEN, encoding="utf-8") as f:
            old_freqs = json.load(f).get("channels", {})
    else:
        print("مفيش tools/last-seen.json — أول مرة: مفيش تغييرات هتتحسب النهارده")

    fresh = diff(old_freqs, new_freqs, snapshot_dates(snap), ar_names,
                 snap["generated"]) if old_freqs else []
    print("تغيّرات جديدة: %d" % len(fresh))
    for c in fresh[:20]:
        print("  %-30s %s → %s  (%s)" % (c["ch"], c["from"], c["to"], ar_date(c["date"])))

    if args.dry:
        print("--dry: مفيش أي ملف اتكتب")
        return 0

    old_feed = []
    if os.path.exists(CHANGES):
        try:
            with open(CHANGES, encoding="utf-8") as f:
                old_feed = json.load(f).get("changes", [])
        except Exception:  # noqa: BLE001
            old_feed = []
    changes = merge_feed(old_feed, fresh, snap["generated"])

    feed = {"generated": snap["generated"], "source": snap["source"],
            "source_url": snap["source_url"], "telegram": telegram_block(),
            "count": len(changes), "changes": changes}

    with open(DATA, "w", encoding="utf-8") as f:
        json.dump(snap, f, ensure_ascii=False, separators=(",", ":"))
    with open(CHANGES, "w", encoding="utf-8") as f:
        json.dump(feed, f, ensure_ascii=False, indent=1)
    # نسخة خفيفة للصفحة: القناة → ترددها الحالي (الصفحة مش محتاجة الـ data.json الكبير)
    light = {"generated": snap["generated"], "source": snap["source"],
             "positions": [{"key": p["key"], "ar": p["ar"],
                            "channels": new_freqs.get(p["key"], {})}
                           for p in snap["positions"]]}
    with open(FREQS, "w", encoding="utf-8") as f:
        json.dump(light, f, ensure_ascii=False, separators=(",", ":"))
    merged_seen = dict(old_freqs)
    for k, v in new_freqs.items():
        merged_seen[k] = v
    with open(SEEN, "w", encoding="utf-8") as f:
        json.dump({"generated": snap["generated"], "channels": merged_seen},
                  f, ensure_ascii=False, separators=(",", ":"))
    print("اتكتب: data.json · changes.json · tools/last-seen.json")
    if not fresh:
        print("مفيش تغيير في الترددات — الخلاصة زي ما هي، وتاريخ البيانات اتحدّث بس")

    # النسخة الثابتة من index.html (بيانات البحث المدمجة والميتا وكروت الأقمار)
    # لازم تتحدّث مع كل تشغيل، وإلا اللي من غير JS وجوجل يقروا نسخة قديمة.
    if not args.no_pages:
        import subprocess
        print("بنحدّث النسخة الثابتة من index.html…")
        rc = subprocess.call([sys.executable, os.path.join(HERE, "pagesync.py")])
        if rc != 0:
            print("تحذير: pagesync.py رجع بكود %d — data.json اتكتب عادي" % rc,
                  file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
