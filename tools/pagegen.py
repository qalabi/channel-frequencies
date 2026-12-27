#!/usr/bin/env python3
"""Template-preserving generator for the five satellite HTML pages.

The committed satellite HTML is the design/template source. This tool keeps
its CSS, layout, navigation, and existing channel tiles; fills channel tiles
missing from data.json; refreshes current transponder channel lists; and
updates the counts that describe the generated content. It does not run from
refresh.py or publish anything. Dry-run is the default.
"""
from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import os
import re
import tempfile
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGES = ("nilesat-7w", "eutelsat-8w", "badr-26e", "hotbird-13e", "turksat-42e")
MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
POL_AR = {"V": "رأسي V", "H": "أفقي H", "L": "دائري شمال L", "R": "دائري يمين R"}

class BuildError(RuntimeError):
    pass


def esc(value):
    return html.escape(str(value if value is not None else ""), quote=True)


def norm(value):
    return re.sub(r"[^a-z0-9]", "", str(value or "").lower())


def channel_name_in_search(name, query):
    wanted = re.findall(r"[a-z0-9]+", str(name or "").lower())
    words = re.findall(r"[a-z0-9]+", str(query or "").lower())
    return bool(wanted) and any(words[i:i + len(wanted)] == wanted for i in range(len(words) - len(wanted) + 1))


def fmt_freq(value):
    return ("%.2f" % float(value)).rstrip("0").rstrip(".")


def attr(tag, name):
    m = re.search(r"\b" + re.escape(name) + r"\s*=\s*([\"'])(.*?)\1", tag, re.S)
    return html.unescape(m.group(2)) if m else ""


def card_open_tags(grid):
    return list(re.finditer(r"<(?:div|a)\b[^>]*\bclass\s*=\s*([\"'])[^\"']*\bchcard\b[^\"']*\1[^>]*>", grid, re.I))


def get_grid(page):
    m = re.search(r"<div\b[^>]*\bclass\s*=\s*([\"'])[^\"']*\bchgrid\b[^\"']*\1[^>]*>", page, re.I)
    if not m:
        raise BuildError("missing .chgrid template")
    empty = re.search(r"<div\b[^>]*\bid\s*=\s*([\"'])grid-empty\1[^>]*>", page[m.end():], re.I)
    if not empty:
        raise BuildError("missing #grid-empty insertion marker")
    end = m.end() + empty.start()
    return m.start(), m.end(), end, page[m.end():end]


def card_freq(fragment):
    m = re.search(r"<span\b[^>]*\bclass\s*=\s*([\"'])[^\"']*\bsub\b[^\"']*\1[^>]*>(.*?)</span>", fragment, re.I | re.S)
    if not m:
        return None
    text = html.unescape(re.sub(r"<[^>]+>", " ", m.group(2)))
    f = re.search(r"(\d{3,5}(?:\.\d+)?)\s*([HVLR])\s*$", text)
    return (round(float(f.group(1)), 2), f.group(2)) if f else None


def get_page_cards(grid):
    starts = card_open_tags(grid)
    cards = []
    for i, m in enumerate(starts):
        stop = starts[i + 1].start() if i + 1 < len(starts) else len(grid)
        tag = m.group(0)
        cards.append({"tag": tag, "q": attr(tag, "data-q").lower(), "sat": attr(tag, "data-sat"), "freq": card_freq(grid[m.start():stop]), "enc": attr(tag, "data-enc"), "hd": attr(tag, "data-hd"), "cat": attr(tag, "data-cat")})
    return cards


def categories_in_sidebar(page):
    result = {}
    for m in re.finditer(r"<label\b[^>]*>\s*<input\b([^>]*)>\s*<span>(.*?)</span>", page, re.I | re.S):
        f = re.search(r"\bdata-f\s*=\s*([\"'])cat:([^\"']+)\1", m.group(1), re.I)
        if f:
            result[f.group(2)] = html.unescape(re.sub(r"<[^>]+>", "", m.group(2))).strip()
    return result


