# Contributing

Current development candidate: **0.25.0 / V19**. This standalone repository uses `main`; run commands from its root. The active narrative manifest is `dist/data/content-expansion-v19.json`. `npm run build:content` invokes `scripts/build-content-expansion-v19.mjs`; its new narrative inputs are `dist/data/expansion-public-health-v19.json` and `dist/data/story-readings-public-health-v19.json`. V18 and earlier expansion inputs are frozen checkpoints. The builder reads and verifies V18; it does not rerun older release builders. See [candidate status](docs/V19_RELEASE.md) for the distinction between tested source changes and the published site.

Reading presentation lives in `dist/reading-catalog.mjs`: bilingual title/summary overrides, recommended IDs and chapter boundaries anchored to existing record IDs. The browser consumes this after loading narrative records and map anchors. Edit this layer for catalogue or chapter improvements; no content rebuild is needed. Preserve original course IDs, stop order, dates, questions and map anchors. Chapters must partition the complete sequence without dropping or duplicating records. Shared URLs retain the original absolute `step`; optional `chapter` limits navigation to a chapter. Estimates allocate the existing course duration proportionally and are not measured reading times.

Contributions should improve either the learning experience or the evidence behind it. Keep changes focused and identify whether they alter a historical claim, date, location, translation or application behavior.

## Discuss a change or report a problem

