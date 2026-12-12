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

## A dated reference for the 1600 view

The shaded area and seven dots come from separate sources. Select **Ming · 1580 reference** in the study to compare the regional shape with the same cities on a plain coastline. Open **Why 1580?** for evidence. The seven places belong to the 1600 study. The global map dates the outline to 1580 throughout its display window of 1580–1617.

[Herrmann’s 1935 atlas](https://commons.wikimedia.org/wiki/File:The_Ming_Dynasty_1368-1644_AD_--_Boundaries_of_1580_AD.jpg) distinguishes the provincial area and the Liaodong corridor from outlying guard districts. The drawing follows the first two. The limits in the southwest and northeast run into the edge of the printed map. At those edges the shaded area stops short. Leaving a site outside this drawing says nothing conclusive about its political ties.

[Adam Bohnet, chapter 3](https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/71/81/67/2020718167/2020718167.pdf#page=89) describes the regional commission in Liaodong, the differing ties of Jurchen groups and the consolidation of the Later Jin. The capture of Fushun in 1618 supplies a cut-off. A fixed 1580 reference cannot locate every change in authority before then. A reader looking for a surveyed line for 1600 should treat this as regional context only.

The [drawing script](../scripts/build-ming-1580.mjs) uses printed meridians and parallels, a generalized mainland coast and Hainan. It preserves the earlier Ming display colour. [Source details](../dist/data/china-open-ming-1580.LICENSE.md) include the scan digest and credit. The [checks](../tests/atlas-continuation.test.mjs) cover the handoff, all seven place markers, inland cities, offshore islands and frontier exclusions.

## Other sources considered

- The downloadable historical-basemaps [1600 feature](https://github.com/aourednik/historical-basemaps/blob/da7a4b735ecef70aebdc9c73e409d8a2500d50f3/geojson/world_1600.geojson) has 443 coordinate pairs including ring closures. Its separate northern and eastern extrema are 56.87° N and 141.26° E. The [1500 feature](https://github.com/aourednik/historical-basemaps/blob/da7a4b735ecef70aebdc9c73e409d8a2500d50f3/geojson/world_1500.geojson) reaches 43.29° N and 131.87° E. The difference calls for investigation. The 1600 feature supplies no citation or distinction between administration and frontier claims that would explain the change.
- [China Dynastic Atlas](https://github.com/EagleBear2002/china-dynastic-atlas) identifies CHGIS V6 as its source for prefectures in 1600. The [CHGIS V6 terms](https://chgis.fas.harvard.edu/data/chgis/v6/) prohibit redistribution. The project also describes combining historical county seats with modern county outlines. Neither layer was imported.
- The [Jiangshan assessment](JIANGSHAN_BOUNDARY_RIGHTS_AUDIT_2026_10_28.json) leaves the derivation and reuse of the donor geometry unresolved. None of that geometry was used.
