#!/usr/bin/env python3
"""Build the 11-language clean routes for Qalabi's ten main pages.

This is intentionally separate from the obsolete build.py. It wraps the
committed HTML sources, sets static language/SEO metadata, keeps detail-page
language alternates query-based, and rebuilds the sitemap deterministically.
"""
from __future__ import annotations

import argparse
import datetime as dt
import html
import re
import sys
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urljoin, urlsplit, urlunsplit

from route_seo import SEO_META, validate_seo_meta

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://qalabi.github.io/channel-frequencies/"
LANGS = ["ar", "en", "fr", "es", "de", "pt", "ru", "zh", "hi", "id", "tr", "ur"]
ROUTED_PAGES = {
    "index.html": "",
    "nilesat-7w.html": "nilesat-7w",
    "eutelsat-8w.html": "eutelsat-8w",
    "badr-26e.html": "badr-26e",
    "hotbird-13e.html": "hotbird-13e",
    "turksat-42e.html": "turksat-42e",
    "guide.html": "guide",
    "changes.html": "changes",
    "alerts.html": "alerts",
    "dish.html": "dish",
}
SLUG_TO_PAGE = {slug: page for page, slug in ROUTED_PAGES.items() if slug}
RTL_LANGS = {"ar", "ur"}
CF_LANG_VERSION = "10"
CF_I18N_VERSION = "37"
OG_LOCALES = {
    "ar": "ar_AR", "en": "en_US", "fr": "fr_FR", "es": "es_ES",
    "de": "de_DE", "pt": "pt_PT", "ru": "ru_RU", "zh": "zh_CN",
    "hi": "hi_IN", "id": "id_ID", "tr": "tr_TR", "ur": "ur_PK",
}
ARABIC_TITLES = {
    "index.html": "نطاق — ترددات القنوات الفضائية 2026",
    "guide.html": "نطاق — دليل إضافة تردد على الرسيفر بالصور",
    "changes.html": "نطاق — آخر التغييرات على ترددات القنوات",
    "alerts.html": "نطاق — قنواتي وآخر تغييرات التردد",
    "dish.html": "حاسبة توجيه الطبق — زاوية واتجاه القمر من مكانك | نطاق",
    "404.html": "الصفحة غير موجودة | نطاق",
}
validate_seo_meta(LANGS, ROUTED_PAGES)


def source_path(page: str) -> str:
    return "" if page == "index.html" else page


def route_path(page: str, lang: str) -> str:
    """Return the URL path (including trailing slash for translated routes)."""
    rel = source_path(page)
    if lang == "ar":
        return BASE + rel
    slug = ROUTED_PAGES[page]
    suffix = (slug + "/") if slug else ""
    return BASE + lang + "/" + suffix


def wrapper_path(page: str, lang: str) -> Path:
    slug = ROUTED_PAGES[page]
    parts = [lang]
    if slug:
        parts.append(slug)
    return Path(*parts) / "index.html"


def alt_url(path: str, lang: str) -> str:
    """Use clean path URLs for the ten main pages, query URLs elsewhere."""
    page = "index.html" if path in ("", "index.html") else path
    if page in ROUTED_PAGES:
        return route_path(page, lang)
    if lang == "ar":
        return BASE + path
    sep = "&" if "?" in path else "?"
    return BASE + path + sep + "lang=" + lang


def hreflang_links(path: str) -> str:
    out = [
        '<link rel="alternate" hreflang="%s" href="%s">' %
        (lang, html.escape(alt_url(path, lang), quote=True))
        for lang in LANGS
    ]
    out.append(
        '<link rel="alternate" hreflang="x-default" href="%s">' %
        html.escape(alt_url(path, "ar"), quote=True)
    )
    return "".join(out)


def _replace_tag_attr(tag: str, attr: str, value: str) -> str:
    escaped = html.escape(value, quote=True)
    pattern = re.compile(r'(?<![\w:-])' + re.escape(attr) + r'\s*=\s*(["\']).*?\1', re.I)
    if pattern.search(tag):
        return pattern.sub(attr + '="' + escaped + '"', tag, count=1)
    return tag[:-1] + ' ' + attr + '="' + escaped + '">'


def _set_html_language(text: str, lang: str) -> str:
    match = re.search(r"<html\b[^>]*>", text, re.I)
    if not match:
        raise ValueError("source page has no html start tag")
    tag = match.group(0)
    tag = _replace_tag_attr(tag, "lang", lang)
    tag = _replace_tag_attr(tag, "dir", "rtl" if lang in RTL_LANGS else "ltr")
    return text[:match.start()] + tag + text[match.end():]


