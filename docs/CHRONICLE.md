# China in 837 entries

Open **Readings → China in 837 entries** in the atlas or use the first button in the [offline reader](Connected-World.html). The collection ranges from 403 BCE to 2010 CE. Search in either language, choose a period with the bars or the menu, then use the arrows to read adjacent results. The bars count the entries in this selection. They show the editorial coverage of each period. Each column has equal width, regardless of the duration of the period.

Try **怛罗斯** or **Talas**. The original heading links a battle to the spread of papermaking. The revised account examines the Karluks’ change of allegiance. Expand **Sources and original wording** to see the earlier claim and what the cited chronicle supports. The atlas keeps earlier titles searchable. **Open on the atlas** in the full app takes the selected entry to its map point, date and related stories.

## Coverage

The prior edition contained 837 Jiangshan entries whose summaries repeated their titles. Each now has a distinct English and Simplified Chinese reading. The complete atlas still contains 2,148 records. None has a summary identical to its heading in either language. The 837 readings, 62 investigation records, 35 original museum photographs and map study are bundled in the portable file.

| Source file | Entries | Revised titles | Related links | Citations | Source notes |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Warring States, Qin and Western Han](../dist/data/chronicle-early.json) | 135 | 95 | 293 | 222 | 84 |
| [Eastern Han through Eastern Jin](../dist/data/chronicle-hanjin.json) | 158 | 136 | 328 | 254 | 107 |
| [Northern and Southern dynasties, Yuan, Ming](../dist/data/chronicle-mingyuan.json) | 143 | 68 | 343 | 217 | 126 |
| [Sui, Tang and Five Dynasties](../dist/data/chronicle-tang.json) | 136 | 112 | 289 | 182 | 108 |
| [Northern and Southern Song](../dist/data/chronicle-song.json) | 135 | 106 | 377 | 189 | 108 |
| [Qing, Republican era and PRC](../dist/data/chronicle-modern.json) | 130 | 124 | 315 | 208 | 97 |
| **Total** | **837** | **641** | **1,945** | **1,272** | **630** |

Links count authored references between records. An entry may retain further inherited links. Source keys are local to a file. The [assembly code](../dist/chronicle.mjs) resolves them before attaching scope notes to a record. A source can serve several entries.

## Reading dates and evidence

**Atlas year** locates the entry in the inherited chronology. Some events span several years. Accounts can conflict, and converting calendars can change the year. The readings identify examples including Wang Mang’s accession, stages of construction at Samye and the move of the Jin court away from Zhongdu. The date, attribution, and map pin remain available even where the new reading qualifies them.

The layer records an entry as `contextualized`. The 30 earlier [event reviews](CONNECTED_DEPTH.md) keep their own status. Consult the individual scope notes to distinguish a primary text, later historical narrative, museum attribution, research abstract or search excerpt. A reference to a place does not independently establish its map coordinates. In four cases, an earlier editorial correction sits between the import and this reading. Both earlier versions survive in provenance.

## External link check · 12 December 2026

The automated check requested each of the 630 distinct source URLs. At least one cited URL for each of the 837 entries returned HTTP 200. A successful response indicates that the server responded. It cannot establish that the full text is accessible to every reader or that it corroborates every detail. The check recorded 603 HTTP 200 responses, three HTTP 203 responses, thirteen HTTP 403 responses, four HTTP 429 responses, six HTTP 503 responses and one timeout. The 27 exceptions remain supplementary references for their specific claims. Original source documents are external. The summaries, scope notes and source lists remain available offline.

| File | Source keys for follow-up |
| --- | --- |
| early | bells, metqin |
| hanjin | med, mogao |
| mingyuan | peng, jap, yuegang, tian, kaif |
| tang | cottage, samye |
| song | nSong, fand_0, atisha_0, jing2_0, chuan_0, sSong, shenj_1, songci_1, yunnan_0 |
| modern | qufu2, kyakhta, cao, torg, urn3, cave, anq |

## Reproducing the checks

Run `npm run check` for the record, map and asset tests. Run `npm run build:portable` to refresh the standalone file. With Playwright and its browser engines installed, run `npm run check:portable`, `npm run check:connected`, `npm run check:cartography` and `npm run check:webkit` separately. The WebKit run emulates touch, portrait and landscape sizes, reduced motion, language changes, the gallery, the [Ming reference](CONNECTED_MING.md) and the chronicle. Physical Safari, the Files preview and native sharing are outside that run.

On a real phone, open the reader in a browser that executes JavaScript. Tap **Check this device** at the bottom. The panel reports whether a touch was received, whether the open columns fit, the motion preference, the record count and how many images decode. Rotate the phone while it is open. The results stay on the device.
