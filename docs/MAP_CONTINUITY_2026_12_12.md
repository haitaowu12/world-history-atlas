# Following a place through time

**World History Atlas · Map review · 12 December 2026**

Try **1917 → 1918** in History with Pins off. A change in Europe used to recolour countries far from the changed border. With the revised map, a continuing unit keeps its colour. Now try **2019 → 2020**. Greenland stays visible as the main source changes. Switch to **2022 map** and set the story year to **1200**. The modern map stays fixed, and choosing a place brings up stories and sources without changing the year.

![2019 history with story pins off, geographic names and the separate date of island references](images/atlas-2019.png)

## What changed

| What readers saw | Cause | Change |
| --- | --- | --- |
| The same land changed colour when its neighbours changed | Each visible set received an independent palette | One palette covers all supported years and reconciles names across sources. The same palette drives borders, keys and evidence lists. |
| A missing file could clear unrelated parts of the world | The renderer waited for every file even in years already covered by the year-end data | Keep the eligible parts visible during a partial load. Mark the gap, retry the missing file and discard late results for the wrong year. No extra historical files are required from 1902 through 2019 in the usual view. |
| The reference map could go blank during 2020–2026 | Both country layers could be suppressed at the same time | A fixed reference layer now draws all 242 source areas and labels its 2022 vintage. |
| The country name and the story competed for space | Dense pins, estimated label widths and a buried view switch | Pins can be hidden. Names use measured widths and avoid occupied space. The year, boundary source and layers share the top bar. The legend explains pale land. |
| A long sequence of dates built up unused content | Each date rebuilt up to 80 cards in a closed results dialog and rewrote unchanged paths | Render the list when opened. Reuse projected outlines while geometry and projection are unchanged. |

The navy map controls, warm paper, blue ocean and red timeline follow the existing reader. Red remains the accent for time and stories. The dark blue segment identifies the boundary source. On compact phones the 2022 label stays on one line, the date scale drops intermediate ticks, and Pins remains available under Layers where a separate button would crowd the year.

## How much geography was added

| Coverage | Added outlines | Evidence and limits |
| --- | ---: | --- |
| 500 BCE–928 CE | 25 | [Early regions](EARLY_FILLS.md), including the Americas. At 300 CE the count rises from 5 to 10. |
| 1000–1500 | 54 | [Medieval regions](MEDIEVAL_FILLS.md). At 1200 CE the count rises from 17 to 28. |
| 1501–1885 | 38 | [Later regions](LATER_FILLS.md). At 1600 the count rises from 19 to 26. |
| 2011–2019 | 44 island references | [Selection](../dist/island-context.mjs) and [overlap tests](../tests/island-context.test.mjs). The atlas reuses 2022 source outlines within their reviewed date windows and identifies them separately. |

The first three rows total **117 dated drawings across 41 distinct regional identities**. A region can have several drawings. A dated drawing can be used for several years within a stated interval. Some represent cultural regions, trade networks or centres of settlement. Counts of shapes cannot be read as counts of independent countries or as a measure of land area covered.

![1200 CE with 28 dated map units and the two story pins](images/atlas-1200.png)

**Remaining gaps have meaning.** Pale land has no eligible outline in this view. It says nothing about whether people lived there. Examples include the [Ming gap at 1600](CHINA_MAP_GAPS_2026_10_28.md) and interruptions in the Polish–Lithuanian and Haitian series. At 8000 BCE the map tells readers that no historical outlines are available and directs them to the fixed reference. Drawing present-day borders automatically in every such gap would imply a date the source cannot support.

The 2022 view supplies orientation. The 2019 and 2020 layers use different geography and coverage conventions. Colours help track a display group across a source change. Matching colours alone cannot settle political succession or sovereignty. Distant areas can reuse colours. The previous explicit shared-shade rules and claim hatching remain in place.

<img src="images/atlas-reference-phone.png" alt="Chinese phone view with 2026 stories and a fixed 2022 map of 242 areas" width="330">

## Verification

- **Colour comparison.** Run the old and new palette functions on identical compositions, including the new data. The [comparison script](../scripts/audit-map-continuity.mjs) checks 43 adjacent-year transitions in 12 windows. Among 7,432 repeated feature IDs, the earlier code changed colour 502 times and the new code changed colour zero times.
- **All supported dates.** [Palette generation](../scripts/build-map-palette.mjs) visits 15,026 civil years, skips year zero and processes 5,116 nonempty compositions including source combinations while files load. It assigns nine colours to 477 display identities across 1,905 geometries. Each of 1,377 modelled neighbour pairs has different colours. The [proximity calculation](MAP_COLOR_NEIGHBORS.md) is approximate. Distinct hex values alone cannot establish accessibility for every colour-vision profile.
- **Browser.** Chromium 143 checked 140 adjacent transitions from 1886 to 2026 in overlapping 20-year sweeps. All 23,131 comparisons of continuing non-division keys retained their computed fill. The browser also checked the reference layer, year retention, keyboard entry, label collisions in the reference view and controls in English and Chinese at 11 widths from 320 to 1440 px. The separate application suite passed 19 groups. No native iOS or physical device was used.
- **Runtime and data.** 706 automated tests passed. Both DOM simulations passed, including failure and retry for a historical file. The three builders reproduced their GeoJSON byte for byte against [the pinned Historical Basemaps checkout](../dist/data/territories-supplements.LICENSE.md). The default 1200 view requests six historical files totalling 1,753,224 uncompressed bytes.
- **Continuous navigation.** Some early single-tab stress attempts were killed by the host. A later run completed all 141 year submissions without forced garbage collection. After deferring closed story cards, another full run completed. The largest sampled Chromium process was about 800 MiB before deferral and 682 MiB after it, sampled every five years. These are two local observations. Browser memory and collection timing vary, and low-memory phones still need device testing.

## Reproduce

From the repository root with Node.js 22+ and Python 3, run the following commands. The browser commands use Playwright Core and Chrome. The scripts also accept ATLAS_PLAYWRIGHT_PATH and ATLAS_CHROME_EXECUTABLE. The DOM simulation accepts ATLAS_JSDOM_PATH for jsdom 26.

```sh
npm run check
node scripts/runtime-smoke.mjs
node scripts/runtime-smoke.mjs --scenario=geometry-failure
npm run check:cartography
node scripts/browser-acceptance.mjs
git show 21eba0b14bfd56143f2018c647670f617be5ccdc:dist/map-palette.mjs > /tmp/atlas-palette-before.mjs
node scripts/audit-map-continuity.mjs /tmp/atlas-palette-before.mjs
```

After changing a geometry file or date rule, rebuild the transport index with `npm run build:map-index`, then regenerate the cross-year palette with `npm run build:palette`. The main check rejects stale generated outputs. The original 31 historical files and released snapshot manifest remain intact.
