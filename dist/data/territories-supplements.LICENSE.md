# Historical map supplements · 12 December 2026

The outlines in `early-fills.geojson`, `medieval-fills.geojson` and `later-fills-01.geojson` derive from [Historical Basemaps](https://github.com/aourednik/historical-basemaps/tree/da7a4b735ecef70aebdc9c73e409d8a2500d50f3/geojson) by André Ourednik and contributors. They retain [GPL-3.0-only](territories.LICENSE). Each feature gives the source map and year. The three files contain 25, 54 and 38 outlines respectively.

World History Atlas selected whole features or documented polygon components, adjusted ring direction for D3, rounded coordinates, added bilingual names and source notes, and assigned limited display intervals. Cultural outlines represent selected communities and networks. The intervals describe editorial use of dated drawings. They do not establish annual control.

To reproduce the data, use the pinned upstream geojson directory with `scripts/build-early-fills.mjs`, `scripts/build-medieval-fills.mjs` and `scripts/build-later-fills.mjs` in the [Atlas repository](https://github.com/haitaowu12/world-history-atlas). Add `--check` to compare the outputs byte for byte.
