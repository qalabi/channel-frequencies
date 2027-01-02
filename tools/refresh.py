#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
تردد — تحديث ترددات القنوات من KingOfSat وبناء خلاصة التغييرات.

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

from badr_quarantine import (
    append_source_updates, apply_to_snapshot, filter_existing_changes,
    load_manifest, save_manifest, split_fresh_changes,
)

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.json")
CHANGES = os.path.join(ROOT, "changes.json")
SEEN = os.path.join(ROOT, "last-seen.json")
FREQS = os.path.join(ROOT, "freqs.json")
TG = os.path.join(ROOT, "tg.json")

# One-day review hold: today's three full refresh-path reads disagreed with one
# single-page read for Music TV on Hotbird. Keep the prior comparison value
# through Jan 2 so the Jan 3 refresh can confirm or clear the candidate.
UNCONFIRMED_REMOVALS_UNTIL = {
    ("hotbird-13e", "Music TV"): "2027-01-03",
}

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


def load_baseline():
    if not os.path.exists(SEEN):
        raise RuntimeError("missing root last-seen.json; refusing refresh without a verified baseline")
    with open(SEEN, encoding="utf-8") as f:
        state = json.load(f)
    if not isinstance(state, dict) or not isinstance(state.get("channels"), dict) or not state["channels"]:
        raise RuntimeError("root last-seen.json is empty or malformed; refusing refresh")
    baseline_date = state.get("generated")
    if not baseline_date:
        raise RuntimeError("root last-seen.json has no generated date; refusing refresh")
    if not os.path.exists(DATA):
        raise RuntimeError("data.json is missing; cannot verify baseline freshness")
    with open(DATA, encoding="utf-8") as f:
        current = json.load(f)
    refresh_date = current.get("generated")
    if not refresh_date:
        raise RuntimeError("data.json has no generated date; cannot verify baseline freshness")
    try:
        baseline_day = datetime.date.fromisoformat(baseline_date)
        refresh_day = datetime.date.fromisoformat(refresh_date)
    except ValueError as e:
        raise RuntimeError("baseline/data generated dates must be ISO dates") from e
    if baseline_day < refresh_day:
        raise RuntimeError("root last-seen.json is older than data.json; refusing refresh")
    missing = [key for key, _code, _ar in POSITIONS
               if not isinstance(state["channels"].get(key), dict) or not state["channels"][key]]
    if missing:
        raise RuntimeError("root last-seen.json is missing satellite baselines: %s" % ", ".join(missing))
    return state["channels"]


def diff(old_freqs, new_freqs, dates, ar_names, today):
    """Compare each channel's frequency set once per satellite."""
    def channels_for(freq_map, key):
        channels = (freq_map or {}).get(key, {})
        if not isinstance(channels, dict):
            return {}
        out = {}
        for name, labels in channels.items():
            name = (name or "").strip()
            if not name:
                continue
            values = set()
            for label in str(labels or "").split("|"):
                label = " ".join(label.split())
                if label:
                    values.add(label)
            if values:
                out[name] = values
        return out

    def change_date(name, key):
        upd, tpdate = dates.get((key, name), ("", ""))
        return tpdate or upd or None

    def make_change(name, kind, key, old_labels, new_labels):
        old_labels = sorted(old_labels)
        new_labels = sorted(new_labels)
        old_key = key if old_labels else ""
        new_key = key if new_labels else ""
        old_pos = ar_names.get(key, key) if old_labels else ""
        new_pos = ar_names.get(key, key) if new_labels else ""
        elsewhere = []
        if kind == "removed":
            for other_key in sorted((new_freqs or {}).keys()):
                if other_key == key:
                    continue
                other_labels = channels_for(new_freqs, other_key).get(name, set())
                if other_labels:
                    elsewhere.append({
                        "key": other_key,
                        "pos": ar_names.get(other_key, other_key),
                        "url": other_key + ".html",
                        "freqs": sorted(other_labels),
                    })
        source_date = None if kind == "removed" else change_date(name, key)
        detected_date = today
        date = source_date or detected_date
        date_src = "source" if source_date else "run"
        return {
            "ch": name,
            "type": kind,
            "key": new_key or old_key,
            "pos": new_pos or old_pos,
            "from": " | ".join(old_labels),
            "to": " | ".join(new_labels),
            "from_freqs": old_labels,
            "to_freqs": new_labels,
            "from_key": old_key,
            "to_key": new_key,
            "from_pos": old_pos,
            "to_pos": new_pos,
            "available_elsewhere": elsewhere,
            "date": date,
            "date_src": date_src,
            "source_date": source_date,
            "detected_date": detected_date,
            "source": "KingOfSat",
        }

    out = []
    keys = sorted(set(old_freqs or {}) | set(new_freqs or {}))
    for key in keys:
        old = channels_for(old_freqs, key)
        new = channels_for(new_freqs, key)
        for name in sorted(set(old) | set(new)):
            old_labels = old.get(name, set())
            new_labels = new.get(name, set())
            if old_labels == new_labels:
                continue
            if old_labels and new_labels:
                kind = "changed"
            elif old_labels:
                kind = "removed"
            else:
                kind = "added"
            out.append(make_change(name, kind, key, old_labels, new_labels))
    out.sort(key=lambda c: (c["date"], c["ch"], c["key"]), reverse=True)
    return out