def render_channel_card(c, satellite_key, category_labels, frequency):
    category = str(c.get("cat") or "").strip().lower()
    if not category or category not in category_labels:
        raise BuildError("unknown or absent category for new channel %r: %r" % (c.get("n"), c.get("cat")))
    name = str(c.get("n") or "").strip()
    if not name:
        raise BuildError("source channel has no name")
    is_hd = bool(c.get("hd"))
    encrypted = bool(c.get("enc"))
    pills = (('<span class="pill hd">HD</span>') if is_hd else "")
    pills += ('<span class="pill lock" title="قناة مشفّرة">🔒 مشفّرة</span>' if encrypted else '<span class="pill open">مفتوحة</span>')
    initial = esc(name[0].upper())
    return ('<div class="chcard" data-enc="%s" data-hd="%s" data-cat="%s" data-sat="%s" data-q="%s">'
            '<span class="mono">%s</span><span class="body"><span class="nm">%s</span>'
            '<span class="sub">%s · %s %s</span><span class="pills">%s</span></span></div>') % (
                "enc" if encrypted else "open", "hd" if is_hd else "sd", esc(category), esc(satellite_key),
                esc(name.lower()), initial, esc(name), esc(category_labels[category]), esc(fmt_freq(frequency)),
                esc(c.get("_pol", "")), pills)


def close_freq(a, b, tolerance=0.05):
    return a is not None and b is not None and a[1] == b[1] and abs(a[0] - b[0]) <= tolerance


def match_channel_records(page_cards, records, satellite_key):
    unused = set(range(len(page_cards)))
    missing = []
    for record in records:
        source_label = record["channel"].get("n")
        name = norm(source_label)
        key = (round(float(record["tp"]["f"]), 2), str(record["tp"]["pol"]))
        eligible = [i for i in unused if page_cards[i]["sat"] == satellite_key and name]
        # Exact normalized labels first, so short names such as BG+ cannot
        # consume a similarly named but different card such as BG Music.
        candidates = [i for i in eligible if norm(page_cards[i]["q"]) == name]
        if not candidates:
            candidates = [i for i in eligible if channel_name_in_search(source_label, page_cards[i]["q"])]
        exact = [i for i in candidates if close_freq(page_cards[i]["freq"], key)]
        if exact:
            unused.remove(exact[0])
        else:
            # A name-only match at another frequency is stale, not a valid
            # tile. Leave it unmatched so the daily diagnostic blocks only
            # this satellite page instead of silently retaining old data.
            missing.append(record)
    return missing, sorted(unused)


def stale_tile_diagnostics(page_cards, records, stale):
    details = []
    for i in stale:
        card = page_cards[i]
        label = card["q"].strip() or "unnamed tile"
        exact_records = [r for r in records if norm(r["channel"].get("n")) == norm(label)]
        candidates = exact_records or [r for r in records if channel_name_in_search(r["channel"].get("n"), label)]
        old = "%s %s" % card["freq"] if card["freq"] else "unknown frequency"
        targets = sorted({"%s %s" % (fmt_freq(r["tp"]["f"]), r["tp"]["pol"]) for r in candidates})
        target = ", ".join(targets) if targets else "no source record"
        details.append("%s: page %s, source %s" % (label, old, target))
    return details


def article_matches(page):
    return list(re.finditer(r"<article\b[^>]*\bclass\s*=\s*([\"'])[^\"']*\btp\b[^\"']*\1[^>]*>[\s\S]*?</article>", page, re.I))


def tp_sig_from_tag(tag):
    ident = attr(tag, "id")
    m = re.search(r"-([0-9]{3,5}(?:\.[0-9]+)?)-([HVLR])$", ident)
    if not m:
        return None
    return (round(float(m.group(1)), 2), m.group(2))


def tp_prefix(page):
    for m in article_matches(page):
        ident = attr(m.group(0).split(">", 1)[0] + ">", "id")
        q = re.match(r"tp-(.+)-([0-9]{3,5}(?:\.[0-9]+)?)-[HVLR]$", ident)
        if q:
            return q.group(1)
    raise BuildError("can't find a transponder id prefix in template")


def ar_date(iso):
    try:
        d = dt.date.fromisoformat(str(iso)[:10])
    except ValueError:
        return ""
    return "%d %s %d" % (d.day, MONTHS_AR[d.month - 1], d.year)


def tp_channel_list(channels):
    return '<ul class="chans">' + "".join("<li>%s</li>" % esc(c.get("n", "")) for c in sorted(channels, key=lambda c: str(c.get("n", "")).lower())) + "</ul>"


