# Medieval map additions · 12 December 2026

At 1200 CE the [supplement](../dist/data/medieval-fills.geojson) contributes eleven outlines, including communities in Yucatán and the Caribbean, a kingdom on the middle Nile, and Đại Việt around Thăng Long. At 1300 there are also eleven, including the Golden Horde in the steppe. The layer contains 54 individual references for 14 identities. Counting one active identity in one year as one observation gives 3,996 observations between 1000 and 1500 inclusive.

## Reading the layer

The date attached to a shape is the year represented by the source drawing. The following intervals govern where the reader may see that drawing as regional context. Source changes are explicit. No shape is drawn before its own source year. The end of a display window does not establish that a political or cultural community ceased to exist.

| Reference | Display years | Editorial scope and evidence |
| --- | --- | --- |
| Hungary | 1100–1500 | The [National Atlas of Hungary](https://nemzetiatlasz.hu/MNA/National-Atlas-of-Hungary_Vol1_Ch7.pdf) describes the medieval kingdom. The outlines simplify crown relationships and wartime changes. The 1500 alias “Imperial Hungary” is retained only as source metadata. |
| Scotland | 1000–1295, 1400–1500 | The [Met](https://www.metmuseum.org/toah/ht/07/euwb.html) and [National Records of Scotland](https://nrscotland.gov.uk/learning-and-events/research-guides/scottish-parliament-records/?section=history) document the kings and estates. Early shapes show part of the mainland. Omit the contested period, including the [wars through 1357](https://blog.historicenvironment.scot/2019/04/declaration-angus-avignon/), and resume with the next accepted 1400 drawing. |
| Denmark and Norway | 1100–1379 | The [Scandinavian timeline](https://www.metmuseum.org/toah/ht/07/eue.html) supports the broad period before union. Show selected Scandinavian lands. Exclude separate Estonian and high Arctic components. |
| Icelandic Commonwealth | 1000–1261 | [Alþingi](https://www.althingi.is/altext/157/s/1100.html) dates the change in allegiance to 1262. The 1200 Norway source includes Iceland prematurely. Omit that component, leave 1262–1278 open for Iceland, and include it in the Norwegian drawing from 1279. |
| Polish duchies | 1200–1319 | [Poland’s education portal](https://zpe.gov.pl/a/wprowadzenie/DhkSkWS9h) describes political fragmentation. Treat the source’s outer boundary as a grouping of several duchies using regional styling. |
| Taíno communities | 1000–1491 | A [Met collection record](https://www.metmuseum.org/art/collection/search/893282) supports the broad cultural period. The [National Museum of the American Indian](https://americanindian.si.edu/exhibitions/infinityofnations/meso-carib/059385.html) discusses the collective name. Show only four Greater Antillean components. The source covers parts of Cuba. Ending this selection before contact implies nothing about the survival of Taíno people. |
| Postclassic Maya communities | 1000–1500 | The [earlier](https://www.metmuseum.org/toah/ht/07/caa.html) and [later](https://www.metmuseum.org/toah/ht/08/cana.html) Met chronologies describe changing centers of authority including Mayapan. The Yucatán reference covers only part of the Maya world. |
| Đại Việt | 1100–1305 | [Columbia](https://afe.easia.columbia.edu/timelines/vietnam_timeline.htm) documents the Lý and Trần courts. The 1279 drawing extends into the selected Khmer area, so retain the smaller 1200 drawing. Stop before the [1306 transfer of Huế](https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=7142511&nation=&place=&subjectid=7004240). |
| Portugal | 1200–1500 | The [Met chronology](https://www.metmuseum.org/toah/ht/07/eusi.html) supports the independence and expansion sequence. The 1200 northern reference gives way to the larger 1279 drawing. The years between them do not track the advance southward. |
| Castile and Aragon | 1279–1478 | Use peninsular holdings through the year before the [dynastic union](https://www.metmuseum.org/toah/ht/08/eusi.html). The source’s 1200 Aragon shape misses Zaragoza. Its 1200 Castile shape also omits considerable territory. Neither is used. |
| Makuria | 1000–1275 | [Old Dongola research](https://www.cambridge.org/core/journals/radiocarbon/article/question-of-burial-chronology-crypts-13-on-kom-h-at-old-dongola-sudan/766937F65B3635BCEA0B00DDD6837732) places the capital on the middle Nile. End the window before the [1276 Mamluk defeat of the Makurian army](https://escholarship.org/content/qt9zn4h301/qt9zn4h301.pdf#page=10). |
| Golden Horde | 1279–1358 | The [Met](https://www.metmuseum.org/toah/ht/07/waa.html) locates the khanate in the western steppe. End before [Berdi Beg’s death in 1359](https://www.iranicaonline.org/articles/golden-horde/). The shape generalizes the varying extent of tributary relationships. |

These sources were consulted through available passages and indexed excerpts for chronology and geographical scope. The individual border vertices have no independent annual verification. Different generalizations of neighboring outlines can still produce small gaps or overlaps at high zoom.

## Source and reproduction

Geometry comes from André Ourednik and contributors’ [Historical Basemaps](https://github.com/aourednik/historical-basemaps/tree/da7a4b735ecef70aebdc9c73e409d8a2500d50f3/geojson), under [GPL-3.0-only](../dist/data/territories.LICENSE). Each record carries the source URL, source name, dates, explanatory notes and attribution. The [builder](../scripts/build-medieval-fills.mjs) checks the full-file SHA-256 digests for 1000, 1100, 1200, 1279, 1300, 1400 and 1500. It selects complete polygons, records any component exclusions by listing the retained indices, rounds coordinates to four decimal places and normalizes spherical ring direction for D3.

Run from the Atlas repository with the pinned checkout as a sibling folder named `sources`.

```sh
node scripts/build-medieval-fills.mjs ../sources/geojson --check
node --test tests/medieval-fills.test.mjs
```

The byte-for-byte reproduction and four tests passed. The checks include all source years, all annual selections from 999 through 1501, geographic witnesses, deliberate exclusions, distinct cultural styling metadata and three projections. The data file is 262,030 bytes with SHA-256 `8d236d0fab7102b69587af03366638f04979e9d711de60fc612e854c75f2640d`.