def defer_unconfirmed_removals(rows, today):
    """Keep named, date-bounded removal candidates out of the feed for review."""
    held, publishable = [], []
    for row in rows:
        hold_until = UNCONFIRMED_REMOVALS_UNTIL.get((row.get("key"), row.get("ch")))
        if row.get("type") == "removed" and hold_until and today < hold_until:
            held.append(row)
        else:
            publishable.append(row)
    return publishable, held


def merge_seen_channels(baseline, source, held_unconfirmed):
    """Advance current observations while retaining prior values for pending checks."""
    merged = {key: dict(channels) for key, channels in (baseline or {}).items()}
    held = {(c.get("key"), c.get("ch")) for c in (held_unconfirmed or [])}
    for key, channels in (source or {}).items():
        merged[key] = dict(channels)
    for key, name in held:
        prior = (baseline or {}).get(key, {}).get(name)
        if prior is not None:
            merged.setdefault(key, {})[name] = prior
    return merged


def merge_feed(existing, fresh, generated, replace_satellites=None):
    by_key = {}
    replace_satellites = (set(replace_satellites) if replace_satellites is not None else None)

    def identity(c):
        return (
            c.get("type") or "changed",
            c.get("ch", ""),
            c.get("from_key") or c.get("key", ""),
            c.get("from", ""),
            c.get("to_key") or c.get("key", ""),
            c.get("to", ""),
            c.get("date", ""),
        )

    def with_dates(c):
        c = dict(c)
        if "source_date" not in c:
            c["source_date"] = c.get("date") if c.get("date_src") == "source" else None
        if "detected_date" not in c:
            # Older runs used date_src=run when the source supplied no date;
            # in that case their date field was the comparison date.
            c["detected_date"] = c.get("date") if c.get("date_src") == "run" else None
        return c

    for c in (existing or []):
        c = with_dates(c)
        # Replace only refreshed satellites' current-day rows; a scoped refresh
        # must preserve same-day changes belonging to other satellites.
        same_day = c.get("detected_date") == generated
        touched = {c.get("key"), c.get("from_key"), c.get("to_key")} - {None, ""}
        if same_day and (replace_satellites is None or touched.intersection(replace_satellites)):
            continue
        by_key[identity(c)] = c
    for c in fresh:
        c = with_dates(c)
        by_key[identity(c)] = c
    merged = sorted(by_key.values(), key=lambda c: (c.get("date", ""), c.get("ch", "")), reverse=True)
    return merged[:2000]


def telegram_block():
    """Optional legacy UI metadata. A disabled or malformed file never blocks refresh."""
    disabled = {"enabled": False, "bot": None}
    try:
        with open(TG, encoding="utf-8") as f:
            t = json.load(f)
        if not isinstance(t, dict) or t.get("enabled") is not True:
            return disabled
        bot = t.get("bot")
        if not isinstance(bot, str) or not bot.strip():
            return disabled
        return {"enabled": True, "bot": bot.strip()}
    except Exception:  # noqa: BLE001
        return disabled


