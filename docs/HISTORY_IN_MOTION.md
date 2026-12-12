# History in motion · 图说历史

12 December 2026 · Development collection · [Animation sampler](images/history-in-motion.mp4)

At Jiahu, seven finger holes and a smaller opening survive on a bone flute. Try two notes. Could you work out the tune from the pitches alone?

Open **Readings → History in motion** or **主题阅读 → 图说历史**. A second entrance sits below the opening comparison. Choose an illustration, follow its three steps, then open the story on the map. Each story has its own sources. Open **Sources** in the illustration to see the evidence for the drawing itself.

![An illuminated section through a qanat, its source notes and the gallery](images/history-in-motion.jpg)

## Six ways in

| Reading | Stops | Something to try |
| --- | ---: | --- |
| [What survives underfoot?](FIELD_ORIGINS.md) | 7 | Compare charred plant tissue at Shubayqa with the tracks beneath a beach on Calvert Island. What material supplied the date in each case? |
| [How old is a discovery?](FIELD_ARCHAEOLOGY.md) | 8 | Compare Altamira at the start of the map with the 2026 debate over deposits at Monte Verde II. The two dates play different roles. |
| [Who could cross a border?](FIELD_TRAVELLERS.md) | 6 | Follow Zubayda’s waterworks, Benjamin’s itinerary and Bar Sauma’s mission. Where does first-hand observation give way to a report? |
| [Who gets to tell the story?](FIELD_VOICES.md) | 6 | Compare the words and portraits that survive from the lives of Mai, Olaudah Equiano, Munshi Abdullah, Luiz Gama, Te Whiti and Cornelia Sorabji. |
| [Who shares the water?](FIELD_WATER.md) | 5 | Trace the slope of a qanat, a channel at Budj Bim and a division of water in Bali. Then compare two people associated with urban water supplies. |
| [Knowledge you can hold](../dist/field-illustrations.mjs) | 4 | Hear intervals, reverse a printed design, read decimal knots and see how a model could teach a navigator to recognise changes in swell. |

## How to read the illustrations

The diagrams use original vector drawings. **Play** moves through a scene in three nine-second steps. Select a step to hold it. With reduced motion enabled, the player advances by hand. Playback stops when the tab is hidden, the reader opens sources, or the illustration closes. Copy the address to share the current step. Back restores the previous view.

- **Calvert Island.** [McLaren and colleagues, Table 1](https://doi.org/10.1371/journal.pone.0193522.t001) lists 29 impressions. Only 18 have both length and maximum width. The chart plots those 18 observations, with a 2 where a pair coincides. The three size groups suggest a minimum number of walkers. They do not identify individuals.
- **Jiahu.** [Zhang and colleagues, p. 367](https://doi.org/10.1038/43865) compare pitches on M282:20. The buttons synthesize modern reference notes on demand. The ancient performance and the sound of the original instrument remain unknown. The museum photograph has a separate identification limit.
- **Inka cords.** Try 243, 201 and 329. An empty tens row keeps the units in position. The examples follow a [published decimal convention](https://qhapaqnan.cultura.pe/sites/default/files/mi/archivo/QuipuYTocapu.pdf#page=57). They were made for this lesson.
- **Dunhuang.** Watch the sun change sides. An invented mountain design shows how [block printing](https://ich.unesco.org/en/RL/china-engraved-block-printing-technique-00229) works. The [Diamond Sutra](https://idp.bl.uk/discover/learning/dunhuang/collection-items/) supplies the historical example. Dunhuang marks the findspot.
- **Watson Brake.** Compare the heights of two mounds against the evidence for episodes of construction. Only the labelled heights share a scale. Layer shapes illustrate a hypothesis.
- **Marshall Islands.** A conceptual swell model and a teaching chart connect an observation on the water to a lesson on land. The map year follows the date of the teaching objects. The sketch carries no route or navigational instructions.
- **Iran, Budj Bim and Bali.** The [water diagrams](FIELD_WATER.md) distinguish construction, use and coordination. Slopes and stream speeds are schematic.

![The 18 complete footprint measurements with a Chinese explanation on a phone viewport](images/history-in-motion-phone.png)

## Scope and evidence

The reader combines the reproducible V19 data with 27 more entries, 60 dated biographical episodes and 36 guided stops. Seven archaeology stories were written for this collection. Twenty identities were recovered from [a previous development proposal](https://github.com/haitaowu12/world-history-atlas/tree/cfd145acc95e8af5b74aceb37aeaeb2d173c24f1), reviewed and rewritten. The V18 tags on those identities refer to the proposal. The new V20 tags refer to work in development. Neither changes a released manifest.

The 76 story source entries record the scope of review. They include 54 opened pages, 16 text extracts, five abstracts and one indexed historical marker transcription. Sixteen further source entries accompany the drawings. These counts include repeated citations. For example, the Jiahu report informs both the object story and the pitch comparison.

| Reader measure | Before | With this collection |
| --- | ---: | ---: |
| Historical records, including biographies | 2,091 | 2,118 |
| Biographies | 278 | 290 |
| Guided readings | 105 | 111 |
| Credited image files | 569 | 612 |
| Distinct records with images | 1,046 | 1,087 |
| Years with only one region represented, 13,000–3,001 BCE | 5,398 | 1,807 |

The last row counts distinct regions of active stories for each of 10,000 selectable years. Broad archaeological intervals can cover many years. This measures the reader’s opportunities for comparison. It cannot measure human presence, population or the reliability of borders.

The [image review](FIELD_IMAGES.md) identifies each of the 43 additions and the nine candidates held back. Original credits, reuse terms and transformations travel with each [image record](../dist/data/field-images.json). The 43 files total 11,295,125 bytes. The browser loads photographs as needed.

## Reproduce the checks

Use Node 22 or later. Run `npm run check` for the release checks and [reader tests](../tests/field-edition.test.mjs). For the real browser tests, provide Playwright Core and Chrome as described in [browser acceptance](../scripts/browser-acceptance.mjs). Run `npm run check:field` and `node scripts/browser-acceptance.mjs`. These use a local Python server. No public site is needed.

For a quick demonstration run `npm run serve` and append one of these fragments to the local address.

- `#year=-11000&lang=zh&illustration=calvert-island-footprints&frame=2`
- `#year=-6400&lang=en&illustration=jiahu-crane-flutes&frame=1`
- `#year=1500&lang=en&illustration=inka-quipu-recordkeeping&frame=1`
- `#year=2026&lang=en&entry=monte-verde-peat-camp`

The [short film](images/history-in-motion.mp4) uses selected steps at a faster pace, with captions and no sound. In the atlas, audio only starts when a reader presses a note.
