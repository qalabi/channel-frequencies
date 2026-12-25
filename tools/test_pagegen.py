"""Regression tests for the template-preserving satellite page generator."""
import copy
import json
import re
import unittest
from pathlib import Path

import pagegen

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))


class PagegenTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.outputs, cls.stats = pagegen.build_all(DATA, ROOT)

    def test_all_pages_have_source_count_kpi_and_vcount_match(self):
        for key, position in ((p["key"], p) for p in DATA["positions"]):
            page = self.outputs[key + ".html"]
            expected = sum(len(tp.get("ch", [])) for tp in position["transponders"])
            self.assertEqual(pagegen.validate_channel_counts(page, key, expected), expected)

    def test_only_expected_missing_tiles_are_added(self):
        expected = {"badr-26e": ["Ministry of Media"],
                    "turksat-42e": ["TRT Haber HD", "TRT Spor HD"]}
        for key, names in expected.items():
            page = self.outputs[key + ".html"]
            _, _, _, grid = pagegen.get_grid(page)
            self.assertEqual(self.stats[key]["added_tiles"], len(names))
            for name in names:
                self.assertIn(name, grid)
            self.assertEqual(self.stats[key]["tiles"], self.stats[key]["channels"])
        turksat = self.outputs["turksat-42e.html"]
        for name in expected["turksat-42e"]:
            tile = next(c for c in pagegen.get_page_cards(pagegen.get_grid(turksat)[3]) if pagegen.channel_name_in_search(name, c["q"]) and c["freq"] == (11565.0, "V"))
            self.assertEqual(tile["enc"], "enc")
            self.assertEqual(tile["hd"], "hd")

    def test_empty_transponders_are_not_added_and_old_page_cards_remain(self):
        cases = {
            "badr-26e": (125, ["tp-260E-12593-H", "tp-260E-12595.1-H", "tp-260E-12666.8-H"], ["tp-260E-12593.8-H", "tp-260E-12666.5-H"]),
            "turksat-42e": (151, ["tp-420E-10986.1-V", "tp-420E-11043-H", "tp-420E-11069.1-V", "tp-420E-11537.2-V", "tp-420E-12054.4-H"], ["tp-420E-11040-H", "tp-420E-11067.5-V", "tp-420E-12054-H"]),
        }
        for key, (expected_count, empty_ids, retained_ids) in cases.items():
            page = self.outputs[key + ".html"]
            ids = re.findall(r'<article\b[^>]*\bid="([^"]+)"', page)
            self.assertEqual(sum(1 for ident in ids if ident.startswith("tp-")), expected_count)
            for ident in empty_ids:
                self.assertNotIn(ident, ids)
            for ident in retained_ids:
                self.assertIn(ident, ids)

    def test_css_and_existing_transponder_channel_lists_are_preserved_when_matching(self):
        for key in ("badr-26e", "turksat-42e"):
            before = (ROOT / (key + ".html")).read_text(encoding="utf-8")
            after = self.outputs[key + ".html"]
            before_style = re.search(r"<style>([\s\S]*?)</style>", before).group(1)
            after_style = re.search(r"<style>([\s\S]*?)</style>", after).group(1)
            self.assertEqual(before_style, after_style)
            before_articles = {pagegen.attr(m.group(0).split(">", 1)[0] + ">", "id"): m.group(0) for m in pagegen.article_matches(before)}
            after_articles = {pagegen.attr(m.group(0).split(">", 1)[0] + ">", "id"): m.group(0) for m in pagegen.article_matches(after)}
            for ident, old in before_articles.items():
                old_list = re.search(r'<ul\b[^>]*\bclass="[^"]*\bchans\b[^"]*"[^>]*>[\s\S]*?</ul>', old)
                new_list = re.search(r'<ul\b[^>]*\bclass="[^"]*\bchans\b[^"]*"[^>]*>[\s\S]*?</ul>', after_articles[ident])
                self.assertEqual(old_list.group(0), new_list.group(0), ident)

    def test_count_validator_reports_all_mismatched_values(self):
        page = self.outputs["badr-26e.html"]
        damaged, n = re.subn(r'(<div class="kpi"><b>)478(</b><span>قناة</span></div>)', r'\g<1>477\g<2>', page, count=1)
        self.assertEqual(n, 1)
        with self.assertRaisesRegex(pagegen.BuildError, r"source=478, tiles=478, KPI=477"):
            pagegen.validate_channel_counts(damaged, "badr-26e", 478)

    def test_stale_unmatched_template_tile_fails_closed(self):
        position = copy.deepcopy(next(p for p in DATA["positions"] if p["key"] == "badr-26e"))
        position["transponders"][0]["ch"].pop()
        template = (ROOT / "badr-26e.html").read_text(encoding="utf-8")
        with self.assertRaisesRegex(pagegen.BuildError, "no matching data record"):
            pagegen.build_one(template, position, DATA["generated"])

    def test_new_channel_markup_escapes_source_html(self):
        position = copy.deepcopy(next(p for p in DATA["positions"] if p["key"] == "badr-26e"))
        position["transponders"][0]["ch"].append({"n": "<img src=x>", "cat": "General", "enc": False, "hd": False})
        template = (ROOT / "badr-26e.html").read_text(encoding="utf-8")
        page, stats = pagegen.build_one(template, position, DATA["generated"])
        self.assertEqual(stats["tiles"], stats["channels"])
        self.assertIn("&lt;img src=x&gt;", page)
        self.assertNotIn("<img src=x>", page)


if __name__ == "__main__":
    unittest.main()
