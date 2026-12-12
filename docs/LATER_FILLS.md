# Later regional fills · 12 December 2026

The [supplement](../dist/data/later-fills-01.geojson) adds **38 dated outlines for 16 display identities**. Its windows cover 2,346 identity-years across 1501–1885. This count measures references available to the reader. Some smaller units overlap a coarser existing reference. It does not measure newly covered land area.

The source maps supply fixed outlines. A source year remains attached to each feature even where it differs from the year chosen for the stories. The dates below limit the use of each illustration. They do not establish a constant border, a date of independence or uniform control over the coloured area.

## Dates to try

- At **1603**, look at the outlines for Scotland, England and Wales, and Ireland. Compare **1707**, when the first two give way to Great Britain, with **1801**, when the existing UK outline includes Ireland. Political institutions, including the brief common representation under Cromwell, changed inside those periods.
- Compare **1600**, **1650** and **1700** east of Moscow. The three source maps depict different stages of expansion. Intervening years retain a dated reference. No moving frontier is calculated.
- Between **1822 and 1843** the western outline of Haiti is deliberately absent. Reusing it during Haitian rule in Santo Domingo would misrepresent that phase. The later selection returns in **1844**.

## Eligibility and chronology

A slash separates successive source years. The first and last dates are inclusive. The [builder](../scripts/build-later-fills.mjs) records each handoff, including the windows in which a later map supplies an earlier reference. Each feature includes a scope note in English and Chinese and links to its map and historical sources. Chronology checks used institutional text and indexed excerpts. They address historical phases and names. They do not independently validate the boundary vertices.

| Display identity | Selected years | Source years | Evidence and limits |
| --- | --- | --- | --- |
| Scotland | 1501–1706 | 1500 / 1600 / 1650 / 1700 | [UK Parliament](https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/act-of-union-1707/key-dates/) distinguishes the 1603 Crown and 1707 parliamentary unions. The Firth of Forth and smaller islands are generalized. |
| England and Wales | 1603–1706 | 1650 / 1700 | Select the mainland component in the combined England and Ireland record. The [Cromwell period](https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliamentandireland/overview/repeal/) cautions against reading a regional colour as a constitutional status. |
| Ireland | 1603–1800 | 1650 / 1715 | Select the Irish island component, then the source’s separate outline. [Irish parliamentary union](https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliamentandireland/overview/parliamentary-union/) took effect in 1801. |
| Great Britain | 1707–1800 | 1715 | Correct the source’s premature UK label. Keep the Irish outline separate. |
| Portugal | 1501–1639 | 1500 / 1600 | Mainland reference. The [restoration of 1640](https://portugal.gov.pt/gc21/comunicacao/intervencoes/intervencao-do-ministro-da-defesa-nacional-jose-alberto-azeredo-lopes-no-dia-da-restauracao) follows six decades of shared monarchs. Existing maps resume in 1640. |
| Venice | 1501–1796 | 1600 / 1650 / 1715 | [The Met](https://www.metmuseum.org/it/toah/ht/07/eust.html) dates the republic’s end to 1797. The final map retains its mainland component only. |
| Old Swiss Confederation | 1513–1797 | 1600 / 1650 / 1715 / 1783 | [Appenzell in 1513](https://www.eda.admin.ch/dam/eda/mehrsprachig/documents/publications/Politorbis/politorbis-45_EN.pdf#page=9) and the [1798 political break](https://www.aboutswitzerland.eda.admin.ch/dam/en/sd-web/erUEQMQU6Adn/fr-herrschaft_EN.pdf#page=1) bound this view. |
| Polish–Lithuanian Commonwealth | 1569–1647, 1668–1792 | 1600 / 1700 / 1715 / 1783 | Three isolated northern fragments of the 1600 source are withheld. Leave a gap for the [wars from 1648 through 1667](https://polishhistory.pl/lwow-vows-of-king-john-ii-casimir-1-april-1656/). Use the smaller outline from the [first partition](https://zpe.gov.pl/pdf/P1BodpGVp#page=2) until the second. |
| Tsardom of Russia | 1600–1714 | 1600 / 1650 / 1700 | [Library of Congress expansion map](https://tile.loc.gov/storage-services/master/frd/frdcstdy/ru/russiacountrystu00curt/russiacountrystu00curt.pdf#page=130). The cutoff in 1715 is a handoff to an existing source. |
| Tokugawa Japan | 1603–1699 | 1650 | [The shogunate at Edo](https://www.metmuseum.org/exhibitions/listings/2019/kyoto-capital-artistic-imagination/exhibition-guide). Keep three principal island components. The [1604 Ezo trade grant](https://www.pref.hokkaido.lg.jp/ss/tkk/databook/70712.html) cannot support colouring all Hokkaido. The older Atlas series resumes in 1700. |
| Māori communities | 1501–1839 | 1500 / 1600 / 1700 / 1783 / 1815 | A cultural region only. [Whānau and hapū](https://teara.govt.nz/en/te-maori-i-te-ohanga-maori-in-the-economy/page-1) organized the activities described. The endpoint follows the [population account’s chronology](https://teara.govt.nz/en/taupori-maori-maori-population-change/print). |
| Kingdom of Hawaiʻi | 1810–1885 | 1815 / 1878 | [National Park Service](https://npgallery.nps.gov/pdfhost/docs/NHLS/Text/66000284.pdf#page=6) dates unification to 1810. The source omits some islands. |
| Haiti | 1804–1821, 1844–1885 | 1815 / 1878 | [Independence and internal division](https://www.loc.gov/aba/publications/FreeLCC/LCC_E-F2024TEXT.pdf#page=464) and [Haitian administration of Santo Domingo](https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf#page=53). No internal boundary is implied. |
| Belgium | 1839–1885 | 1878 | The [partition of Luxembourg](https://luxembourg.public.lu/dam-assets/publications/a-propos-de-l-histoire-du-luxembourg/about-the-history-of-luxembourg-en.pdf#page=15) constrains the date. |
| Kingdom of Italy | 1871–1885 | 1878 | [Rome and Venetia incorporated by 1871](https://history.state.gov/countries/italy). Keep the mainland, Sardinia and Sicily. Omit the tiny isolated fragment near Lake Geneva. |
| Sweden and Norway | 1815–1885 | 1815 | [Storting](https://www.stortinget.no/globalassets/pdf/brosjyrer---plakater/hovedbrosjyre-div-spraak---arkiv/2024/the-storting-and-democracy_2024_english_uu.pdf#page=11) describes two kingdoms under a shared monarch. Use the mainland component only, excluding Arctic islands. |

The 1885 limit marks the switch to the Atlas country-period layer. It carries no claim that those states disappeared in 1886.

## Reproduction

Geometry derives from André Ourednik and contributors, [Historical Basemaps at da7a4b7](https://github.com/aourednik/historical-basemaps/tree/da7a4b735ecef70aebdc9c73e409d8a2500d50f3/geojson), under [GPL-3.0-only](../dist/data/territories.LICENSE). The builder verifies every input SHA-256 against the Atlas snapshot manifest. It retains the source names, records any whole-component selections, rounds longitude and latitude to four decimals and normalizes spherical winding. No missing frontier is sketched or interpolated.

```sh
node scripts/build-later-fills.mjs /path/to/historical-basemaps/geojson --check
node --test tests/later-fills.test.mjs
```

Checks cover all 385 years, both exclusion years, 38 geographic witnesses, projection validity, limited component selection, source attribution and the transfer to existing Portugal, UK, Japanese and Russian references. They do not certify coastlines or resolve contested historical claims.