def _set_base(text: str) -> str:
    base_tag = '<base href="%s">' % html.escape(BASE, quote=True)
    match = re.search(r"<base\b[^>]*>", text, re.I)
    if match:
        return text[:match.start()] + base_tag + text[match.end():]
    head = re.search(r"<head\b[^>]*>", text, re.I)
    if not head:
        raise ValueError("source page has no head element")
    pos = head.end()
    return text[:pos] + "\n" + base_tag + text[pos:]


def _set_meta(text: str, attr: str, key: str, content: str) -> str:
    pattern = re.compile(
        r'<meta\b(?=[^>]*\b' + re.escape(attr) + r'\s*=\s*["\']' +
        re.escape(key) + r'["\'])[^>]*>', re.I
    )
    match = pattern.search(text)
    if match:
        tag = _replace_tag_attr(match.group(0), "content", content)
        return text[:match.start()] + tag + text[match.end():]
    tag = '<meta %s="%s" content="%s">' % (
        attr, html.escape(key, quote=True), html.escape(content, quote=True)
    )
    head = re.search(r"<head\b[^>]*>", text, re.I)
    if not head:
        raise ValueError("source page has no head element")
    pos = head.end()
    return text[:pos] + "\n" + tag + text[pos:]


def _set_title(text: str, title: str) -> str:
    tag = "<title>" + html.escape(title) + "</title>"
    match = re.search(r"<title\b[^>]*>.*?</title\s*>", text, re.I | re.S)
    if match:
        return text[:match.start()] + tag + text[match.end():]
    head = re.search(r"<head\b[^>]*>", text, re.I)
    if not head:
        raise ValueError("source page has no head element")
    return text[:head.end()] + "\n" + tag + text[head.end():]


def _set_brand_markup(text: str, brand: str) -> str:
    pattern = re.compile(
        r'(<a\b[^>]*class="[^"]*\bbrand\b[^"]*"[^>]*>)(.*?)(</a\s*>)',
        re.I | re.S,
    )
    safe_brand = html.escape(brand)

    def replace(match: re.Match[str]) -> str:
        inner = match.group(2)
        icon = re.search(
            r'<img\b[^>]*>|<span\b[^>]*class="[^"]*\blogo\b[^"]*"[^>]*>.*?</span\s*>',
            inner,
            re.I | re.S,
        )
        prefix = icon.group(0) + " " if icon else ""
        return match.group(1) + prefix + '<span class="brand-name">' + safe_brand + "</span>" + match.group(3)

    return pattern.sub(replace, text)


def _set_localized_seo(text: str, page: str, lang: str) -> str:
    title, description = SEO_META[lang][page]
    text = _set_title(text, title)
    text = _set_meta(text, "name", "description", description)
    text = _set_meta(text, "property", "og:title", title)
    text = _set_meta(text, "property", "og:description", description)
    text = _set_meta(text, "property", "og:site_name", "Nitaq")
    text = _set_meta(text, "name", "apple-mobile-web-app-title", "Nitaq")
    return _set_brand_markup(text, "Nitaq")


def _set_arabic_brand(text: str, page: str) -> str:
    if page in ARABIC_TITLES:
        title = ARABIC_TITLES[page]
        text = _set_title(text, title)
        text = _set_meta(text, "property", "og:title", title)
    text = _set_meta(text, "property", "og:site_name", "نطاق")
    text = _set_meta(text, "name", "apple-mobile-web-app-title", "نطاق")
    return _set_brand_markup(text, "نطاق")


def rewrite_legacy_en_links(text: str, source_rel: str) -> str:
    """Replace internal links to the old English filename, without rewriting other source links."""
    base_for_page = urljoin(BASE, source_rel)
    origin = urlsplit(BASE)
    en_path = origin.path + "en.html"
    pattern = re.compile(r'''(href\s*=\s*)(["'])(.*?)(?:\2)''', re.I)

    def replace(match: re.Match[str]) -> str:
        resolved = urlsplit(urljoin(base_for_page, match.group(3)))
        if resolved.netloc != origin.netloc or resolved.path != en_path:
            return match.group(0)
        new_url = urlunsplit((origin.scheme, origin.netloc, origin.path + "en/", "", resolved.fragment))
        return match.group(1) + match.group(2) + html.escape(new_url, quote=True) + match.group(2)

    return pattern.sub(replace, text)


