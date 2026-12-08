# -*- coding: utf-8 -*-
"""أكواد قصيرة لأسماء القنوات — نفس الخوارزمية في الصفحة (alerts.html) بالحرف.

رابط تلجرام بيسمح بـ 64 حرف بس في start payload، فبنبعت أكواد 3 حروف
بدل أسماء القنوات. أي تغيير هنا لازم يتعمل في JS كمان، وإلا البوت
هيفك الأكواد غلط.
"""
ALPHA = "0123456789abcdefghijklmnopqrstuvwxyz"


def fnv1a(text):
    h = 0x811C9DC5
    for b in text.encode("utf-8"):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return h


def _b36(n, width):
    s = ""
    n = int(n)
    while True:
        s = ALPHA[n % 36] + s
        n //= 36
        if n == 0:
            break
    return s.rjust(width, "0")


def build(names):
    """{name: code} — حتمي: نفس الأسماء بترتيب أبجدي = نفس الأكواد دايمًا."""
    table = {}
    used = {}
    for name in sorted(set(names)):
        slot = fnv1a(name) % 46656
        code = _b36(slot, 3)
        guard = 0
        while code in used and guard < 46656:
            slot = (slot + 1) % 46656
            code = _b36(slot, 3)
            guard += 1
        used[code] = name
        table[name] = code
    return table


def reverse(table):
    return {v: k for k, v in table.items()}


def encode_payload(names, table, limit=60):
    """أكواد متلاصقة بشرطة، وبس اللي ليه كود. بيرجّع (payload, المستبعد)."""
    out, kept, skipped = [], [], []
    for n in names:
        c = table.get(n)
        if not c:
            skipped.append(n)
            continue
        trial = "-".join(out + [c])
        if len(trial) > limit:
            skipped.append(n)
            continue
        out.append(c)
        kept.append(n)
    return "-".join(out), kept, skipped