def render_tp(tp, prefix, generated):
    f, pol = fmt_freq(tp["f"]), str(tp["pol"])
    ident = "%s-%s-%s" % (prefix, f, pol)
    channels = tp.get("ch") or []
    names = " ".join(str(c.get("n", "")).lower() for c in channels)
    encrypted = bool(channels) and all(bool(c.get("enc")) for c in channels)
    hd = any(bool(c.get("hd")) for c in channels)
    iso = str(tp.get("date") or "")
    dtext = ar_date(iso) or "غير مسجّل"
    try:
        age = (dt.date.fromisoformat(str(generated)[:10]) - dt.date.fromisoformat(iso[:10])).days
    except ValueError:
        age = 10**9
    if not iso:
        badge_class, badge = "unknown", "تاريخ غير مسجّل"
    elif age <= 7:
        badge_class, badge = "fresh", "محدّث حديثًا"
    else:
        badge_class, badge = "old", "محتاج مراجعة"
    sr = str(tp.get("sr") or "")
    fec = str(tp.get("fec") or "")
    system = " ".join(x for x in (str(tp.get("std") or ""), str(tp.get("mod") or "")) if x)
    return ('<article class="tp" data-enc="%d" data-hd="%d" data-q="%s" id="tp-%s">'
            '<div class="tp-head"><div class="tp-freq"><span class="fnum">%s</span> <span class="pol">%s</span></div>'
            '<button class="copy" data-copy="%s · %s · %s" aria-label="انسخ التردد">نسخ</button></div>'
            '<div class="tp-meta"><span>آخر تحديث: %s</span><span class="badge %s">%s</span>'
            '<button class="report" data-tp="%s">بلّغ إن التردد مش شغال</button></div>'
            '<ul class="tp-specs"><li><b>الاستقطاب</b> %s</li><li><b>معدل الترميز</b> %s</li>'
            '<li><b>FEC</b> %s</li><li><b>النظام</b> %s</li><li><b>القمر</b> %s</li></ul>%s</article>') % (
                1 if encrypted else 0, 1 if hd else 0, esc(names), esc(ident), esc(f), esc(pol), esc(f), esc(pol), esc(sr),
                esc(dtext), badge_class, badge, esc(ident), esc(POL_AR.get(pol, pol)), esc(sr), esc(fec), esc(system), esc(tp.get("sat", "")), tp_channel_list(channels))


def channel_row_mapping(article_html, channels):
    block = re.search(r"<ul\b[^>]*\bclass\s*=\s*([\"'])[^\"']*\bchans\b[^\"']*\1[^>]*>([\s\S]*?)</ul>", article_html, re.I)
    if not block:
        return None, 0
    items = re.findall(r"<li\b[^>]*>([\s\S]*?)</li>", block.group(2), re.I)
    token_lists = []
    for item in items:
        plain = re.sub(r"<span\b[^>]*\bclass\s*=\s*([\"'])[^\"']*\b(?:badge|lock)\b[^\"']*\1[^>]*>[\s\S]*?</span>", " ", item, flags=re.I)
        plain = html.unescape(re.sub(r"<[^>]+>", " ", plain)).lower()
        token_lists.append(re.findall(r"[a-z0-9]+", plain))
    used = set()
    mapped = []
    for channel in channels:
        need = re.findall(r"[a-z0-9]+", str(channel.get("n", "")).lower())
        found = None
        if need:
            # Prefer an exact full label before substring aliases. This avoids
            # mapping short names such as "BG+" onto "BG Music Channel".
            exact = [i for i, hay in enumerate(token_lists) if i not in used and hay == need]
            if exact:
                found = exact[0]
        if found is None:
            for i, hay in enumerate(token_lists):
                if i in used or not need:
                    continue
                if any(hay[j:j + len(need)] == need for j in range(len(hay) - len(need) + 1)):
                    found = i
                    break
        if found is None:
            mapped.append(None)
        else:
            used.add(found)
            mapped.append(items[found])
    return mapped, len(items)


def channel_list_matches(article_html, channels):
    mapped, old_count = channel_row_mapping(article_html, channels)
    return mapped is not None and old_count == len(channels) and all(row is not None for row in mapped)


def render_channel_li(channel, mapped=None):
    if mapped is not None:
        return "<li>%s</li>" % mapped
    pieces = []
    if channel.get("enc"):
        pieces.append('<span class="lock" title="قناة مشفّرة">🔒</span>')
    pieces.append(esc(channel.get("n", "")))
    if channel.get("hd"):
        pieces.append('<span class="badge">HD</span>')
    return "<li>%s</li>" % "".join(pieces)