def rewrite_internal_links(text: str, source_rel: str, lang: str) -> str:
    """Make main-page links locale paths and channel-detail links retain ?lang."""
    base_for_page = urljoin(BASE, source_rel)
    origin = urlsplit(BASE)
    pattern = re.compile(r'''(href\s*=\s*)(["'])(.*?)(?:\2)''', re.I)

    def replace(match: re.Match[str]) -> str:
        raw = match.group(3)
        resolved = urlsplit(urljoin(base_for_page, raw))
        if resolved.netloc != origin.netloc or not resolved.path.startswith(origin.path):
            return match.group(0)
        rel = resolved.path[len(origin.path):]
        query_items = [(k, v) for k, v in parse_qsl(resolved.query, keep_blank_values=True) if k != "lang"]
        target_path = None
        if rel == "en.html":
            target_path = origin.path + "en/"
            query_items = []
        elif rel in ("", "index.html") or rel in ROUTED_PAGES:
            page = "index.html" if rel in ("", "index.html") else rel
            target_path = urlsplit(route_path(page, lang)).path
        elif rel.startswith("channels/"):
            target_path = resolved.path
            if lang != "ar":
                query_items.append(("lang", lang))
        if target_path is None:
            return match.group(0)
        query = urlencode(query_items)
        new_url = urlunsplit((origin.scheme, origin.netloc, target_path, query, resolved.fragment))
        return match.group(1) + match.group(2) + html.escape(new_url, quote=True) + match.group(2)

    return pattern.sub(replace, text)


def _replace_canonical_and_hreflang(text: str, page: str, lang: str) -> str:
    path = source_path(page)
    canonical = route_path(page, lang) if page in ROUTED_PAGES else BASE + path
    canonical_tag = '<link rel="canonical" href="%s">' % html.escape(canonical, quote=True)
    alternates = hreflang_links(path)
    text = re.sub(
        r'<link\b(?=[^>]*\brel\s*=\s*["\']alternate["\'])(?=[^>]*\bhreflang\s*=)[^>]*>',
        "", text, flags=re.I
    )
    canonical_pattern = re.compile(
        r'<link\b(?=[^>]*\brel\s*=\s*["\']canonical["\'])[^>]*>', re.I
    )
    match = canonical_pattern.search(text)
    if match:
        text = text[:match.start()] + canonical_tag + alternates + text[match.end():]
    else:
        head = re.search(r"<head\b[^>]*>", text, re.I)
        if not head:
            raise ValueError("source page has no head element")
        pos = head.end()
        text = text[:pos] + "\n" + canonical_tag + alternates + text[pos:]
    if page in ROUTED_PAGES:
        text = _set_meta(text, "property", "og:url", canonical)
        text = _set_meta(text, "property", "og:locale", OG_LOCALES.get(lang, lang + "_" + lang.upper()))
    return text


def render_wrapper(source_text: str, page: str, lang: str, source_rel: str | None = None) -> str:
    if page not in ROUTED_PAGES:
        raise ValueError("page is not in the routed-page manifest")
    if lang not in LANGS or lang == "ar":
        raise ValueError("wrapper language must be one of the 11 non-Arabic locales")
    source_rel = source_rel or page
    text = rewrite_internal_links(source_text, source_rel, lang)
    text = _set_html_language(text, lang)
    text = _set_base(text)
    text = _set_localized_seo(text, page, lang)
    text = _replace_canonical_and_hreflang(text, page, lang)
    text = re.sub(r'((?:\.\./)*cf-lang\.js)(?:\?v=[^"\']*)?', r'\1?v=' + CF_LANG_VERSION, text)
    text = re.sub(r'((?:\.\./)*cf-i18n\.js)(?:\?v=[^"\']*)?', r'\1?v=' + CF_I18N_VERSION, text)
    return "\n".join(line.rstrip() for line in text.splitlines()) + "\n"


def render_legacy_en_redirect() -> str:
    target = BASE + "en/"
    safe_target = html.escape(target, quote=True)
    return (
        '<!doctype html>\n'
        '<html lang="en" dir="ltr">\n'
        '<head>\n'
        '<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '<meta name="robots" content="noindex">\n'
        '<link rel="canonical" href="' + safe_target + '">\n'
        '<meta http-equiv="refresh" content="0;url=' + safe_target + '">\n'
        '<title>Satellite frequencies | Nitaq</title>\n'
        '<script>location.replace(' + repr(target) + ');</script>\n'
        '</head>\n'
        '<body><p>Redirecting to the English page. <a href="' + safe_target + '">Continue</a>.</p></body>\n'
        '</html>\n'
    )


def source_pages(root: Path) -> list[str]:
    pages = []
    for path in sorted(root.glob("*.html")):
        if path.name in {"404.html", "en.html"}:
            continue
        pages.append(path.name)
    for path in sorted((root / "channels").glob("*.html")):
        pages.append(path.relative_to(root).as_posix())
    return pages


