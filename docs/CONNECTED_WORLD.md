# The connected world · 相连的世界

[Download the portable reader](Connected-World.html) · [Watch the 30-second preview](images/connected-world.mp4) · [Phone in English](images/connected-cotton-phone.jpg) · [中文版手机预览](images/connected-silver-zh.jpg)

**How did a Chinese dish end up in a California village?** Start with a piece of the rim. Turn it and look at where the blue lines break off. Try fitting the fragment to a circle. The outline gives you a clue about the vessel. To find out when it reached the coast, you need a different kind of evidence.

Open **Readings → The connected world**. Choose an investigation or use the card beneath the atlas comparison to continue. The illustration and the source record share a chapter. Use the numbered stops to follow an argument or jump to the evidence that interests you.

打开 **主题阅读 → 相连的世界**。从一块瓷片出发，转动它，看看青花纹样在哪里中断。残片的弧度有助于推测器形。它在什么年代到达海岸，还要去找别的证据。切换语言后可继续阅读当前章节。

![The porcelain fragment with the first of seven stops, an illustration and its sources](images/connected-world.jpg)

## Eight questions

| Investigation | Stops | Try this |
| --- | ---: | --- |
| [How did Chinese porcelain reach California?](CONNECTED_PACIFIC.md) | 7 | Compare the 1595 wreck with the eastern and western passages. Separate manufacture, later reuse and excavation. |
| [Who paid the price of silver?](CONNECTED_SILVER.md) | 7 | Follow a stream through the mills. Compare labour obligations in the Andes with a demand for silver in Jiangxi. |
| [Who made the world’s cotton?](CONNECTED_COTTON.md) | 7 | Look for the difference between a woven pattern and a painted one. Follow the evidence from growers, workers and buyers. |
| [How did Hangzhou become a capital?](../dist/connected-cities.mjs) | 5 | Move from a canal to a court to the businesses that served a city. |
| [How many capitals could coexist?](CONNECTED_DEPTH.md) | 9 | Compare the date of a treaty, the transfer of records and the naming of a capital. |
| [What makes a page repeatable?](../dist/connected-print.mjs) | 5 | Set a line of metal type and compare its orientation with the impression. |
| [Whose working day can we recover?](../dist/connected-hours.mjs) | 6 | Add up the permitted hours in a week. Decide what you would need to establish the hours someone worked. |
| [Who can change the course of water?](../dist/connected-planet.mjs) | 6 | Compare the two parts of a lake, then open the dated satellite image and check the observation year. |

The first three readings each have three additional entries under **Alongside this story**. The five shorter readings reuse the wider collection and the reviewed chronicle entries. Their location maps show individual reference points. The sequence of chapters alone cannot establish that people or ideas moved along a route.

## Following a clue

- **Illustration** has three steps. Press Play, select a numbered step, enlarge the view or drag it. A focused enlarged illustration also accepts the arrow keys. With reduced motion enabled, the control advances one step at a time. The labels and captions remain available in the still view.
- **Routes** compares ten diagrams. The Pacific views centre the ocean so an eastbound journey stays continuous at the date line. Arrows express direction. The curves omit intermediate stops and their speed carries no duration. The two lines reaching the China coast compare sources of supply. The separate Jiangxi dot marks a tax record.
- **Objects** compares two selected measurements on the same scale. A fabric’s length and a vessel’s diameter cannot tell you their relative bulk. The icons identify types and the bars show the recorded lengths. Each of the [42 catalogue entries](../dist/connected-objects.mjs) links to The Metropolitan Museum of Art and gives its credit. **Open photograph** links to a verified public-domain view for 34 of them. Opening these links requires a connection. The reader does not request external images on load.
- **Investigate** asks 14 questions across the eight readings. Choose the record you would cite, check its wording and open the supporting material. The wrong choice can be a sound source for a different question.
- **Open on the atlas** starts the reading at this stop and its chosen map year. A chapter’s date range and date note explain the choice. Return through the card in the story. When reading another series, opening an illustration and returning to the same story also retains the current stop.
- **Dates and sources** distinguishes evidence for the text from references used to draw the scenes. The drawings use invented details to explain processes. For instance, the decorated rim is an illustration of one possible fit. Photographs, scans and later depictions retain individual credits and captions.

## Coverage and limits

| Measure | History in motion | With this edition |
| --- | ---: | ---: |
| Records, including 290 biographies | 2,118 | 2,148 |
| Guided readings | 111 | 119 |
| Summaries identical to their titles in both languages | 867 | 837 |
| Locally stored, credited image files | 612 | 612 |

The collection adds 30 bilingual histories and expands [30 inherited entries](CONNECTED_DEPTH.md). The revision preserves the old text, dates, locations and credit. The [source notes](../dist/data/connected-depth.json) describe matters of interpretation and disagreement. Title-only entries remain searchable. A low count of those entries would not establish the quality of the rest of the collection.

The 17 new illustrations each have three states. Two earlier illustrations also appear in these readings. [Museum measurements](../dist/connected-gallery.mjs), links to external photos and the original drawings are counted separately from local image files.

The [1600 study](CONNECTED_MING.md) identifies seven places. Open the link alongside the China coverage notice in History view, or compare China from a chapter set in 1600. A court, workshop or customs office establishes a place. These points do not supply a Ming frontier. The study leaves that boundary open. The modern coastlines in the illustrations provide geographic orientation and carry no claim about historical sovereignty.

Progress uses local browser storage. A reader link preserves the investigation, chapter, view and step alongside the map state. Answers and selected object pairs stay on the device. Progress does not sync across browsers. A reader link still works if local saving is unavailable.

## Portable reader

Download [Connected-World.html](Connected-World.html) and open it in a current browser. It includes all eight investigations, 62 underlying records, the route diagrams, object measurements and the Ming study. The place button opens a local reference map. The full atlas supplies the global timeline, notebook and local image archive. External catalogue photographs and original source documents require a connection.

Rebuild with `node scripts/build-connected-preview.mjs` after editing the reader or records. Run `node scripts/browser-portable.mjs` to check that it works offline. The script uses the same modules and local evidence files as the app. It embeds a compressed selection of the data and the Natural Earth reference layers, plus the local D3 distribution and its licence.

## Reproduce the review

Run the [local atlas](../README.md#run-locally). To open the first investigation, append `#year=1200&lang=en&investigation=pacific&chapterIndex=0&lens=picture&phase=0` to the local URL. For the fourth silver diagram, use `#year=1600&lang=zh&investigation=silver&chapterIndex=6&lens=map&phase=3`.

- `npm run check` validates the release files, map indexes and palette, the [assembled records](../tests/connected-corpus.test.mjs) and [reader invariants](../tests/connected-reader.test.mjs).
- `npm run check:connected` uses the real local server, Playwright and Chromium. It checks both languages, all 52 chapters, map labels, evidence choices, object selections, navigation and layout.
- `npm run check:field` checks the earlier illustrations and the return to a running reading. The [general acceptance](../scripts/browser-acceptance.mjs) and [cartography scripts](../scripts/browser-cartography.mjs) exercise the surrounding atlas. Set `ATLAS_BROWSER_TRACE=0` to skip the optional Playwright trace on machines with limited memory. The same assertions and screenshots run in both modes.
- Use the setup in [History in motion](HISTORY_IN_MOTION.md#reproduce-the-checks) for the browser and executable paths. Browser viewport checks do not cover a physical iPhone or a screen reader.
