# True Metrics — Editorial Oil & Data Landing Page

> 融合印象派亚麻布油画锚点、粗糙棉纸触感微交互与编辑级数据排版的 True Metrics 品牌官网落地页（原 Doorstep-Canvas）。

- **日期**：2026-12-25
- **标签**：`HTML` `CSS` `Editorial` `Landing Page`
- **预览**：https://liam-53.github.io/my-lab/web/2026-12-25-doorstep-canvas/

Responsive marketing website for **True Metrics** (`Deliver Successfully` — last-50-meter delivery entrance coordinate mapping platform), blending impressionist oil-on-linen visual anchors with crisp editorial data communication and tactile rough-paper micro-interactions.

## Full-Page Preview

![True Metrics Full-Page Preview](previews/full-page-preview.png)

## Directory Structure

```text
Doorstep-Canvas/
├── index.html                  # Self-contained responsive website (HTML + CSS + vanilla JS)
├── README.md                   # Project overview & local preview guide
├── DESIGN_CONTEXT.md           # Full design tokens, art-direction rules & iteration context for future sessions
├── assets/                     # 8 unique WebP oil painting plates (zero duplicates, ~2.0 MB total)
│   ├── hero-plate.webp         # 1. Hero atmospheric impressionist landscape
│   ├── plat-pinpoint-plate.webp# 2. Platform Tab 01 — Aerial European courtyard gouache/oil
│   ├── plat-routes-plate.webp  # 3. Platform Tab 02 — Pearlescent morning mist & tree-lined avenue
│   ├── plat-prove-plate.webp   # 4. Platform Tab 03 — Sunlit linen & misty horizon
│   ├── plat-measure-plate.webp # 5. Platform Tab 04 — Warm alabaster morning sky & slate water
│   ├── impasto-plate.webp      # 6. Impact — Full-bleed dark mineral slate-blue impasto canvas
│   ├── integrations-plate.webp # 7. Integrations — Sunlit parchment mist with sage grass & wildflowers
│   └── twilight-plate.webp     # 8. Closing — Dusk oil horizon blending seamlessly into #13202C footer
└── previews/                   # Verified desktop (1440×900) & mobile (390×844) snapshots
    ├── full-page-preview.png
    ├── platform-tab1-pinpoint.png
    ├── platform-tab2-routes.png
    ├── platform-tab3-prove.png
    ├── platform-tab4-measure.png
    ├── impact-ledger.png
    ├── integrations-folio.png
    └── mobile-platform.png
```

## Local Preview

No build step or package installation is required.

- **Direct open**: Double-click `index.html` in Finder, or open it in any modern browser.
- **Local static server (recommended)**:
  ```bash
  python3 -m http.server 8080
  # Open http://localhost:8080
  ```

## Interactive Capabilities Included

1. **Hero (`#top`)**: Floating glass pill navbar with scroll transition, gentle parallax oil landscape (`respects prefers-reduced-motion`), and lower-right verified door pin anchor jumping directly to `#features`.
2. **KPI Proof Strip**: 4-column editorial serif metrics (`–38%`, `+12`, `1.5 m`, `4.2 min`) with bare linear icons and pointer-reactive rough-paper hover grain.
3. **Platform Workbench (`#features`)**:
   - Unified fused Architectural Cadastre Folio with an integrated 4-tab horizontal rail (`01–04`, locked height across all tabs for `0px` layout shift).
   - **Tab 01 (`Pinpoint entrances`)**: Painted European courtyard with 5 click-only named entrance pills (`Courtyard`, `Archway`, `Garden`, `Canal`, `Lobby`), collision-aware static telemetry callout, and synced right-hand specimen index.
   - **Tab 02 (`Plan smarter routes`)**: Unboxed serif stats & dwell comparison bars directly over `plat-routes-plate.webp`.
   - **Tab 03 (`Prove every drop`)**: Unboxed threshold verification metrics & 5-row Berlin Mitte handoff table directly over `plat-prove-plate.webp`.
   - **Tab 04 (`Measure what matters`)**: Interactive 12-week failed-delivery curve directly over `plat-measure-plate.webp` with hoverable weekly nodes.
4. **Impact Efficiency Ledger (`#impact`)**: Borderless ivory editorial ledger set directly onto the full-bleed dark impasto oil canvas with live `1 route` / `100-van depot` scale switcher.
5. **Coverage (`#coverage`)**: Borderless hairline 3-metric band + 5-city switcher (`Berlin`, `London`, `Paris`, `Amsterdam`, `New York`) driving an animated 4-pigment stacked entrance distribution bar.
6. **Integrations (`#integrations`)**: Balanced 45:55 layout with rough-paper selectable stack items (`REST & Batch API`, `Mobile SDK`, `Live Webhooks`) and an unboxed archival code sheet directly over `integrations-plate.webp` with working `Copy` button.
7. **Demo Modal**: Accessible walkthrough request modal with email validation, Escape/backdrop close, and focus restoration.
