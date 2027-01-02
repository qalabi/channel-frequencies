import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(__file__))
from refresh import defer_unconfirmed_removals, diff, merge_feed, merge_seen_channels


class AggregatedDiffTests(unittest.TestCase):
    def test_one_event_per_satellite_and_channel_with_all_frequencies(self):
        old = {"hotbird-13e": {"Example TV": "10795.8 V|10719 V"}}
        new = {"hotbird-13e": {"Example TV": "11116.5 V|10719 V"}}
        rows = diff(old, new, {("hotbird-13e", "Example TV"): ("2027-01-01", "")},
                    {"hotbird-13e": "Hot Bird 13°E"}, "2027-01-02")
        self.assertEqual(len(rows), 1)
        row = rows[0]
        self.assertEqual(row["type"], "changed")
        self.assertEqual(row["ch"], "Example TV")
        self.assertEqual(row["from_freqs"], ["10719 V", "10795.8 V"])
        self.assertEqual(row["to_freqs"], ["10719 V", "11116.5 V"])
        self.assertEqual(row["from"], "10719 V | 10795.8 V")
        self.assertEqual(row["to"], "10719 V | 11116.5 V")
        self.assertEqual(row["key"], "hotbird-13e")
        self.assertEqual(row["from_pos"], "Hot Bird 13°E")
        self.assertEqual(row["to_pos"], "Hot Bird 13°E")
        self.assertEqual(row["source_date"], "2027-01-01")

    def test_duplicate_frequency_loss_is_changed_not_channel_removal(self):
        old = {"hotbird-13e": {"Example TV": "10795.8 V|11116.5 V"}}
        new = {"hotbird-13e": {"Example TV": "11116.5 V"}}
        rows = diff(old, new, {}, {"hotbird-13e": "Hot Bird 13°E"}, "2027-01-02")
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["type"], "changed")
        self.assertEqual(rows[0]["from_freqs"], ["10795.8 V", "11116.5 V"])
        self.assertEqual(rows[0]["to_freqs"], ["11116.5 V"])

    def test_remove_only_when_name_is_gone_from_all_frequencies_on_satellite(self):
        old = {"nilesat-7w": {"Example TV": "10795.8 V|11116.5 V"}}
        partly_present = {"nilesat-7w": {"Example TV": "11116.5 V"}}
        absent = {"nilesat-7w": {}}
        partial = diff(old, partly_present, {}, {}, "2027-01-02")
        gone = diff(old, absent, {}, {}, "2027-01-02")
        self.assertEqual(partial[0]["type"], "changed")
        self.assertEqual(gone[0]["type"], "removed")
        self.assertEqual(gone[0]["from_freqs"], ["10795.8 V", "11116.5 V"])
        self.assertEqual(gone[0]["to_freqs"], [])

    def test_same_name_on_two_satellites_stays_separate(self):
        old = {
            "eutelsat-8w": {"Example TV": "11054.2 H"},
            "hotbird-13e": {"Example TV": "11100 H"},
        }
        new = {
            "eutelsat-8w": {"Example TV": "11054.5 H"},
            "hotbird-13e": {"Example TV": "11100 H"},
        }
        rows = diff(old, new, {}, {"eutelsat-8w": "Eutelsat 8°W", "hotbird-13e": "Hot Bird 13°E"}, "2027-01-02")
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["key"], "eutelsat-8w")
        self.assertEqual(rows[0]["from"], "11054.2 H")
        self.assertEqual(rows[0]["to"], "11054.5 H")

    def test_removed_channel_records_other_satellite_availability(self):
        old = {
            "hotbird-13e": {"TV Congo": "12149.1 V"},
            "eutelsat-8w": {"TV Congo": "3826 R|3977 R"},
        }
        new = {"hotbird-13e": {}, "eutelsat-8w": {"TV Congo": "3826 R|3977 R"}}
        rows = diff(old, new, {},
                    {"hotbird-13e": "Hot Bird 13°E", "eutelsat-8w": "Eutelsat 8°W"},
                    "2027-01-02")
        removed = [r for r in rows if r["type"] == "removed"]
        self.assertEqual(len(removed), 1)
        self.assertEqual(removed[0]["available_elsewhere"], [{
            "key": "eutelsat-8w", "pos": "Eutelsat 8°W", "url": "eutelsat-8w.html",
            "freqs": ["3826 R", "3977 R"],
        }])

    def test_music_tv_candidate_is_held_for_one_day(self):
        candidate = {"type": "removed", "key": "hotbird-13e", "ch": "Music TV"}
        other = {"type": "removed", "key": "hotbird-13e", "ch": "Other TV"}
        publishable, held = defer_unconfirmed_removals([candidate, other], "2027-01-02")
        self.assertEqual(publishable, [other])
        self.assertEqual(held, [candidate])
        publishable_tomorrow, held_tomorrow = defer_unconfirmed_removals([candidate], "2027-01-03")
        self.assertEqual(publishable_tomorrow, [candidate])
        self.assertEqual(held_tomorrow, [])

    def test_held_candidate_keeps_previous_baseline_value(self):
        baseline = {"hotbird-13e": {"Music TV": "10795.8 V", "Other TV": "12149 V"}}
        source = {"hotbird-13e": {"Other TV": "12149 V"}}
        held = [{"key": "hotbird-13e", "ch": "Music TV"}]
        merged = merge_seen_channels(baseline, source, held)
        self.assertEqual(merged["hotbird-13e"]["Music TV"], "10795.8 V")
        self.assertEqual(merged["hotbird-13e"]["Other TV"], "12149 V")

    def test_merge_feed_replaces_same_day_legacy_rows(self):
        old = [
            {"ch": "Example TV", "type": "changed", "from": "old", "to": "new",
             "date": "2027-01-02", "date_src": "run", "detected_date": "2027-01-02"},
            {"ch": "Historical TV", "type": "removed", "from": "old", "to": "",
             "date": "2027-01-01", "date_src": "run", "detected_date": "2027-01-01"},
        ]
        fresh = [{"ch": "Example TV", "type": "changed", "from": "old1 | old2",
                  "to": "new1 | new2", "date": "2027-01-02", "detected_date": "2027-01-02"}]
        merged = merge_feed(old, fresh, "2027-01-02")
        self.assertEqual(len(merged), 2)
        self.assertEqual(sum(x["ch"] == "Example TV" for x in merged), 1)
        self.assertTrue(any(x["ch"] == "Historical TV" for x in merged))

    def test_partial_feed_merge_preserves_other_satellites_same_day(self):
        old = [
            {"ch": "Old Hotbird row", "type": "removed", "key": "hotbird-13e",
             "date": "2027-01-02", "detected_date": "2027-01-02"},
            {"ch": "Nilesat row", "type": "changed", "key": "nilesat-7w",
             "date": "2027-01-02", "detected_date": "2027-01-02"},
        ]
        fresh = [{"ch": "New Hotbird row", "type": "changed", "key": "hotbird-13e",
                  "from": "old", "to": "new", "date": "2027-01-02",
                  "detected_date": "2027-01-02"}]
        merged = merge_feed(old, fresh, "2027-01-02", replace_satellites={"hotbird-13e"})
        names = {r["ch"] for r in merged}
        self.assertEqual(names, {"Nilesat row", "New Hotbird row"})

    def test_added_channel_with_multiple_frequencies_is_one_record(self):
        old = {"hotbird-13e": {}}
        new = {"hotbird-13e": {"Example TV": "10795.8 V|10719 V"}}
        rows = diff(old, new, {}, {"hotbird-13e": "Hot Bird 13°E"}, "2027-01-02")
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["type"], "added")
        self.assertEqual(rows[0]["from_freqs"], [])
        self.assertEqual(rows[0]["to_freqs"], ["10719 V", "10795.8 V"])

    def test_unchanged_frequency_set_produces_no_event(self):
        state = {"hotbird-13e": {"Example TV": "10795.8 V|10719 V"}}
        self.assertEqual(diff(state, state, {}, {}, "2027-01-02"), [])


if __name__ == "__main__":
    unittest.main()
