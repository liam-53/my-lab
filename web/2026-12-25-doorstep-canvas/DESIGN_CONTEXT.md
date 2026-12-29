# True Metrics — Design System & Continuation Context

> **For future sessions**: Read this document before editing `index.html` or generating new assets so every established aesthetic decision, constraint, and engineering invariant stays intact.

---

## 1. Brand & Content Constraints
- **Brand**: `True Metrics` — *"Deliver Successfully. Precise entrance coordinates mapped via couriers' mobile devices. Built for the last 50 meters."*
- **Language**: English UI copy (unless the user explicitly requests localization).
- **Partner Marks**: Fictional studio-safe marks (`Norden`, `Kestrel`, `Varo`, `Solis`) — do not re-introduce third-party corporate logos unless requested.
- **Core Philosophy**: Art serves as deliberate focal atmosphere, **not** visual noise; crisp editorial data communication (metrics, coordinates, dwell comparisons, weekly curves, API schemas) remains front and center.

---

## 2. Visual Design Tokens

### Color System
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--canvas` | `#f8f7f4` | Warm archival linen primary page background |
| `--canvas-soft` | `#f2f0ea` | Soft tonal wash |
| `--surface` | `#ffffff` | High-key paper lift |
| `--rail` | `#e6e3dc` | Architectural structural vertical/horizontal hairlines |
| `--ink-heading` | `#181d22` | Primary headings & serif numerals |
| `--ink-body` | `#4b525a` | Body copy (WCAG AA compliant) |
| `--ink-muted` | `#5c636c` | Secondary labels & metadata |
| `--accent` | `#b5532f` | Terracotta primary accent (AA-safe on light) |
| `--accent-warm` | `#c86c49` | Decorative beacons, chart strokes, warm hover glow |
| `--peach-bg` / `--peach-ink` | `#f8ebe4` / `#9d4525` | Eyebrow badges & monospace gate-code chips |
| `--blue-bg` / `--blue-ink` | `#e7eefb` / `#2f56b4` | Platform & Integrations section badges |
| `--footer-bg` | `#13202c` | Sampled verbatim from bottom edge of `twilight-plate.webp` for seamless horizon-to-footer blend |

### Typography
- **Editorial Display / Italic / Tab & Card Titles / KPI Numerals**: `Newsreader` (Google Fonts optical sizing `6..72`, upright + italic, `font-variant-numeric: lining-nums tabular-nums`) — used consistently across all section headings (including `#impact`), Platform/Integrations tab titles (`.platform-tab`, `.int-tab-name`), and address headers (`.hero-pin-main`, `.stop-addr`)
- **UI & Body Sans**: `Inter` (`300 / 400 / 500 / 600`)
- **Coordinates / Specs / Code**: `JetBrains Mono` (`400 / 500`)

### Tactile Rough-Paper Interaction System
Three seamless fixed-size SVG data-URI textures tiled cleanly (no live SVG `filter` on scroll containers; `pointer-events: none`; text elevated at `z-index: 1`):
- `--paper-grain-fine`: `baseFrequency="1.45"`, `numOctaves="3"`, subtle warm umber speckle (`alpha 0.075`)
- `--paper-grain-tooth`: `baseFrequency="1.08"`, `numOctaves="4"`, `feDiffuseLighting` (`lighting-color="#fffef9"`, `surfaceScale="0.52"`, `elevation="66"`) — produces genuine fine cold-press cotton paper tooth without plaster bumpiness
- `--paper-grain-macro`: `baseFrequency="0.022 0.032"`, `alpha 0.032` — subtle large-scale tone warmth
- Paired with damped pointer-tracking (`--px`, `--py`, lerp `0.16`, stops `requestAnimationFrame` immediately when settled, disabled under `prefers-reduced-motion: reduce`).

---

## 3. Established UI & Art-Direction Rules (Confirmed by User)
1. **Unboxed Direct-on-Canvas Composition (No White Card Cages)**:
   - Do **not** wrap oil-backed modules (`Platform` Tabs 2–4, `Impact` ledger, `Integrations` code sheet) inside opaque white card boxes. Set typography, hairlines, bars, tables, curves, and code directly onto each module's luminous oil painting using whisper-soft directional scrims only where needed for WCAG AA contrast.
   - On dark impasto (`#impact`), set the `Route Efficiency Ledger` directly in ivory/terracotta with hairline rules and no glass-rectangle box border.
