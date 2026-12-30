# Satellite HTML generator

`pagegen.py` is a manual, template-preserving generator for the five Arabic satellite pages. It uses the current committed satellite HTML as the layout source, so the site's styles and page structure stay intact. Matching channel cards and transponder-list markup are preserved; missing channel cards and missing source transponder cards, including empty ones, can be generated from `data.json`.

It is a local generator only. It does not publish files, does not run from `refresh.py`, and is not wired into the separate daily publisher. Do not change that task split without the site owner's explicit approval. When `badr-quarantine.json` is active, the daily refresh writes the held prior Badr position into the effective `data.json`; pagegen then validates the same input as every other satellite, without a special bypass.

## Safe use

From the repository root:

```sh
python tools/pagegen.py
python -m unittest discover -s tools -p 'test_pagegen.py' -v
```

The first command is a dry run and writes no pages. To inspect output elsewhere, use `--write --output-dir /tmp/pagegen-review`; that writes all five generated HTML files to the chosen directory. Only after reviewing the diffs should an operator use `--write --output-dir .` to replace the five root HTML files.

Before any upload, count the literal `class="chcard"` entries in each output and confirm they match `data.json`, the channel KPI, the page title, and `#vcount`. The generator enforces this invariant before it writes. On a mismatch it fails with the source, tile, KPI, `#vcount`, and title counts. It also fails closed when template tiles cannot be reconciled with the data or a new channel category has no matching sidebar category. Unmatched channel tiles cause a hard failure instead of deletion. Existing page-only frequency cards are preserved; channel rows inside a frequency card matched to source data are synchronized from that source.

Every source transponder must have a main-list card, including empty source records, which are labeled “بدون قنوات”. The main-list transponder count describes source records only. Existing page-only frequency cards are moved into a visible “ترددات مش في آخر قراءة للمصدر” review section with their last-seen date; that section is not included in the source count. An active Badr quarantine keeps its held page unchanged and records the named one-transponder count exception. When source channel rows already match a page's transponder list, their labels, badges, aliases, locks, and links are left unchanged; new rows are escaped and use the current page's classes.

## After publishing

After the daily publisher's reviewed commit reaches the published branch, run this read-only check from the repository root:

```sh
python tools/verify_published_pagegen.py
```

It compares each satellite HTML file in `git HEAD` with `pagegen.py` output built from `data.json` and the same committed page templates. A mismatch or pagegen validation error exits nonzero and names the page; it does not write files. This check supplements the pre-write tests, which intentionally validate generated output so they pass when checked-in HTML still reflects the prior day's data.

## Do not use `build.py`

**`build.py` is forbidden for satellite page generation. Do not run it or wire it into refresh or publishing.** It is an outdated renderer: on current data it regenerates the old incomplete design, with an approximately 10,500-line diff, and can overwrite the live site's current layout and footer. The committed satellite HTML is the current template; use `tools/pagegen.py` instead.
