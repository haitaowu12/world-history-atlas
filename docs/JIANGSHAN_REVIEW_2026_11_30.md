# Jiangshan update review — 30 November 2026

## Pinned comparison

The World Atlas starting revision is `606251f146c02ca123968795b5d739b98c86652d`.
The last donor review, [V17](JIANGSHAN_REVIEW_V17.md), stopped at
`cfdd892b3f69d0d1abce975ea887fc4a1ec1dab0`. The current review pins
**DeanChensj/jiangshan-map** at
[`15d9a0c6b65a4791e28ebe9985388b690b643745`](https://github.com/DeanChensj/jiangshan-map/tree/15d9a0c6b65a4791e28ebe9985388b690b643745).

The [comparison](https://github.com/DeanChensj/jiangshan-map/compare/cfdd892b3f69d0d1abce975ea887fc4a1ec1dab0...15d9a0c6b65a4791e28ebe9985388b690b643745)
is **259 commits ahead**. Comparing the complete recursive trees finds **379
changed file paths: 105 added, 238 modified and 36 removed**. This avoids the
compare endpoint's 300-file response limit. The accompanying JSON retains the
path inventory and latest 30 commit subjects. Inspection covered those
inventories, releases 1.3–1.5, selected current implementation, source registry,
license/provenance documents and the final regression fix; it does not claim
independent verification of every changed polygon or historical proposition.

Current source inventories differ from the November 27 v1.5 release: there are
**224 snapshot IDs** plus a neighbors record, **608 keyed referenced records**
and **1,042 unsourced legacy exemptions**. These are structural counts, not a
historical accuracy score. The release's 221 snapshots and 479 cited records
must not be presented as today's head counts.

## Selected mechanisms

| Donor evidence | Useful mechanism | World Atlas application |
|---|---|---|
| [v1.5](https://github.com/DeanChensj/jiangshan-map/releases/tag/v1.5.0), per-era geometry and lazy details | Pay for the map the reader opens; retry failed optional data | Independently written `historical-layer-loader.mjs` and generated index select the existing Atlas files, preserving their source windows and order. No donor code or polygons copied. |
| [#623](https://github.com/DeanChensj/jiangshan-map/commit/d56051043fa2619087bf88c588d093ab240f737c) and [#633](https://github.com/DeanChensj/jiangshan-map/commit/15d9a0c6b65a4791e28ebe9985388b690b643745) | Event → person → return needs explicit origin and restored view | Navigation state and history transactions preserve the shared year, path, filters and map settings. The full-app DOM smoke checks People and Places return paths, directory queries and shared settings. |
| Mobile search and compact event dock in v1.5 | Keep search usable while the reader enters a query | Search stays in place while typing, defers filtering until IME composition ends, opens results only on explicit Enter or button activation, and uses a 16px input on mobile. This does not claim a new visual-viewport implementation or verified native keyboard behavior. |
| Multi-person timelines and event storylines | Discover relationships across existing entries | Add original, cited readings and reciprocal discovery links; shared time/place does not establish an actual meeting or causation. |
| [Source registry](https://github.com/DeanChensj/jiangshan-map/blob/15d9a0c6b65a4791e28ebe9985388b690b643745/data/sources/README.md) | Permanent IDs; new records need evidence; legacy debt stays visible | Preserve existing IDs, notes, readings and inherited provenance. New summaries identify supporting sources and limitations. |

The donor's source checker verifies chapter/title/date occurrences, not that a
passage proves a claim. Its palette threshold is a map-color separation check,
not a text-accessibility certificate. Source/date selection remains the
existing Atlas model's responsibility.

Two documentation discrepancies reinforce the need to inspect behavior:
current donor README still describes trim handles although November 30 commits
remove them, and says ten quiz rounds although `atlas_quiz.js` uses `[2,2,1]`
tiers, five rounds and 100 points. Neither stale description is imported.

## Map transport implementation and evidence

`scripts/build-historical-layer-index.mjs` derives eligible intervals from each
existing feature's source year and reviewed context, including the Ghana
chronology correction. It records source-file hashes, manifest order, stable
feature IDs, exact checkpoint counts and source URLs. It does not extend dates,
alter geometry or assume a state's lifespan permits a boundary to be reused.

The default **1200 CE** view requires **5 of 31** historical files: **1,491,194
raw bytes**, compared with **7,361,243** for all 31. The index adds **50,932
bytes**: about **79.1% fewer raw bytes** for this historical-layer portion of
startup. This is an on-disk/request-payload comparison, not a measured network
or rendering-time improvement; CShapes, other application data and media are
outside that denominator.

`node --test tests/historical-layer-loader.test.mjs` passes **10 tests**. These
check eager/lazy feature and source-date parity at **754 boundary/checkpoint
years**, previous-snapshot outlines, Chola/Ghana corrections, CShapes regional
supplements, contemporary fallbacks, deterministic source order, duplicate
requests, stale completion, passive API reads, failure/retry and wrong-shard rejection. Successful
loads remain cached; failures remain retryable. Source counts and checkpoint
counts can be read before their polygons load.

The application loads the selected year's files after resolving shared reading
and layer state. An incomplete request removes the previous year's polygon
joins and shows a bilingual loading or failure message outside the evidence
drawer. Retry retains successful files; failures do not cause a render/retry
loop. Base fills and previous-snapshot outlines have separate readiness checks.
Every completion adopts cached files in manifest order and clears coverage and
contemporary-fallback caches; a late response cannot move the selected year.

`atlasAPI.inspect({year,place})` remains synchronous. An unopened year returns
`geometryReady:false`, `mapCoverage:'not-loaded'` (or `'unavailable'` after a
failure), null feature counts and no asserted outline years. The new
`await atlasAPI.inspectAsync({year,place})` loads the required historical files
without changing the UI year, selected entry, layers or URL. This extension
does not expand the independent China or Americas data loaders.

Both scenarios of `scripts/runtime-smoke.mjs` pass against the actual app with
local fixtures in jsdom. They check the five startup requests, People and
Places navigation, shared map settings, passive inspection with new geometry
IO, failed startup with a usable app, retry without refetching cached files,
removal of stale polygons, and delayed 200 CE data completing after a return
to 1200 CE. These are DOM and application-state checks, not visual layout,
native IME, touch or assistive-technology verification. Browser review was
blocked by the environment's local-URL policy and was not bypassed.

Run `node scripts/build-historical-layer-index.mjs` after changing source files
or the recorded temporal selectors, then run the tests. The `--check` mode
verifies that the committed transport index still matches those inputs.

## Rights and historical exclusions

The donor's [current README](https://github.com/DeanChensj/jiangshan-map/blob/15d9a0c6b65a4791e28ebe9985388b690b643745/README.md)
and [polygon provenance note](https://github.com/DeanChensj/jiangshan-map/blob/15d9a0c6b65a4791e28ebe9985388b690b643745/data/atlas/README.md)
continue to exclude CHGIS/Hartwell prefectures from GPL, state academic,
noncommercial and no-redistribution terms, and acknowledge missing early and
individual-feature provenance. Previously removed restricted polygons stay
removed. The update imports no donor scripts, translations, screenshots,
audio or geometry. Existing imported material keeps its own notices; original
code and independently written summaries keep the Atlas's existing licenses.

Credit to **DeanChensj and the Jiangshan Map contributors** for the research
leads and interaction methods. No donor scripts or GitHub Actions were run for
this review.
