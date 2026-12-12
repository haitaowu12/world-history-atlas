# What the Atlas can compare

12 December 2026 · [V19 baseline](https://github.com/haitaowu12/world-history-atlas/tree/5654bf391fc576d70aea123888627ca3a4cf2bd9) · [Earlier development branch](https://github.com/haitaowu12/world-history-atlas/tree/cfd145acc95e8af5b74aceb37aeaeb2d173c24f1)

**Follow-up.** This audit describes the V19 baseline. The [field collection](HISTORY_IN_MOTION.md) now incorporates the 20 proposed identities with revised stories, adds seven more and uses 43 of the 52 [reviewed images](FIELD_IMAGES.md). See the collection for updated counts and date limits.

## Where readers run out of stories

At 1200 CE the Atlas offers 77 entries across all nine regions. Of these, 33 cover states and 44 cover other themes. All five opening suggestions in the baseline cover states. Start with a question about two places, then offer a mix of themes and types.

| V19 region | Entries | Biographies | On a reading path | With an image |
| --- | ---: | ---: | ---: | ---: |
| East Asia | 1,216 | 126 | 145 | 639 |
| Africa | 137 | 28 | 106 | 59 |
| Europe | 123 | 22 | 82 | 82 |
| North America | 123 | 31 | 99 | 60 |
| West & Central Asia | 111 | 13 | 73 | 52 |
| Southeast Asia | 102 | 12 | 73 | 37 |
| South Asia | 96 | 14 | 73 | 49 |
| Latin America | 94 | 14 | 66 | 42 |
| Oceania | 89 | 18 | 76 | 26 |
| **Total** | **2,091** | **278** | **793** | **1,046** |

- **Depth.** Of 975 Jiangshan entries, 870 repeat the title as the entire summary in both languages. The [three reader corrections](../dist/jiangshan-corrections.mjs) reduce this count to 867. Of these, 75 also lack an image, a related entry in either direction and a guided reading. Start with these short records when expanding the collection. For example, `china-event-zhanguo-019` groups multiple places at a single pin.
- **Early history.** Only seven records reach before 3000 BCE. In 5,398 of the 10,000 selectable years from 13,000 through 3,001 BCE only one region is represented. Göbekli Tepe and Çatalhöyük both lack a reading path, linked entry or illustration. The new seven-stop reading links both sites to earlier and later settlements. Its map years are reading anchors inside the recorded windows.
- **Images.** 484 of the 1,046 illustrated entries rely entirely on cross-record associations. Keep the image date and explanation of its relationship available, especially for later portraits.
- **Language.** 732 baseline entries lack a Chinese place caption. The [paired reading supplement](../dist/pair-locations.mjs) fills 24 gaps for the 28 paired stories. Four already have translations. The supplement adds four more captions for the seven-stop early settlement reading. It preserves the original labels and coordinates.

## What to recover from the earlier branch

Review the [20 proposed entries](https://github.com/haitaowu12/world-history-atlas/blob/cfd145acc95e8af5b74aceb37aeaeb2d173c24f1/dist/data/stories-global-journeys-v18.json) separately from its V18 manifests. All 20 pass record and expansion checks against V19 with the proposed IDs included. The eight archaeological entries would reduce single-region years in the early interval to 2,199. Twelve biographies add 50 dated episodes. These are candidate counts.

| Candidate | Correction before inclusion |
| --- | --- |
| Monte Verde II | The 2026 [younger chronology](https://www.usgs.gov/publications/a-mid-holocene-age-monte-verde-challenges-timeline-human-colonization-south-america) and [response defending the older dating](https://ciencias.uach.cl/2026/05/18/uach-refuta-estudio-sobre-monte-verde-y-reafirma-antiguedad-de-14-500-anos-del-emblematico-sitio-arqueologico/) disagree about the strata. Present the dispute before using a single comparison window. |
| Mehrgarh | The candidate ends in 5500 BCE. A [2025 study of 23 burials](https://pmc.ncbi.nlm.nih.gov/articles/PMC12000376/) models the cemetery’s start at 5200–4900 BCE. Separate the cemetery evidence from broader settlement dates. |
| Munshi Abdullah | Split the 1796 birth from the fort demolition dated 1807 in the same milestone. |
| Te Whiti-o-Rongomai | Reconcile the 1860 start with the focus note and first milestone at 1866. |
| Zubayda | Check the 802 commission against the image catalogue’s approximate 809 endowment date. Identify which event each dates. |

All 52 files in the [proposed image batch](https://github.com/haitaowu12/world-history-atlas/blob/cfd145acc95e8af5b74aceb37aeaeb2d173c24f1/dist/data/visual-assets-global-stories-27-v18.json) match their declared byte lengths, dimensions and SHA-256 digests. They address the 20 candidates and 32 existing entries, including 30 without images. Prioritize the early sites and Oceania for individual caption, source and rights review.

**Method.** Group the [assembled records](../scripts/lib/atlas-records.mjs) from `loadAtlasRecords()` by region. Count distinct [reading stops](../dist/reading-catalog.mjs) and [illustrated IDs](../dist/history-media.mjs). For each civil year count distinct regions with an inclusive active interval. Use `loadReaderRecords()` to include the reader corrections. These results measure editorial coverage. Source checks targeted the dating conflicts above. Individual claims and rights across the full collection remain outside this audit.
