#!/usr/bin/env python3
"""Position-level quarantine for Badr 26E while its current feed is unverified.

The raw KingOfSat snapshot remains the comparison baseline in last-seen.json.
The public data snapshot temporarily uses the prior Badr position until a
same-day SatBase scan confirms the current Jeem frequency and polarization.
"""
from __future__ import annotations

import copy
import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_MANIFEST = ROOT / "badr-quarantine.json"
POSITION_KEY = "badr-26e"


class QuarantineError(RuntimeError):
    pass


def load_manifest(path: str | os.PathLike[str] = DEFAULT_MANIFEST):
    """Load and validate the active Badr position override, if present."""
    path = Path(path)
    if not path.exists():
        return None
    try:
        manifest = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        raise QuarantineError("Badr quarantine manifest is unreadable") from exc
    if not isinstance(manifest, dict):
        raise QuarantineError("Badr quarantine manifest must be an object")
    if manifest.get("active") is not True:
        return None
    if manifest.get("position_key") != POSITION_KEY:
        raise QuarantineError("active quarantine has an unexpected position key")
    old = manifest.get("previous_position")
    if not isinstance(old, dict) or old.get("key") != POSITION_KEY:
        raise QuarantineError("active quarantine is missing the prior Badr position")
    if not isinstance(old.get("transponders"), list):
        raise QuarantineError("prior Badr position has no transponder list")
    expected = int(manifest.get("quarantined_frequency_polarization_rows") or 0)
    rows = manifest.get("rows")
    if expected < 1 or not isinstance(rows, list) or len(rows) != expected:
        raise QuarantineError("Badr quarantine row count does not match its log")
    return manifest


def apply_to_snapshot(snapshot: dict, manifest: dict | None):
    """Replace only the quarantined satellite position with its prior snapshot."""
    if not manifest or manifest.get("active") is not True:
        return snapshot
    found = False
    positions = snapshot.get("positions")
    if not isinstance(positions, list):
        raise QuarantineError("snapshot has no position list")
    for index, position in enumerate(positions):
        if position.get("key") == POSITION_KEY:
            positions[index] = copy.deepcopy(manifest["previous_position"])
            found = True
            break
    # `refresh.py --only <other satellite>` is a valid bounded operation.
    if found:
        marker = {
            "status": "quarantined",
            "log": "badr-quarantine.json",
            "created_date": manifest.get("created_date"),
            "row_count": manifest.get("quarantined_frequency_polarization_rows"),
        }
        snapshot.setdefault("quarantined_positions", {})[POSITION_KEY] = marker
    return snapshot


def split_fresh_changes(changes: list[dict], manifest: dict | None):
    """Keep non-Badr changes public; return all Badr changes for the conflict log."""
    if not manifest or manifest.get("active") is not True:
        return list(changes), []
    public, held = [], []
    for change in changes:
        if change.get("key") == POSITION_KEY:
            held.append(change)
        else:
            public.append(change)
    return public, held


def filter_existing_changes(changes: list[dict], manifest: dict | None):
    """Hide this quarantine cycle's Badr source changes from the applied-change feed.

    Older verified Badr history is preserved. The full source rows remain in the
    quarantine log, separate from the public list of changes that were applied.
    """
    if not manifest or manifest.get("active") is not True:
        return list(changes)
    start = str(manifest.get("created_date") or "")
    if not start:
        raise QuarantineError("active quarantine has no creation date")
    return [
        change for change in changes
        if not (
            change.get("key") == POSITION_KEY
            and str(change.get("detected_date") or "") >= start
        )
    ]


def append_source_updates(manifest: dict, changes: list[dict]):
    """Append newly observed, held Badr source changes to the conflict log."""
    if not changes:
        return False
    records = manifest.setdefault("source_updates_while_held", [])
    seen = {
        (
            x.get("ch"), x.get("type"), x.get("from"), x.get("to"),
            x.get("source_date"), x.get("detected_date"),
        )
        for x in records
    }
    added = False
    for change in changes:
        item = {
            key: change.get(key)
            for key in (
                "ch", "type", "from", "to", "source", "source_date",
                "detected_date", "date", "date_src",
            )
        }
        ident = (
            item.get("ch"), item.get("type"), item.get("from"), item.get("to"),
            item.get("source_date"), item.get("detected_date"),
        )
        if ident not in seen:
            records.append(item)
            seen.add(ident)
            added = True
    return added


def save_manifest(manifest: dict, path: str | os.PathLike[str] = DEFAULT_MANIFEST):
    """Write the active log atomically so a partial JSON file cannot disable it."""
    path = Path(path)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    os.replace(temp, path)
