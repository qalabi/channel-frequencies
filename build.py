#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
يبني موقع ترددات القنوات من ملف data.json.

الاستخدام:
    python3 build.py

data.json جاي من KingOfSat (شوف scrape.js). لو عايز تحدّث الترددات:
  1) شغّل scrape.js في المتصفح على صفحات الأقمار في kingofsat.net
  2) احفظ الناتج في data.json بنفس الشكل
  3) شغّل build.py تاني وارفع الملفات
"""
import glob
import json, os, re, html, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
BASE_URL = "https://qalabi.github.io/channel-frequencies/"
# لغات الواجهة: العربي في الجذر، والباقي بنفس الرابط + ?lang=xx
CF_LANGS = ["ar", "en", "fr", "es", "de", "pt", "ru", "zh", "hi", "id", "tr", "ur"]


def alt_url(canonical, lang):
    if lang == "ar":
        return BASE_URL + canonical
    sep = "&" if "?" in canonical else "?"
    return BASE_URL + canonical + sep + "lang=" + lang


def hreflang_links(canonical):
    out = []
    for l in CF_LANGS:
        out.append('<link rel="alternate" hreflang="%s" href="%s">' % (l, alt_url(canonical, l)))
    out.append('<link rel="alternate" hreflang="x-default" href="%s">' % alt_url(canonical, "ar"))
    return "".join(out)

POS_META = {
    "nilesat-7w":  dict(file="nilesat-7w.html",  short="نايل سات",  deg="7° غرب",  lnb="9750/10600"),
    "eutelsat-8w": dict(file="eutelsat-8w.html", short="يوتلسات 8", deg="8° غرب",  lnb="9750/10600"),
    "badr-26e":    dict(file="badr-26e.html",    short="بدر 26",    deg="26° شرق", lnb="9750/10600"),
    "hotbird-13e": dict(file="hotbird-13e.html", short="هوت بيرد",  deg="13° شرق", lnb="9750/10600"),
    "turksat-42e": dict(file="turksat-42e.html", short="تركسات",    deg="42° شرق", lnb="9750/10600"),
}
POS_FILES = {m['file']: k for k, m in POS_META.items()}  # ملف القمر ← مفتاحه

# أسماء عربية للقنوات المشهورة (المصدر بيسمّي القنوات بالحروف اللاتينية).
ALIAS_RULES = [
    (r"^MBC Masr Drama", "إم بي سي مصر دراما"),
    (r"^MBC Masr 2", "إم بي سي مصر 2"),
    (r"^MBC Masr", "إم بي سي مصر"),
    (r"^MBC Iraq", "إم بي سي العراق"),
    (r"^MBC Drama", "إم بي سي دراما"),
    (r"^MBC Action", "إم بي سي أكشن"),
    (r"^MBC Bollywood", "إم بي سي بوليوود"),
    (r"^MBC Max", "إم بي سي ماكس"),
    (r"^MBC 3", "إم بي سي 3"),
    (r"^MBC 2", "إم بي سي 2"),
    (r"^MBC 1", "إم بي سي 1"),
    (r"^MBC 5", "إم بي سي 5"),
    (r"^MBC", "إم بي سي"),
    (r"^beIN Sports? (\d+)", r"بي إن سبورت \1"),
    (r"^beIN", "بي إن"),
    (r"^Al Jazeera", "الجزيرة"),
    (r"^Al Nahar Drama", "النهار دراما"),
    (r"^Al Nahar Life", "النهار لايف"),
    (r"^Al Nahar", "النهار"),
    (r"^CBC Sofra", "سي بي سي سفرة"),
    (r"^CBC Drama", "سي بي سي دراما"),
    (r"^CBC Abu Dhabi", "سي بي سي أبوظبي"),
    (r"^CBC", "سي بي سي"),
    (r"^ON Drama", "أون دراما"),
    (r"^On E", "أون إي"),
    (r"^Sada El Balad 2", "صدى البلد 2"),
    (r"^Sada ElBalad Drama", "صدى البلد دراما"),
    (r"^Sada El Balad", "صدى البلد"),
    (r"^Al Kahera Wal Nas", "القاهرة والناس"),
    (r"^Al Hayat Musalsalat", "الحياة مسلسلات"),
    (r"^Al Hayat", "الحياة"),
    (r"^Al Masriyah", "المصرية"),
    (r"^Al Mehwer", "المحور"),
    (r"^Al Hadath Alyoum", "الحدث اليوم"),
    (r"^Al Hadath", "الحدث"),
    (r"^Al Arabiya", "العربية"),
    (r"^Alarabiya", "العربية"),
    (r"^Al Araby", "التلفزيون العربي"),
    (r"^Sky News Arabia", "سكاي نيوز عربية"),
    (r"^Extra News", "إكسترا نيوز"),
    (r"^Nile Drama", "نايل دراما"),
    (r"^Nile Comedy", "نايل كوميدي"),
    (r"^Nile Cinema", "نايل سينما"),
    (r"^Nile Sports", "نايل سبورت"),
    (r"^Nile News", "نايل نيوز"),
    (r"^Nile Life", "نايل لايف"),
    (r"^Rotana Cinema", "روتانا سينما"),
    (r"^Rotana Clip", "روتانا كليب"),
    (r"^Rotana Khalijiah", "روتانا خليجية"),
    (r"^Rotana Music", "روتانا موسيقى"),
    (r"^Rotana", "روتانا"),
    (r"^Mazzika", "مزيكا"),
    (r"^Space Toon", "سبيس تون"),
    (r"^Dream TV", "دريم"),
    (r"^Ten TV", "تين"),
    (r"^Alkass", "الكأس"),
    (r"^Dubai Sports", "دبي الرياضية"),
    (r"^Dubai One", "دبي ون"),
    (r"^Dubai TV", "دبي"),
    (r"^Sama Dubai", "سما دبي"),
    (r"^Abu Dhabi Sports", "أبوظبي الرياضية"),
    (r"^Abu Dhabi TV", "أبوظبي"),
    (r"^Sharjah Sport", "الشارقة الرياضية"),
    (r"^Sharjah Quran", "الشارقة القرآن"),
    (r"^Sharjah TV", "الشارقة"),
    (r"^Sharjah", "الشارقة"),
    (r"^Saudi Channel 1", "السعودية الأولى"),
    (r"^Saudi Sport 1", "السعودية الرياضية 1"),
    (r"^Saudi Sport 2", "السعودية الرياضية 2"),
    (r"^Saudi Sunnah", "السنة النبوية"),
    (r"^Saudi Quran", "القرآن الكريم"),
    (r"^Qatar TV", "قطر"),
    (r"^Kuwait Main Program", "الكويت الأولى"),
    (r"^Kuwait Second Program", "الكويت الثانية"),
    (r"^Kuwait Holy Quran", "الكويت القرآن الكريم"),
    (r"^Kuwait Sport", "الكويت الرياضية"),
    (r"^Bahrain International", "البحرين الدولية"),
    (r"^Bahrain Sport 1", "البحرين الرياضية 1"),
    (r"^Bahrain", "البحرين"),
    (r"^Oman TV Sport", "عمان الرياضية"),
    (r"^Oman TV Culture", "عمان الثقافية"),
    (r"^Oman TV", "عمان"),
    (r"^Jordan HD", "الأردن"),
    (r"^Jordan TV", "الأردن"),
    (r"^Almamlaka", "المملكة"),
    (r"^Roya", "رويا"),
    (r"^Syria News", "سوريا نيوز"),
    (r"^Syria TV", "سوريا"),
    (r"^Syrian TV", "السورية"),
    (r"^Iraqia News", "العراقية الإخبارية"),
    (r"^Iraqia Sport", "العراقية الرياضية"),
    (r"^Iraqia", "العراقية"),
    (r"^Al Aoula Inter", "الأولى"),
    (r"^Al Aoula Laayoune", "العيون"),
    (r"^2M", "دوزيم"),
    (r"^Nessma", "نسمة"),
    (r"^Echorouk News", "الشروق نيوز"),
    (r"^Samira TV", "سميرة"),
    (r"^Tunisia 1", "تونس 1"),
    (r"^Tunisia 2", "تونس 2"),
    (r"^El Watania", "الوطنية"),
    (r"^Libya Alahrar", "ليبيا الأحرار"),
    (r"^Libya Almasar", "ليبيا المصراة"),
    (r"^Sudan TV", "السودان"),
    (r"^Yemen TV", "اليمن"),
    (r"^Yemen Today", "اليمن اليوم"),
    (r"^Palestine HD", "فلسطين"),
    (r"^Palestine Today", "فلسطين اليوم"),
    (r"^Amman TV", "عمان"),
    (r"^Mekameleen", "مكملين"),
    (r"^Karbala", "كربلاء"),
    (r"^Dijlah", "دجلة"),
    (r"^Alkass", "الكأس"),
    (r"^Cartoon Network Arabia", "كرتون نتورك بالعربية"),
    (r"^Cartoon Network Arabic", "كرتون نتورك بالعربية"),
    (r"^Majid Kids", "ماجد"),
    (r"^Sunna TV", "السنة"),
    (r"^Al Fath Sonnah", "الفتح والسنة"),
    (r"^Al Fath", "الفتح"),
    (r"^Iqraa", "اقرأ"),
    (r"^Al QURAN", "القرآن"),
    (r"^Quran Kareem", "القرآن الكريم"),
    (r"^Misr Quran Kareem", "مصر القرآن الكريم"),
    (r"^Al Saeedah", "السعيدة"),
    (r"^Al Ganob", "الجنوب"),
    (r"^Aghwar", "الأغوار"),
    (r"^Al Ghad", "الغد"),
    (r"^Wanas", "ونس"),
    (r"^Hya", "هي"),
    (r"^Al Sabah", "الصباح"),
    (r"^Maspero", "ماسبيرو"),
    (r"^Egyptian TV", "التلفزيون المصري"),
    (r"^Nile FM", "نايل إف إم"),
    (r"^Nogoum", "نجوم"),
    (r"^Nogoom", "نجوم"),
    (r"^Panorama Film", "بانوراما فيلم"),
    (r"^Panorama Drama", "بانوراما دراما"),
    (r"^Panorama Food", "بانوراما فود"),
    (r"^Panorama", "بانوراما"),
    (r"^Al Kass HD", "الكأس"),
    (r"^Al Kass", "الكأس"),
]

def ar_alias(name):
    for pat, rep in ALIAS_RULES:
        if re.match(pat, name, re.I):
            return re.sub(pat, rep, name, flags=re.I) if "\\1" in rep else rep
    return ""


def esc(s):
    return html.escape(str(s), quote=True)


def pol_ar(p):
    return "أفقي H" if p.upper() == "H" else "رأسي V"


def fmt_freq(f):
    return ("%.2f" % f).rstrip("0").rstrip(".")



# ---------- آخر تعديل حقيقي لكل صفحة (مش وقت الرفع) ----------
def _load_changes():
    """{('pos|name'): 'YYYY-MM-DD'} + {'pos': ...} + تاريخ أحدث تغيير."""
    path = os.path.join(HERE, "changes.json")
    per, per_pos, latest = {}, {}, ""
    try:
        d = json.load(open(path, encoding="utf-8"))
    except Exception:
        return per, per_pos, latest
    for c in d.get("changes", []):
        dt = (c.get("date") or "").strip()
        if not dt:
            continue
        nm = (c.get("ch") or "").strip()
        k1 = (c.get("from_key") or c.get("key") or "").strip()
        k2 = (c.get("to_key") or "").strip()
        for k in (k1, k2):
            if k and nm:
                per[(k, nm)] = max(per.get((k, nm), ""), dt)
                per_pos[k] = max(per_pos.get(k, ""), dt)
        latest = max(latest, dt)
    return per, per_pos, latest


def _chanmap():
    """{'pos|name': {'file':.., 'cat':..}} — بيكتبه tools/catgen.py"""
    try:
        return json.load(open(os.path.join(HERE, "data", "chanmap.json"), encoding="utf-8"))
    except Exception:
        return {}


def _lastmod_for(url, per, per_pos, latest, cmap, cat_rows):
    if url.startswith("channels/"):
        for key, v in cmap.items():
            if v.get("file") == url:
                pos, nm = key.split("|", 1)
                return per.get((pos, nm)) or per_pos.get(pos) or latest
        return latest
    if url in POS_FILES:
        return per_pos.get(POS_FILES[url]) or latest
    if url.startswith("cat-"):
        return max([d for d in cat_rows.get(url, []) if d], default=latest) or latest
    return latest

def head(title, desc, canonical, extra="", js=""):
    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{BASE_URL}{canonical}">{hreflang_links(canonical)}
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_AR">
<meta name="theme-color" content="#0e7c6b">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230e7c6b'/%3E%3Cpath d='M14 40a18 18 0 0 1 36 0' stroke='white' stroke-width='5' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='32' cy='42' r='4' fill='white'/%3E%3C/svg%3E">
<style>{CSS}</style>
{extra}
</head>
<body>
<header class="topbar">
  <div class="wrap">
    <a class="brand" href="index.html"><span class="logo">◔</span> ترددات</a>
    <nav class="nav">
      <a href="index.html">الرئيسية</a>
      <a href="nilesat-7w.html">نايل سات</a>
      <a href="badr-26e.html">بدر</a>
      <a href="hotbird-13e.html">هوت بيرد</a>
      <a href="turksat-42e.html">تركسات</a>
      <a href="eutelsat-8w.html">يوتلسات 8</a>
    </nav>
  </div>
</header>
"""