Use [GitHub Issues](https://github.com/haitaowu12/world-history-atlas/issues) for historical corrections, bilingual feedback, usability problems or proposed readings. Include an entry link/title and supporting evidence for historical changes. For a software bug, include the steps, expected result, actual result and browser. Open pull requests against `main`. Retain source credits and read [ACKNOWLEDGEMENTS.md](ACKNOWLEDGEMENTS.md).

## Start with the evidence

Read [DATA_POLICY.md](docs/DATA_POLICY.md). Every historical record needs inspected sources that support its particular claims and date interpretation. Prefer specialist institutions, museums, archives, heritage authorities and universities. A source URL passing validation does not mean its contents support the entry.

Write original English and Chinese summaries. Keep the same uncertainty and scope in both languages. Avoid copying source descriptions or converting a heritage inscription date into a historical event date.

Treat source selection and coverage as editorial choices. A named civilization, state, people, archaeological phase and historic site are different subjects. Explain how the mapped place illustrates the broader history.

## Add or correct a historical entry

For a correction to a current V19 story, edit its authored input and run `npm run build:content`. For a new narrative batch, create an additive successor input and generator/manifest following the current V19 pattern; retain existing records and checkpoints. Correct frozen expansion claims through the existing evidence-review overlay rather than rewriting their source files. Do not rerun an old generator to make its frozen receipts match new bytes. Earlier base entries live in `dist/data/history.json`; the four independently reviewed donor-topic stories live in `dist/data/china-donor-stories.json`. Preserve IDs when correcting them so notebooks and links continue to resolve.

Each record contains:

| Field | Requirement |
| --- | --- |
| `id` | Unique lowercase ASCII letters/digits separated by hyphens |
| `title.en`, `title.zh` | Localized title describing the historical subject |
| `start`, `end` | Ordered integer civil years; negative is BCE; never zero |
| `region` | A token from `REGIONS` in `dist/core.mjs` |
| `theme` | A token from `THEMES` |
| `summary.en`, `summary.zh` | Original, source-supported explanation |
| `dateNote.en`, `dateNote.zh` | What the interval means and any material uncertainty |
| `location.lat`, `location.lon` | Representative geographic coordinates |
| `location.label` | Name of the actual represented place |
| `locationPrecision` | `representative` for narrative location markers |
| `kind` | Explicit `polity`, `event`, `place`, `idea`, `culture` or `person` |
| `sources` | Nonempty list of `title`, `publisher`, and credential-free HTTPS `url` |
| `keyFacts.en`, `keyFacts.zh` | Optional matching lists of concise, source-supported observations |
| `relatedIds` | Optional existing record IDs for related reading; no self-reference |

The supported date range is currently 13,000 BCE–2026 CE. Extending it requires updating the core time bounds, slider anchors and UI wording together. The end of an editorial interval must not imply the extinction of a living people or culture.

Avoid duplicate URLs within one entry. A source may support more than one entry if its actual contents support each claim.

In the change description, include:

1. The original claim, when correcting existing material.
2. The revised claim and exact supporting source passage/section.
3. Whether dates or coordinates are approximate.
4. The reason for the selected interval.
5. Any conflicting evidence or translation decision.

## People and milestones

Original biographies live in `dist/data/people.json`; expansion biographies live alongside their connected histories in the manifest-listed regional files. They use the shared historical-record fields, a personal name and `kind: "person"`. Their `start` and `end` describe the stated focus period, which need not be a complete lifespan. Each milestone has a supported civil year, bilingual title and description, and a representative location.

Expansion biographies require at least three supported milestones in chronological order and within the stated focus interval. Every milestone needs a location label explaining what the point represents. Do not add unsupported dates merely to satisfy this minimum; defer or narrow the profile instead.

Expansion entries require at least two valid related records, an existing workstream, a bilingual `reviewLimit`, and per-source `evidenceNote`, `evidenceNoteZh`, `checkedAt` and truthful `retrieval` disclosure. Use the current addition as the schema reference: V19 uses `release: 13` and `edition: "v19"`. Earlier editions retain their own metadata; do not relabel them.

Explain approximate dates and locations. A sequence of milestone places does not establish a documented travel path. Preserve profile IDs when adding milestones so notebooks and linked teaching materials keep working.

## Routes and networks

Edit `dist/data/routes.json`. Distinguish a documented `journey` from a `network` whose nodes and branches can span a broad period. Include source-specific explanations, a date note, a geometry caveat, representative stop locations and explicit `legs` with `from`/`to` references and evidence notes.

Every leg must connect existing stops and have a basis in the cited evidence. Do not turn the stop array into a fictional linear itinerary. Leave a stop's year as `null` when no single date is claimed. Displayed connections are schematic, not surveyed roads or sea tracks. Network nodes need not have been equally active at once.

Validate `personIds` and `relatedIds` against the combined history and people collection. Be explicit about coercion, displacement and resistance when those processes explain a connection.

## Guided readings and study guides

Guided reading definitions are in `dist/journeys.mjs`; the validator imports them directly. Base study guides are in `dist/data/courses.json`. The current additive story reading is in `dist/data/story-readings-public-health-v19.json` and is included by the content generator. It uses `recordIds`, `routeIds`, bilingual questions, an activity and an evidence policy. When a reading needs a particular episode year, use an evidenced `mapYears` value within that record’s interval.

All referenced records and routes must exist. The `world-1200` reading holds the exact year at 1200 CE, so every stop must include 1200 and the sequence must support its stated regional coverage. Check both the description and source evidence when changing a sequence.

Readings are editorial sequences. They are not physical journeys or evidence of direct historical contact. Course questions and activities should help interpret the linked records; they must not quietly introduce unsupported factual assertions.

## Historical map layers

Read [MAP_METHODOLOGY.md](docs/MAP_METHODOLOGY.md) before changing historical geometry. Narrative sources do not validate nearby territorial polygons.

Preserve source-specific files and notices. A new feature needs a supported snapshot date, an immutable geometry source, appropriate attribution, a clear geographic meaning and a documented review scope. When updating `dist/data/map-snapshots.json`, keep layer hashes, counts and feature membership consistent with the actual data. Record transformations and exclusions.

Never fill a gap with a capital-centered circle, a modern border or an unsupported sketch. Do not interpolate sovereignty. Outside its source year, a shape requires `contextValidity` with inclusive civil `start`/`end`, a bilingual scope note, evidence URLs, and an explicit `backwardReviewed` decision. A dynasty lifespan alone is insufficient; the depicted phase and geography must be defensible over the interval. Preserve `sourceYear` and stop extinct or renamed entities at the reviewed transition. `historicalContextFeatures`, `contemporaryFeaturesAt` and `mapCoverage` implement this contract; keep their transition and all-year coverage regressions.

Use `kind: "culture"` for cultural ranges whose political borders are unknown, and explain that distinction. Keep large GeoJSON collections in manifest-listed chunks of at most 450 KB, preserving source licenses and checksums. Contemporary manifest layers distinguish countries from dispute overlays. Check spherical winding, antimeridian behavior, holes and degenerate geometry, as well as whether the named polity and depicted area belong in that year.

The lazy transport index is `dist/data/historical-layer-index.json`. After changing a source file or a recorded temporal selector, run `npm run build:map-index`; `npm run check` rejects a stale index. Retain eager/lazy selection parity, source order and exact snapshot counts. Loading failures must remain distinguishable from historical coverage gaps, and a newly selected unloaded year must not keep the previous year's polygons.

## Modern regional geography

The current worldwide regional layer follows [worldwide geographic method](docs/WORLD_REGIONAL_REFERENCE.md); the former US/Canada-only layer remains a historical V12 checkpoint. Its modern outlines remain separate from historical snapshot membership. Keep the source pin/hash and public-domain notice. Edit named-place associations only with inspected geographic evidence; preserve original point meanings, bilingual notes and stable area/record IDs. Regenerate the geographic history index through `npm run build:content`. The geometry builder accepts only the pinned source asset; narrative edits do not require rebuilding geometry.

## Run and verify

No package installation or application compilation is required. After editing current narrative or visual inputs, run `npm run build:content` before validation; the generator preserves the V18 baseline and earlier expansion inputs. Presentation-only changes do not require regeneration.

```sh
npm run serve
npm test
npm run validate
npm run check
```

The first command serves the app at http://127.0.0.1:8080. Run checks in another terminal.

For UI changes, inspect the affected behavior in a browser at desktop and narrow widths. Follow the relevant path: selected year, map snapshot, filters, detail panel, comparison, person milestone, route stop, reading step, challenge, notebook or shared link. Check keyboard focus and any error state the change affects. Report what was actually exercised; do not infer browser behavior from pure function tests.

For content changes, manually review source fit. Automated checks verify structure and temporal consistency, not historical truth. Avoid broad test expansion unrelated to the changed risk.

The optional [DOM integration smoke](scripts/runtime-smoke.mjs) executes the real app with local fixture fetches and simulated dialog/layout APIs. Setup is in [the V19 verification record](docs/V19_RELEASE.md). It checks navigation, lazy requests and failure recovery; it does not replace a browser check. For asynchronous UI changes, exercise a later user choice before the first response resolves. For history scheduling, account for the native event-dispatch checkpoint between capture and bubble handlers; a programmatic `.click()` alone does not reproduce it.

The timing contract follows [DOM listener invocation](https://dom.spec.whatwg.org/#concept-event-listener-inner-invoke), [Web IDL callback cleanup](https://webidl.spec.whatwg.org/#call-a-user-objects-operation), and [HTML script cleanup](https://html.spec.whatwg.org/multipage/webappapis.html#clean-up-after-running-script). The last step performs a microtask checkpoint when the execution stack becomes empty; the history helper therefore commits its captured transition in the next task.

The Firebase workflow also runs `scripts/browser-acceptance.mjs` against Chrome before deployment. Its browser client is installed only in the CI runner’s temporary directory. The gate exercises the new images, source credits, portrait filter, bilingual details, reading stops, shared links, notebook preservation and missing-image/catalogue states. Screenshots, a trace and the result JSON are retained as the `browser-evidence` artifact. A local run can use `ATLAS_PLAYWRIGHT_PATH` and `ATLAS_CHROME_EXECUTABLE` to point to an existing Playwright client and Chrome installation.

## Historical images and portraits

Add images to `dist/assets/history-media/` and register them in a current-release `visual-assets-*.json` input, following the inputs read by the V19 builder. Run `npm run build:visuals` to produce the aggregate catalogue and coverage receipt; do not rewrite frozen catalogues or register a new image only in the older base file. Every file needs a stable linked record, source identity, creator/date/institution, English and Chinese alt text, caption, interpretation and transformation notes, inspected source/rights URLs, a truthful inspection date, dimensions, byte count and SHA-256. Keep each image below 750 KB; prefer the source institution’s published rendition over an unnecessary full-resolution download.

Check the actual image, source record and reuse terms. Label historical photographs, ancient royal images and later depictions separately; a later portrait does not establish a person’s appearance. Distinguish a manuscript’s writing date from the events or poems it recalls. Preserve aspect ratio and show the image-specific credit and rights beside the image. Update `dist/assets/history-media/NOTICE.md` when adding or replacing an asset. Do not download rights-reserved material merely because a narrative links to its catalogue page. A failed image must leave the narrative, caption and source link usable.

A catalogue's CC0 metadata statement does not license the photograph or object image. Check the image-specific reuse statement and third-party credit. Record whether bytes came from the source institution or an identified derivative, and preserve the provider's date uncertainty. Compute coverage from unique existing entry IDs with a supported image connection. `npm run check:visual-target` requires at least `ceil(total / 2)` illustrated entries and must fail before writing outputs when that threshold is unmet.

## Assets and dependencies

Runtime scripts and map geometry are local. Preserve that property. Do not add a CDN, tile service, font service or analytics dependency without a concrete reason and an explicit product decision.

When replacing a vendored reference asset or D3, review its source/license, pin the version or commit, preserve notices, and update `dist/assets/PROVENANCE.json`. Historical geometry uses the separate source records and hashes in `dist/data/map-snapshots.json`. Contemporary geography uses `dist/data/contemporary-world.json`; preserve its distinct review year, geometry vintage, country/territory categories, dispute qualifiers and excluded outdated control outlines. Run the checksum validator after a replacement. Do not merely change a checksum to silence an unexplained difference.

The old [history-geodata-review.md](docs/history-geodata-review.md) is retained as a v1 decision record. Current historical geometry follows [MAP_METHODOLOGY.md](docs/MAP_METHODOLOGY.md) and the source-specific requirements in [DATA_POLICY.md](docs/DATA_POLICY.md).

## Licensing

Submit original code under this project's MIT license and original narrative contributions under the CC BY 4.0 terms in [CONTENT_LICENSE.md](docs/CONTENT_LICENSE.md). Identify any third-party material and preserve its separate license. Linking to a source does not relicense its text, images or data.

## Publish the GitHub Pages mirror

After committing application changes, run `npm run publish:pages` from the repository root. This runs the checks and publishes the committed `dist/` snapshot to `gh-pages`, keeping its history and verifying the pushed commit. It does not deploy the GPT Site. Use [the dual-host publishing guide](docs/GITHUB_PAGES.md) to keep the two public copies aligned.
