# Wada Color Studio (和田 三造 色彩研究所)
### *A Dictionary of Color Combinations (配色総鑑)*

[![GitHub Pages](https://img.shields.io/badge/Live_Demo-GitHub_Pages-22c55e?style=for-the-badge&logo=github)](https://kaushalboii.github.io/color-combinations/)
[![Release](https://img.shields.io/badge/Release-v1.0.0-blue?style=for-the-badge)](https://github.com/kaushalboii/color-combinations/releases/tag/v1.0.0)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

An interactive, modern design studio and complete digital archive of the **348 color combinations** and **159 unique colors** curated by Japanese artist, costume designer, and color theorist **Sanzo Wada** (和田 三造, 1883–1967).

Originally published across six volumes in the 1930s as *Haishoku Sōkan* (配色総鑑), Wada's work captured traditional Japanese natural dyes alongside Western color science, laying the groundwork for modern Japanese commercial art and color theory.

🌐 **Experience the Live Studio**: **[https://kaushalboii.github.io/color-combinations/](https://kaushalboii.github.io/color-combinations/)**

---

## ✨ Studio Features

- **📱 Live UI Mockup Simulator**: Apply any palette in real time to interactive mobile app components (headers, buttons, chip badges, and card surfaces).
- **🖼️ Showa/Bauhaus Art Poster Mode**: Transform palettes into graphic art posters inspired by early 20th-century Japanese avant-garde printmaking.
- **⚡ Accessibility & WCAG Contrast Matrix**: Computes relative luminance and test contrast ratios for every color pairing against WCAG 2.1 AA and AAA standards.
- **🎨 Multi-Format Inspector**: Toggle seamlessly between **HEX**, **RGB**, **CMYK**, and **HSL** values.
- **📋 1-Click Code Presets**: Instant export as:
  - CSS Custom Properties (`:root { --wada-1: #...; }`)
  - Tailwind CSS configuration presets
  - SVG palette swatches (ready for Figma, Sketch, or Adobe Illustrator)
  - Raw JSON
- **🎲 Random Palette Generator**: Press <kbd>Space</kbd> or click Random to instantly surface a fresh historical harmony.
- **❤️ Local Bookmarking**: Save your favorite palettes directly in your browser with 1-click filtering.
- **🔍 Intelligent Filtering & Hue Spectrum**: Filter by palette size (2, 3, 4 colors), mood (Warm, Cool, Earthy, High Contrast, Pastel, Moody), dominant hue family, or live fuzzy search.

---

## 📊 Complete Dataset Reference

The `data/` directory provides production-ready, clean datasets:

| File | Format | Records | Description |
|---|---|---|---|
| **[`data/combinations.json`](data/combinations.json)** | JSON | 348 | Complete palette array with tags, HSL, WCAG contrast ratios, and nested colors |
| **[`data/combinations.csv`](data/combinations.csv)** | CSV | 348 | Wide table format with flattened `color_1` through `color_4` channels |
| **[`data/combinations_long.csv`](data/combinations_long.csv)** | CSV | 1,032 | Normalized/tidy long format (1 row per color occurrence; ideal for SQL & R) |
| **[`data/colors.json`](data/colors.json)** | JSON | 159 | Complete catalog of 159 unique colors with swatch chapters & combination lists |
| **[`data/colors.csv`](data/colors.csv)** | CSV | 159 | Tabular lookup of all 159 unique colors |

---

## 📁 Repository Structure

```
color-combinations/
├── index.html                    # Modern interactive studio application
├── assets/
│   ├── app.js                    # Studio logic: UI simulator, contrast matrix, filters
│   ├── data.js                   # Client-side data bundle for instant offline loading
│   └── style.css                 # Studio design system & typography
├── data/
│   ├── combinations.json         # Complete 348 combinations (JSON)
│   ├── combinations.csv          # Wide format table (CSV)
│   ├── combinations_long.csv     # Tidy long format table (CSV)
│   ├── colors.json               # 159 unique colors (JSON)
│   ├── colors.csv                # 159 unique colors (CSV)
│   └── raw/                      # Raw reference sources
├── scripts/
│   └── build_dataset.py          # Python dataset builder & WCAG analyzer
├── .gitignore
└── README.md
```

---

## 🛠 Rebuilding the Datasets

To regenerate all JSON, CSV, and `assets/data.js` files:

```bash
python3 scripts/build_dataset.py
```

---

## 📜 Credits & Citation

- **Original Color Harmonies**: Sanzo Wada (和田 三造, 1883–1967).
- **Color Metric Conversions**: Matt DesLauriers (`dictionary-of-colour-combinations`).
- **License**: MIT License. Open for design systems, generative art, and creative research.
