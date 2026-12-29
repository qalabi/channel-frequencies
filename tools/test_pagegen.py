"""Regression tests for the template-preserving satellite page generator."""
import copy
from collections import Counter
import json
import re
import tempfile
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
        sig = pagegen.tp_sig_from_article(m.group(0))
        if sig == wanted:
            return m.group(0)
    return None


class PagegenTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.outputs, cls.stats, cls.issues = pagegen.build_all(DATA, ROOT)

    def test_all_pages_have_source_count_kpi_vcount_and_title_match(self):
        self.assertEqual(self.issues, {})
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

    def test_empty_source_transponders_are_rendered_with_badges(self):
        for position in DATA["positions"]:
            key = position["key"]
            if key == "badr-26e":
                continue
            expected = Counter((round(float(tp["f"]), 2), tp["pol"])
                               for tp in position["transponders"] if not tp.get("ch"))
            actual = Counter(pagegen.tp_sig_from_article(m.group(0))
                             for m in pagegen.article_matches(self.outputs[key + ".html"])
                             if 'class="badge no-channels">بدون قنوات</span>' in m.group(0))
            self.assertEqual(actual, expected, key)

    def test_generated_main_transponder_lists_match_source_one_to_one(self):
        for position in DATA["positions"]:
            key = position["key"]
            if key == "badr-26e":
                continue
            self.assertEqual(
                pagegen.validate_transponder_cards(self.outputs[key + ".html"], key, position),
                len(position["transponders"]), key)

    def test_generated_pages_are_idempotent(self):
        positions = {p["key"]: p for p in DATA["positions"]}
        for key in pagegen.PAGES:
            if key == "badr-26e":
                continue
            current = (ROOT / (key + ".html")).read_text(encoding="utf-8")
            output, _ = pagegen.build_one(current, positions[key], DATA["generated"])
            self.assertEqual(output, current, key)

    def test_checked_in_main_lists_match_source_and_keep_old_cards_in_visible_archive(self):
        for position in DATA["positions"]:
            key = position["key"]
            page = (ROOT / (key + ".html")).read_text(encoding="utf-8")
            if key == "badr-26e":
                self.assertEqual(self.outputs[key + ".html"], page)
                self.assertEqual(len(pagegen.article_matches(page)), len(position["transponders"]) - 1)
                continue
            self.assertEqual(
                pagegen.validate_transponder_cards(page, key, position),
                len(position["transponders"]), key)
        for key in ("nilesat-7w", "hotbird-13e", "turksat-42e"):
            page = self.outputs[key + ".html"]
            self.assertIn("ترددات مش في آخر قراءة للمصدر", page, key)
            self.assertIn("هذه الترددات محفوظة للمراجعة فقط", page, key)
            self.assertNotRegex(page, r'<section class="block tp-archive"[^>]*(?:hidden|display\s*:\s*none)')
            archived = pagegen.archive_article_matches(page)
            self.assertTrue(archived, key)
            self.assertTrue(all('data-tp-archive="1"' in m.group(0).split(">", 1)[0] for m in archived), key)
            self.assertTrue(all("آخر ظهور في المصدر:" in m.group(0) for m in archived), key)

    def test_exact_transponder_validator_rejects_the_old_nilesat_and_hotbird_pairs(self):
        cases = (("nilesat-7w", "12283.7", "12283.4"),
                 ("hotbird-13e", "11590.4", "11592"))
        for key, current_frequency, old_frequency in cases:
            position = next(p for p in DATA["positions"] if p["key"] == key)
            page = self.outputs[key + ".html"]
            fresh = '<span class="fnum">%s</span>' % current_frequency
            stale = '<span class="fnum">%s</span>' % old_frequency
            self.assertIn(fresh, page, key)
            damaged = page.replace(fresh, stale, 1)
            with self.assertRaisesRegex(pagegen.BuildError, "transponder signature mismatch"):
                pagegen.validate_transponder_cards(damaged, key, position)

    def test_page_transponder_totals_match_homepage_with_named_badr_exception(self):
        page_counts = {key: self.stats[key]["transponders"] for key in pagegen.PAGES}
        source_total = sum(len(position["transponders"]) for position in DATA["positions"])
        homepage = (ROOT / "index.html").read_text(encoding="utf-8")
        home_match = re.search(r'<div class="kpi"><b>([\d,]+)</b><span data-cf-term="frequency-unit">تردد</span></div>', homepage)
        self.assertIsNotNone(home_match, "homepage transponder KPI is missing")
        homepage_count = int(home_match.group(1).replace(",", ""))
        self.assertEqual(homepage_count, source_total)
        badr_source_count = len(next(p for p in DATA["positions"] if p["key"] == "badr-26e")["transponders"])
        badr_is_held = DATA.get("quarantined_positions", {}).get("badr-26e", {}).get("status") == "quarantined"
        badr_exception = 1 if badr_is_held else 0
        self.assertEqual(page_counts["badr-26e"], badr_source_count - badr_exception)
        self.assertEqual(page_counts["badr-26e"], 125 if badr_is_held else badr_source_count)
        self.assertEqual(sum(page_counts.values()) + badr_exception, homepage_count,
                         (page_counts, badr_exception, homepage_count))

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

    def test_frequency_metric_and_count_summary_are_catalog_marked(self):
        for key in pagegen.PAGES:
            page = self.outputs[key + ".html"]
            self.assertIn('<span data-cf-term="frequency-unit">تردد</span>', page, key)
            self.assertIn('<span data-cf-term="channel-count">قناة</span>', page, key)
            self.assertRegex(page, r'<span class="psub-counts" data-cf-format="frequency-channel-counts">\d+ تردد · \d+ قناة</span>', key)

    def test_count_validator_reports_source_tiles_kpi_and_vcount(self):
        position = next(p for p in DATA["positions"] if p["key"] == "badr-26e")
        expected = sum(len(tp.get("ch", [])) for tp in position["transponders"])
        page = self.outputs["badr-26e.html"]
        damaged, n = re.subn(r'(<div class="kpi"><b>)%d(</b><span(?: data-cf-term="channel-count")?>قناة</span></div>)' % expected, r'\g<1>%d\g<2>' % (expected - 1), page, count=1)
        self.assertEqual(n, 1)
        with self.assertRaisesRegex(pagegen.BuildError, r"source=%d, tiles=%d, KPI=%d" % (expected, expected, expected - 1)):
            pagegen.validate_channel_counts(damaged, "badr-26e", expected)

    def test_build_all_reports_a_blocked_page_and_keeps_valid_pages(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            for key in pagegen.PAGES:
                page = (ROOT / (key + ".html")).read_text(encoding="utf-8")
                if key == "nilesat-7w":
                    page = re.sub(r'data-q="[^"]*"', 'data-q="orphan pagegen test tile"', page, count=1)
                (Path(temp_dir) / (key + ".html")).write_text(page, encoding="utf-8")
            outputs, stats, issues = pagegen.build_all(DATA, Path(temp_dir))
        self.assertIn("nilesat-7w", issues)
        self.assertNotIn("nilesat-7w.html", outputs)
        self.assertNotIn("nilesat-7w", stats)
        self.assertEqual(set(outputs), {key + ".html" for key in pagegen.PAGES if key != "nilesat-7w"})

    def test_unmatched_existing_channel_tile_fails_closed(self):
        position = copy.deepcopy(next(p for p in DATA["positions"] if p["key"] == "badr-26e"))
        names = [pagegen.norm(c.get("n")) for tp in position["transponders"] for c in tp.get("ch", [])]
        unique = next((tp, c) for tp in position["transponders"] for c in tp.get("ch", []) if names.count(pagegen.norm(c.get("n"))) == 1)
        unique[0]["ch"].remove(unique[1])
        template = (ROOT / "badr-26e.html").read_text(encoding="utf-8")
        with self.assertRaisesRegex(pagegen.BuildError, "no exact matching data record"):
            pagegen.build_one(template, position, DATA["generated"])

    def test_stale_frequency_is_reported_not_matched_by_name_only(self):
        position = copy.deepcopy(next(p for p in DATA["positions"] if p["key"] == "badr-26e"))
        template = (ROOT / "badr-26e.html").read_text(encoding="utf-8")
        # Move one tile's displayed frequency away from its source while keeping its name.
        template = re.sub(r'(class="sub">[^<]*·\s*)\d{3,5}(?:\.\d+)?([ \t]*[HVLR]</span>)', r'\g<1>12713\2', template, count=1)
        with self.assertRaisesRegex(pagegen.BuildError, "page 12713"):
            pagegen.build_one(template, position, DATA["generated"])

    def test_snapshot_note_uses_generated_data_date(self):
        expected = "الصفحة دي لقطة من " + pagegen.ar_date(DATA["generated"])
        for key in pagegen.PAGES:
            if key == "badr-26e":
                self.assertEqual(self.outputs[key + ".html"], (ROOT / (key + ".html")).read_text(encoding="utf-8"))
                continue
            self.assertIn(expected, self.outputs[key + ".html"], key)

    def test_channel_mapping_prefers_exact_label_over_short_alias(self):
        article = '<ul class="chans"><li>BG Music Channel</li><li>BG+</li></ul>'
        mapped, old_count = pagegen.channel_row_mapping(article, [{"n": "BG+"}, {"n": "BG Music Channel"}])
        self.assertEqual(old_count, 2)
        self.assertEqual(mapped, ["BG+", "BG Music Channel"])

    def test_main_transponder_ids_are_unique_and_generated_report_targets_match(self):
        for key in pagegen.PAGES:
            if key == "badr-26e":
                continue
            page = self.outputs[key + ".html"]
            ids = []
            for m in pagegen.article_matches(page):
                tag = m.group(0).split(">", 1)[0] + ">"
                ident = pagegen.attr(tag, "id")
                self.assertTrue(ident.startswith("tp-"), (key, ident))
                self.assertFalse(ident.startswith("tp-tp-"), (key, ident))
                ids.append(ident)
            self.assertEqual(len(ids), len(set(ids)), key)

        position = next(p for p in DATA["positions"] if p["key"] == "turksat-42e")
        tp = next(tp for tp in position["transponders"] if not tp.get("ch"))
        target = pagegen.unique_tp_id(tp, "420E", set())
        article = pagegen.render_tp(tp, "420E", DATA["generated"], ident=target)
        opening = article.split(">", 1)[0] + ">"
        report = re.search(r'<button\b[^>]*\bclass="[^"]*\breport\b[^>]*>', article)
        self.assertEqual(pagegen.attr(opening, "id"), "tp-" + target)
        self.assertIsNotNone(report)
        self.assertEqual(pagegen.attr(report.group(0), "data-tp"), target)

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