FOOT = """
<footer class="foot">
  <div class="wrap">
    <p class="foot-note">الترددات محدّثة من قاعدة بيانات <a href="https://en.kingofsat.net/" target="_blank" rel="nofollow noopener">KingOfSat</a>، وتتغيّر من وقت للتاني لما القنوات تعدّل أو تنقل بثّها. لو تردد مش شغال معاك، جرّب تعمل بحث تلقائي (Blind Scan) على القمر.</p>
    <p class="foot-meta">آخر تحديث للبيانات: {gen} · <a href="index.html">كل الأقمار</a></p>
  </div>
</footer>
"""

HOWTO = """
<section class="block">
  <h2>إزاي تضيف التردد على الرسيفر</h2>
  <ol class="steps">
    <li>افتح قائمة <b>التركيب / Installation</b> في الرسيفر، واختار القمر اللي عايزه (مثلًا نايل سات).</li>
    <li>اضغط <b>إضافة تردد / Add TP</b>.</li>
    <li>اكتب التردد بالكامل: الرقم (زي 11727)، والاستقطاب (H أفقي أو V رأسي)، ومعدل الترميز (30000).</li>
    <li>لو الرسيفر بيسأل عن نوع البث اختار <b>DVB-S2</b> و<b>8PSK</b> زي ما مكتوب في الكارت، وباقي الأجهزة بتختارهم لوحدها.</li>
    <li>اضغط <b>بحث / Scan</b>، وبعد ما يخلص هتلاقي قنوات التردد ده في قائمة القنوات.</li>
  </ol>
</section>
"""

