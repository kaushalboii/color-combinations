---
name: wada-ui-design
description: >-
  Design, structure, and review production-ready user interfaces, interior spaces,
  and fashion/apparel palettes using Sanzo Wada's 348 curated color harmonies,
  semantic 60-30-10 / 70-20-10 rules, WCAG AA/AAA contrast verification, and clean
  responsive layout architecture. Use whenever creating, redesigning, or auditing
  web apps, dashboards, landing pages, forms, mobile UIs, interiors, or outfits.
---

# Wada UI Design & Color Harmony System

Build interfaces with disciplined layout structure, quiet surface hierarchy, intentional typography, complete interaction states, and historically grounded color harmonies from Sanzo Wada's *Haishoku Sōkan* (348 combinations).

## Core Principles

1. **Structure before decoration.** Define the layout scaffold, landmarks, reading width, and 8px spacing rhythm before picking colors or shadows.
2. **60-30-10 color discipline.** Keep ~60% of the viewport on calm paper/ink neutral canvas (`--wada-bg`, `--wada-surface`), ~30% on structured borders, subtle surfaces, and readable typography (`--wada-surface-subtle`, `--wada-border`, `--wada-text`), and ~10% on Wada chromatic accents (`--wada-primary`, `--wada-secondary`, `--wada-accent`). Never flood full pages with saturated backgrounds or put low-contrast Wada pairs directly on top of each other as body text.
3. **Verify WCAG contrast programmatically.** Every body text pair must meet `>= 4.5:1` (`>= 7.0:1` preferred for long-form reading), and UI controls/borders must meet `>= 3.0:1`. Use `getUiTokens()` / `getAccessiblePair()` or [generate_ui_tokens.js](./scripts/generate_ui_tokens.js).
4. **Complete state coverage.** Every screen and interactive control requires explicit `default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `empty`, and `error` states.

---

## Workflow: Designing Any UI

### Step 1: Choose the Layout Scaffold
Match the page to one of the four structural archetypes in [UI Architecture](./references/ui-architecture.md):
- **App Shell / Dashboard**: Sticky top bar (`<= 64px`) or collapsible sidebar (`240px–264px`), `max-w-7xl` content frame, single primary KPI/workspace band, scannable grid (`1 / 2 / 3–4` columns).
- **Editorial / Marketing Landing**: Centered `max-w-6xl` container, single focused hero value proposition (`<= 65ch` copy), visual proof, structured feature grid, clear primary CTA.
- **Browse & Detail / Inspector**: Filter/search toolbar on top, responsive card grid (`gap-4` or `gap-6`), in-place drawer or modal inspector so users keep scroll position.
- **Focused Form / Onboarding**: Single-column `max-w-lg` card, explicit labels above inputs, inline validation below fields, single primary submit action.

### Step 2: Generate Verified Wada UI Tokens
Run the bundled token generator (or import from `@kaushalboii/color-combinations`) to derive a full Light + Dark semantic token set:

```bash
# By palette ID (#1–#348), e.g. #6 Grenadine Pink & Deep Indigo (7.16:1 contrast)
node scripts/generate_ui_tokens.js --palette 6 --format css

# Search by hue or keyword with minimum contrast filter
node scripts/generate_ui_tokens.js --hue blue --min-contrast 4.5 --format tailwind

# Export complete JSON tokens for React, Flutter, Compose, or SwiftUI
node scripts/generate_ui_tokens.js --palette 84 --format json
```

See [Color Systems & Palette Picks](./references/color-systems.md) for curated Wada palettes by product domain and semantic token rules.

### Step 3: Build Components & Motion
Follow [Components & Motion](./references/components-and-motion.md):
- **Surface elevation**: Separate levels with `1px` `--wada-border` + subtle shadow rather than heavy blur/glow stacks.
- **Typography**: Max 2 font families (clean sans + optional editorial serif/mono), clear weight/size hierarchy, `tabular-nums` for data/metrics.
- **Touch & keyboard**: Minimum `44×44px` hit targets on mobile, visible `:focus-visible` outlines, `<button>` / `<a>` semantics.
- **Motion**: `150ms–220ms` `cubic-bezier(0.16, 1, 0.3, 1)` transitions for hover/press/modals; respect `@media (prefers-reduced-motion: reduce)`.

### Step 4: Wire Into Target Stack
Use copy-paste setup patterns in [Platform Recipes](./references/platform-recipes.md) for:
- React / Next.js + Tailwind CSS (`@kaushalboii/color-combinations/tailwind`)
- Vanilla HTML / CSS / JS (`applyUiTheme()`)
- Mobile / Cross-platform (`getUiTokens()` JSON mapping)

---

## Cross-Discipline Design Manuals

When the task involves architectural interiors, wardrobe/apparel styling, or curated cross-discipline palette pairings, consult the bundled manuals directly:
- **[Curated Master Lookbook](./COLOR_COMBINATIONS_LOOKBOOK.md)** — 25+ iconic Wada palettes with paired interior blueprints and outfit formulas.
- **[Interior Design Manual](./INTERIOR_DESIGN_GUIDE.md)** — 60-30-10 architectural room blueprints, material specs, and Kelvin lighting (`2200K–5000K`).
- **[Fashion Styling Guide](./FASHION_STYLING_GUIDE.md)** — 70-20-10 wardrobe proportion rules, textile physics, and capsule wardrobe specs.

---

## Pre-Delivery UI Audit Checklist

Before finishing any UI task, verify:
- [ ] **Hierarchy**: Is there one unmistakable primary focal point and primary action per view?
- [ ] **Spacing**: Do paddings, gaps, and section margins align to the `4px / 8px` rhythm with generous breathing room?
- [ ] **Contrast**: Does all text pass `>= 4.5:1` and do muted labels/placeholders remain legible in both light and dark modes?
- [ ] **Responsiveness**: Zero horizontal overflow at `375px`, `768px`, and `1280px+`; toolbars wrap or scroll cleanly.
- [ ] **States**: Are loading skeletons, empty states with next-step actions, and recoverable error messages implemented?
- [ ] **Accessibility**: Landmarks (`<header>`, `<main>`, `<nav>`), form `<label>` associations, keyboard Escape/Tab support, and visible focus rings present?
