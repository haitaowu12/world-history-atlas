# Early map coverage · 12 December 2026

At 300 CE, V19 has five regional outlines. This [supplement](../dist/data/early-fills.geojson) adds five more for that year. It shows the Hopewell network, the highlands around Teotihuacan, the valleys around Monte Albán and two regions on the Peruvian coast. All five use the cultural-region style.

The supplement contains 25 dated outlines across 12 identities. It contributes 3,819 combinations of one regional identity and one eligible civil year. Gaps between different series remain where the sources do not support another outline.

## What the colours cover

Only the four rows marked **political** use the political treatment. The others represent cultural regions, city hinterlands or court networks. The limits below bound the use of a particular map illustration. Historical societies could precede, outlast or overlap these editorial windows.

| Regional reference | Inclusive display window | Years of the source maps | Evidence and limits |
| --- | --- | --- | --- |
| Adena | 500–1 BCE | 500, 200 BCE | [Ohio History Connection](https://www.ohiohistory.org/wp-content/uploads/2022/03/Timeline-2012-Adena-Pipe-Brad-Lepper.pdf#page=2) places the Adena Mound near Chillicothe in a broader tradition that continued into the Common Era. The map then shifts to Hopewell. |
| Hopewell | 1–400 CE | 100, 200 | The [National Park Service](https://parkplanning.nps.gov/showFile.cfm?projectID=59960&sfid=236770#page=13) describes southern Ohio earthworks and a network across many communities. Exchange had no documented hard edge here. |
| Monte Albán | 300 BCE–599 CE | 300 BCE, 100, 300 CE | The Met places the [centre's rise](https://www.metmuseum.org/toah/ht/04/cam.html) around 500 BCE and describes its [later city-state phase](https://www.metmuseum.org/toah/ht/06/cam.html). The outline groups the surrounding valleys. |
| Teotihuacan | 100–549 CE | 100, 300 | [UNESCO](https://whc.unesco.org/en/list/414/) describes the city's development between the first and seventh centuries. This window focuses on its growth. The outline extends beyond the urban area. |
| Moche | 200–599 CE | 200, 400 | The Met places [Moche communities](https://www.metmuseum.org/art/collection/search/308415) on Peru's north coast in about 200–800. The later 600 outline omits the Trujillo witness point. The layer stops before that change. |
| Nasca | 201–599 CE | 300, 400 | The Met describes [Nasca pottery](https://www.metmuseum.org/art/collection/search/319800) and [overlap with Paracas](https://resources.metmuseum.org/resources/metpublications/pdf/Peruvian_Featherworks_Art_of_the_Precolumbian_Era.pdf#page=30). The display begins after the existing Paracas layer and stops before the later Wari layer. |
| Etruscan cities | 500–397 BCE | 500, 400 BCE | [Central Etruria](https://www.metmuseum.org/essays/etruscan-art) only. The reference stops before [Veii fell in 396 BCE](https://resources.metmuseum.org/resources/metpublications/pdf/Etruscan_Art_in_The_Metropolitan_Museum.pdf#page=161). |
| Nabataea **political** | 100 BCE–105 CE | 100, 1 BCE, 100 CE | [UNESCO](https://whc.unesco.org/en/documents/6455) describes first-century BCE prosperity. [The Met](https://www.metmuseum.org/essays/nabataean-kingdom-and-petra) dates Roman incorporation to 106 CE. |
| Yamato | 500–644 CE | 500, 600 | The Met describes the [Yamato sphere](https://www.metmuseum.org/essays/kofun-period-ca-3rd-century-538) and [court near Nara](https://www.metmuseum.org/essays/asuka-and-nara-periods-538-794). The basemap includes parts of Kyushu beyond the political reach described. The regional display stops before [Taika](https://afe.easia.columbia.edu/ps/japan/taika.pdf#page=1). |
| Visigothic Iberia **political** | 589–623 CE | 600 | Cambridge's [chapter summary](https://www.cambridge.org/core/books/abs/new-cambridge-medieval-history/catholic-visigothic-kingdom/50F2F89D5311F988C12976843EDB2ED9) dates the council of Toledo. A [published chronology](https://assets.cambridge.org/97805218/37491/excerpt/9780521837491_excerpt.pdf#page=6) dates the Byzantine withdrawal to 624. The coast was contested. |
| Aghlabid Ifriqiya **political** | 800–908 CE | 800, 900 | [Bosanquet's introduction](https://www.cambridge.org/core/books/abs/between-rebels-and-rulers-in-the-early-islamicate-world/changing-patterns-of-rebellion-in-aghlabid-ifriqiya/36CE0E7F1CD10B819FD4113C882C0CEE) covers appointment and succession through the Fatimid conquest in 909. Only the North African province is shown. |
| Córdoba emirate **political** | 756–928 CE | 800, 900 | The Met's [Spanish Umayyad chronology](https://www.metmuseum.org/essays/the-art-of-the-umayyad-period-in-spain-711-1031) separates the emirate from the caliphate beginning in 929. The northern frontier moved. |

## Reproduction and limits

The [builder](../scripts/build-early-fills.mjs) checks the bytes of 14 input files against the existing Atlas SHA-256 records for [André Ourednik and contributors, Historical Basemaps](https://github.com/aourednik/historical-basemaps/tree/da7a4b735ecef70aebdc9c73e409d8a2500d50f3). The derivative layer retains the dataset's [GPL-3.0-only notice](../dist/data/territories.LICENSE). Each feature records its original name, source file, date, attribution and independent chronology links. The upstream collection has mixed provenance and the original lineage of each vertex remains unverified.

Each source name resolves to exactly one feature in its file. Rounding to four decimal places and normalizing ring order for D3 preserve components and holes. The written sources above support broad dates and regional interpretation. Review used available passages and indexed excerpts. The map uses fixed illustrations without interpolation. Narrower limits, including handoffs between reference years, are editorial choices.

Run from the project root with the pinned source checkout available.

```sh
node scripts/build-early-fills.mjs /path/to/historical-basemaps/geojson --check
node --test tests/early-fills.test.mjs
```

[Tests](../tests/early-fills.test.mjs) check eligibility for every civil year from 501 BCE through 929 CE, reject year zero, and test D3 containment at twelve representative sites against every simultaneously selected V19 shape. These spot checks can detect a displaced map or another feature covering that site. They cannot certify an entire boundary or exclude every overlap.
