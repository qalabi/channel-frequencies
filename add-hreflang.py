#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compatibility entry point for the generated locale routes and SEO metadata.

Run `python tools/build_locale_routes.py --dry-run` to check counts, then
`python tools/build_locale_routes.py` to write wrappers, reciprocal hreflang,
canonicals, compatibility redirects, and the sitemap. The old build.py is not
used; it remains forbidden for current satellite-page generation.
"""
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / "tools"))
from build_locale_routes import main  # noqa: E402

if __name__ == "__main__":
    raise SystemExit(main())
