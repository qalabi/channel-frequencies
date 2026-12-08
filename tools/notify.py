#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
نطاق — إرسال تنبيهات تغيّر التردد على تلجرام.

بيشتغل بعد refresh.py في نفس الـ workflow:

    TELEGRAM_BOT_TOKEN=... python3 tools/notify.py

محتاج توكن البوت في متغيّر بيئة (Actions secret). لو مفيش توكن، بيقف
بهدوء وبيسيب tg.json مطفّي — والصفحة بتقول للمستخدم إن الرسائل مش متشغّلة.

الربط: الزائر بيدوس «اربط تلجرام» في الصفحة، فبتفتح البوت ومعاها أكواد
قصيرة للقنوات اللي بيتابعها (تلجرام بيسمح بـ 64 حرف بس). البوت بيحفظ
chat_id ← القنوات في .tg/subs.json (بيتحفظ بين التشغيلات عن طريق
actions/cache، مش في الريبو عشان مش بيانات عامة).
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

import nitaq_codes as codes          # noqa: E402
from refresh import ar_date          # noqa: E402

SITE = "https://qalabi.github.io/channel-frequencies/"
ALERTS = SITE + "alerts.html"
STORE = os.environ.get("TG_STORE") or os.path.join(ROOT, ".tg", "subs.json")
TG_JSON = os.path.join(ROOT, "tg.json")
MAX_LINES = 12


def load(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:  # noqa: BLE001
        return default


def save(path, obj):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)


def api(token, method, params=None, timeout=30):
    url = "https://api.telegram.org/bot%s/%s" % (token, method)
    data = urllib.parse.urlencode(params or {}).encode()
    req = urllib.request.Request(url, data=data)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        try:
            return json.loads(e.read().decode("utf-8"))
        except Exception:  # noqa: BLE001
            return {"ok": False, "description": "HTTP %s" % e.code}


def change_id(c):
    return "%s|%s|%s|%s" % (c.get("key", ""), c.get("ch", ""), c.get("to", ""), c.get("date", ""))


def message_for(items):
    lines = ["نطاق — ترددات قنواتك اتغيّرت:"]
    for c in items[:MAX_LINES]:
        lines.append("• %s: %s → %s (%s)" % (c["ch"], c["from"], c["to"], ar_date(c["date"])))
    if len(items) > MAX_LINES:
        lines.append("و%d قناة كمان في صفحة التنبيهات." % (len(items) - MAX_LINES))
    lines.append("")
    lines.append(ALERTS)
    return "\n".join(lines)


def parse_start(payload, table_by_code):
    """أكواد متلاصقة بشرطة → أسماء قنوات. بيبدأ بـ + يبقى إضافة مش استبدال."""
    append = payload.startswith("+")
    raw = payload[1:] if append else payload
    names, unknown = [], 0
    for code in [x for x in raw.split("-") if x]:
        name = table_by_code.get(code)
        if name:
            names.append(name)
        else:
            unknown += 1
    return append, names, unknown


def main():
    dry = "--dry" in sys.argv
    token = (os.environ.get("TELEGRAM_BOT_TOKEN") or "").strip()
    feed = load(os.path.join(ROOT, "changes.json"), {})
    data = load(os.path.join(ROOT, "data.json"), {})

    if not token:
        print("مفيش TELEGRAM_BOT_TOKEN — تنبيه الرسائل مش متشغّل. الصفحة هتقول كده.")
        save(TG_JSON, {"enabled": False, "bot": None})
        return 0

    names = []
    for p in data.get("positions", []):
        for t in p.get("transponders", []):
            for c in t.get("ch", []):
                if c.get("n"):
                    names.append(c["n"].strip())
    table = codes.build(names)
    by_code = codes.reverse(table)

    if dry:
        print("أكواد %d قناة، مثال: %s" % (len(table), list(table.items())[:3]))
        return 0

    me = api(token, "getMe")
    if not me.get("ok"):
        print("توكن البوت مش شغّال: %s" % me.get("description"))
        save(TG_JSON, {"enabled": False, "bot": None})
        return 1
    username = me["result"].get("username", "")
    save(TG_JSON, {"enabled": True, "bot": username})
    print("البوت: @%s" % username)

    store = load(STORE, {"offset": 0, "chats": {}})
    chats = store.setdefault("chats", {})

    upd = api(token, "getUpdates", {"offset": store.get("offset", 0), "timeout": 0,
                                    "allowed_updates": json.dumps(["message"])})
    if not upd.get("ok"):
        print("getUpdates فشل: %s" % upd.get("description"))
    else:
        for u in upd.get("result", []):
            store["offset"] = u["update_id"] + 1
            m = u.get("message") or {}
            text = (m.get("text") or "").strip()
            chat_id = str((m.get("chat") or {}).get("id", ""))
            if not chat_id:
                continue
            parts = text.split(None, 1)
            cmd = parts[0].split("@")[0].lower() if parts else ""
            arg = parts[1].strip() if len(parts) > 1 else ""
            if cmd == "/stop":
                chats.pop(chat_id, None)
                api(token, "sendMessage", {"chat_id": chat_id,
                                           "text": "تم إيقاف الرسائل. تقدر ترجع في أي وقت من صفحة التنبيهات."})
                continue
            if cmd != "/start":
                continue
            payload = arg
            if not payload:
                api(token, "sendMessage", {
                    "chat_id": chat_id,
                    "text": "افتح صفحة التنبيهات واضغط «اربط تلجرام» تاني، عشان أعرف قنواتك.\n" + ALERTS})
                continue
            append, picked, unknown = parse_start(payload, by_code)
            cur = chats.get(chat_id) or {"channels": [], "seen": []}
            if append:
                cur["channels"] = sorted(set(cur.get("channels", [])) | set(picked))
            else:
                cur["channels"] = sorted(set(picked))
            cur["seen"] = cur.get("seen", [])[-400:]
            chats[chat_id] = cur
            note = "تمام، هبعتلك لما تردد واحدة من %d قناة تتغيّر." % len(cur["channels"])
            if unknown:
                note += "\n(فيه %d كود مش عارفه — غالبًا القناة اتشالت من القوائم، اربط تاني من الصفحة.)" % unknown
            api(token, "sendMessage", {"chat_id": chat_id, "text": note})
            print("ربط: %s → %d قناة" % (chat_id, len(cur["channels"])))

    changes = feed.get("changes", [])
    sent = 0
    for chat_id, rec in list(chats.items()):
        mine = [c for c in changes
                if c.get("ch") in set(rec.get("channels", []))
                and change_id(c) not in set(rec.get("seen", []))]
        if not mine:
            continue
        r = api(token, "sendMessage", {"chat_id": chat_id, "text": message_for(mine),
                                       "disable_web_page_preview": "true"})
        if r.get("ok"):
            rec["seen"] = (rec.get("seen", []) + [change_id(c) for c in mine])[-400:]
            sent += 1
            print("اتبعت لـ %s: %d تغيير" % (chat_id, len(mine)))
        elif r.get("error_code") == 403:
            chats.pop(chat_id, None)
            print("الشات %s قافل البوت — اتشال" % chat_id)
        else:
            print("فشل الإرسال لـ %s: %s" % (chat_id, r.get("description")))
        time.sleep(1.2)

    save(STORE, store)
    print("رسائل اتبعتت: %d · شاتات مربوطة: %d" % (sent, len(chats)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