def tp_channel_list(channels, mapped=None):
    mapped = mapped or [None] * len(channels)
    rows = sorted(zip(channels, mapped), key=lambda pair: str(pair[0].get("n", "")).lower())
    return '<ul class="chans">' + "".join(render_channel_li(channel, row) for channel, row in rows) + "</ul>"

def sync_articles(page, position, generated):
    matches = article_matches(page)
    existing = {}
    prefix = tp_prefix(page)
    for m in matches:
        sig = tp_sig_from_tag(m.group(0).split(">", 1)[0] + ">")
        if sig:
            existing.setdefault(sig, []).append(m.group(0))
    data_tps = {}
    for tp in position.get("transponders", []):
        sig = (round(float(tp["f"]), 2), str(tp["pol"]))
        if sig not in data_tps:
            data_tps[sig] = dict(tp, ch=list(tp.get("ch") or []))
        else:
            merged = data_tps[sig]
            known = {(c.get("n"), c.get("sid"), bool(c.get("enc")), bool(c.get("hd"))) for c in merged["ch"]}
            for c in tp.get("ch") or []:
                ck = (c.get("n"), c.get("sid"), bool(c.get("enc")), bool(c.get("hd")))
                if ck not in known:
                    merged["ch"].append(c)
                    known.add(ck)
    assigned = set()
    missing = []
    for key, tp in data_tps.items():
        candidates = [sig for sig in existing if sig not in assigned and sig[1] == key[1] and abs(sig[0] - key[0]) <= 0.05]
        exact = [sig for sig in candidates if abs(sig[0] - key[0]) < 0.005]
        if exact:
            chosen = exact[0]
        elif len(candidates) == 1:
            chosen = candidates[0]
        elif len(candidates) > 1:
            raise BuildError("ambiguous template transponder near %s %s" % key)
        else:
            chosen = None
        if chosen is None:
            if tp.get("ch"):
                missing.append(tp)
            continue
        assigned.add(chosen)
        for old in existing[chosen]:
            mapped, old_count = channel_row_mapping(old, tp.get("ch") or [])
            if mapped is not None and old_count == len(tp.get("ch") or []) and all(row is not None for row in mapped):
                continue
            replacement = tp_channel_list(tp.get("ch") or [], mapped)
            newer, n = re.subn(r"<ul\b[^>]*\bclass\s*=\s*([\"'])[^\"]*\bchans\b[^\"]*\1[^>]*>[\s\S]*?</ul>", replacement, old, count=1, flags=re.I)
            if n:
                page = page.replace(old, newer, 1)
    for tp in sorted(missing, key=lambda x: (float(x["f"]), x["pol"])):
        new = render_tp(tp, prefix, generated)
        sig = (round(float(tp["f"]), 2), str(tp["pol"]))
        at = None
        for m in article_matches(page):
            old_sig = tp_sig_from_tag(m.group(0).split(">", 1)[0] + ">")
            if old_sig and old_sig[0] > sig[0]:
                at = m.start()
                break
        if at is None:
            closing = re.search(r"</div>\s*</details>", page, re.I)
            if not closing:
                raise BuildError("missing .tpwrap/details closing marker")
            at = closing.start()
        page = page[:at] + new + page[at:]
    return page, len(article_matches(page))

def replace_sidebar_counts(page):
    _, _, _, grid = get_grid(page)
    tags = [m.group(0) for m in card_open_tags(grid)]
    counts = Counter()
    for tag in tags:
        counts["enc:" + attr(tag, "data-enc")] += 1
        counts["hd:" + attr(tag, "data-hd")] += 1
        counts["cat:" + attr(tag, "data-cat")] += 1
    def update_label(m):
        label = m.group(0)
        f = re.search(r"\bdata-f\s*=\s*([\"'])([^\"']+)\1", label)
        if not f:
            return label
        count = counts.get(f.group(2), 0)
        return re.sub(r"(<i\b[^>]*\bclass\s*=\s*([\"'])[^\"']*\bn\b[^\"']*\2[^>]*>)\s*\d+\s*(</i>)", lambda m: m.group(1) + str(count) + m.group(3), label, count=1, flags=re.I)
    return re.sub(r"<label\b[^>]*>[\s\S]*?</label>", update_label, page, flags=re.I)


