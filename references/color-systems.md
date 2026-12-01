# Color Systems & Sanzo Wada 60-30-10 Token Architecture

Sanzo Wada's *Haishoku Sōkan* provides 348 historically balanced 2-, 3-, and 4-color harmonies. To make them work seamlessly in **software UIs**, treat them through the **60-30-10 architectural rule** rather than painting raw saturated swatches across entire screens.

---

## 1. The 60-30-10 UI Mapping

| Share | Role | Tokens | Source |
|---|---|---|---|
| **60%** | Calm Canvas & Primary Surfaces | `--wada-bg`, `--wada-surface` | Warm Washi (`#fbf9f5` + 3% tint) in Light; Sumi Ink (`#0d0d0f` + 4% tint) in Dark |
| **30%** | Structure, Chrome & Legible Ink | `--wada-surface-subtle`, `--wada-border`, `--wada-text`, `--wada-text-muted` | Tinted neutral ladder + high-contrast ink (`>= 4.5:1` / `>= 12:1`) |
| **10%** | Chromatic Brand & Interactive Focal | `--wada-primary`, `--wada-secondary`, `--wada-accent`, `--wada-text-on-*` | Directly from the chosen Wada combination (`c0`, `c1`, `c2`) |

### Critical Contrast Rule
Many Wada combinations (such as **#1 English Red `#d96629` & Cerulian Blue `#0093a5`**, contrast `1.03:1`) are **tonally adjacent** harmonies meant for side-by-side color fields, textiles, or illustration—**not** text-on-background pairs.
- Always derive `--wada-text` and `--wada-text-on-*` via `getUiTokens()` / `getTextContrastColor()` so text contrast stays `>= 4.5:1`.
- Only pair two Wada palette colors directly as `text` on `background` when `getAccessiblePair(palette).passesAA` is `true` (`>= 4.5:1`).

---

## 2. Semantic Token Schema

Use `node scripts/generate_ui_tokens.js --palette <ID> --format css` (or `getUiTokens(id)`) to emit all semantic tokens:

- `--wada-bg`: Page background canvas
- `--wada-surface`: Elevated cards, modals, input backgrounds
- `--wada-surface-subtle`: Pill chips, table headers, secondary wells
- `--wada-border`: 1px structural dividers & card strokes
- `--wada-text`: Primary headings and body copy (`>= 12:1` on canvas)
- `--wada-text-muted`: Secondary descriptions, captions, metadata (`>= 4.5:1` on surface)
- `--wada-primary` / `--wada-text-on-primary`: Primary CTAs, active tabs, selected states
- `--wada-secondary` / `--wada-text-on-secondary`: Secondary highlights, data series 2, tag accents
- `--wada-accent` / `--wada-text-on-accent`: Badges, callouts, focus highlights, data series 3

---

## 3. Curated Wada Palettes by Product Domain

Verified directly from `data/combinations.json`:

| Domain / Aesthetic | Palette # | Colors & Hex | Max Contrast | Best UI Application |
|---|---|---|---|---|
| **Editorial / Luxury Publishing** | `#6` | Grenadine Pink (`#f48067`), Deep Indigo (`#051230`) | `7.16:1` (AAA) | Deep Indigo primary/headers + Grenadine accent CTAs on warm Washi |
| **Modern Studio / Wellness** | `#84` | Seashell Pink (`#fdd4bd`), Deep Slate Green (`#112f2c`) | `10.45:1` (AAA) | Deep Slate Green primary + Seashell warm surface tint |
| **Creative / Bold Brand** | `#42` | Yellow Ocher (`#e2b540`), Violet (`#4f4086`) | `4.53:1` (AA) | Violet buttons/badges + Yellow Ocher highlight tags |
| **Botanical / Data Visualization** | `#156` | Olive Ocher (`#d6b43e`), Cobalt Green (`#96d1aa`), Violet (`#4f4086`) | `4.98:1` (AA) | 3-series charts, category pills, SaaS workspace |
| **Organic / Heritage Brand** | `#3` | Raw Sienna (`#bb7125`), Pale Lemon Yellow (`#ffefae`) | `3.31:1` | Warm artisanal cards, culinary/craft storefronts (pair text with `#141416`) |
| **Rich Sovereign / Multi-Category** | `#348` | Olive Buff (`#c1c494`), Cossack Green (`#437742`), Deep Slate Olive (`#253122`), Cotinga Purple (`#501345`) | `7.62:1` (AAA) | Multi-role dashboards, dark-mode accents, portfolio themes |

---

## 4. Dark Mode Calibration

When switching to Dark Mode (`.dark`):
- Never invert `#ffffff` to `#000000` pure black — use tinted obsidian (`#0d0d0f`–`#16161a`) so shadows and 1px borders remain distinguishable.
- Step surface luminance **upward** for elevation:
  - Canvas: `--wada-bg` (darkest)
  - Card: `--wada-surface` (slightly lighter)
  - Hover / Well: `--wada-surface-subtle` (lighter still)
- Re-verify `--wada-text-on-primary` automatically using `getTextContrastColor()`, because a bright pastel Wada primary may require `#141416` dark text even inside a dark-themed app.
