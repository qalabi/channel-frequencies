# Locale routes

`tools/build_locale_routes.py` builds the clean-path locale wrappers for the ten main pages (home, five satellite pages, guide, changes, alerts, and dish) in the 11 non-Arabic locales. Arabic remains at the existing root URLs. Run it from the repository root:

```sh
python tools/build_locale_routes.py --dry-run
python tools/build_locale_routes.py
```

The generated layout is `/fr/index.html` for the home route `/fr/`, and `/fr/<slug>/index.html` for the other main pages. The wrappers carry a static `html lang` and `dir`, canonical self-links, reciprocal `hreflang`, and an absolute base URL so the copied page can load root assets. `add-hreflang.py` is a compatibility entry point for this generator.

All `channels/*.html` pages remain query-language URLs. The sitemap keeps those alternatives as `?lang=xx` and lists all 120 Arabic/translated main-page URLs plus the channel canonicals. The generator also changes old main-page `?lang=xx` visits to the corresponding clean route in `cf-lang.js`.

GitHub Pages cannot emit an HTTP 301. `en.html` is preserved as an instant meta-refresh/JavaScript redirect page with a canonical to `/en/` and `noindex`; it is not a server-side 301. Do not describe it as one.

Do not run the obsolete `build.py` to regenerate satellite pages. See `README-pagegen.md` for the guarded satellite-page workflow.
