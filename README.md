# my-lab

> Daily frontend demos, UI experiments, and utility scripts.

- **在线画廊（GitHub Pages）**：https://liam-53.github.io/my-lab/
- **当前收录**：6 个前端页面 · 0 个脚本工具

---

## Web Demos（`web/`）

| 日期 | 名称 | 标签 | 简介 | 链接 |
| --- | --- | --- | --- | --- |
| 2026-12-31 | [英国港口四地标视频展示](./web/2026-12-31-uk-port-landmarks-video) | `HTML` `Video` `3D` `Map` | 英国港口专题地图 4 座等距 3D 地标成片（Premier Inn、Beach Street、Tomline House、Landguard Fort）的 2×2 无框视频展厅，支持独立播控与灯箱放大预览。 | [在线预览](https://liam-53.github.io/my-lab/web/2026-12-31-uk-port-landmarks-video/) · [源码](./web/2026-12-31-uk-port-landmarks-video) |
| 2026-12-29 | [Inertial Calendar Drag](./web/2026-12-29-inertial-calendar-drag) | `HTML` `CSS` `Motion` `Drag & Drop` | 日历事件拖拽时切换为毛玻璃聚焦悬浮卡片，随鼠标/手指拖拽速度产生 3D 惯性倾斜拉伸，松手后通过弹簧物理精准归位。 | [在线预览](https://liam-53.github.io/my-lab/web/2026-12-29-inertial-calendar-drag/) · [源码](./web/2026-12-29-inertial-calendar-drag) |
| 2026-12-28 | [Holographic Platinum Card](./web/2026-12-28-holographic-card) | `HTML` `CSS` `3D` `Motion` | 3D 弹簧物理倾角 + 四层全息彩虹光栅 + 三层棚拍投影的交互式金属黑卡，支持实时定制文案、背景与光学参数。 | [在线预览](https://liam-53.github.io/my-lab/web/2026-12-28-holographic-card/) · [源码](./web/2026-12-28-holographic-card) |
| 2026-12-28 | [3D Assets Grid](./web/2026-12-28-3d-assets-grid) | `HTML` `CSS` `3D Assets` `Clipboard` | 收录 85 个内嵌 WebP 的 3D 图标素材网格墙，点击任意图标一键复制为透明 PNG 到剪贴板。 | [在线预览](https://liam-53.github.io/my-lab/web/2026-12-28-3d-assets-grid/) · [源码](./web/2026-12-28-3d-assets-grid) |
| 2026-12-25 | [Data Landing Page](./web/2026-12-25-doorstep-canvas) | `HTML` `CSS` `Editorial` `Landing Page` | 融合印象派亚麻布油画锚点、粗糙棉纸触感微交互与编辑级数据排版的 True Metrics 品牌官网落地页（原 Doorstep-Canvas）。 | [在线预览](https://liam-53.github.io/my-lab/web/2026-12-25-doorstep-canvas/) · [源码](./web/2026-12-25-doorstep-canvas) |
| 2026-11-27 | [GB·BOY 复古掌机 (GB-handheld-games)](./web/2026-11-27-gb-handheld-games) | `HTML` `Canvas` `Web Audio` `Game` | 零依赖纯原生 Web 高保真拟物复古掌机（GB·BOY DMG-01），支持 160×144 点阵液晶渲染、4 款潮玩换壳、物理卡带插拔动画、8-Bit 芯片音乐与 4 款原创像素游戏。 | [在线预览](https://liam-53.github.io/my-lab/web/2026-11-27-gb-handheld-games/) · [源码](./web/2026-11-27-gb-handheld-games) |

---

## Script Tools（`scripts/`）

| 日期 | 名称 | 标签 | 简介 |
| --- | --- | --- | --- |
| — | 暂无脚本（将新脚本放入 `scripts/YYYY-MM-DD-name/`） | — | — |

---

## 日常新增流程

1. **前端页面**：在 `web/` 下新建 `YYYY-MM-DD-name/`，放入 `index.html`、可选 `preview.png` 和 `README.md`（参考 [`_templates/web-README.md`](./_templates/web-README.md)）。
2. **脚本工具**：在 `scripts/` 下新建 `YYYY-MM-DD-name/`，放入脚本与 `README.md`（参考 [`_templates/script-README.md`](./_templates/script-README.md)）。
3. **自动更新总目录与画廊页**：
   ```bash
   node update-index.mjs
   ```
4. **提交推送**：
   ```bash
   git add . && git commit -m "add: YYYY-MM-DD-name" && git push
   ```
