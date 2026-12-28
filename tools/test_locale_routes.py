import unittest
import xml.etree.ElementTree as ET

import build_locale_routes as routes


class LocaleRouteBuildTests(unittest.TestCase):
    def test_manifest_has_110_translated_routes(self):
        self.assertEqual(len(routes.ROUTED_PAGES), 10)
        languages = [lang for lang in routes.LANGS if lang != "ar"]
        self.assertEqual(len(languages), 11)
        self.assertEqual(len(routes.ROUTED_PAGES) * len(languages), 110)
        self.assertEqual(routes.route_path("index.html", "fr"), routes.BASE + "fr/")
        self.assertEqual(routes.route_path("hotbird-13e.html", "de"), routes.BASE + "de/hotbird-13e/")
        self.assertEqual(routes.route_path("index.html", "ar"), routes.BASE)
        self.assertEqual(set(routes.SEO_META), set(routes.LANGS) - {"ar"})
        for language, pages in routes.SEO_META.items():
            self.assertEqual(set(pages), set(routes.ROUTED_PAGES))

    def test_wrapper_has_static_language_and_reciprocal_metadata(self):
        source = (
            '<!doctype html><html lang="ar" dir="rtl"><head>'
            '<link rel="canonical" href="' + routes.BASE + 'hotbird-13e.html">'
            '<link rel="alternate" hreflang="fr" href="old">'
            '<link rel="manifest" href="manifest.webmanifest">'
            '<title>Old title</title><meta name="description" content="old">'
            '<meta property="og:title" content="old"><meta property="og:description" content="old">'
            '<meta property="og:site_name" content="old"><meta name="apple-mobile-web-app-title" content="old">'
            '</head><body><a class="brand" href="index.html"><img class="logo" src="brand/mark.svg"> old</a>'
            '<a href="en.html">English</a>'
            '<script src="cf-lang.js?v=4"></script><script src="cf-i18n.js?v=32"></script></body></html>'
        )
        out = routes.render_wrapper(source, "hotbird-13e.html", "de")
        self.assertTrue(out.startswith('<!doctype html><html lang="de" dir="ltr">'))
        self.assertIn('<base href="' + routes.BASE + '">', out)
        self.assertIn('<link rel="canonical" href="' + routes.BASE + 'de/hotbird-13e/">', out)
        self.assertIn('hreflang="de" href="' + routes.BASE + 'de/hotbird-13e/"', out)
        self.assertIn('hreflang="ar" href="' + routes.BASE + 'hotbird-13e.html"', out)
        self.assertIn('hreflang="x-default" href="' + routes.BASE + 'hotbird-13e.html"', out)
        self.assertIn('href="' + routes.BASE + 'en/"', out)
        self.assertIn('cf-lang.js?v=10', out)
        self.assertIn('cf-i18n.js?v=37', out)
        title, description = routes.SEO_META["de"]["hotbird-13e.html"]
        self.assertIn('<title>' + title + '</title>', out)
        self.assertIn('name="description" content="' + description + '"', out)
        self.assertIn('property="og:title" content="' + title + '"', out)
        self.assertIn('property="og:description" content="' + description + '"', out)
        self.assertIn('property="og:site_name" content="Nitaq"', out)
        self.assertIn('name="apple-mobile-web-app-title" content="Nitaq"', out)
        self.assertIn('<span class="brand-name">Nitaq</span>', out)
        self.assertFalse(any(line.endswith((' ', '\t')) for line in out.splitlines()))
        self.assertNotIn('hreflang="fr" href="old"', out)

    def test_old_en_page_is_soft_redirect_noindex_and_canonical(self):
        out = routes.render_legacy_en_redirect()
        self.assertIn('<meta name="robots" content="noindex">', out)
        self.assertIn('<meta http-equiv="refresh" content="0;url=' + routes.BASE + 'en/">', out)
        self.assertIn('<link rel="canonical" href="' + routes.BASE + 'en/">', out)
        self.assertIn('location.replace(', out)
        self.assertIn('<a href="' + routes.BASE + 'en/">', out)

    def test_static_links_use_locale_routes_and_channel_query_urls(self):
        source = '<a href="en.html">English</a><a href="channels/al-mayadeen.html">Channel</a><a href="nilesat-7w.html">Satellite</a>'
        out = routes.rewrite_internal_links(source, "index.html", "fr")
        self.assertIn('href="' + routes.BASE + 'en/"', out)
        self.assertIn('href="' + routes.BASE + 'channels/al-mayadeen.html?lang=fr"', out)
        self.assertIn('href="' + routes.BASE + 'fr/nilesat-7w/"', out)
        self.assertNotIn('channels/al-mayadeen.html?lang=ar', out)

    def test_sitemap_includes_every_route_and_keeps_channel_queries(self):
        out = routes.render_sitemap(routes.ROOT, today="2026-12-27")
        root = ET.fromstring(out)
        ns = {
            "s": "http://www.sitemaps.org/schemas/sitemap/0.9",
            "x": "http://www.w3.org/1999/xhtml",
        }
        urls = root.findall("s:url", ns)
        locs = [el.findtext("s:loc", namespaces=ns) for el in urls]
        self.assertEqual(len(locs), 332)
        self.assertIn(routes.BASE + "fr/", locs)
        self.assertIn(routes.BASE + "de/", locs)
        self.assertIn(routes.BASE + "en/", locs)
        self.assertIn(routes.BASE + "de/hotbird-13e/", locs)
        self.assertIn(routes.BASE + "dish.html", locs)
        self.assertIn(routes.BASE + "channels/al-mayadeen.html", locs)
        self.assertNotIn(routes.BASE + "en.html", locs)
        self.assertFalse(any("/favorites/" in loc for loc in locs))
        channel_entry = next(u for u in urls if u.findtext("s:loc", namespaces=ns) == routes.BASE + "channels/al-mayadeen.html")
        alt_fr = next(a.attrib["href"] for a in channel_entry.findall("x:link", ns) if a.attrib.get("hreflang") == "fr")
        self.assertEqual(alt_fr, routes.BASE + "channels/al-mayadeen.html?lang=fr")
        route_entry = next(u for u in urls if u.findtext("s:loc", namespaces=ns) == routes.BASE + "de/hotbird-13e/")
        alt_de = next(a.attrib["href"] for a in route_entry.findall("x:link", ns) if a.attrib.get("hreflang") == "de")
        alt_default = next(a.attrib["href"] for a in route_entry.findall("x:link", ns) if a.attrib.get("hreflang") == "x-default")
        self.assertEqual(alt_de, routes.BASE + "de/hotbird-13e/")
        self.assertEqual(alt_default, routes.BASE + "hotbird-13e.html")


if __name__ == "__main__":
    unittest.main()
