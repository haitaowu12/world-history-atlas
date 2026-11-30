# V19 / 0.25.0 development candidate

Date: 30 November 2026. Starting Atlas revision: `606251f146c02ca123968795b5d739b98c86652d`.

Status: locally verified development candidate; native browser acceptance remains pending. This document records the candidate, not a production deployment. Firebase remains the live destination. No GitHub Actions were dispatched, run or retried during this work.

## Reader-facing changes

### Maps load for the selected date

Historical geometry is selected from the Atlas's existing reviewed dates and context windows. Successful files are cached; failed files can be retried. A change to an unloaded year clears the previous year's polygons and displays a loading or unavailable state. Missing transport data is not presented as a gap in historical knowledge.

At the default year 1200, the historical-layer portion of startup changes from 31 geometry files / 7,361,243 raw bytes to five files / 1,491,194 bytes plus a 50,932-byte index: **1,542,126 bytes, or 79.1% fewer**. Other application data, including CShapes, are outside this denominator. This is a payload comparison, not a measured latency or rendering-time result.

Map checkpoint and source counts come from the generated metadata even when a corresponding polygon file has not yet loaded. The synchronous `atlasAPI.inspect()` reports unloaded geometry explicitly; `inspectAsync()` can load the requested year without moving the reader's map or changing its URL.

### Navigation retains exploration context

Deliberate entry, person, place and reading transitions create history entries. Back/Forward restores directory filters, result limits, scroll context and the selected profile. Search typing, playback and timeline scrubbing update the current history item. Shared links retain optional map layers, WWII mode, wartime focus and compact regional comparison settings. Shared settings take precedence for that visit while leaving saved defaults intact.

Delayed dialog-close events and stale regional requests are guarded so they cannot erase a newer selection. Malformed route and chapter indices are rejected rather than partially parsed.

### Search, controls and source access

Typing filters in place. Enter, the search button or Browse opens the result dialog. Composition events suppress premature submission; moving the field into the dialog retains its selection. Search results have a live count, phone-size input text remains 16px, and the dialog returns focus to the Browse control.

Small SVG control icons replace selected platform-dependent glyphs. Existing accessible control names remain. Entry source buttons expose the source count and publisher names above the narrative. The established light map, red accents and serif reading typography remain the design basis.

These changes have code and DOM checks. Native keyboard, assistive-technology, touch and rendered-layout acceptance remain separate checks below.

## New histories and images

The candidate adds four original English/Chinese entries and the 16-minute reading `course-expansion-hc1`:

| Entry | Focus |
| --- | --- |
| `london-cholera-water-evidence` | The 1854–1855 investigations, water-company comparison and later map editions. |
| `smallpox-eradication-1967-1980` | Vaccination, surveillance and separately dated eradication milestones. |
| `bangladesh-cyclone-preparedness-1970-1973` | The 1970 cyclone, 1972 programme founding and 1973 partnership. |
| `indian-ocean-tsunami-warning-2004-2011` | Disaster, system establishment, operation and continuing preparedness. |

The assembled corpus contains **2,091 entries, 278 biographies and 104 readings**. Its **569 image assets illustrate 1,046 unique entries (50.02%)**, meeting the `ceil(2091 / 2) = 1046` half-coverage target. The candidate adds 16 assets: two for the new public-health histories and 14 covering 15 previously unillustrated entries. Champlain’s authored map has a documented connection to both his biography and the separate mapping-history entry. Representative map points and the scope of each cited source are documented. The [historical research record](V19_PUBLIC_HEALTH_RESEARCH.md) explains date disagreements; the [image admission review](V19_IMAGE_REVIEW.md) records exact rights, retrieval limits, small derivatives and exclusions. The [coverage receipt](../dist/data/visual-coverage-v19.json) contains the count and target result.

Frozen V18 source records, course stop order, existing image metadata and regional associations are preserved. A V19 successor place-caption catalogue retains all 151 V18 items and adds five Chinese display translations for older entries linked by the new stories. The active presentation adds only those reviewed display fields; original English labels, coordinates, dates and historical content remain unchanged. The V19 builder verifies the frozen inputs, admits only these specific display additions, appends new material and emits separate outputs. The image target gate checks coverage before writing, so an unmet target cannot mutate the active release as a side effect of failure.

## What the Jiangshan review changed

The [pinned donor review](JIANGSHAN_REVIEW_2026_11_30.md) covers 259 commits since the prior comparison, with 379 changed paths from complete recursive trees. Useful mechanisms were adapted through original code: selective map loading, explicit return navigation and evidence attached to stable records. The review distinguishes current code from stale README descriptions and distinguishes source inventory counts from historical verification.

No new donor code, prose, translations, coordinates, geometry or media were copied. Existing rights exclusions remain. The new histories were researched from their cited institutions and collections.

## Verification record

The starting revision passed 614 tests. The final candidate passed **665 of 665 tests**, structural validation of all 2,091 entries and map-index freshness checks. The production `--require-target` image-coverage gate and `git diff --check` also passed. Archived correction tests compare their named frozen releases; separate full-record checks carry those preservation guarantees into V19 with only the five reviewed display translations permitted.

The historical loader's independent parity suite covers 754 boundary/checkpoint years, previous-snapshot outlines, regional supplements, retries, request deduplication, stale completion and passive inspection. This verifies selected-feature parity with the existing model; it does not independently reconstruct the historical borders.

Both `scripts/runtime-smoke.mjs` scenarios passed. They execute the actual application in jsdom using local fixture files only, covering startup request selection, search, profile/directory Back/Forward, shared settings, passive map inspection, the new Chinese reading and images, failed map transport, retry and late completion. They do not run a real browser or make layout, native IME, touch or screen-reader claims.

### Reproduce local checks

```sh
npm run build:content
npm run check
npm run check:visual-target
```

The ordinary application and Node test suite need no installed application dependencies. The optional DOM integration smoke uses a separately installed test dependency:

```sh
npm install --prefix /tmp/atlas-dom-check --no-save --package-lock=false --ignore-scripts jsdom@26.1.0
ATLAS_JSDOM_PATH=/tmp/atlas-dom-check/node_modules/jsdom/lib/api.js npm run check:runtime
ATLAS_JSDOM_PATH=/tmp/atlas-dom-check/node_modules/jsdom/lib/api.js npm run check:runtime -- --scenario=geometry-failure
```

After a geometry file or recorded selection function changes, run `npm run build:map-index`. The regular `npm run check` rejects a stale index.

### Remaining release gate

This session could inspect the existing production layout, but the browser's URL policy blocked the local candidate. No alternate browser or transport was used to bypass that restriction. Firebase deployment access is not connected in this session, so a permitted Firebase preview could not be published for visual acceptance.

Before release, use an authorized browser with the candidate on Firebase to verify desktop and phone layouts in both languages, native Chinese composition and Enter behavior, browser Back/Forward, keyboard focus, map failure/retry presentation, source links and new image captions. Publish only to the existing Firebase target after those checks pass. GitHub Actions remain paused through November 2026; candidate commits carry `[skip ci]` and no workflow configuration is changed.

The checked revision is saved on [`improve/atlas-jiangshan-refresh-20261130`](https://github.com/haitaowu12/world-history-atlas/compare/main...improve/atlas-jiangshan-refresh-20261130), with `main` unchanged. The GitHub connection rejected draft pull-request creation with `403 Resource not accessible by integration`, so no pull request has been opened. Pull-request write permission is needed to complete that review step; Firebase deployment access and native browser acceptance remain the separate publishing gate.