def merge_partial_snapshot(current, update):
    """Merge a scoped satellite fetch into the existing full snapshot."""
    if not isinstance(current, dict) or not isinstance(current.get("positions"), list):
        raise RuntimeError("cannot apply --only without a complete current data.json")
    incoming = {p.get("key"): p for p in update.get("positions", [])}
    if not incoming:
        raise RuntimeError("--only fetch returned no satellite position")
    merged = dict(current)
    positions = []
    seen = set()
    for position in current["positions"]:
        key = position.get("key")
        positions.append(incoming.get(key, position))
        seen.add(key)
    for position in update["positions"]:
        if position.get("key") not in seen:
            positions.append(position)
    merged.update({k: update[k] for k in ("generated", "source", "source_url") if k in update})
    merged["positions"] = positions
    return merged


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--only", default="")
    ap.add_argument("--no-pages", action="store_true",
                    help="ما بيحدّثش النسخة الثابتة من index.html بعد التحديث")
    args = ap.parse_args()

    valid_keys = {p[0] for p in POSITIONS}
    if args.only and args.only not in valid_keys:
        ap.error("unknown satellite key: %s" % args.only)
    only = [p for p in POSITIONS if p[0] == args.only] if args.only else POSITIONS
    baseline_freqs = load_baseline()
    comparison_freqs = (baseline_freqs if not args.only
                        else {args.only: baseline_freqs[args.only]})
    quarantine = load_manifest()
    print("بنجيب من KingOfSat…")
    raw_partial = build_snapshot(only)
    source_freqs = snapshot_freqs(raw_partial)
    ar_names = {p["key"]: p["ar"] for p in raw_partial["positions"]}

    raw_fresh = diff(comparison_freqs, source_freqs, snapshot_dates(raw_partial), ar_names,
                     raw_partial["generated"])
    publishable_raw, held_unconfirmed = defer_unconfirmed_removals(
        raw_fresh, raw_partial["generated"])
    fresh, held_fresh = split_fresh_changes(publishable_raw, quarantine)
    if args.only:
        with open(DATA, encoding="utf-8") as f:
            existing_data = json.load(f)
        raw_snap = merge_partial_snapshot(existing_data, raw_partial)
    else:
        raw_snap = raw_partial
    snap = apply_to_snapshot(raw_snap, quarantine)
    new_freqs = snapshot_freqs(snap)
    if quarantine:
        quarantine = json.loads(json.dumps(quarantine))
        append_source_updates(quarantine, held_fresh)
    print("تغيّرات المصدر: %d · للنشر بعد التعليق: %d · معلّقة للتأكيد: %d · محجوبة في سجل بدر: %d"
          % (len(raw_fresh), len(fresh), len(held_unconfirmed), len(held_fresh)))
    for c in raw_fresh[:20]:
        suffix = " [معلّق للتأكيد]" if c in held_unconfirmed else (" [محجوب: بدر]" if c in held_fresh else "")
        print("  %-30s %s → %s  (%s)%s"
              % (c["ch"], c["from"], c["to"], ar_date(c["date"]), suffix))

    if args.dry:
        print("--dry: مفيش أي ملف اتكتب")
        return 0

    if quarantine and held_fresh:
        save_manifest(quarantine)

    old_feed = []
    if os.path.exists(CHANGES):
        try:
            with open(CHANGES, encoding="utf-8") as f:
                old_feed = json.load(f).get("changes", [])
        except Exception:  # noqa: BLE001
            old_feed = []
    old_feed = filter_existing_changes(old_feed, quarantine)
    changes = merge_feed(
        old_feed, fresh, snap["generated"],
        replace_satellites={key for key, _code, _ar in only},
    )

    feed = {"generated": snap["generated"], "source": snap["source"],
            "source_url": snap["source_url"], "telegram": telegram_block(),
            "count": len(changes), "changes": changes}
    if quarantine:
        feed["quarantine_log"] = "badr-quarantine.json"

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
    merged_seen = merge_seen_channels(baseline_freqs, source_freqs, held_unconfirmed)
    with open(SEEN, "w", encoding="utf-8") as f:
        json.dump({"generated": raw_snap["generated"], "channels": merged_seen}, f,
                  ensure_ascii=False, separators=(",", ":"))
    print("اتكتب: data.json · freqs.json · changes.json · last-seen.json")
    if quarantine:
        print("بدر على لقطة سابقة لحد مسح SatBase مطابق في نفس اليوم")
    if not raw_fresh:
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
