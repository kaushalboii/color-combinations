#!/usr/bin/env python3
"""
Build and format Sanzo Wada's 'A Dictionary of Color Combinations' datasets.
Generates:
  - data/combinations.json
  - data/combinations.csv
  - data/combinations_long.csv
  - data/colors.json
  - data/colors.csv
"""

import json
import csv
import re
import os
from pathlib import Path
from collections import Counter

ROOT_DIR = Path(__file__).resolve().parent.parent
RAW_COLORS_FILE = ROOT_DIR / "data" / "raw" / "elwyn_colors.json"
DATA_DIR = ROOT_DIR / "data"

def validate_hex(hex_str: str) -> bool:
    return bool(re.match(r"^#[0-9a-fA-F]{6}$", hex_str))

def main():
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    with open(RAW_COLORS_FILE, "r", encoding="utf-8") as f:
        raw_colors = json.load(f)

    print(f"Loaded {len(raw_colors)} raw colors.")

    # 1. Structure Colors
    # Sort colors by swatch and then name for consistency
    sorted_colors = sorted(raw_colors, key=lambda c: (c.get("swatch", 0), c["name"]))

    colors_list = []
    color_map_by_name = {}

    for idx, c in enumerate(sorted_colors, start=1):
        hex_val = c["hex"].lower()
        assert validate_hex(hex_val), f"Invalid hex: {hex_val}"

        combos = sorted(c["combinations"])
        color_item = {
            "color_id": idx,
            "name": c["name"].strip(),
            "hex": hex_val,
            "rgb": [int(v) for v in c["rgb"]],
            "cmyk": [int(v) for v in c["cmyk"]],
            "lab": [round(float(v), 2) for v in c["lab"]],
            "swatch": int(c.get("swatch", 0)),
            "frequency": len(combos),
            "combinations": combos,
        }
        colors_list.append(color_item)
        color_map_by_name[color_item["name"]] = color_item

    assert len(colors_list) == 159, f"Expected 159 colors, got {len(colors_list)}"

    # 2. Reconstruct Combinations in exact Sanzo Wada order (1 to 348)
    combinations_dict = {cid: [] for cid in range(1, 349)}
    for color in raw_colors:
        for cid in color["combinations"]:
            combinations_dict[cid].append(color_map_by_name[color["name"].strip()])

    combinations_list = []
    for cid in range(1, 349):
        c_list = combinations_dict[cid]
        count = len(c_list)
        assert count in (2, 3, 4), f"Combination #{cid} has invalid color count: {count}"

        if count == 2:
            combo_type = "2-color"
        elif count == 3:
            combo_type = "3-color"
        else:
            combo_type = "4-color"

        combo_obj = {
            "id": cid,
            "combination_type": combo_type,
            "color_count": count,
            "hex_codes": [c["hex"] for c in c_list],
            "color_names": [c["name"] for c in c_list],
            "colors": [
                {
                    "color_id": c["color_id"],
                    "name": c["name"],
                    "hex": c["hex"],
                    "rgb": c["rgb"],
                    "cmyk": c["cmyk"],
                    "lab": c["lab"],
                    "swatch": c["swatch"]
                }
                for c in c_list
            ]
        }
        combinations_list.append(combo_obj)

    assert len(combinations_list) == 348, f"Expected 348 combinations, got {len(combinations_list)}"

    # Write data/combinations.json
    combos_json_path = DATA_DIR / "combinations.json"
    with open(combos_json_path, "w", encoding="utf-8") as f:
        json.dump(combinations_list, f, indent=2, ensure_ascii=False)
    print(f"Wrote {combos_json_path} ({len(combinations_list)} items)")

    # Write data/colors.json
    colors_json_path = DATA_DIR / "colors.json"
    with open(colors_json_path, "w", encoding="utf-8") as f:
        json.dump(colors_list, f, indent=2, ensure_ascii=False)
    print(f"Wrote {colors_json_path} ({len(colors_list)} items)")

    # Write data/combinations.csv (Wide format)
    combos_csv_path = DATA_DIR / "combinations.csv"
    combo_headers = [
        "combination_id",
        "color_count",
        "combination_type",
        "hex_codes",
        "color_names",
        "color_1_name", "color_1_hex", "color_1_rgb", "color_1_cmyk",
        "color_2_name", "color_2_hex", "color_2_rgb", "color_2_cmyk",
        "color_3_name", "color_3_hex", "color_3_rgb", "color_3_cmyk",
        "color_4_name", "color_4_hex", "color_4_rgb", "color_4_cmyk",
    ]

    with open(combos_csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=combo_headers)
        writer.writeheader()
        for item in combinations_list:
            row = {
                "combination_id": item["id"],
                "color_count": item["color_count"],
                "combination_type": item["combination_type"],
                "hex_codes": ", ".join(item["hex_codes"]),
                "color_names": ", ".join(item["color_names"]),
            }
            for i in range(1, 5):
                if i <= len(item["colors"]):
                    c = item["colors"][i - 1]
                    row[f"color_{i}_name"] = c["name"]
                    row[f"color_{i}_hex"] = c["hex"]
                    row[f"color_{i}_rgb"] = f"{c['rgb'][0]}, {c['rgb'][1]}, {c['rgb'][2]}"
                    row[f"color_{i}_cmyk"] = f"{c['cmyk'][0]}, {c['cmyk'][1]}, {c['cmyk'][2]}, {c['cmyk'][3]}"
                else:
                    row[f"color_{i}_name"] = ""
                    row[f"color_{i}_hex"] = ""
                    row[f"color_{i}_rgb"] = ""
                    row[f"color_{i}_cmyk"] = ""
            writer.writerow(row)
    print(f"Wrote {combos_csv_path} (348 rows)")

    # Write data/combinations_long.csv (Tidy/Long format)
    long_csv_path = DATA_DIR / "combinations_long.csv"
    long_headers = [
        "combination_id",
        "combination_type",
        "total_colors",
        "color_order",
        "color_id",
        "name",
        "hex",
        "rgb_formatted",
        "r", "g", "b",
        "cmyk_formatted",
        "c", "m", "y", "k",
        "lab_l", "lab_a", "lab_b",
        "swatch"
    ]

    total_long_rows = 0
    with open(long_csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=long_headers)
        writer.writeheader()
        for item in combinations_list:
            for order, c in enumerate(item["colors"], start=1):
                writer.writerow({
                    "combination_id": item["id"],
                    "combination_type": item["combination_type"],
                    "total_colors": item["color_count"],
                    "color_order": order,
                    "color_id": c["color_id"],
                    "name": c["name"],
                    "hex": c["hex"],
                    "rgb_formatted": f"rgb({c['rgb'][0]}, {c['rgb'][1]}, {c['rgb'][2]})",
                    "r": c["rgb"][0],
                    "g": c["rgb"][1],
                    "b": c["rgb"][2],
                    "cmyk_formatted": f"cmyk({c['cmyk'][0]}%, {c['cmyk'][1]}%, {c['cmyk'][2]}%, {c['cmyk'][3]}%)",
                    "c": c["cmyk"][0],
                    "m": c["cmyk"][1],
                    "y": c["cmyk"][2],
                    "k": c["cmyk"][3],
                    "lab_l": c["lab"][0],
                    "lab_a": c["lab"][1],
                    "lab_b": c["lab"][2],
                    "swatch": c["swatch"]
                })
                total_long_rows += 1
    print(f"Wrote {long_csv_path} ({total_long_rows} rows)")

    # Write data/colors.csv (Tabular unique colors)
    colors_csv_path = DATA_DIR / "colors.csv"
    colors_headers = [
        "color_id",
        "name",
        "hex",
        "rgb_formatted",
        "r", "g", "b",
        "cmyk_formatted",
        "c", "m", "y", "k",
        "lab_l", "lab_a", "lab_b",
        "swatch",
        "frequency",
        "combinations"
    ]

    with open(colors_csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=colors_headers)
        writer.writeheader()
        for c in colors_list:
            writer.writerow({
                "color_id": c["color_id"],
                "name": c["name"],
                "hex": c["hex"],
                "rgb_formatted": f"rgb({c['rgb'][0]}, {c['rgb'][1]}, {c['rgb'][2]})",
                "r": c["rgb"][0],
                "g": c["rgb"][1],
                "b": c["rgb"][2],
                "cmyk_formatted": f"cmyk({c['cmyk'][0]}%, {c['cmyk'][1]}%, {c['cmyk'][2]}%, {c['cmyk'][3]}%)",
                "c": c["cmyk"][0],
                "m": c["cmyk"][1],
                "y": c["cmyk"][2],
                "k": c["cmyk"][3],
                "lab_l": c["lab"][0],
                "lab_a": c["lab"][1],
                "lab_b": c["lab"][2],
                "swatch": c["swatch"],
                "frequency": c["frequency"],
                "combinations": "; ".join(str(cid) for cid in c["combinations"])
            })
    print(f"Wrote {colors_csv_path} ({len(colors_list)} rows)")

    # Write assets/data.js
    assets_dir = ROOT_DIR / "assets"
    assets_dir.mkdir(parents=True, exist_ok=True)
    data_js_path = assets_dir / "data.js"
    with open(data_js_path, "w", encoding="utf-8") as f:
        f.write("window.COMBINATIONS = " + json.dumps(combinations_list, ensure_ascii=False) + ";\n")
        f.write("window.COLORS = " + json.dumps(colors_list, ensure_ascii=False) + ";\n")
    print(f"Wrote {data_js_path}")

    # Summary Stats
    print("\n--- Summary Statistics ---")
    type_counts = Counter(item["combination_type"] for item in combinations_list)
    for t, cnt in type_counts.items():
        print(f"  {t} combinations: {cnt}")
    print(f"  Total combinations: {len(combinations_list)}")
    print(f"  Total individual color instances across all combinations: {total_long_rows}")
    print(f"  Unique colors: {len(colors_list)}")

    most_common = sorted(colors_list, key=lambda c: c["frequency"], reverse=True)[:5]
    print("\nTop 5 Most Frequently Used Colors:")
    for c in most_common:
        print(f"  {c['name']} ({c['hex']}): appears in {c['frequency']} combinations")

if __name__ == "__main__":
    main()