FAQ = [
    ("ليه القناة بتقول «لا توجد إشارة» والتردد مكتوب صح؟",
     "غالبًا التردد اتغيّر أو القناة نقلت لتردد تاني، أو طبقك محتاج ضبط أدق. جرّب تردد تاني من نفس القمر، ولو كل الترددات واقفة يبقى فيه مشكلة في الطبق أو السلك أو الـ LNB."),
    ("إيه الفرق بين DVB-S و DVB-S2؟",
     "الاتنين معايير بث رقمي، بس DVB-S2 أحدث وبيشيل قنوات HD وأعلى جودة. لو التردد مكتوب عليه DVB-S2 اختار 8PSK، ولو DVB-S اختار QPSK."),
    ("إيه معنى H و V؟",
     "H يعني استقطاب أفقي و V رأسي. لو الاستقطاب غلط القنوات مش هتظهر، حتى لو التردد ومعدل الترميز صح."),
    ("إيه هو معدل الترميز (Symbol Rate)؟",
     "رقم بيوصف سرعة نقل البيانات على التردد، وأغلب ترددات الأقمار العربية 27500. لازم يتكتب زي ما هو بالظبط."),
    ("القناة عليها علامة قفل يعني إيه؟",
     "يعني القناة مشفّرة وبتفتح باشتراك من الباقة (زي beIN أو OSN). التردد نفسه صحيح، بس البث محتاج كارت أو اشتراك."),
    ("الترددات بتتغيّر كل قد إيه؟",
     "مفيش موعد ثابت. القنوات بتغيّر تردداتها مع تجديد العقود أو نقل البث. الصفحة دي بتتحدّث من قاعدة بيانات KingOfSat، وتاريخ آخر تحديث مكتوب فوق."),
]