2. **Unique Oil Backdrop per Scene (Zero Reuse)**:
   - Every painted stage across the page uses its own distinct painting (`8` unique WebP plates in `assets/`). Never recycle the same backdrop across multiple tabs or sections.
3. **No Orange Left Accent Stripe on Tab Lists**:
   - Both `Platform` sidebar tabs (`01–04`) and `Integrations` tabs use **warm rough-paper surface fill** (`#fdfcf7` + cotton grain + subtle top/bottom inner bevel) to indicate the active selection, with lighter paper grain on hover — no orange vertical indicator bar.
4. **Bare Linear KPI Icons**:
   - The 4 KPI cards use bare stroke SVG icons directly on the canvas (no white icon square containers).
5. **Minimal Explanatory Micro-Text in Platform**:
   - Avoid explanatory subtitle paragraphs inside `Platform`; let interactive graphics, pins, bars, tables, and curves communicate directly.
6. **Zero Visual Bounce (Locked Geometry)**:
   - Platform fuses its 4-column horizontal tab rail (`01–04`) directly inside the top of `.platform-art-stage` (no separate `Platform` eyebrow pill or redundant stage headline): on Tabs 02–04 the oil canvas extends seamlessly behind the translucent vellum tabs while the active tab opens directly into the painting (`border-bottom: transparent`); on Tab 01 the active tab lifts cleanly onto warm cotton paper. `.platform-art-stage` is locked to `height: 546px` (`> 1060px`), `height: 598px` (`761px–1060px`), and `height: 662px` (`<= 760px`) so switching across all 4 Platform tabs has **0 px layout shift**. Tab 01 uses click-only named entrance pills (`Courtyard`, `Archway`, `Garden`, `Canal`, `Lobby`) synced 1:1 with the square courtyard plate and right-hand specimen index.
   - `.code-pre` keeps `min-height: 238px` so switching `REST / Mobile SDK / Webhooks` never shifts height.
7. **Image Generation Policy**:
   - Always use the **host built-in `image-generator`** (`0` Oil credits). Local `oiloil-image.mjs pref` is set to `host`. Do not spend Oil credits unless explicitly instructed by the user.

---

## 4. Asset Map & Provenance

| File | Section | Description & Source |
| :--- | :--- | :--- |
| `assets/hero-plate.webp` | Hero (`#top`) | Impressionist morning landscape (253 KB) |
| `assets/plat-pinpoint-plate.webp` | Platform Tab 01 | Elevated European courtyard gouache/oil painting with arched gate & terracotta path (387 KB) |
| `assets/plat-routes-plate.webp` | Platform Tab 02 | High-key pearlescent morning mist & sunlit avenue trees — host `image-generator` (56 KB) |
| `assets/plat-prove-plate.webp` | Platform Tab 03 | High-key linen morning mist & pale sage/slate horizon — host `image-generator` (112 KB) |
| `assets/plat-measure-plate.webp` | Platform Tab 04 | Luminous alabaster morning sky melting into peach-ochre & pale slate water — host `image-generator` (123 KB) |
| `assets/impasto-plate.webp` | Impact (`#impact`) | Full-bleed dark mineral slate-blue impasto oil canvas (645 KB) |
| `assets/integrations-plate.webp` | Integrations (`#integrations`) | Sunlit cream parchment mist framed by sage grass & ochre wildflowers — host `image-generator` (74 KB) |
| `assets/twilight-plate.webp` | Closing (`#closing`) | Dusk oil landscape blending into `#13202c` matte dark footer (354 KB) |

*(Earlier experimental prototypes from the design exploration remain untouched under `/Users/lee/Desktop/QA/` for historical reference: `true-metrics/`, `true-metrics-art/`, `true-metrics-art-web/`, `true-metrics-unified/`.)*

---

## 5. Verification Habit & Next-Step Ideas
- **Verification**: After editing `index.html`, run `shoot.mjs` on affected desktop (`1440×900`) and mobile (`390×844`) sections to confirm zero console errors, zero horizontal overflow, zero broken images, WCAG contrast safety, and equal heights across tab switches.
- **Natural Future Enhancements**:
  1. Refactor single-file `index.html` into a componentized Vite / Next.js / Astro codebase if expanding into multi-page docs, pricing, or live interactive demo routes.
  2. Connect the Demo Walkthrough modal form to a real endpoint (e.g., Formspree, Resend, or CRM webhook).
  3. Add optional bilingual switch (`EN / 中文` with editorial Songti pairing such as `Noto Serif SC`).
  4. Replace mock Berlin stops / GeoJSON payloads with live API data when backend endpoints are ready.
