# Who fed the city?

**World History Atlas · 12 December 2026 · Development review**

For the subsequent map changes, see [territory colours, coverage and phone layouts](MAP_CONTINUITY_2026_12_12.md).

A family opens the map at 1200 CE. In the [starting version](https://github.com/haitaowu12/world-history-atlas/tree/5654bf391fc576d70aea123888627ca3a4cf2bd9), all five suggestions cover states. There are 44 other entries on the map that year. This version starts with a question about getting food into a city. A scroll and a landscape give the reader two different kinds of evidence to investigate.

![The revised opening view with Song markets and Cahokia pinned on the map](images/atlas-pairs.png)

[Previous desktop view](images/atlas-v19-before.png) · [Previous phone view](images/atlas-v19-phone.png) · [Revised phone view](images/atlas-phone.png)

## Try it in three minutes

Run `npm run serve` from the review branch. The links below use that local server.

1. Open [1200 CE](http://127.0.0.1:8080/#year=1200&lang=en). Move between the two illustrated stories by keyboard or pointer. Follow their letters on the map. The scroll depicts earlier Kaifeng. The map marks Hangzhou. Open the story for the image credit and date.
2. Choose **Compare stories**. The two entries overlap for 320 civil years. Move the slider to its start with Home and choose **Show year on map**. At 800 CE only Cahokia has a pin. Reopen the timeline or reload the map and check the year.
3. Remove one story. Search across all dates for **查塔姆** and select Mary Ann Shadd. The chart can now show a gap. A year between both periods has no story pin. An entry's timespan can be wider than the episode being discussed.
4. Open [9000 BCE in Chinese](http://127.0.0.1:8080/#year=-9000&lang=zh). Follow seven sites and ask what evidence distinguishes a gathering place from a settlement. The dates are points inside the entries' coverage windows.
5. In **Challenge**, choose **Which came first?** Compare events, then check the image dates and source links. Two events can be close together even when their illustrations are centuries apart.

![A linear comparison with a striped interval for shared years and a selected year on both bars](images/atlas-overlap.png)

## What changed and why

| Area | Finding in V19 | Change and remaining tradeoff |
| --- | --- | --- |
| Orientation | The regional chart took up much of the desktop map viewport. Names and clusters competed for space. At 390 px a modern geography notice covered the map date note. | The map and story share the first screen. Labels yield to pins. The regional timeline remains one jump away below the map. A phone still needs scrolling to read both captions. |
| Interaction | The first comparison selection gave little guidance on how to find a second. | Search and replace either story inside the comparison. More results appear in groups of twelve. Sharing a map preserves the year and the two selected entries. |
| Time and motion | The main control spaces eras unevenly. It cannot convey duration by distance. A running map move could outlast a change to reduced motion. | The comparison has a separate linear scale with inclusive endpoints and no year zero. Stripes and text carry the overlap, even without colour or motion. New pins and bars animate briefly. Changing motion preference interrupts map movement and stops playback. |
| Interpretation | A map pin, an object's production date and the period of a story answer different questions. A dense group of entries can hide other subjects. | Fourteen questions introduce 28 illustrated entries across nine regions. The next suggestions mix subjects and places. Open the individual story to inspect sources. A representative point can differ from where a person was in a particular year. |
| Source quality | The atlas has 2,091 entries. East Asia accounts for 1,216. Of 975 Jiangshan events, 870 had a summary identical to the title in both languages. | Three corrected entries bring that last figure to 867. Comparisons disclose pending review and omit duplicate summaries. The new reading brings the reader to 105 paths. The frozen V19 catalogue remains at 104. |

| Two readings on a phone | Shared years | Dates after an answer |
| --- | --- | --- |
| ![Question, captions and image caveat](images/atlas-phone-reading.png) | ![Chinese comparison and year control](images/atlas-phone-compare.png) | ![Challenge feedback with image and event dates](images/atlas-phone-quiz.png) |

## Editorial decisions

- [Comparisons and evidence](WORLD_PAIRS.md) explains the question behind each pair and links to the supporting material. A shared period alone establishes no contact or influence.
- [Jiangshan review](JIANGSHAN_REVIEW_2026_12_12.md) covers the 144 commits since the prior review. The new reader adopts comparison, geographic focus and chronology practice. Six passages support three corrections. Goose Lake locations still conflict. Donor code, maps, images and workflows stay outside this change.
- [Collection audit](WORLD_CONTENT_AUDIT.md) measures coverage across all nine regions. The earlier development branch has 20 candidate entries and 52 images. Five dating issues and individual image checks need resolution before importing that batch. This review adds 28 searchable Chinese place captions and reuses the existing image collection.

## Verification results

Local runs passed on 12 December 2026. The five browser groups for the new features also passed after the final phone typography adjustment.

- `npm run check` runs structural validation, the historical layer index check and 684 tests.
- Both [runtime scenarios](V19_RELEASE.md) run the application against local files, including map transport failure, retry and stale responses.
- The [browser suite](../scripts/browser-acceptance.mjs) and [comparison scenarios](../scripts/browser-perspective.mjs) cover 19 groups. These include all 569 local image decodes, all 14 comparison anchors, bilingual search, Back and Forward, five challenge rounds, keyboard navigation, reduced motion and recovery from unavailable content. The screenshots here come from local Chromium 143. Desktop and phone captures show different viewport heights.
- No user study, native Safari, physical touch, screen reader or native Chinese keyboard session was performed. The coverage audit counts records. Its source review is selective. This branch makes no change to the deployed site.

Screenshots contain existing Atlas material. See [credits](../ACKNOWLEDGEMENTS.md) and [image notices](../dist/assets/history-media/NOTICE.md).
