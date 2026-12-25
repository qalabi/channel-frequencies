"""Regression tests for the template-preserving satellite page generator."""
import copy
import json
import re
import unittest
from pathlib import Path

import pagegen

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))


def records_for(position):
    return [{"channel": c, "tp": tp} for tp in position["transponders"] for c in tp.get("ch", [])]


def article_for(page, frequency, polarity):
    wanted = (round(float(frequency), 2), polarity)
    for m in pagegen.article_matches(page):
        sig = pagegen.tp_sig_from_tag(m.group(0).split(">", 1)[0] + ">")
        if pagegen.close_freq(sig, wanted):
            return m.group(0)
    return None


class PagegenTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.outputs, cls.stats = pagegen.build_all(DATA, ROOT)

    def test_all_pages_have_source_count_kpi_vcount_and_title_match(self):
        for position in DATA["positions"]:
            key = position["key"]
            expected = sum(len(tp.get("ch", [])) for tp in position["transponders"])
            self.assertEqual(pagegen.validate_channel_counts(self.outputs[key + ".html"], key, expected), expected)

    def test_every_missing_source_channel_is_added(self):
        for position in DATA["positions"]:
            key = position["key"]
            template = (ROOT / (key + ".html")).read_text(encoding="utf-8")
            _, _, _, grid = pagegen.get_grid(template)
            missing, stale = pagegen.match_channel_records(pagegen.get_page_cards(grid), records_for(position), key)
            self.assertFalse(stale, key)
            output_grid = pagegen.get_grid(self.outputs[key + ".html"])[3]
            output_cards = pagegen.get_page_cards(output_grid)
            self.assertEqual(self.stats[key]["added_tiles"], len(missing), key)
            for row in missing:
                sig = (round(float(row["tp"]["f"]), 2), row["tp"]["pol"])
                self.assertTrue(any(pagegen.channel_name_in_search(row["channel"]["n"], card["q"]) and pagegen.close_freq(card["freq"], sig) for card in output_cards), (key, row["channel"]["n"], sig))

    def test_empty_missing_transponders_are_skipped_and_existing_cards_retained(self):
        for position in DATA["positions"]:
            key = position["key"]
            before = (ROOT / (key + ".html")).read_text(encoding="utf-8")
            after = self.outputs[key + ".html"]
            before_ids = {pagegen.attr(m.group(0).split(">", 1)[0] + ">", "id") for m in pagegen.article_matches(before)}
            after_ids = {pagegen.attr(m.group(0).split(">", 1)[0] + ">", "id") for m in pagegen.article_matches(after)}
            self.assertTrue(before_ids.issubset(after_ids), key)
            for tp in position["transponders"]:
                if tp.get("ch"):
                    continue
                sig = (round(float(tp["f"]), 2), tp["pol"])
                existed = any(pagegen.close_freq(pagegen.tp_sig_from_tag('id="' + ident + '"'), sig) for ident in before_ids)
                if not existed:
                    self.assertFalse(any(pagegen.close_freq(pagegen.tp_sig_from_tag('id="' + ident + '"'), sig) for ident in after_ids), (key, sig))

    def test_css_and_transponder_channel_rows_are_preserved_or_synced(self):
        for position in DATA["positions"]:
            key = position["key"]
            before = (ROOT / (key + ".html")).read_text(encoding="utf-8")
            after = self.outputs[key + ".html"]
            self.assertEqual(re.search(r"<style>([\s\S]*?)</style>", before).group(1), re.search(r"<style>([\s\S]*?)</style>", after).group(1), key)
            for tp in position["transponders"]:
                channels = tp.get("ch", [])
                old_article = article_for(before, tp["f"], tp["pol"])
                new_article = article_for(after, tp["f"], tp["pol"])
                if not new_article:
                    self.assertFalse(channels, (key, tp["f"], tp["pol"]))
                    continue
                self.assertTrue(pagegen.channel_list_matches(new_article, channels), (key, tp["f"], tp["pol"]))
                if old_article and pagegen.channel_list_matches(old_article, channels):
                    old_list = re.search(r'<ul\b[^>]*\bclass="[^"]*\bchans\b[^"]*"[^>]*>[\s\S]*?</ul>', old_article)
                    new_list = re.search(r'<ul\b[^>]*\bclass="[^"]*\bchans\b[^"]*"[^>]*>[\s\S]*?</ul>', new_article)
                    self.assertEqual(old_list.group(0), new_list.group(0), (key, tp["f"], tp["pol"]))

    def test_count_validator_reports_source_tiles_kpi_and_vcount(self):
        position = next(p for p in DATA["positions"] if p["key"] == "badr-26e")
        expected = sum(len(tp.get("ch", [])) for tp in position["transponders"])
        page = self.outputs["badr-26e.html"]
        damaged, n = re.subn(r'(<div class="kpi"><b>)%d(</b><span>قناة</span></div>)' % expected, r'\g<1>%d\g<2>' % (expected - 1), page, count=1)
        self.assertEqual(n, 1)
        with self.assertRaisesRegex(pagegen.BuildError, r"source=%d, tiles=%d, KPI=%d" % (expected, expected, expected - 1)):
            pagegen.validate_channel_counts(damaged, "badr-26e", expected)

    def test_unmatched_existing_channel_tile_fails_closed(self):
        position = copy.deepcopy(next(p for p in DATA["positions"] if p["key"] == "badr-26e"))
        names = [pagegen.norm(c.get("n")) for tp in position["transponders"] for c in tp.get("ch", [])]
        unique = next((tp, c) for tp in position["transponders"] for c in tp.get("ch", []) if names.count(pagegen.norm(c.get("n"))) == 1)
        unique[0]["ch"].remove(unique[1])
        template = (ROOT / "badr-26e.html").read_text(encoding="utf-8")
        with self.assertRaisesRegex(pagegen.BuildError, "no matching data record"):
            pagegen.build_one(template, position, DATA["generated"])

    def test_new_channel_markup_escapes_source_html(self):
        position = copy.deepcopy(next(p for p in DATA["positions"] if p["key"] == "badr-26e"))
        template = (ROOT / "badr-26e.html").read_text(encoding="utf-8")
        labels = pagegen.categories_in_sidebar(template)
        sample_tp = next(tp for tp in position["transponders"] for c in tp.get("ch", []) if str(c.get("cat", "")).lower() in labels)
        sample = next(c for c in sample_tp["ch"] if str(c.get("cat", "")).lower() in labels)
        channel = dict(sample, n="Pagegen <img src=x>")
        sample_tp["ch"].append(channel)
        page, stats = pagegen.build_one(template, position, DATA["generated"])
        self.assertEqual(stats["tiles"], stats["channels"])
        self.assertIn("Pagegen &lt;img src=x&gt;", page)
        self.assertNotIn("<img src=x>", page)


if __name__ == "__main__":
    unittest.main()
