# World History Atlas · 普天之下

**把故事放回当时的世界。 · Put each story back in its world.**

An English–Chinese atlas for exploring what was happening in different parts of the world at the same time. Follow a person, place or story through maps, timelines and guided readings.

[**Explore the live atlas →**](https://world-history-atlas-guide.web.app/) · [简体中文](README_ZH.md) · [Sources & credits](ACKNOWLEDGEMENTS.md) · [Contribute](CONTRIBUTING.md)

[![The live atlas at 1200 CE: a light map, story panel and side-by-side regional timelines](docs/images/atlas-live-2026-11-11.jpg)](https://world-history-atlas-guide.web.app/)

*Live interface, 11 November 2026. A light, map-first layout with red accents, readable story cards and regional timelines kept alongside the map.*

## In development · December 2026

**[China in 837 entries](docs/CHRONICLE.md)** · Search across 18 periods in Chinese or English. Switch between a short reading, its original heading and the sources behind it. The [offline reader](docs/Connected-World.html) also includes 35 zoomable museum photographs and the [Ming study](docs/CONNECTED_MING.md) with a dated 1580 outline.

**[The connected world](docs/CONNECTED_WORLD.md)** · Turn a porcelain fragment from a California dig, trace water through the mills of Potosí or follow a thread across a loom. Open **Readings → The connected world** for eight investigations, 17 new illustrations, ten route diagrams and 42 museum objects. [Download the reader](docs/Connected-World.html) · [Watch the 30-second preview](docs/images/connected-world.mp4).

**[History in motion](docs/HISTORY_IN_MOTION.md)** · Try the seven pitches of a Jiahu bone flute, follow water through a mountain or see the size groups in the Calvert Island footprints. Open **Readings → History in motion** for nine interactive illustrations and six guided readings. The collection adds 15 archaeology stories, 12 biographies and 43 credited images. [Watch the 25-second preview](docs/images/history-in-motion.mp4).

**Who fed the city?** Explore Song markets and Cahokia on one map, then slide through the years they share. This branch adds 14 bilingual comparisons, a seven-stop reading on early settlements and a five-round chronology challenge.

**Follow a territory through time.** Colours stay with the same map unit across years. Switch between dated outlines and fixed 2022 geography, or hide story pins to inspect borders. [Map changes, examples and coverage limits](docs/MAP_CONTINUITY_2026_12_12.md).

[Preview and walkthrough](docs/ATLAS_REVIEW_2026_12_12.md) · [Evidence for each comparison](docs/WORLD_PAIRS.md) · [Collection audit](docs/WORLD_CONTENT_AUDIT.md) · [Jiangshan review](docs/JIANGSHAN_REVIEW_2026_12_12.md)

## Explore

- **See the wider world.** Choose a year, search across regions and themes, and compare states and dynasties side by side.
- **Follow human stories.** Browse people and places, open biographies, and trace dated events on the map.
- **Read in English or Chinese.** Take a short guided reading or explore longer sequences in chapters.
- **Look at the evidence.** Selected portraits, objects and documents carry image dates, source links and individual rights notices.
- **Keep your own notebook.** Save entries and notes in your browser, then export them.

Coverage is selective and growing. Historical maps have different dates and limits; an empty area does not mean an absence of people or history.

## Development update · November 2026

**V19 / 0.25.0.** The Atlas loads historical geometry for the selected year, preserves exploration context through Back/Forward, and keeps search in place until you open results. Shared links retain optional map layers and comparison settings. A new bilingual reading connects four histories of water, public health and disaster preparedness. The Atlas has **2,091 entries, 104 readings and 569 images illustrating 1,046 entries (50.02%)**, reaching the half-coverage image target. [Release changes and verification](docs/V19_RELEASE.md) · [Jiangshan update review](docs/JIANGSHAN_REVIEW_2026_11_30.md) · [New research and sources](docs/V19_PUBLIC_HEALTH_RESEARCH.md) · [Image coverage](dist/data/visual-coverage-v19.json).

[Previous V18 release](docs/V18_RELEASE_1025.md) · [V18 illustration expansion](docs/V18_VISUAL_EXPANSION.md).

Firebase is the primary live destination. Older [GitHub Pages](https://haitaowu12.github.io/world-history-atlas/) and GPT Site links may show earlier versions. GitHub Actions are paused through November 2026; do not dispatch or retry workflows before December.

## Why I built this

I started this while telling my daughter history stories. I wanted to show what life was like then and what was happening elsewhere at the same time, in both English and Chinese, so she could explore the wider world while staying connected to her Chinese heritage.

[Jiangshan Map / 江山时序](https://github.com/DeanChensj/jiangshan-map), by DeanChensj and contributors, helped turn that idea into something I could build. With help from OpenAI Codex, I made this atlas for other parents, learners and people who enjoy putting history in perspective.

Tony Wu

## Sources and acknowledgements

Thank you to **DeanChensj and the Jiangshan Map contributors**. Their work is both an inspiration and a source of attributed narratives, translations, place records and chronicles adapted in this project. World History Atlas is independently maintained; please also explore [Jiangshan's original atlas](https://deanchen.me/jiangshan-map/).

[Sources & credits](ACKNOWLEDGEMENTS.md) document the projects, mapmakers, data providers and institutions behind the atlas. Historical corrections and perspectives from different regions are welcome.

## Run locally

Use Node.js 22 or newer and Python 3. No dependency installation or application build is needed.

```sh
git clone https://github.com/haitaowu12/world-history-atlas.git
cd world-history-atlas
npm run serve
```

Open http://127.0.0.1:8080. Run `npm run check` to validate the application and data. The committed `dist/` directory is the static application.

## Contribute and reuse

[Open an issue](https://github.com/haitaowu12/world-history-atlas/issues) for a correction, translation suggestion or usability problem. Include an entry link or title and a supporting source for historical corrections. Read the [contribution guide](CONTRIBUTING.md) and [data policy](docs/DATA_POLICY.md) before changing records.

Original application code and documentation use [MIT](LICENSE); original historical summaries and teaching material use [CC BY 4.0](docs/CONTENT_LICENSE.md). Imported material and dependencies retain their own notices. Images have [file-specific credits and rights](dist/assets/history-media/NOTICE.md). This is a mixed-license collection: neither MIT nor CC BY covers every file.

Built by [Tony Wu](https://tony-wu-home.web.app/) · [More projects](https://tony-wu-home.web.app/#work)
