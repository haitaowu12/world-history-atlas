# Selected Ming places in 1600

Reviewed 12 December 2026 alongside [the map continuity review](MAP_CONTINUITY_2026_12_12.md) and [the earlier China gap assessment](CHINA_MAP_GAPS_2026_10_28.md).

The [place data](../dist/connected-ming.mjs) add seven city-scale references for the **1600 snapshot only**. The sources describe institutions and practices around that date. The display window does not date their founding or closure. The markers carry no territorial extent and imply no itinerary, cargo provenance or uniform jurisdiction.

| Place | What the evidence supports |
| --- | --- |
| Beijing | [UNESCO’s palace history](https://whc.unesco.org/en/list/439/) connects the Ming court, residence and imperial ceremonies. |
| Huai’an | The [ICOMOS canal assessment](https://whc.unesco.org/archive/advisory_body_evaluation/1443.pdf#page=5) locates the Ming grain transport administration here. Its HY-02 entry describes the office remains. |
| Nanjing | [Urban History, note 2](https://www.cambridge.org/core/journals/urban-history/article/abs/ways-of-looking-the-creation-and-social-use-of-urban-guidebooks-in-sixteenth-and-seventeenthcentury-china/C95C7CC13793EE682E5370C1C286F4D2) describes the commercial revival after the court moved north. |
| Suzhou | [The municipal account](https://english.suzhou.gov.cn/szsenglish/szgshg/201611/21f8ff31146443c8bb796eb3017bfc29.shtml) distinguishes Ming weaving near Guanqian from the 1646 office at Daicheng Bridge. |
| Jingdezhen | [Three British Museum boxes](https://www.britishmuseum.org/sites/default/files/2021-05/large_print_guide_room_95_chinese_ceramics.pdf#page=96) dated 1567–1620 illustrate cobalt decoration. The [Pacific investigation](CONNECTED_PACIFIC.md) explains why comparisons alone cannot identify a specific kiln. |
| Yuegang | [Itinerario, notes 43–44 and surrounding text](https://doi.org/10.1017/S016511531900055X) identifies Haicheng’s port and its trade permits. [Modern Haicheng](https://mapcarta.com/15963894) supplies an approximate town reference. Historical wharf positions remain unspecified. |
| Macao | The [nomination dossier](https://whc.unesco.org/uploads/nominations/1110.pdf#page=303) describes the peninsula’s Chinese settlements, Portuguese traders and maritime imagery at A-Ma Temple. It supplies no date of 1600 for the carvings. |

## How the markers fit the map

The two exact matches among active reader records are Beijing (`ming-dynasty`) and Jingdezhen (`china-ming-porcelain-workshops`). Jingdezhen also includes the nearby `pacific-kiln` in its `recordIds`. Group these records at their shared places. A comparison within 0.033° in each axis found no other matches. That tolerance is a display check only.

## Why the outline remains open

- The downloadable historical-basemaps [1600 feature](https://github.com/aourednik/historical-basemaps/blob/da7a4b735ecef70aebdc9c73e409d8a2500d50f3/geojson/world_1600.geojson) has 443 coordinate pairs including ring closures. Its separate northern and eastern extrema are 56.87° N and 141.26° E. The [1500 feature](https://github.com/aourednik/historical-basemaps/blob/da7a4b735ecef70aebdc9c73e409d8a2500d50f3/geojson/world_1500.geojson) reaches 43.29° N and 131.87° E. The difference calls for investigation. The 1600 feature supplies no citation or distinction between administration and frontier claims that would explain the change.
- [China Dynastic Atlas](https://github.com/EagleBear2002/china-dynastic-atlas) identifies CHGIS V6 as its source for prefectures in 1600. The [CHGIS V6 terms](https://chgis.fas.harvard.edu/data/chgis/v6/) prohibit redistribution. The project also describes combining historical county seats with modern county outlines. Neither layer was imported.
- [Herrmann’s atlas plate](https://commons.wikimedia.org/wiki/File:Ming_China_1580_AD.jpg) identifies the depicted year as 1580. Its publication history is traceable, but carrying those limits forward twenty years would require further evidence. The [Jiangshan audit](JIANGSHAN_BOUNDARY_RIGHTS_AUDIT_2026_10_28.json) also leaves the donor geometry’s derivation and reuse unresolved.

A future fill needs dated, redistributable geometry with a documented definition of the area shown. Until then the places give readers local context while preserving the visible boundary gap.
