# Wada Color Studio (和田 三造 色彩研究所)
### *A Dictionary of Color Combinations (配色総鑑)*

[![GitHub Pages](https://img.shields.io/badge/Live_Demo-GitHub_Pages-22c55e?style=for-the-badge&logo=github)](https://kaushalboii.github.io/color-combinations/)
[![Release](https://img.shields.io/badge/Release-v1.6.4-blue?style=for-the-badge)](https://github.com/kaushalboii/color-combinations/releases)
[![3D WebGL](https://img.shields.io/badge/3D_Engine-Three.js_r128-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)
[![Sponsor](https://img.shields.io/badge/Sponsor-kaushalboii-ea4aaa?style=for-the-badge&logo=github-sponsors)](https://github.com/sponsors/kaushalboii)

> **Quick Guides:** [Agent UI Skill (`SKILL.md`)](SKILL.md) • [Lookbook](COLOR_COMBINATIONS_LOOKBOOK.md) • [Fashion Styling Guide](FASHION_STYLING_GUIDE.md) • [Interior Design Guide](INTERIOR_DESIGN_GUIDE.md) • [Contributing](CONTRIBUTING.md)

An interactive, responsive digital laboratory and complete historical archive of the **348 color combinations** and **159 unique colors** created by Japanese artist, costume designer, and color theorist **Sanzo Wada** (和田 三造, 1883–1967).

Originally published across six volumes in the 1930s as *Haishoku Sōkan* (配色総鑑), Wada's harmonies pioneered modern color theory by synthesizing traditional Japanese plant and mineral pigments with Western avant-garde movements. In 1954, Wada earned international acclaim by winning the **Academy Award for Best Costume Design** for Teinosuke Kinugasa’s *Gate of Hell* (地獄門).

**Live Studio Web Application**: **[https://kaushalboii.github.io/color-combinations/](https://kaushalboii.github.io/color-combinations/)**

---


https://github.com/user-attachments/assets/d53b5703-87c0-452c-93e0-40017369f17b


---

## 🧠 Use as an AI Agent UI & Color Skill (`SKILL.md`)

Use this repository directly as a portable **AI Agent Skill** (compatible with **Antigravity**, **Claude Code**, **OpenAI Codex**, **Cursor**, and **GitHub Copilot**) so any project automatically gets clean UI layout architecture, 8px spacing rhythm, WCAG AA/AAA contrast verification, and Sanzo Wada 60-30-10 color tokens.

### Install into Any Project
```bash
# Via Skills CLI (once pushed to GitHub)
npx skills add https://github.com/kaushalboii/color-combinations

# Or copy / symlink into your project's agent skills folder:
# Antigravity / Universal: .agents/skills/wada-ui-design/
# Global Antigravity:      ~/.gemini/config/skills/wada-ui-design/
# Claude Code:             .claude/skills/wada-ui-design/
```

### Generate Light & Dark UI Tokens from CLI
```bash
# Output WCAG-verified Light + Dark CSS variables for Palette #6
node scripts/generate_ui_tokens.js --palette 6 --format css

# Output Tailwind theme extension or JSON tokens (React, Flutter, Compose, SwiftUI)
node scripts/generate_ui_tokens.js --palette 84 --format tailwind
node scripts/generate_ui_tokens.js --hue blue --min-contrast 4.5 --format json
```

Skill specification & progressive references:
- [`SKILL.md`](SKILL.md) — Core UI design workflow and pre-delivery audit checklist
- [`references/ui-architecture.md`](references/ui-architecture.md) — Layout archetypes, 8px spacing, typography scale, responsiveness, and required states
- [`references/color-systems.md`](references/color-systems.md) — 60-30-10 semantic tokens, domain palette picks, and WCAG rules
- [`references/components-and-motion.md`](references/components-and-motion.md) — Elevation ladder, component specs, and reduced-motion rules
- [`references/platform-recipes.md`](references/platform-recipes.md) — React/Next.js + Tailwind, Vanilla HTML/CSS, and native mobile token recipes

---

## 📦 Package Installation (npm & GitHub Packages)

Install the complete dataset, dynamic UI theme engine, and Tailwind CSS plugin directly into any React, Vue, Svelte, Next.js, or Node project:

```bash
# Via GitHub Packages:
npm install @kaushalboii/color-combinations

# Or direct from GitHub:
npm install git+https://github.com/kaushalboii/color-combinations.git
```

### JavaScript / TypeScript Integration:
```javascript
import { getPalette, getRandomPalette, applyTheme, getAccessiblePair } from '@kaushalboii/color-combinations';

// 1. Get a specific historical Japanese harmony (e.g., #6 Grenadine Pink & Deep Indigo)
const palette = getPalette(6);

// 2. Automatically inject Wada CSS variables into your DOM (--wada-primary, --wada-secondary, --wada-accent):
applyTheme(palette);

// 3. Guaranteed accessible text & background pair (WCAG AA/AAA):
const { background, text, ratio } = getAccessiblePair(palette);
console.log(`Contrast ratio: ${ratio}:1, Background: ${background}, Text: ${text}`);
```

### Tailwind CSS Plugin:
```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{html,js,jsx,tsx}'],
  plugins: [
    require('@kaushalboii/color-combinations/tailwind')
  ]
};
```
```html
<!-- Use Wada semantic utility classes anywhere in your UI -->
<div class="bg-wada-primary text-wada-on-primary p-6 rounded-2xl shadow-md">
  <button class="bg-wada-secondary text-wada-on-secondary px-4 py-2 rounded-xl border border-wada-accent">
    Wada Harmony
  </button>
</div>
```

---

## 📚 Standalone Design Manuals & Specifications (.md)

In addition to the interactive WebGL studio, this repository includes three comprehensive, standalone design manuals available as native markdown specifications:

| Specification Manual | Markdown File | Target Discipline | Core Features & Blueprints | Direct Links |
| :--- | :--- | :--- | :--- | :--- |
| **Interior Design Manual** | [`INTERIOR_DESIGN_GUIDE.md`](INTERIOR_DESIGN_GUIDE.md) | Interior Architecture & Spatial Design | • Architectural 60-30-10 distribution rule<br>• 5 complete room blueprints (Living, Bedroom, Kitchen, Library, Onsen Bath)<br>• Material specifications (oak, walnut, travertine, brass, washi)<br>• Calibrated lighting temperatures (2200K Sumi to 5000K Daylight) | [📖 Read on GitHub](https://github.com/kaushalboii/color-combinations/blob/main/INTERIOR_DESIGN_GUIDE.md)<br>[📄 Local File](INTERIOR_DESIGN_GUIDE.md) |
| **Fashion Styling Guide** | [`FASHION_STYLING_GUIDE.md`](FASHION_STYLING_GUIDE.md) | Apparel, Runway & Wardrobe Styling | • Sartorial 70-20-10 proportion framework<br>• Wada's 1954 Oscar-winning costume design (*Gate of Hell*)<br>• Textile physics (melton wool, silk, linen, cordovan leather)<br>• 10-piece seasonal capsule wardrobe matrix | [📖 Read on GitHub](https://github.com/kaushalboii/color-combinations/blob/main/FASHION_STYLING_GUIDE.md)<br>[📄 Local File](FASHION_STYLING_GUIDE.md) |
| **Curated Master Lookbook** | [`COLOR_COMBINATIONS_LOOKBOOK.md`](COLOR_COMBINATIONS_LOOKBOOK.md) | Unified Cross-Discipline Showcase | • Master lookbook of 25+ iconic Wada harmonies<br>• Dual paired specification: 1 Architectural Blueprint + 1 Haute-Couture Outfit per palette<br>• Exact color roles, HEX, CMYK, and material finish guide | [📖 Read on GitHub](https://github.com/kaushalboii/color-combinations/blob/main/COLOR_COMBINATIONS_LOOKBOOK.md)<br>[📄 Local File](COLOR_COMBINATIONS_LOOKBOOK.md) |

---

## Interactive 3D Spatial Visualizer (Three.js WebGL)

The studio includes real-time, interactive **3D WebGL models** that translate historical color combinations into physical three-dimensional spaces and garments:

```
                  +Y (Height)
                   |
     [ARC LAMP]    |   BACK WALL (60% C0)
  [-1.9, 3.1, -0.3]|   [0, 2.7, -2.4]
       o===========+==========o
       |           |          |
       |     [GALLERY ART]    |
       |     (C0 + C1 + C2)   |
       |                      |       [2.9, 0.4, 1.4]
       |      3-SEATER SOFA   |        ACCENT CHAIR (10% C2)
       |        (30% C1)      |         /
       |   [0.0, 0.32, 0.0]   |        /
       |                      |       /
       |       COFFEE TABLE   |      /
       |      [0, 0.46, 1.45] |     /
       o======================+====o___ +X (Width)
      /   FLUTED WOOL RUG     |
     /    [0, 0.015, 0.6]     |
    /
  +Z (Depth / Camera View)
```

### 1. Architectural Living Room 3D Spatial Model
- **60% Wall Envelope ($C_0$):** Architectural back wall and left return wall with procedural Washi / limewash plaster bump map (`roughness: 0.88`), dark smoked oak skirting baseboards, and a floor-to-ceiling corner architectural window with double mullions and mist garden backdrop.
- **30% Low-Profile Japandi Modular Sofa ($C_1$):** Upholstered lounge sofa on a solid smoked walnut platform plinth with 3 seat cushions, angled backrest, wide armrests, and procedural woven fabric bump mapping (`roughness: 0.72`).
- **10% Accent Furniture & Pillows ($C_2$):** Sculptural accent lounge chair angled at $-37^\circ$ with brass leg caps, plus dual organically angled throw pillows.
- **Honed Dark Stone Table & Ikebana Vase:** Cylindrical pedestal table with handcrafted stoneware vase, green pine branch, and open Wada color harmonies catalogue.
- **Designer Brass Arc Lamp:** Segmented tubular brass stem with bell shade containing a calibrated point light emitter casting soft, real-time depth shadows across the hardwood parquet floor and rug.
- **Procedural Hardwood Floor & Contact Shadows:** White oak plank floor texture generated dynamically in Canvas with realistic grain and bevel seams, grounded by ambient occlusion contact shadows.
- **Circadian Lighting Simulation:** Dynamically test rooms under 4 calibrated lighting temperatures:
  - **Warm Evening (2700K):** Soft incandescent amber glow (`#ffdf9e`) with warm ceiling bounce.
  - **Studio Daylight (5000K):** Crisp neutral natural sun exposure (`#ffffff`) with sky-blue ambient fill.
  - **Golden Hour (3200K):** Low-angle sunbeam contrast with elongated architectural shadows (`#ffc278`).
  - **Sumi Midnight (2200K):** Atmospheric Tanizaki chiaroscuro celebrating Japanese shadows (`#ff9933`).
- **Camera Angle Presets & Turntable Auto-Rotate:** One-click switching between `Perspective 45°`, `Front View`, `Top-Down Plan`, and `Lounge Focus`, plus a dedicated 360° turntable auto-rotation mode.

### 2. Fashion Runway Atelier Mannequin 3D Model
- **70% Tailored Outerwear ($C_0$):** Responds dynamically to 3 distinct sartorial silhouettes:
  - `Smart Casual`: Single-breasted tailored wool overcoat with notched lapels, padded shoulders, pocket flaps, and angled sleeves.
  - `Workwear`: Boxy chore jacket with spread collar, twin utility chest patch pockets, and dropped shoulders.
  - `Haori / Kimono`: Contemporary Japanese duster coat with wide draped sleeves and folded kimono front band.
- **20% Inner Knitwear ($C_1$):** High-neck ribbed sweater with tactile fabric weave bump map (`roughness: 0.78`).
- **10% Tailored Trousers & Accessories ($C_2$):** Straight-leg pleated wool trousers with pressed crease line, plus a structured leather tote bag with brass hardware.
- **Calfskin Leather Footwear:** Polished oxford shoes with leather welt and specular shine.
- **Showroom Runway Dais:** Dark terrazzo podium with chamfered brushed brass rim, radial contact shadow, and ambient floor ring.
- **3-Point Studio Lighting:** Directional key softbox with soft shadow mapping, diffused cool fill light, and warm golden rim/contour backlight.
- **Camera Angle Presets & Turntable Auto-Rotate:** `Full Body 45°`, `Front Runway`, `Profile Side`, and `Torso Detail`, with 360° turntable auto-rotation.

### 3. Touch & Mouse Navigation Controls
- **Rotate $360^\circ$:** Click & drag (Desktop) or single-finger swipe (Mobile), with smooth inertia damping.
- **Auto-Rotate Toggle:** Click the **Rotate** button for smooth 360° showroom turntable preview.
- **Zoom / Dolly:** Mouse scroll wheel or two-finger pinch.
- **Color Slot Swap:** Click **Swap Color Slots** to dynamically rotate assignments across 60%, 30%, and 10% surfaces with zero reload.
- **3D / 2D Toggle:** Seamlessly switch between the **3D Spatial Model** and the **2D Blueprint**.

---

## In-Place Quick Inspector (Zero-Scroll Exploration)

Never lose your position while exploring:
- Clicking any combination card in the gallery opens an instant modal inspector **right where you are**.
- Test 3D Rooms, 3D Fashion Mannequins, 2D Blueprints, UI Mockups, Swatch values, and WCAG Contrast without scrolling back to the top.
- Keyboard navigation: use <kbd>←</kbd> and <kbd>→</kbd> arrow keys to browse adjacent combinations inside the inspector.

---

## Minimalist, Responsive Design System

- **Clean Card Hierarchy:** Restored clean, uncluttered card aesthetics. Each card features palette ID (`№`), color count badge, bookmark heart, edge-to-edge color swatches with hover tooltips, contrast ratio, and clean `CSS` / `PNG` / `Select` buttons.
- **Mobile-First Responsive Layout:** Flawless layout matching across mobile phones (375px–430px), tablets (768px–1024px), laptops, and ultrawide monitors.
- **No Floating Clutter:** Removed bottom floating docks to keep viewport quiet and focused on the artwork.
- **Three Japanese Themes:**
  - **Japanese Washi Paper (Light):** Tactile warm beige ground with subtle paper textures.
  - **Sumi Ink (Dark):** Deep obsidian slate with refined contrast.
  - **Sumi Midnight:** Shadow-drenched aesthetic celebrating Tanizaki's *In Praise of Shadows* (陰翳礼讃).

---

## Real-World Design Manuals

Extensive standalone documentation guides translating Wada's palettes into practical architecture, residential spaces, and wardrobe styling:

| Manual | Format | Focus & Scope |
|---|---|---|
| **[Interior Design & Architectural Manual](INTERIOR_DESIGN_GUIDE.md)** ([docs/](docs/INTERIOR_DESIGN_GUIDE.md)) | `.md` | Architectural application of the **60-30-10 Rule**. Room blueprints, material translation (White Oak, Honed Travertine, Unlacquered Brass, Glazed Zellige, Washi), Kelvin lighting guide (2200K–5000K), and **Section 9: 3D Spatial Visualization & WebGL Specification**. |
| **[Fashion Styling & Apparel Guide](FASHION_STYLING_GUIDE.md)** ([docs/](docs/FASHION_STYLING_GUIDE.md)) | `.md` | Sartorial manual grounded in Wada's Oscar-winning costume design. The **70-20-10 Wardrobe Rule**, fabric texture & light reflection physics, seasonal color calibration, a 10-piece capsule wardrobe formula, and **Section 8: 3D Human Modeling & Garment Layering Specification**. |
| **[Design Lookbook: House Interiors & Outfits](COLOR_COMBINATIONS_LOOKBOOK.md)** ([docs/](docs/COLOR_COMBINATIONS_LOOKBOOK.md)) | `.md` | Curated catalog featuring **25+ iconic Wada combinations** across 2-color, 3-color, and 4-color palettes. Each entry pairs an exact **Interior Architectural Blueprint** (60/30/10) with an **Apparel Outfit Breakdown** (70/20/10), plus **Interactive 3D Spatial Lookbook Presets**. |

---

## Complete Production Datasets

All datasets in `data/` are production-ready:

| File | Format | Records | Description |
|---|---|---|---|
| **[`data/combinations.json`](data/combinations.json)** | JSON | 348 | Complete palette array with tags, HSL, WCAG contrast ratios, and nested colors |
| **[`data/combinations.csv`](data/combinations.csv)** | CSV | 348 | Wide table format with flattened `color_1` through `color_4` channels |
| **[`data/combinations_long.csv`](data/combinations_long.csv)** | CSV | 1,032 | Normalized/tidy long format (1 row per color occurrence; ideal for SQL & R) |
| **[`data/colors.json`](data/colors.json)** | JSON | 159 | Complete catalog of 159 unique colors with swatch chapters & combination lists |
| **[`data/colors.csv`](data/colors.csv)** | CSV | 159 | Tabular lookup of all 159 unique colors |

---

## 100% Offline-First Architecture

To guarantee long-term stability and private local execution:
- **Zero External Runtime Dependencies:** Three.js r128 (`assets/three.min.js`) and OrbitControls (`assets/OrbitControls.js`) are bundled locally within the repository.
- **Offline Capable:** The entire studio operates without an internet connection.
- **Instant Client-Side Data:** All 348 palettes are pre-bundled in `assets/data.js` for zero-latency instant search, filtering, and sorting.

---

## Repository Structure

```
color-combinations/
├── SKILL.md                             # Portable AI Agent UI & Color Design Skill
├── references/                          # Progressive-disclosure UI architecture & token guides
│   ├── ui-architecture.md               # Layout archetypes, 8px spacing, type scale, states
│   ├── color-systems.md                 # 60-30-10 semantic tokens & domain palette picks
│   ├── components-and-motion.md         # Surface elevation, component specs, motion rules
│   └── platform-recipes.md              # React/Tailwind, Vanilla HTML, SwiftUI/Compose/Flutter
├── index.html                           # Modern interactive studio application
├── index.js / index.mjs / index.d.ts    # Universal JS/TS API (+ getUiTokens & applyUiTheme)
├── tailwind.js                          # Tailwind CSS utility plugin
├── favicon.ico                          # Multi-resolution root favicon (16/32/48)
├── site.webmanifest                     # PWA web app manifest
├── assets/
│   ├── app.js                           # 3D WebGL visualizer, Quick Inspector, Real-World Lab
│   ├── data.js                          # Client-side 348 palette bundle
│   ├── style.css                        # Design system, themes & typography
│   ├── models/                          # 3D runway models (human.glb, female_human.glb, suit.glb)
│   ├── favicon.svg                      # Scalable vector favicon with dark mode support
│   ├── favicon-32x32.png                # Standard 32x32 PNG favicon
│   ├── favicon-16x16.png                # Compact 16x16 PNG favicon
│   ├── apple-touch-icon.png             # 180x180 iOS home screen touch icon
│   ├── three.min.js                     # Three.js r128 (Local bundle)
│   ├── GLTFLoader.js                    # Three.js GLTFLoader (Local bundle)
│   └── OrbitControls.js                 # Three.js OrbitControls (Local bundle)
├── COLOR_COMBINATIONS_LOOKBOOK.md   # Curated lookbook with 25+ real-world specifications
├── FASHION_STYLING_GUIDE.md         # Apparel styling manual & 3D specs
├── INTERIOR_DESIGN_GUIDE.md         # Interior architecture manual & 3D specs
├── docs/
│   ├── INTERIOR_DESIGN_GUIDE.md         # Documentation mirror
│   ├── FASHION_STYLING_GUIDE.md         # Documentation mirror
│   └── COLOR_COMBINATIONS_LOOKBOOK.md   # Documentation mirror
├── data/
│   ├── combinations.json                # Complete 348 combinations (JSON)
│   ├── combinations.csv                 # Wide format table (CSV)
│   ├── combinations_long.csv            # Tidy long format table (CSV)
│   ├── colors.json                      # 159 unique colors (JSON)
│   ├── colors.csv                       # 159 unique colors (CSV)
│   └── raw/                             # Raw reference sources
├── scripts/
│   ├── build_dataset.py                 # Python dataset builder & WCAG analyzer
│   └── generate_ui_tokens.js            # CLI UI token generator (CSS, Tailwind, JSON)
├── .gitignore
├── LICENSE
└── README.md
```

---

## Local Development

Run locally using any static web server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx serve .
```

Visit `http://localhost:8000` in your browser.

To regenerate datasets from raw sources:
```bash
python3 scripts/build_dataset.py
```

---

## 💖 Sponsor & Support

If **Wada Color Studio** or the **Wada UI Design Skill** helps you build better interfaces, consider sponsoring the project on GitHub:

[![Sponsor kaushalboii](https://img.shields.io/badge/Sponsor-kaushalboii-ea4aaa?style=for-the-badge&logo=github-sponsors)](https://github.com/sponsors/kaushalboii)

---

## Historical Attribution & License

- **Color Combinations & Names:** Sanzo Wada (和田 三造, 1883–1967), *Haishoku Sōkan* (配色総鑑 / *A Dictionary of Color Combinations*), published in Tokyo, Japan (1933–1934).
- **Software & Visualizers:** Released under the **[MIT License](LICENSE)**. Created with care for architects, interior designers, fashion stylists, and digital artists worldwide.