def faq_html():
    items = "".join(
        f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in FAQ
    )
    return f'<section class="block"><h2>أسئلة شائعة</h2><div class="faq">{items}</div></section>'


def tp_card(t, idx):
    chs = []
    for c in sorted(t["ch"], key=lambda x: x["n"].lower()):
        lock = '<span class="lock" title="قناة مشفّرة">🔒</span>' if c["enc"] else ""
        alias = ar_alias(c["n"])
        alias_html = f'<span class="alias">{esc(alias)}</span>' if alias else ""
        cat = f'<span class="cat">{esc(c["cat"])}</span>' if c.get("cat") else ""
        chs.append(
            f'<li data-name="{esc((c["n"] + " " + alias).lower())}">{lock}{esc(c["n"])}{alias_html}{cat}</li>'
        )
    params = f'{fmt_freq(t["f"])} · {t["pol"]} · {t["sr"]}'
    return f"""<article class="tp">
  <div class="tp-head">
    <div class="tp-freq">
      <span class="fnum">{fmt_freq(t["f"])}</span>
      <span class="pol">{esc(t["pol"])}</span>
    </div>
    <button class="copy" data-copy="{esc(params)}" aria-label="انسخ التردد">نسخ</button>
  </div>
  <ul class="tp-specs">
    <li><b>الاستقطاب</b> {pol_ar(t["pol"])}</li>
    <li><b>معدل الترميز</b> {t["sr"]}</li>
    <li><b>FEC</b> {esc(t["fec"])}</li>
    <li><b>النظام</b> {esc(t["std"])} {esc(t["mod"])}</li>
    <li><b>القمر</b> {esc(t["sat"])}</li>
  </ul>
  <ul class="chans">{''.join(chs)}</ul>
</article>"""