def update_snapshot_note_date(page, generated):
    date = ar_date(generated)
    if date == "غير مسجّل":
        return page
    return re.sub(
        r'(<p\b[^>]*class="[^"]*\bnote\b[^"]*"[^>]*>الصفحة دي لقطة من )[^،]+(،)',
        lambda m: m.group(1) + esc(date) + m.group(2),
        page, count=1, flags=re.I)


def update_counts(page, position, channel_count, tp_count, open_count, hd_count):
    page, n = re.subn(r"(<title>[\s\S]*?—\s*)\d+(\s+قناة مع فلترة</title>)", r"\g<1>%d\g<2>" % channel_count, page, count=1, flags=re.I)
    if n != 1:
        raise BuildError("could not update page title channel count")
    for label, value in (("تردد", tp_count), ("قناة", channel_count), ("مفتوحة", open_count), ("HD", hd_count)):
        term_key = {"تردد": "frequency-unit", "قناة": "channel-count"}.get(label)
        term_attr = ' data-cf-term="%s"' % term_key if term_key else ""
        optional_term_attr = r'(?:\s+data-cf-term="' + re.escape(term_key) + r'")?' if term_key else ""
        pattern = r'(<div\b[^>]*class\s*=\s*(["\'])[^"\']*\bkpi\b[^"\']*\2[^>]*>\s*<b>)\d+(</b>\s*)<span' + optional_term_attr + r'>\s*' + re.escape(label) + r'\s*</span>'
        page, n = re.subn(pattern, lambda m: m.group(1) + str(value) + m.group(3) + '<span' + term_attr + '>' + label + '</span>', page, count=1, flags=re.I)
        if n != 1:
            raise BuildError("could not update %s KPI" % label)
    page, n = re.subn(r'(<span\b[^>]*\bid\s*=\s*(["\'])vcount\2[^>]*>\s*عرض\s*)\d+', lambda m: m.group(1) + str(channel_count), page, count=1, flags=re.I)
    if n != 1:
        raise BuildError("could not update #vcount")
    summary_pattern = r'(<p\b[^>]*class="[^"]*\bpsub\b[^"]*"[^>]*>[\s\S]*?)(?:<span\b[^>]*class="[^"]*\bpsub-counts\b[^"]*"[^>]*>)?(\d+)\s*تردد\s*·\s*(\d+)\s*قناة(?:</span>)?'
    def replace_summary(m):
        return m.group(1) + '<span class="psub-counts" data-cf-format="frequency-channel-counts">' + str(tp_count) + ' تردد · ' + str(channel_count) + ' قناة</span>'
    page, n = re.subn(summary_pattern, replace_summary, page, count=1, flags=re.I)
    if n != 1:
        raise BuildError("could not update page subtitle counts")
    page, n = re.subn(r'(<meta\b[^>]*name="description"[^>]*content="[^"]*?:\s*)\d+\s*تردد\s*و\s*\d+\s*قناة', lambda m: m.group(1) + str(tp_count) + " تردد و" + str(channel_count) + " قناة", page, count=1, flags=re.I)
    if n != 1:
        raise BuildError("could not update meta description counts")
    page, n = re.subn(r'(<summary>تفاصيل الترددات\s*\()\d+(\s*تردد\))', r"\g<1>%d\g<2>" % tp_count, page, count=1, flags=re.I)
    if n != 1:
        raise BuildError("could not update transponder summary count")
    return page



def validate_channel_counts(page, key, source_count):
    _, _, _, grid = get_grid(page)
    tile_count = len(card_open_tags(grid))
    kpis = re.findall(r'<div\b[^>]*class="[^"]*\bkpi\b[^"]*"[^>]*>\s*<b>(\d+)</b>\s*<span(?:\s+data-cf-term="channel-count")?>\s*قناة\s*</span>', page, re.I)
    kpi_count = int(kpis[0]) if len(kpis) == 1 else None
    v = re.search(r'<span\b[^>]*\bid="vcount"[^>]*>\s*عرض\s*(\d+)', page, re.I)
    vcount = int(v.group(1)) if v else None
    title = re.search(r'<title>[\s\S]*?—\s*(\d+)\s+قناة مع فلترة</title>', page, re.I)
    title_count = int(title.group(1)) if title else None
    if not (tile_count == source_count == kpi_count == vcount == title_count):
        raise BuildError("%s channel-count mismatch: source=%s, tiles=%s, KPI=%s, vcount=%s, title=%s" % (key, source_count, tile_count, kpi_count, vcount, title_count))
    return tile_count

