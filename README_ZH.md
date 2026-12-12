# 普天之下 · World History Atlas

**把故事放回当时的世界。**

一份中英双语历史地图，帮助你了解同一时期世界各地发生的事。沿着地图、时间线和主题导读，探索人物、地点与故事之间的联系。

[**打开在线地图 →**](https://world-history-atlas-guide.web.app/) · [English](README.md) · [致谢与来源](ACKNOWLEDGEMENTS.md) · [参与贡献](CONTRIBUTING.md)

[![在线地图的公元1200年视图：浅色地图、故事栏与并列的区域时间线](docs/images/atlas-live-2026-11-11.jpg)](https://world-history-atlas-guide.web.app/)

*2026年11月11日在线界面截图（英文）。以地图为中心，采用浅色底色与红色点缀，将故事卡片和区域时间线放在地图旁，便于对照阅读。*

## 开发预览 · 2026 年 12 月

**[相连的世界](docs/CONNECTED_WORLD.md)** · 转动瓷片寻找纹样的断口，沿水道走进波托西的磨坊，或跟着一根纬线穿过织机。打开**主题阅读 → 相连的世界**，探索八条导读、17 幅新图解、十幅路线图和 42 件馆藏。[下载单文件导读](docs/Connected-World.html) · [观看 30 秒预览](docs/images/connected-world.mp4)。

**[图说历史](docs/HISTORY_IN_MOTION.md)** · 试听贾湖骨笛的七个合成参考音，沿着地下暗渠看水从山脚流向果园，或把卡尔弗特岛的脚印按长宽画在图上。打开「主题阅读 → 图说历史」，浏览九幅互动图解和六条导读。这次新增了 15 篇考古故事、12 篇人物传记和 43 幅附来源的图像。[观看 25 秒动画预览](docs/images/history-in-motion.mp4)。

**谁养活了城里人？** 从宋代街市到卡霍基亚，看看两地的人怎样把收成送进城。拖动时间轴，查看两则故事在哪些年份重叠。本分支新增 14 组中英双语对读、一条串联七处早期遗址的导读，以及五轮年代挑战。

**沿着时间轴看疆域变化。** 切换年份时，同一地图单元沿用同一种颜色。可在有年代依据的历史轮廓与固定的 2022 年地图之间切换，也可隐藏故事图钉查看边界。[地图更新、示例与资料局限](docs/MAP_CONTINUITY_2026_12_12.md)。

[界面预览与体验步骤](docs/ATLAS_REVIEW_2026_12_12.md) · [对读史料](docs/WORLD_PAIRS.md) · [内容覆盖情况](docs/WORLD_CONTENT_AUDIT.md) · [江山时序更新评估](docs/JIANGSHAN_REVIEW_2026_12_12.md)

## 可以怎样探索

- **看看同一时期的世界。** 选择年份，按地区和主题搜索，并列比较各地的国家与王朝。
- **沿着人物与地点读历史。** 浏览人物生平和地点资料，在地图上追踪有年代记录的事件。
- **用中文或英文阅读。** 跟随短篇导读，也可以分章探索较长的主题序列。
- **查看图像与证据。** 精选肖像、实物和文献图像均附图像年代、来源链接及各自的使用条件。
- **留下自己的笔记。** 在浏览器中收藏条目、记录想法，再导出笔记本。

内容仍在持续扩充，目前为选择性收录。历史地图有各自的年代和适用范围；地图上的空白不表示那里没有人或没有历史。

## 开发近况 · 2026年11月

**V19 / 0.25.0。** 地图按所选年份加载历史地图数据，通过浏览器前进与后退恢复探索位置；搜索时保留输入框，主动打开后再显示结果列表。分享链接会保留可选图层和区域对照设置。新增中英双语导读，将四段水、公共卫生与防灾史联系起来。图集共含 **2,091 条记录、104 篇导读和 569 幅图像，覆盖 1,046 条记录（50.02%）**，已达到半数条目配图的目标。[版本变更与核验](docs/V19_RELEASE.md) · [江山更新审阅](docs/JIANGSHAN_REVIEW_2026_11_30.md) · [新增研究与来源](docs/V19_PUBLIC_HEALTH_RESEARCH.md) · [图像覆盖清单](dist/data/visual-coverage-v19.json)。

[V18 发布记录](docs/V18_RELEASE_1025.md) · [V18 配图扩充记录](docs/V18_VISUAL_EXPANSION.md)。

Firebase 是主要在线地址。旧的 [GitHub Pages](https://haitaowu12.github.io/world-history-atlas/) 和 GPT Site 链接可能仍显示较早版本。2026年11月暂停使用 GitHub Actions；12月前不要触发或重试工作流。

## 为什么做这个项目

最初是想给女儿讲历史故事。我希望用中文和英文，把那个时代的人怎样生活、世界其他地方同时发生着什么，一起讲给她听，让她认识更广阔的世界，也与自己的中华文化保持联系。

DeanChensj 和贡献者们的[江山时序（Jiangshan Map）](https://github.com/DeanChensj/jiangshan-map)让我看到了实现这个想法的具体方式。在 OpenAI Codex 的帮助下，我做出了普天之下，希望与其他家长、学习者，以及喜欢把历史放回更大背景中理解的人分享。

Tony Wu

## 来源与致谢

特别感谢 **DeanChensj 和江山时序的贡献者们**。他们的工作不仅提供了灵感；本项目也使用并改编了注明归属的江山叙述、翻译、地名资料和人物纪事。普天之下独立维护，也欢迎探索[江山时序原版地图](https://deanchen.me/jiangshan-map/)。

[致谢与来源](ACKNOWLEDGEMENTS.md)列出了地图背后的项目、地图作者、数据提供者和资料机构。欢迎历史纠错，以及来自不同地区的观点。

## 本地运行

需要 Node.js 22 或更新版本及 Python 3，无需安装依赖或编译应用。

```sh
git clone https://github.com/haitaowu12/world-history-atlas.git
cd world-history-atlas
npm run serve
```

打开 http://127.0.0.1:8080。运行 `npm run check` 检查应用和数据。仓库中已提交的 `dist/` 目录即为静态应用。

## 参与贡献与内容使用

欢迎通过 [GitHub Issues](https://github.com/haitaowu12/world-history-atlas/issues) 提交历史纠错、翻译建议或使用问题。历史纠错请附条目链接或标题，以及支持修正的来源。修改资料前请阅读[贡献指南](CONTRIBUTING.md)和[数据政策](docs/DATA_POLICY.md)。

原创应用代码和项目文档采用 [MIT](LICENSE)，原创历史叙述和教学内容采用 [CC BY 4.0](docs/CONTENT_LICENSE.md)。导入材料与依赖保留各自的声明；图像另有[逐文件署名与使用条件](dist/assets/history-media/NOTICE.md)。本仓库包含多种许可，MIT 和 CC BY 均不覆盖全部文件。

作者：[Tony Wu](https://tony-wu-home.web.app/) · [更多项目](https://tony-wu-home.web.app/#work)