def satellite_page(pos_key, pos, meta):
    txps = sorted(pos["transponders"], key=lambda t: t["f"])
    n_ch = sum(len(t["ch"]) for t in txps)
    n_fta = sum(1 for t in txps for c in t["ch"] if not c["enc"])
    title = f"ترددات {pos['ar']} {datetime.date.today().year} — {n_ch} قناة و {len(txps)} تردد"
    desc = (f"قائمة ترددات {pos['ar']} كاملة ومحدّثة: {len(txps)} تردد و {n_ch} قناة "
            f"({n_fta} قناة مفتوحة). التردد والاستقطاب ومعدل الترميز لكل قناة، جاهزة للنسخ.")
    body = [head(title, desc, meta["file"])]
    body.append(f"""
<main class="wrap">
  <nav class="crumbs"><a href="index.html">الرئيسية</a> / <span>{esc(pos['ar'])}</span></nav>
  <h1>ترددات {esc(pos['ar'])}</h1>
  <p class="lede">{len(txps)} تردد · {n_ch} قناة · {n_fta} قناة مفتوحة · الأقمار: {esc('، '.join(pos['satellites']))}</p>
  <p class="stamp">آخر تحديث للبيانات: {gen}</p>
  <div class="toolbar">
    <input id="q" type="search" placeholder="دوّر على قناة في {esc(meta['short'])}…" autocomplete="off">
    <span id="qcount" class="qcount"></span>
  </div>
  <div class="tps" id="tps">
""")
    for i, t in enumerate(txps):
        body.append(tp_card(t, i))
    body.append("</div>")
    body.append(HOWTO)
    body.append(faq_html())
    body.append(f"""
  <section class="block">
    <h2>إعدادات الطبق</h2>
    <p>القمر {esc(pos['ar'])} موجود على {esc(pos['pos'])}. لو بتظبط الطبق يدوي، خلي إعداد الـ LNB على <b>{meta['lnb']}</b> (يونيفرسال)، واختار القمر من قائمة الأقمار في الرسيفر قبل البحث.</p>
  </section>
</main>
""")
    body.append(FOOT.replace("{gen}", gen))
    body.append("<script>" + SITE_JS + "</script>"
                + '<script src="cf-i18n.js?v=29"></script><script src="cf-lang.js?v=4" defer></script>'
                + "\n</body>\n</html>\n")
    return "".join(body)


def index_page(data):
    positions = data["positions"]
    total_txp = sum(len(p["transponders"]) for p in positions)
    total_ch = sum(len(t["ch"]) for p in positions for t in p["transponders"])
    title = f"ترددات القنوات الفضائية {datetime.date.today().year} — نايل سات وبدر وهوت بيرد"
    desc = (f"دليل ترددات القنوات العربية محدّث: {total_ch} قناة على {total_txp} تردد، "
            f"نايل سات 7 غرب، بدر 26 شرق، هوت بيرد 13 شرق، تركسات 42 شرق. ابحث باسم القناة وانسخ التردد.")
    cards = []
    for p in positions:
        meta = POS_META[p["key"]]
        n_ch = sum(len(t["ch"]) for t in p["transponders"])
        n_fta = sum(1 for t in p["transponders"] for c in t["ch"] if not c["enc"])
        cards.append(f"""<a class="satcard" href="{meta['file']}">
      <span class="satname">{esc(meta['short'])}</span>
      <span class="satdeg">{esc(p['pos'])}</span>
      <span class="satcount">{n_ch} قناة · {len(p['transponders'])} تردد</span>
      <span class="satfta">{n_fta} مفتوحة</span>
    </a>""")
    cmap = _chanmap()
    try:
        cats = json.load(open(os.path.join(HERE, "data", "cats.json"), encoding="utf-8"))
    except Exception:
        cats = []
    cat_block = ""
    if cats:
        cat_block = ('  <section class="block" id="cats">\n    <h2>تصنيفات القنوات</h2>\n'
                     '    <ul class="chans">' +
                     ''.join('<li><a href="%s.html">%s <span class="rmeta">(%d)</span></a></li>'
                             % (c["slug"], esc(c["ar"]), c["n"]) for c in cats) +
                     '</ul>\n  </section>')
    changes_block = ""
    try:
        _ch = json.load(open(os.path.join(HERE, "changes.json"), encoding="utf-8")).get("changes", [])
    except Exception:
        _ch = []
    if _ch:
        def _pg(c):
            for k in (c.get("to_key") or "", c.get("from_key") or c.get("key") or ""):
                v = cmap.get("%s|%s" % (k, c.get("ch") or ""))
                if v:
                    return v["file"]
            return ""
        rows = []
        for c in sorted(_ch, key=lambda x: (x.get("date") or ""), reverse=True)[:12]:
            f = _pg(c)
            nm = esc(c.get("ch") or "")
            where = esc(c.get("pos") or c.get("from_pos") or "")
            kind = {"removed": "خرج", "added": "اتضاف", "moved": "انتقل",
                    "changed": "اتغيّر"}.get(c.get("type") or "", "اتغيّر")
            link = '<a href="%s">%s</a>' % (f, nm) if f else nm
            rows.append('<li>%s <span class="rmeta">%s · %s · %s</span></li>' % (link, kind, where, esc(c.get("date") or "")))
        changes_block = ('  <section class="block" id="latest">\n    <h2>آخر التغييرات</h2>\n'
                         '    <ul class="chans">' + ''.join(rows) + '</ul>\n'
                         '    <p><a href="changes.html">كل التغييرات</a></p>\n  </section>')
    body = [head(title, desc, "index.html",
                 )]
    body.append(f"""
<main class="wrap">
  <section class="hero">
    <h1>ترددات القنوات الفضائية</h1>
    <p class="lede">اكتب اسم القناة وهتلاقي التردد والاستقطاب ومعدل الترميز، محدّثين من قاعدة بيانات KingOfSat.</p>
    <div class="searchbox">
      <input id="q" type="search" placeholder="اسم القناة… مثال: الجزيرة، beIN، BBC" autocomplete="off" aria-label="ابحث عن قناة">
    </div>
    <p class="stamp">{total_ch} قناة · {total_txp} تردد · آخر تحديث للبيانات: {gen}</p>
  </section>
  <section id="results" class="results" hidden>
    <h2 id="results-title">نتيجة البحث</h2>
    <div id="result-list" class="result-list"></div>
  </section>
  <section class="block" id="sats">
    <h2>الأقمار</h2>
    <div class="satgrid">{''.join(cards)}</div>
  </section>
  {cat_block}
  {changes_block}
  {HOWTO}
  {faq_html()}
</main>
""")
    body.append(FOOT.replace("{gen}", gen))
    body.append("<script>" + channels_js(data) + SITE_JS + SEARCH_JS + "</script>\n</body>\n</html>\n")
    return "".join(body)


