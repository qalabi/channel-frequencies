#!/usr/bin/env python3
"""Compare committed satellite HTML with pagegen output for committed data.

Run after publishing a commit containing a pagegen refresh. This is a read-only
check: it reads data.json and satellite HTML from git HEAD, builds expected pages
in a temporary directory, and exits nonzero if committed HTML differs.
"""
import json
from pathlib import Path
import subprocess
import sys
import tempfile

import pagegen

ROOT = Path(__file__).resolve().parents[1]


def git_head_bytes(path):
    result = subprocess.run(
        ["git", "show", "HEAD:" + path],
        cwd=str(ROOT),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=False,
    )
    if result.returncode:
        detail = result.stderr.decode("utf-8", errors="replace").strip()
        raise RuntimeError("cannot read HEAD:%s: %s" % (path, detail))
    return result.stdout


def main():
    data = json.loads(git_head_bytes("data.json").decode("utf-8"))
    committed_pages = {
        key + ".html": git_head_bytes(key + ".html").decode("utf-8")
        for key in pagegen.PAGES
    }

    with tempfile.TemporaryDirectory(prefix="pagegen-published-check-") as temp:
        template_dir = Path(temp)
        for name, text in committed_pages.items():
            (template_dir / name).write_text(text, encoding="utf-8", newline="")
        expected, _, issues = pagegen.build_all(data, template_dir)

    failures = []
    for name in pagegen.PAGES:
        filename = name + ".html"
        if name in issues:
            failures.append("%s: pagegen blocked: %s" % (filename, issues[name]))
        elif expected.get(filename) != committed_pages[filename]:
            failures.append("%s: committed HTML differs from pagegen output" % filename)

    if failures:
        print("Published pagegen check FAILED (data.json generated %s):" % data.get("generated", "unknown"))
        for failure in failures:
            print("- " + failure)
        return 1

    print("Published pagegen check passed: all %d committed satellite pages match data.json generated %s." % (
        len(pagegen.PAGES), data.get("generated", "unknown")))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, RuntimeError, pagegen.BuildError) as exc:
        print("Published pagegen check FAILED: %s" % exc, file=sys.stderr)
        raise SystemExit(1)
