# Jiangshan review · 12 December 2026

Atlas [5654bf3](https://github.com/haitaowu12/world-history-atlas/tree/5654bf391fc576d70aea123888627ca3a4cf2bd9) starts from V19. The [upstream comparison](https://github.com/DeanChensj/jiangshan-map/compare/15d9a0c6b65a4791e28ebe9985388b690b643745...88555dc70ad9173201b5209ec44920ff9893ffdf) since the [previous review](JIANGSHAN_REVIEW_2026_11_30.md) covers 144 commits and 460 changed paths (152 additions, 308 modifications). The [personal fork](https://github.com/haitaowu12/jiangshan-map/tree/c30f5a9c44cebeeb11233a10f56c9030e7b6a2a2) was 133 commits behind. Counts use Git ancestry and the full tree diff. Review covered selected code, source registries and matched Atlas records. No donor code ran.

## What readers can use

| Upstream change | Decision for World History Atlas |
| --- | --- |
| [#722 · Person comparison](https://github.com/DeanChensj/jiangshan-map/commit/02ea9c9380793f5f49d5962a9476c6170d629e67) | Offer the second entry in the comparison itself. Use one time scale and distinguish overlap of selected periods from evidence of contact. Some biographies cover only part of a life. |
| [#800 · Corridor focus](https://github.com/DeanChensj/jiangshan-map/commit/68f60165e4daa9e6e3ef94a4783fba0c6aba59ed) | Highlight places for the current question when both records cover the chosen year. A connecting line would suggest an undocumented journey. |
| [#799 · Era guessing](https://github.com/DeanChensj/jiangshan-map/commit/67845243efab36d5239ff400d5477bebdaab8aa0) | Ask which event came first and reveal the evidence. Dating an entire world map from its outlines would confound sources from different years. |

## Three corrections from six passages

The [reader overlay](../dist/jiangshan-corrections.mjs) updates wording and source notes while retaining dates, pins, identifiers and dataset credits. The V19 files retain the original text. The source links below were read independently of the donor. Each entry exposes the scope of both sources in English and Chinese.

| Inherited entry and lead | Correction and evidence |
| --- | --- |
| `china-event-sui-006` · [#776](https://github.com/DeanChensj/jiangshan-map/commit/b5785b6cb423d65032482b0f9ad820481f39ad22) | The first lunar month of 608 dates the order for Yongji Canal works. [Book of Sui 3](https://zh.wikisource.org/wiki/隋書/卷03) and [Comprehensive Mirror 181](https://zh.wikisource.org/wiki/資治通鑑/卷181) give different mobilization totals. Both estimates stay with their source notes. The text connects the separate 605 and 610 projects. |
| `china-landmark-375` · [#711](https://github.com/DeanChensj/jiangshan-map/commit/c73e8000c1db1dd10924c40866cfd3c1155231e1) | [Bai Juyi’s account](https://zh.wikisource.org/wiki/修香山寺記) dates the temple repair narrative to Taihe 6 (832). [Old Book of Tang 166](https://zh.wikisource.org/wiki/舊唐書/卷166) mentions his name “Layman of Xiangshan” in its later retirement narrative. The date he first used the name remains open. |
| `china-landmark-467` · [#741](https://github.com/DeanChensj/jiangshan-map/commit/d244ccf86976413b2bc45b233a839c5fc4336bf0) | The Chinese title conflated two men’s fates. The English overstated the extent of the loss. [Ming annals 24](https://zh.wikisource.org/wiki/明史/卷24) place the fall of Songshan in lunar month two of 1642 and Zu Dashou’s surrender of Jinzhou in month three. [Ye Gaoshu, pp. 185–186, notes 419–420](https://www.his.ntnu.edu.tw/publish01/downloadfile.php?issue_id=27&locale=zh&paper_id=157&periodicalsPage=4#page=65) distinguishes Hong Chengchou’s capture from Zu’s surrender. |

The [assembly helper](../scripts/lib/atlas-records.mjs) exposes `loadReaderRecords()` for the reader and `loadAtlasRecords()` for release replay. Run `node --test tests/jiangshan-corrections.test.mjs` to compare all 2,091 records. Only these three may differ. Reviewed imported events rise from 104 to 107 of 975.

## Remaining evidence gaps

The [source registry](https://github.com/DeanChensj/jiangshan-map/tree/88555dc70ad9173201b5209ec44920ff9893ffdf/data/sources) has 1,050 keyed records (399 events, 343 milestones, 203 people, 105 journey stops) with 1,749 references, up from 608 records. Legacy exemptions fell from 1,042 to 748. A key indicates citation coverage only. Match by subject, place and date before connecting new evidence to the older positional import.

One concrete example is [Goose Lake](https://github.com/DeanChensj/jiangshan-map/commit/9690dfee63af2c40200ee17267f84893657cb0bc). Atlas records `china-event-nansong-009`, `china-landmark-178` and `china-landmark-397` retain three different points. The donor now uses the modern academy as an approximate anchor. Check the 1175 meeting and 1188 visit separately before moving those pins. The 605 and 610 canal entries already distinguish project stages in V19.

The [map index](https://github.com/DeanChensj/jiangshan-map/blob/88555dc70ad9173201b5209ec44920ff9893ffdf/data/atlas/index.json) rose from 224 to 229 snapshots, excluding the neighbors record. [DeanChensj and contributors](https://github.com/DeanChensj/jiangshan-map/blob/88555dc70ad9173201b5209ec44920ff9893ffdf/README.md) retain separate CHGIS redistribution limits. No new scripts, geometry, translations, images, telemetry or workflow files were copied from Jiangshan.
