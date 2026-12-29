import copy
import json
import tempfile
import unittest
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from badr_quarantine import (
    QuarantineError,
    append_source_updates,
    apply_to_snapshot,
    filter_existing_changes,
    load_manifest,
    split_fresh_changes,
)
from refresh import merge_partial_snapshot


class BadrQuarantineTests(unittest.TestCase):
    def setUp(self):
        self.previous = {
            "key": "badr-26e",
            "ar": "بدر 26° شرق",
            "pos": "26.0°E",
            "transponders": [{
                "f": 11390.0,
                "pol": "H",
                "date": "2026-12-25",
                "ch": [{"n": "Jeem", "sid": "40301"}],
            }],
        }
        self.manifest = {
            "active": True,
            "position_key": "badr-26e",
            "created_date": "2026-12-28",
            "quarantined_frequency_polarization_rows": 1,
            "rows": [{"channel": "Jeem", "sid": "40301"}],
            "previous_position": self.previous,
        }

    def test_only_quarantined_position_uses_previous_snapshot(self):
        other = {"key": "nilesat-7w", "transponders": [{"f": 11938, "ch": []}]}
        current_badr = {
            "key": "badr-26e",
            "transponders": [{"f": 11378.9, "pol": "H", "ch": [{"n": "Jeem", "sid": "40301"}]}],
        }
        snapshot = {"generated": "2026-12-28", "positions": [other, current_badr]}
        result = apply_to_snapshot(snapshot, self.manifest)
        self.assertEqual(result["positions"][0], other)
        self.assertEqual(result["positions"][1], self.previous)
        self.assertEqual(result["generated"], "2026-12-28")
        self.assertEqual(result["quarantined_positions"]["badr-26e"]["status"], "quarantined")
        self.assertEqual(current_badr["transponders"][0]["f"], 11378.9)

    def test_other_satellite_subset_is_a_noop(self):
        snapshot = {"positions": [{"key": "nilesat-7w", "transponders": []}]}
        before = copy.deepcopy(snapshot)
        self.assertEqual(apply_to_snapshot(snapshot, self.manifest), before)

    def test_feed_suppresses_only_held_badr_entries_after_start(self):
        items = [
            {"key": "badr-26e", "detected_date": "2026-12-27", "ch": "Old Badr history"},
            {"key": "badr-26e", "detected_date": "2026-12-28", "ch": "Held Badr row"},
            {"key": "nilesat-7w", "detected_date": "2026-12-28", "ch": "Nilesat update"},
        ]
        kept = filter_existing_changes(items, self.manifest)
        self.assertEqual([x["ch"] for x in kept], ["Old Badr history", "Nilesat update"])

    def test_fresh_badr_changes_are_held_not_lost(self):
        items = [
            {"key": "badr-26e", "ch": "Jeem", "from": "11390 H", "to": "11378.9 H"},
            {"key": "hotbird-13e", "ch": "Example", "from": "1 H", "to": "2 H"},
        ]
        public, held = split_fresh_changes(items, self.manifest)
        self.assertEqual([x["key"] for x in public], ["hotbird-13e"])
        self.assertEqual([x["key"] for x in held], ["badr-26e"])
        self.assertTrue(append_source_updates(self.manifest, held))
        self.assertFalse(append_source_updates(self.manifest, held))
        self.assertEqual(len(self.manifest["source_updates_while_held"]), 1)

    def test_repository_quarantine_log_is_complete_for_this_hold(self):
        manifest = load_manifest()
        self.assertIsNotNone(manifest)
        self.assertEqual(manifest["position_key"], "badr-26e")
        self.assertEqual(manifest["quarantined_frequency_polarization_rows"], 169)
        self.assertEqual(len(manifest["rows"]), 169)
        jeem = [row for row in manifest["rows"] if row["sid"] == "40301"]
        self.assertEqual(len(jeem), 1)
        self.assertEqual((jeem[0]["old_frequency"], jeem[0]["old_polarization"]), (11390.0, "H"))
        self.assertEqual((jeem[0]["new_frequency"], jeem[0]["new_polarization"]), (11378.9, "H"))
        self.assertEqual(manifest["satbase_scan"]["last_scan_date"], "2026-12-27")
        self.assertEqual(manifest["satbase_scan"]["last_scan_time"], "22:58")

    def test_public_data_uses_quarantined_badr_and_hides_unapplied_feed_rows(self):
        manifest = load_manifest()
        root = Path(__file__).resolve().parents[1]
        data = json.loads((root / "data.json").read_text(encoding="utf-8"))
        badr = next(p for p in data["positions"] if p["key"] == "badr-26e")
        self.assertEqual(badr, manifest["previous_position"])
        self.assertEqual(data["generated"], datetime.now(ZoneInfo("Africa/Cairo")).date().isoformat())
        jeem = [(tp["f"], tp["pol"]) for tp in badr["transponders"]
                for channel in tp.get("ch", []) if channel.get("sid") == "40301"]
        self.assertEqual(jeem, [(11390.0, "H")])
        freqs = json.loads((root / "freqs.json").read_text(encoding="utf-8"))
        badr_freqs = next(p for p in freqs["positions"] if p["key"] == "badr-26e")
        self.assertEqual(badr_freqs["channels"]["Jeem"], "11390 H")
        feed = json.loads((root / "changes.json").read_text(encoding="utf-8"))
        self.assertEqual(feed.get("quarantine_log"), "badr-quarantine.json")
        self.assertFalse(any(c.get("key") == "badr-26e" and
                             str(c.get("detected_date") or "") >= manifest["created_date"]
                             for c in feed["changes"]))

    def test_partial_refresh_preserves_other_satellite_positions(self):
        current = {
            "generated": "2026-12-27", "source": "KingOfSat",
            "positions": [
                {"key": "nilesat-7w", "value": "old-nilesat"},
                {"key": "badr-26e", "value": "held-badr"},
                {"key": "hotbird-13e", "value": "old-hotbird"},
            ],
        }
        update = {
            "generated": "2026-12-28", "source": "KingOfSat",
            "source_url": "https://en.kingofsat.net/",
            "positions": [{"key": "nilesat-7w", "value": "new-nilesat"}],
        }
        merged = merge_partial_snapshot(current, update)
        self.assertEqual(merged["generated"], "2026-12-28")
        self.assertEqual(merged["positions"], [
            {"key": "nilesat-7w", "value": "new-nilesat"},
            {"key": "badr-26e", "value": "held-badr"},
            {"key": "hotbird-13e", "value": "old-hotbird"},
        ])

    def test_invalid_active_manifest_fails_closed(self):
        bad = {"active": True, "position_key": "badr-26e", "rows": []}
        with tempfile.TemporaryDirectory() as temp_dir:
            path = Path(temp_dir) / "badr-quarantine.json"
            path.write_text(json.dumps(bad), encoding="utf-8")
            with self.assertRaises(QuarantineError):
                load_manifest(path)


if __name__ == "__main__":
    unittest.main()