def old_lastmods(root: Path) -> dict[str, str]:
    path = root / "sitemap.xml"
    if not path.exists():
        return {}
    text = path.read_text(encoding="utf-8")
    result = {}
    for block in re.findall(r"<url>(.*?)</url>", text, re.S):
        loc = re.search(r"<loc>(.*?)</loc>", block, re.S)
        lastmod = re.search(r"<lastmod>(.*?)</lastmod>", block, re.S)
        if loc and lastmod:
            result[html.unescape(loc.group(1))] = lastmod.group(1).strip()
    return result


def render_sitemap(root: Path, today: str | None = None) -> str:
    today = today or dt.date.today().isoformat()
    lastmods = old_lastmods(root)
    out = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
    ]
    for page in source_pages(root):
        if page in ROUTED_PAGES:
            for lang in LANGS:
                loc = route_path(page, lang)
                lastmod = today
                line = '<url><loc>%s</loc><lastmod>%s</lastmod>' % (
                    html.escape(loc), html.escape(lastmod)
                )
                line += hreflang_links(source_path(page)).replace('<link ', '<xhtml:link ').replace('">', '"/>')
                out.append(line + '</url>')
        else:
            loc = BASE + page
            lastmod = lastmods.get(loc, today)
            line = '<url><loc>%s</loc><lastmod>%s</lastmod>' % (
                html.escape(loc), html.escape(lastmod)
            )
            line += hreflang_links(page).replace('<link ', '<xhtml:link ').replace('">', '"/>')
            out.append(line + '</url>')
    out.append('</urlset>')
    return '\n'.join(out) + '\n'


def build(root: Path = ROOT, dry_run: bool = False) -> dict[str, int]:
    missing = [page for page in ROUTED_PAGES if not (root / page).is_file()]
    if missing:
        raise FileNotFoundError("missing routed sources: " + ", ".join(missing))
    locales = [lang for lang in LANGS if lang != "ar"]
    generated_routes = len(ROUTED_PAGES) * len(locales)
    all_pages = source_pages(root)
    channel_pages = sum(page.startswith("channels/") for page in all_pages)
    current = dt.date.today().isoformat()

    for page in all_pages:
        path = root / page
        text = path.read_text(encoding="utf-8")
        text = rewrite_legacy_en_links(text, page)
        text = re.sub(r'((?:\.\./)*cf-lang\.js)(?:\?v=[^"\']*)?', r'\1?v=' + CF_LANG_VERSION, text)
        text = re.sub(r'((?:\.\./)*cf-i18n\.js)(?:\?v=[^"\']*)?', r'\1?v=' + CF_I18N_VERSION, text)
        text = _set_arabic_brand(text, page)
        text = _replace_canonical_and_hreflang(text, page, "ar")
        if not dry_run and text != path.read_text(encoding="utf-8"):
            path.write_text(text, encoding="utf-8")

    for page in ROUTED_PAGES:
        source = (root / page).read_text(encoding="utf-8")
        for lang in locales:
            rel = wrapper_path(page, lang)
            output = root / rel
            wrapper = render_wrapper(source, page, lang, page)
            if not dry_run:
                output.parent.mkdir(parents=True, exist_ok=True)
                output.write_text(wrapper, encoding="utf-8")

    if not dry_run:
        not_found = root / "404.html"
        if not_found.exists():
            text = _set_arabic_brand(not_found.read_text(encoding="utf-8"), "404.html")
            not_found.write_text(text, encoding="utf-8")
        (root / "en.html").write_text(render_legacy_en_redirect(), encoding="utf-8")
        (root / "sitemap.xml").write_text(render_sitemap(root, current), encoding="utf-8")

    return {
        "source_pages": len(ROUTED_PAGES),
        "locales": len(locales),
        "generated_routes": generated_routes,
        "channel_pages": channel_pages,
        "sitemap_urls": (len(ROUTED_PAGES) * len(LANGS)) + channel_pages,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="validate and report counts without writing")
    parser.add_argument("--root", type=Path, default=ROOT, help="repository root (defaults to this checkout)")
    args = parser.parse_args(argv)
    try:
        counts = build(args.root.resolve(), args.dry_run)
    except Exception as exc:  # noqa: BLE001
        print("route build failed:", exc, file=sys.stderr)
        return 1
    print("main source pages:", counts["source_pages"])
    print("translated locales:", counts["locales"])
    print("generated translated routes:", counts["generated_routes"])
    print("channel detail pages kept query-based:", counts["channel_pages"])
    print("sitemap URL entries:", counts["sitemap_urls"])
    if args.dry_run:
        print("dry run only; no files written")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