def channels_js(data):
    rows = []
    for p in data["positions"]:
        meta = POS_META[p["key"]]
        for t in p["transponders"]:
            for c in t["ch"]:
                rows.append([
                    c["n"], ar_alias(c["n"]), meta["short"], p["pos"],
                    fmt_freq(t["f"]), t["pol"], t["sr"], t["fec"], t["std"] + " " + t["mod"],
                    1 if c["enc"] else 0, meta["file"],
                ])
    return "window.CH=" + json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + ";\n"


CSS = """
:root{
  --bg:#f6f7f9; --card:#fff; --ink:#101828; --muted:#667085; --line:#e6e8ec;
  --accent:#0e7c6b; --accent-2:#0b6a5b; --soft:#e8f5f2; --warn:#b54708;
  --radius:16px;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);
  font-family:"Segoe UI","Noto Kufi Arabic",Tahoma,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif;
  line-height:1.7;-webkit-text-size-adjust:100%}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1080px;margin:0 auto;padding:0 16px}
.topbar{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20}
.topbar .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:60px;flex-wrap:wrap}
.brand{font-weight:700;font-size:20px;color:var(--ink);display:flex;align-items:center;gap:8px}
.brand .logo{color:var(--accent);font-size:22px}
.nav{display:flex;gap:14px;flex-wrap:wrap;font-size:14px}
.nav a{color:var(--muted)}
.nav a:hover{color:var(--accent)}
main{padding:24px 0 40px}
h1{font-size:28px;line-height:1.4;margin:8px 0 6px}
h2{font-size:20px;margin:0 0 12px}
.lede{color:var(--muted);margin:0 0 6px}
.stamp{color:var(--muted);font-size:13px;margin:0 0 16px}
.crumbs{font-size:13px;color:var(--muted);margin-bottom:8px}
.hero{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:22px;margin-bottom:16px}
.searchbox input{width:100%;padding:14px 16px;font-size:17px;border:1.5px solid var(--line);border-radius:12px;background:#fbfbfc;font-family:inherit}
.searchbox input:focus{outline:none;border-color:var(--accent);background:#fff}
.toolbar{display:flex;align-items:center;gap:12px;margin:0 0 16px}
.toolbar input{flex:1;padding:12px 14px;font-size:16px;border:1.5px solid var(--line);border-radius:12px;font-family:inherit;background:#fff}
.toolbar input:focus{outline:none;border-color:var(--accent)}
.qcount{color:var(--muted);font-size:13px;white-space:nowrap}
.tps{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px}
.tp{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px}
.tp-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.tp-freq{display:flex;align-items:baseline;gap:8px}
.fnum{font-size:24px;font-weight:700;letter-spacing:.5px;font-variant-numeric:tabular-nums}
.pol{background:var(--soft);color:var(--accent-2);border-radius:8px;padding:1px 8px;font-size:13px;font-weight:700}
.copy{border:1px solid var(--line);background:#fff;color:var(--muted);border-radius:10px;padding:6px 12px;font-size:13px;font-family:inherit;cursor:pointer}
.copy:hover{border-color:var(--accent);color:var(--accent)}
.copy.done{background:var(--soft);border-color:var(--accent);color:var(--accent-2)}
.tp-specs{list-style:none;display:flex;flex-wrap:wrap;gap:6px 14px;padding:0;margin:0 0 10px;font-size:13px;color:var(--muted)}
.tp-specs b{color:var(--ink);font-weight:600}
.chans{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px;max-height:190px;overflow:auto}
.chans li{background:#f2f4f7;border-radius:8px;padding:3px 9px;font-size:13px;display:flex;align-items:center;gap:5px}
.chans li .alias{color:var(--muted);font-size:12px}
.chans li .cat{display:none}
.lock{font-size:11px}
.chans li.hide{display:none}
.satgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
.satcard{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:4px;color:var(--ink)}
.satcard:hover{border-color:var(--accent);text-decoration:none;box-shadow:0 2px 12px rgba(16,24,40,.06)}
.satname{font-weight:700;font-size:18px}
.satdeg{color:var(--accent);font-size:13px}
.satcount{color:var(--muted);font-size:13px}
.satfta{color:var(--muted);font-size:12px}
.block{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px;margin:16px 0}
.steps{margin:0;padding-inline-start:20px}
.steps li{margin-bottom:8px}
.faq details{border-bottom:1px solid var(--line);padding:10px 0}
.faq details:last-child{border-bottom:0}
.faq summary{cursor:pointer;font-weight:600}
.faq p{color:var(--muted);margin:8px 0 0}
.results{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px;margin-bottom:16px}
.result-list{display:flex;flex-direction:column;gap:10px}
.rcard{border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}
.rcard .rname{font-weight:700}
.rcard .rmeta{color:var(--muted);font-size:13px}
.rcard .rfreq{font-size:18px;font-weight:700;font-variant-numeric:tabular-nums}
.foot{border-top:1px solid var(--line);background:#fff;padding:22px 0;margin-top:10px;color:var(--muted);font-size:13px}
.foot-note{max-width:720px}
@media(max-width:600px){
  h1{font-size:23px}
  .tps{grid-template-columns:1fr}
  .nav{gap:10px;font-size:13px}
}
"""

