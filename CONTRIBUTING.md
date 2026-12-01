# Contributing to Wada Color Studio

Thank you for your interest in contributing to **Wada Color Studio** (*Haishoku Sōkan* / 配色総鑑) and the **Wada UI Design Skill**!

## Areas for Contribution

- **Wada UI Design Skill (`SKILL.md` & `references/`)**: Improve layout archetypes, accessibility rules, framework recipes (React, Next.js, Tailwind, Flutter, Compose, SwiftUI), or CLI token generation (`scripts/generate_ui_tokens.js`).
- **Interactive Studio & 3D Lab (`assets/app.js`, `assets/style.css`, `index.html`)**: Enhance UI simulators, accessibility visualizations, or 3D runway & interior visualizers.
- **3D Garment & Runway Models (`assets/models/`)**: Add lightweight, clean `.glb` garments or runway figures following `assets/models/README.md`.
- **Dataset & Contrast Utilities (`index.js`, `scripts/build_dataset.py`)**: Keep all 348 combinations and 159 colors accurate and WCAG-verified.

## Local Setup & Verification

1. Clone the repository:
   ```bash
   git clone https://github.com/kaushalboii/color-combinations.git
   cd color-combinations
   ```
2. Run a local static server to preview the studio:
   ```bash
   python3 -m http.server 8000
   ```
3. Run tests and syntax checks before opening a pull request:
   ```bash
   npm test
   node --check index.js
   node --check assets/app.js
   node --check scripts/generate_ui_tokens.js
   ```

## Pull Request Guidelines

- Keep changes focused and preserve existing color data integrity.
- Verify Light and Dark mode contrast (`>= 4.5:1` for body text) for any UI or token updates.
- Test responsive behavior at `375px`, `768px`, and `1280px+` for web studio changes.

## Sponsoring the Project

If Wada Color Studio or the `wada-ui-design` skill saves you time in your projects, you can support ongoing maintenance, new 3D models, and design system tooling via GitHub Sponsors:

[![Sponsor kaushalboii](https://img.shields.io/badge/Sponsor-kaushalboii-ea4aaa?style=for-the-badge&logo=github-sponsors)](https://github.com/sponsors/kaushalboii)

- **Sponsor URL:** https://github.com/sponsors/kaushalboii