def build_one(template, position, generated):
    key = position.get("key")
    records = [{"channel": c, "tp": tp} for tp in position.get("transponders", []) for c in tp.get("ch", [])]
    if not records:
        raise BuildError("no channel records for %s" % key)
    gstart, gopen_end, gend, grid = get_grid(template)
    cards = get_page_cards(grid)
    missing, stale = match_channel_records(cards, records, key)
    if stale:
        details = stale_tile_diagnostics(cards, records, stale)
        preview = "; ".join(details[:12])
        if len(details) > 12:
            preview += "; and %d more" % (len(details) - 12)
        raise BuildError("%s template has %d channel tiles with no exact matching data record; preserve/review them before generation. Mismatches: %s" % (key, len(stale), preview))
    cat_labels = categories_in_sidebar(template)
    additions = []
    for row in missing:
        c = dict(row["channel"])
        c["_pol"] = row["tp"]["pol"]
        additions.append(render_channel_card(c, key, cat_labels, row["tp"]["f"]))
    if additions:
        # The grid closes immediately before its sibling empty-state node.
        close_at = grid.rfind("</div>")
        if close_at < 0:
            raise BuildError("can't locate .chgrid closing tag")
        updated = grid[:close_at] + "".join(additions) + grid[close_at:]
        template = template[:gopen_end] + updated + template[gend:]
    template, tp_count = sync_articles(template, position, generated)
    template = update_snapshot_note_date(template, generated)
    _, _, _, final_grid = get_grid(template)
    final_tags = [m.group(0) for m in card_open_tags(final_grid)]
    open_count = sum(attr(tag, "data-enc") == "open" for tag in final_tags)
    hd_count = sum(attr(tag, "data-hd") == "hd" for tag in final_tags)
    if len(final_tags) != len(records):
        raise BuildError("%s invariant failed: %d channel tiles != %d data channels" % (key, len(final_tags), len(records)))
    template = update_counts(template, position, len(records), tp_count, open_count, hd_count)
    template = replace_sidebar_counts(template)
    actual = validate_channel_counts(template, key, len(records))
    return template, {"channels": len(records), "tiles": actual, "added_tiles": len(additions), "transponders": tp_count, "open": open_count, "hd": hd_count}


def build_all(data, template_dir):
    output, stats, issues = {}, {}, {}
    positions = {p.get("key"): p for p in data.get("positions", [])}
    for key in PAGES:
        if key not in positions:
            issues[key] = "data.json missing position %s" % key
            continue
        try:
            source = (Path(template_dir) / (key + ".html")).read_text(encoding="utf-8")
            output[key + ".html"], stats[key] = build_one(source, positions[key], data.get("generated", ""))
        except (OSError, BuildError) as exc:
            # Keep a mismatch local to its satellite. A blocked page is never
            # emitted or written, while independently valid pages can proceed.
            issues[key] = str(exc)
    return output, stats, issues


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--data", type=Path, default=ROOT / "data.json")
    ap.add_argument("--template-dir", type=Path, default=ROOT)
    ap.add_argument("--output-dir", type=Path, default=ROOT)
    ap.add_argument("--write", action="store_true", help="write validated HTML output; without this, perform a dry run")
    args = ap.parse_args(argv)
    try:
        data = json.loads(args.data.read_text(encoding="utf-8"))
        outputs, stats, issues = build_all(data, args.template_dir)
        if args.write:
            args.output_dir.mkdir(parents=True, exist_ok=True)
            for name, text in outputs.items():
                dest = args.output_dir / name
                fd, tmp = tempfile.mkstemp(prefix=dest.name + ".", dir=str(args.output_dir))
                with os.fdopen(fd, "w", encoding="utf-8", newline="") as f:
                    f.write(text)
                os.replace(tmp, dest)
        mode = "Wrote" if args.write else "Validated (dry run)"
        for key in PAGES:
            if key in stats:
                s = stats[key]
                print("%s %s: %d tiles/%d channels, %d added, %d transponder cards" % (mode, key, s["tiles"], s["channels"], s["added_tiles"], s["transponders"]))
            else:
                print("BLOCKED %s: %s" % (key, issues.get(key, "no result")))
        if issues:
            print("Skipped %d satellite page(s); only validated pages were emitted." % len(issues))
    except (OSError, ValueError, BuildError) as exc:
        ap.error(str(exc))

if __name__ == "__main__":
    main()