SITE_JS = r"""
(function(){
  // نسخ التردد
  document.addEventListener('click', function(e){
    var b = e.target.closest('.copy');
    if(!b) return;
    var txt = b.getAttribute('data-copy') || '';
    var done = function(){
      var old = b.textContent;
      b.textContent = 'تم النسخ ✓'; b.classList.add('done');
      setTimeout(function(){ b.textContent = old; b.classList.remove('done'); }, 1600);
    };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(done, done);
    } else {
      var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t);
      t.select(); try{ document.execCommand('copy'); }catch(err){} document.body.removeChild(t); done();
    }
  });

  // بحث جوه صفحة القمر
  var q = document.getElementById('q');
  if(q && document.getElementById('tps')){
    var cards = [].slice.call(document.querySelectorAll('.tp'));
    var count = document.getElementById('qcount');
    q.addEventListener('input', function(){
      var v = q.value.trim().toLowerCase();
      var shown = 0;
      cards.forEach(function(card){
        var items = [].slice.call(card.querySelectorAll('.chans li'));
        var any = false;
        items.forEach(function(li){
          var hit = !v || (li.getAttribute('data-name')||'').indexOf(v) > -1;
          li.classList.toggle('hide', !hit);
          if(hit) any = true;
        });
        card.style.display = (v && !any) ? 'none' : '';
        if(!v || any) shown++;
      });
      count.textContent = v ? (shown + ' تردد') : '';
    });
  }
})();
"""

