# Components, Surfaces & Tactile Motion

Consistent components make an interface feel engineered rather than assembled from mismatched snippets.

---

## 1. Surface & Elevation Ladder

Prefer **crisp `1px` borders + subtle shadows** over heavy blurry drop-shadows:

1. **Level 0 — Canvas (`--wada-bg`)**: Flat, calm background with optional subtle texture (e.g., `24px` dot grid at 4% opacity).
2. **Level 1 — Surface (`--wada-surface`)**: Cards, panels, inputs. `border: 1px solid var(--wada-border)`, `border-radius: 14px–16px`, `box-shadow: 0 2px 10px -2px rgba(20, 20, 22, 0.05)`.
3. **Level 2 — Subtle Well (`--wada-surface-subtle`)**: Segmented tab tracks, code previews, table headers, secondary chips.
4. **Level 3 — Sticky Chrome**: Header bars with `backdrop-filter: blur(12px)` and `border-bottom: 1px solid var(--wada-border)`.
5. **Level 4 — Overlay / Modal**: Backdrop `rgba(0, 0, 0, 0.7)` + `backdrop-blur-md`, modal card `border-radius: 20px–24px`, `max-h-[92vh] overflow-y-auto`.

---

## 2. Core Component Specifications

### Buttons
- **Hierarchy**: At most **one primary filled CTA** per local action group. Secondary actions use outlined surface buttons; destructive actions use clear text or rose/vermilion outline with confirmation.
- **Geometry**: `min-height: 36px` desktop / `44px` mobile touch; horizontal padding `14px–18px`; `border-radius: 10px–12px`; `font-weight: 700`; `gap: 6px–8px` for icon + label.
- **States**: Hover (`opacity: 0.92` or subtle border darken), Active (`transform: scale(0.97)`), Focus (`2px solid var(--wada-primary)` with `2px` offset), Disabled (`opacity: 0.45; cursor: not-allowed`).

### Cards
- **Anatomy**: Limit each card to **3–4 scannable data points** (e.g., Header/ID + Visual/Media + Title/Meta + Action footer).
- **Interactive Cards**: Show cursor pointer, subtle lift (`translateY(-2px)`), and border highlight (`--wada-border-hover`) on hover. Avoid stuffing 6+ buttons onto every card—offload deep inspection to an in-place modal or detail view.

### Navigation & Segmented Controls
- **Header Tabs**: Horizontal pill bar (`overflow-x-auto no-scrollbar` on narrow viewports) with `whitespace-nowrap` so labels never wrap onto two ugly lines.
- **Segmented Mode Switcher**: Contained inside `--wada-surface-subtle` with `4px` padding and `1px solid var(--wada-border)`. Active segment gets `--wada-surface` (or `--wada-primary` / `--wada-text-on-primary`) with a subtle `shadow-xs`.

### Forms & Inputs
- Explicit `<label>` above every input (never rely solely on placeholder text).
- Input height `40px–44px`, `border-radius: 10px–12px`, `border: 1px solid var(--wada-border)`.
- Clear focus border + subtle focus ring; inline error message directly under the invalid field.

### Modals, Drawers & Toasts
- Modals must close on backdrop click, Escape key, and explicit close button (`aria-label="Close"`).
- Toasts sit bottom-right (or top-center on mobile) with `pointer-events-none` container, auto-dismissing in `2.2s–3.5s` without blocking page interaction.

---

## 3. Motion & Reduced Motion

- **Micro-transitions**: `150ms–200ms cubic-bezier(0.16, 1, 0.3, 1)` on transforms, border colors, and opacity.
- **Press feedback**: `active:scale-[0.97]` gives immediate tactile confirmation.
- **No gratuitous animation**: Do not bounce, pulse, or float static layout cards continuously. Reserve subtle pulse indicators strictly for live status dots (`w-1.5 h-1.5`).
- **Accessibility**: Always support reduced motion:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```

---

## 4. Common UI Anti-Patterns to Avoid

1. **Purple-blue SaaS gradient slop** on generic dark cards when the brand has no purpose for it.
2. **Low-contrast muted text** (`#999` on `#fff` or `#555` on `#111`) that fails WCAG 4.5:1.
3. **Unbounded text walls** (`> 80ch` wide) without visual breaks or hierarchy.
4. **Overflowing toolbars** on `375px` mobile screens.
5. **Icon-only buttons without `title` / `aria-label`**.
