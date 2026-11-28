# Wada Color Studio (和田 三造 色彩研究所)
### *A Dictionary of Color Combinations (配色総鑑)*

[![GitHub Pages](https://img.shields.io/badge/Live_Demo-GitHub_Pages-22c55e?style=for-the-badge&logo=github)](https://kaushalboii.github.io/color-combinations/)
[![Release](https://img.shields.io/badge/Release-v1.4.0-blue?style=for-the-badge)](https://github.com/kaushalboii/color-combinations/releases/tag/v1.4.0)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

An interactive, modern design studio and complete digital archive of the **348 color combinations** and **159 unique colors** curated by Japanese artist, costume designer, and color theorist **Sanzo Wada** (和田 三造, 1883–1967).

Originally published across six volumes in the 1930s as *Haishoku Sōkan* (配色総鑑), Wada's work captured traditional Japanese natural dyes alongside Western color science, laying the groundwork for modern Japanese commercial art, architecture, and costume design. In 1954, Wada was awarded the **Academy Award for Best Costume Design** for *Gate of Hell* (地獄門).

🌐 **Experience the Live Studio**: **[https://kaushalboii.github.io/color-combinations/](https://kaushalboii.github.io/color-combinations/)**

---

## 📚 Real-World Design Manuals & Documentation

We provide extensive, standalone documentation manuals translating Wada's palettes into practical architectural spaces, residential interiors, and wardrobe styling:

| Manual | Format | Focus & Scope |
|---|---|---|
| **[🏡 Interior Design & Architectural Manual](docs/INTERIOR_DESIGN_GUIDE.md)** | `.md` | Practical application of the **60-30-10 Rule** to residential & commercial interiors. Room blueprints (Living Room, Bedroom, Dining, Executive Library, Spa Bathroom), material translation (White Oak, Honed Travertine, Unlacquered Brass, Glazed Zellige, Washi), and Kelvin lighting temperature guide (2200K–5000K). |
| **[👗 Fashion Styling & Apparel Guide](docs/FASHION_STYLING_GUIDE.md)** | `.md` | Sartorial manual grounded in Wada's Oscar-winning costume design. The **70-20-10 Wardrobe Rule**, fabric texture & light reflection physics (Melton Wool, Mulberry Silk, Irish Linen, Raw Selvedge Denim, Cordovan Leather), seasonal color calibration, and a 10-piece capsule wardrobe formula. |
| **[📖 Design Lookbook: House Interiors & Outfits](docs/COLOR_COMBINATIONS_LOOKBOOK.md)** | `.md` | Curated catalog featuring **25+ iconic Wada combinations** across 2-color, 3-color, and 4-color palettes. Each entry provides an exact **Interior Architectural Blueprint** (60/30/10) alongside an **Apparel Outfit Breakdown** (Outerwear, Base Layer, Trousers, Footwear, Accessories). |

---

## ✨ Studio Features

- **🔍 In-Place Quick Inspector (Explore Right Where You Are)**: Click any palette card or the "Explore" button anywhere in the gallery to open an instant modal inspector right in your viewport. Test Interior rooms, Fashion outfits, UI mockups, and contrast ratios without ever scrolling back to the top!
- **⚓ Floating Sticky Palette Dock**: As you scroll through the 348 combinations, a sleek floating dock stays anchored at the bottom of your screen, letting you browse prev/next combinations, open quick views, or jump between Interior and Fashion simulations on the fly.
- **🏡 Interactive Architectural Room Simulator**: Preview any palette mapped live to an architectural living room interior with live 60-30-10 surface allocation (walls, sofa, accent armchair, area rug, and gallery art) and 4 circadian lighting environments (Warm 2700K, Daylight 5000K, Golden Hour 3200K, Sumi Midnight 2200K).
- **👗 Apparel & Wardrobe Mannequin Simulator**: Preview any palette styled onto runway mannequins across three silhouette archetypes (Tailored Smart Casual, Japanese Utilitarian Workwear, and Modern Haori / Kimono Drape).
- **🌓 Light & Dark Theme Engine**: Seamless toggle between tactile Washi Paper light mode and Sumi Ink dark mode with persistent user preference.
- **📱 Live UI Mockup Simulator**: Apply any palette in real time to interactive mobile app components (headers, buttons, chip badges, and card surfaces).
- **🖼️ Showa/Bauhaus Art Poster Mode**: Transform palettes into graphic art posters inspired by early 20th-century Japanese avant-garde printmaking.
- **⚡ Accessibility & WCAG Contrast Matrix**: Computes relative luminance and test contrast ratios for every color pairing against WCAG 2.1 AA and AAA standards.
- **👁️ Color Vision Deficiency Simulator**: Real-time simulation of Protanopia, Deuteranopia, Tritanopia, and Achromatopsia.
- **🎨 Multi-Format Inspector**: Toggle seamlessly between **HEX**, **RGB**, **CMYK**, and **HSL** values.
- **📋 1-Click Code Presets**: Instant export as:
  - CSS Custom Properties (`:root { --wada-1: #...; }`)
  - Tailwind CSS configuration presets
  - SVG palette swatches (ready for Figma, Sketch, or Adobe Illustrator)
  - Raw JSON
- **🎲 Random Palette Generator**: Press <kbd>Space</kbd> or click Random to instantly surface a fresh historical harmony.
- **❤️ Local Bookmarking**: Save your favorite palettes directly in your browser with 1-click filtering.
- **🔊 Tactile Audio Feedback**: Organic Web Audio API acoustic feedback synthesized in real-time.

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
├── index.html                           # Modern interactive studio application
├── assets/
│   ├── app.js                           # Studio logic: Real-World Lab, UI simulator, contrast matrix
│   ├── data.js                          # Client-side data bundle for instant offline loading
│   └── style.css                        # Studio design system & typography
├── docs/
│   ├── INTERIOR_DESIGN_GUIDE.md         # Interior architecture & 60-30-10 manual
│   ├── FASHION_STYLING_GUIDE.md         # Apparel, wardrobe & 70-20-10 styling manual
│   └── COLOR_COMBINATIONS_LOOKBOOK.md   # Curated lookbook with 25+ real-world specifications
├── data/
│   ├── combinations.json                # Complete 348 combinations (JSON)
│   ├── combinations.csv                 # Wide format table (CSV)
│   ├── combinations_long.csv            # Tidy long format table (CSV)
│   ├── colors.json                      # 159 unique colors (JSON)
│   ├── colors.csv                       # 159 unique colors (CSV)
│   └── raw/                             # Raw reference sources
├── scripts/
│   └── build_dataset.py                 # Python dataset builder & WCAG analyzer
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
- **License**: MIT License. Open for design systems, generative art, interior architecture, and creative research.