SEARCH_JS = r"""
(function(){
  var input = document.getElementById('q');
  if(!input || !window.CH) return;
  var box = document.getElementById('results');
  var list = document.getElementById('result-list');
  var title = document.getElementById('results-title');
  var MAX = 40;

  function norm(s){
    return (s||'').toLowerCase()
      .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
      .replace(/[\u064B-\u0652\u0640]/g,'').replace(/\s+/g,' ').trim();
  }

  var rows = window.CH.map(function(r){
    return {n:r[0], a:r[1]||'', sat:r[2], pos:r[3], f:r[4], pol:r[5], sr:r[6], fec:r[7], std:r[8], enc:r[9], file:r[10],
            hay:norm(r[0] + ' ' + (r[1]||''))};
  });

  function esc(s){ var d=document.createElement('div'); d.textContent=s; return d.innerHTML; }

  function render(v){
    var nv = norm(v);
    if(!nv){ box.hidden = true; list.innerHTML=''; return; }
    var hits = [];
    for(var i=0;i<rows.length && hits.length<MAX;i++){
      if(rows[i].hay.indexOf(nv) > -1) hits.push(rows[i]);
    }
    box.hidden = false;
    if(!hits.length){
      title.textContent = 'مفيش نتيجة لـ «' + v + '»';
      list.innerHTML = '<p class="rmeta">جرّب تكتب جزء من الاسم بالعربي أو بالإنجليزي، أو دوّر جوه صفحة القمر من قائمة الأقمار.</p>';
      return;
    }
    title.textContent = 'نتيجة البحث (' + hits.length + (hits.length===MAX?'+':'') + ')';
    list.innerHTML = hits.map(function(r){
      return '<div class="rcard">' +
        '<div><div class="rname">' + esc(r.n) + (r.a ? ' <span class="alias">· ' + esc(r.a) + '</span>' : '') + (r.enc ? ' <span class="lock" title="مشفّرة">🔒</span>' : '') + '</div>' +
        '<div class="rmeta">' + esc(r.sat) + ' · ' + esc(r.pos) + ' · ' + esc(r.std) + ' · FEC ' + esc(r.fec) + '</div></div>' +
        '<div style="display:flex;align-items:center;gap:10px">' +
        '<span class="rfreq">' + esc(r.f) + ' ' + esc(r.pol) + ' ' + esc(r.sr) + '</span>' +
        '<button class="copy" data-copy="' + esc(r.f + ' · ' + r.pol + ' · ' + r.sr) + '">نسخ</button>' +
        '<a class="rmeta" href="' + esc(r.file) + '">الترددات</a>' +
        '</div></div>';
    }).join('');
  }

  input.addEventListener('input', function(){ render(input.value); });
  if(input.value) render(input.value);
})();
"""


def write_atomic(path, text):
    """يكتب في ملف مؤقت وينقله مكانه بعد ما الكتابة تخلص.

    لو حصل أي خطأ قبل كده، الملف الأصلي بيفضل زي ما هو — مفيش صفحة بتتفضى
    أو بتتقص لأن الكتابة بدأت قبل ما المحتوى يبقى جاهز.
    """
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write(text)
        f.flush()
        os.fsync(f.fileno())
    os.replace(tmp, path)


def main():
    data = json.load(open(os.path.join(HERE, "data.json"), encoding="utf-8"))
    global gen
    gen = "3 ديسمبر 2026" if data.get("generated") == "2026-12-03" else data.get("generated", "")

    # كل المحتوى بيتجهّز في الذاكرة الأول. لو أي صفحة وقعت، مفيش ملف بيتلمس.
    pages = [("index.html", index_page(data))]
    urls = ["index.html"]
    for p in data["positions"]:
        meta = POS_META[p["key"]]
        pages.append((meta["file"], satellite_page(p["key"], p, meta)))
        urls.append(meta["file"])

    # صفحات القنوات بتتبني بـtools/chansync.py — لازم تفضل في السايت ماب
    for _f in sorted(glob.glob(os.path.join(HERE, "channels", "*.html"))):
        _rel = "channels/" + os.path.basename(_f)
        if _rel not in urls:
            urls.append(_rel)
    for _f in sorted(glob.glob(os.path.join(HERE, "*.html"))):
        _rel = os.path.basename(_f)
        if _rel != "404.html" and _rel not in urls:
            urls.append(_rel)

    robots = "User-agent: *\nAllow: /\nSitemap: %ssitemap.xml\n" % BASE_URL

    today = datetime.date.today().isoformat()
    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for u in urls:
        line = "<url><loc>%s%s</loc><lastmod>%s</lastmod>" % (
            BASE_URL, u, _lastmod_for(u, per, per_pos, latest, cmap, cat_rows) or today)
        for l in CF_LANGS:
            line += '<xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % (l, alt_url(u, l))
        line += '<xhtml:link rel="alternate" hreflang="x-default" href="%s"/>' % alt_url(u, "ar")
        sm.append(line + "</url>")
    sm.append("</urlset>")
    sitemap = "\n".join(sm)

    for name, text in pages:
        write_atomic(os.path.join(HERE, name), text)
    write_atomic(os.path.join(HERE, "robots.txt"), robots)
    write_atomic(os.path.join(HERE, "sitemap.xml"), sitemap)

    print("built:", len(urls), "pages")


if __name__ == "__main__":
    main()
