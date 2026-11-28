# A Dictionary of Color Combinations by Sanzo Wada (和田 三造)

A complete, clean, and structured dataset and interactive web application for the **348 color combinations** and **159 unique colors** from Sanzo Wada's seminal 6-volume work *A Dictionary of Color Combinations* (*Haishoku Sōkan* / 配色総鑑), originally published in Japan in the 1930s.

🌐 **Live Web Application**: [https://kaushalboii.github.io/color-combinations/](https://kaushalboii.github.io/color-combinations/)

This repository provides:
- A responsive, standalone interactive web application hosted on **GitHub Pages** (filtering by 2/3/4 color palettes, Hex/RGB/CMYK mode switcher, palette index, click-to-copy values, and related combinations explorer).
- Ready-to-use **JSON** and **CSV** formats (both wide and tidy long tables) containing HEX, RGB, CMYK, and LAB color values, optimized for design systems, web development, data science, visualization, and generative art.

---

## 🚀 Interactive Web Features

- **Combination Modes**: Filter palettes by **All**, **2 colors**, **3 colors**, or **4 colors**.
- **Color Modes**: Switch value displays on-the-fly between **Hex**, **RGB**, and **CMYK**.
- **1-Click Copy**: Click any color code to copy it with instant feedback.
- **Related Palettes Drawer**: Click `+ related combinations +` on any color to see all other palettes in the book featuring that specific shade.
- **Palette Index & Search**: Quick jump drawer to instantly find combinations by number, color name, or hex code.
- **About Dialog**: Historical context and background on Sanzo Wada's color system.

---

## 📊 Dataset Overview

- **348 Total Combinations**:
  - **120** 2-color combinations (IDs `#1` – `#120`)
  - **120** 3-color combinations (IDs `#121` – `#240`)
  - **108** 4-color combinations (IDs `#241` – `#348`)
- **159 Unique Colors**:
  - Standardized English names from the original reference translations
  - 6 Swatch book chapters (0 to 5)
  - Full color space conversions: **HEX**, **RGB**, **CMYK**, and **CIE-L\*a\*b\***
- **1,032 Individual Color Occurrences** across all palettes

---

## 📁 Repository Structure

```
color-combinations/
├── index.html                    # Complete interactive web application
├── assets/
│   ├── app.js                    # Web application logic (filtering, search, copy, modals)
│   ├── data.js                   # Client-side data bundle for instant offline/CORS-free loading
│   └── style.css                 # Clean aesthetic styles & responsive layout
├── data/
│   ├── combinations.json         # Array of all 348 combinations with full nested color metadata
│   ├── combinations.csv          # Wide format table (1 row per combination, up to 4 colors per row)
│   ├── combinations_long.csv     # Tidy long format table (1 row per color occurrence; 1,032 rows)
│   ├── colors.json               # All 159 unique colors with properties & combination associations
│   ├── colors.csv                # Tabular reference of the 159 unique colors
│   └── raw/                      # Raw reference data and upstream utilities
├── scripts/
│   └── build_dataset.py          # Reproducible Python builder & validator script
├── .github/workflows/
│   └── deploy.yml                # Automated GitHub Pages deployment workflow
├── .gitignore
└── README.md
```

---

## 📄 File Schemas

### 1. `data/combinations.json`
Array of 348 objects. Each combination has:
```json
{
  "id": 1,
  "combination_type": "2-color",
  "color_count": 2,
  "hex_codes": [
    "#d96629",
    "#0093a5"
  ],
  "color_names": [
    "English Red",
    "Cerulian Blue"
  ],
  "colors": [
    {
      "color_id": 50,
      "name": "English Red",
      "hex": "#d96629",
      "rgb": [217, 102, 41],
      "cmyk": [13, 73, 100, 0],
      "lab": [57.22, 43.3, 54.36],
      "swatch": 1
    },
    {
      "color_id": 114,
      "name": "Cerulian Blue",
      "hex": "#0093a5",
      "rgb": [0, 147, 165],
      "cmyk": [84, 26, 32, 0],
      "lab": [54.97, -30.19, -20.14],
      "swatch": 3
    }
  ]
}
```

### 2. `data/combinations.csv` (Wide Format)
One row per palette (348 rows):
- `combination_id`: Integer `1` to `348`
- `color_count`: `2`, `3`, or `4`
- `combination_type`: `"2-color"`, `"3-color"`, or `"4-color"`
- `hex_codes`: Comma-separated list of hex codes (e.g. `"#d96629, #0093a5"`)
- `color_names`: Comma-separated list of names (e.g. `"English Red, Cerulian Blue"`)
- `color_1_name`, `color_1_hex`, `color_1_rgb`, `color_1_cmyk`
- `color_2_name`, `color_2_hex`, `color_2_rgb`, `color_2_cmyk`
- `color_3_name`, `color_3_hex`, `color_3_rgb`, `color_3_cmyk` *(empty for 2-color palettes)*
- `color_4_name`, `color_4_hex`, `color_4_rgb`, `color_4_cmyk` *(empty for 2- and 3-color palettes)*

### 3. `data/combinations_long.csv` (Tidy Format)
Ideal for data analysis in SQL, Pandas, or R (1,032 rows):
- `combination_id`: ID from `1` to `348`
- `combination_type`: `"2-color"`, `"3-color"`, `"4-color"`
- `total_colors`: Total colors in the palette
- `color_order`: Position within palette (`1`, `2`, `3`, or `4`)
- `color_id`: Color identifier (`1` to `159`)
- `name`: Color name
- `hex`: Hex code
- `rgb_formatted`: CSS string `rgb(r, g, b)`
- `r`, `g`, `b`: Individual color channels (`0` - `255`)
- `cmyk_formatted`: CSS string `cmyk(c%, m%, y%, k%)`
- `c`, `m`, `y`, `k`: CMYK percentage values (`0` - `100`)
- `lab_l`, `lab_a`, `lab_b`: CIE-L\*a\*b\* coordinates
- `swatch`: Swatch chapter index (`0` - `5`)

### 4. `data/colors.json` & `data/colors.csv`
Detailed lookup for all 159 unique colors:
- `color_id`: `1` to `159`
- `name`: Color name
- `hex`: Hex string
- `rgb`, `cmyk`, `lab`: Color coordinates across color spaces
- `swatch`: Swatch grouping (`0` - `5`)
- `frequency`: Total number of combinations this color appears in
- `combinations`: Array/semicolon-separated list of combination IDs

---

## 💻 Code Examples

### Python (Pandas)
```python
import pandas as pd
import json

# Load combinations
df_combos = pd.read_csv("data/combinations.csv")
print(df_combos.head())

# Filter 3-color palettes containing Black
df_long = pd.read_csv("data/combinations_long.csv")
black_combos = df_long[df_long["name"] == "Black"]["combination_id"].unique()
print(f"Combinations containing Black: {list(black_combos)}")

# Load full JSON
with open("data/combinations.json") as f:
    combinations = json.load(f)
print(f"Combination #1: {combinations[0]['color_names']}")
```

### JavaScript / Node.js
```javascript
const fs = require('fs');

const combinations = JSON.parse(fs.readFileSync('./data/combinations.json', 'utf8'));

// Get all 2-color combinations
const twoColorCombos = combinations.filter(c => c.color_count === 2);
console.log(`Found ${twoColorCombos.length} two-color combinations.`);

// Find palette #42
const combo42 = combinations.find(c => c.id === 42);
console.log(`Combination #42:`, combo42.colors.map(c => `${c.name} (${c.hex})`));
```

### R
```r
library(tidyverse)

df <- read_csv("data/combinations_long.csv")

# Count most frequent colors across all combinations
df %>%
  count(name, hex, sort = TRUE) %>%
  head(10)
```

---

## 📈 Top 10 Most Frequent Colors

| Rank | Color Name | Hex Code | Swatch | Frequency |
|---|---|---|---|---|
| 1 | **Black** | `#111314` | 0 | 23 |
| 2 | **Raw Sienna** | `#bb7125` | 0 | 19 |
| 3 | **Pale Lemon Yellow** | `#ffefae` | 1 | 19 |
| 4 | **Sulpher Yellow** | `#f5ecc2` | 1 | 18 |
| 5 | **Ivory Buff** | `#ebd3a2` | 1 | 16 |
| 6 | **Yellow Ocher** | `#e2b540` | 1 | 15 |
| 7 | **Eosine Pink** | `#f37f94` | 0 | 14 |
| 8 | **Deep Lyons Blue** | `#1c4286` | 3 | 14 |
| 9 | **White** | `#ffffff` | 0 | 13 |
| 10 | **Light Glaucous Blue** | `#a5c8d1` | 2 | 13 |

---

## 🛠 Rebuilding / Verifying the Dataset

Run the build script at any time to regenerate and validate all datasets:

```bash
python3 scripts/build_dataset.py
```

---

## 📜 Credits & License

- Original color combinations and research by **Sanzo Wada** (和田 三造, 1883–1967).
- Upstream digital conversions and inspiration:
  - Ben Elwyn ([colors.elwyn.co](https://colors.elwyn.co) / [GitHub](https://github.com/bravokiloecho/color-combinations-sanzo-wada-public))
  - Matt DesLauriers ([dictionary-of-colour-combinations](https://github.com/mattdesl/dictionary-of-colour-combinations))
  - Dain M. Blodorn Kim ([dblodorn/sanzo-wada](https://github.com/dblodorn/sanzo-wada))
- Data released under the MIT License for public reference, research, and design applications.
