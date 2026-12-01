# 3D Human Models (.glb / .gltf)

Place realistic human 3D models in this directory for use in Wada Color Studio's 3D Runway Mannequin viewer.

## Supported Formats
- `.glb` (Binary glTF - recommended, self-contained mesh and textures)
- `.gltf` (Standard glTF)

## Recommended Free Sources for Realistic 3D Human Models
1. **Ready Player Me** ([https://readyplayer.me/](https://readyplayer.me/)):
   - Create custom photorealistic full-body human avatars from a selfie or preset outfits.
   - Export directly as `.glb`.
2. **Mixamo by Adobe** ([https://www.mixamo.com/](https://www.mixamo.com/)):
   - Download realistic human characters in suits, casual wear, and trench coats.
   - Convert to `.glb` using Blender or online converters.
3. **Sketchfab** ([https://sketchfab.com/](https://sketchfab.com/)):
   - Search `human model glb` or `fashion model glb`, check **Downloadable** + **CC0 / Free**.
4. **Khronos glTF Sample Models** ([https://github.com/KhronosGroup/glTF-Sample-Models](https://github.com/KhronosGroup/glTF-Sample-Models))

## Built-in Models
- `human.glb` — Casual Men's Runway Model (default)
- `female_human.glb` — Casual Women's Runway Model
- `suit.glb` — 3-Piece Tailored Suit (`Suit_Jacket`, `Dress_Shirt`, `Shirt_Collar`, `Suit_Trousers`, buttons & stitching)

## Automatic Color Harmony Tinting
When a 3D model is loaded in Wada Color Studio, garment meshes (such as `coat`, `suit_jacket`, `dress_shirt`, `suit_trousers`, `pant`, `shoe`) are automatically mapped to the active palette's 70-20-10 proportions ($C_0, C_1, C_2$), while skin and face textures are preserved!
