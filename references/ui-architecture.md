# UI Architecture & Layout Structure

Great visual polish fails if the underlying page structure is chaotic. Always establish structural geometry, landmarks, and spacing rhythm before applying color.

---

## 1. Four Production Layout Archetypes

### A. App Shell / Dashboard
Use for SaaS tools, analytics, admin consoles, and creative studios.
```text
+-------------------------------------------------------------------+
| Sticky Header (56–64px): Brand | Primary Nav | Theme + Primary CTA|
+------------+------------------------------------------------------+
| Sidebar    | Page Header: Title + Breadcrumb + View/Filter Bar    |
| (240–264px)|------------------------------------------------------|
| Collapsible| KPI / Summary Strip (2–4 equal cards, gap-4/6)       |
| on <1024px |------------------------------------------------------|
|            | Main Content Grid (12-col: 8-col primary + 4-col rail|
|            | or responsive auto-fit cards min 280px)             |
+------------+------------------------------------------------------+
```
- **Rules**: Keep top navigation `<= 7` items. Collapse sidebar into a drawer/sheet below `1024px`. Never double-stack 3+ sticky toolbars.

### B. Editorial / Marketing Landing
Use for product launches, portfolios, and documentation hubs.
- **Container**: `max-w-6xl` (`1152px`) or `max-w-7xl` (`1280px`), horizontal padding `16px` mobile / `24px` tablet / `32px` desktop.
- **Hero restraint**: Headline + concise subhead (`max-w-[65ch]`) + 1 primary CTA + 1 optional secondary CTA + live interactive preview or crisp product visual.
- **Vertical rhythm**: `py-12 md:py-20` between major bands; never cram sections together without clear visual separation.

### C. Browse & Detail / In-Place Inspector
Use for catalogs, design systems, e-commerce, and directories.
- **Toolbar**: Single compact card holding search (`/` shortcut), sort, and filter chips (horizontally scrollable `no-scrollbar` on mobile).
- **Grid**: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6`.
- **Zero-scroll detail**: Open detail views in a modal (`max-w-4xl` or `max-w-5xl`, `max-h-[92vh] overflow-y-auto`) or slide-over drawer so users never lose their scroll position.

### D. Focused Form / Onboarding / Settings
- **Width**: Constrain forms to `max-w-lg` (`512px`) or `max-w-2xl` (`672px`) — wide 1200px inputs are hard to scan.
- **Grouping**: Group related fields into clear sections with `16px–24px` internal gaps and `32px` between sections.
- **Actions**: Place primary submit on the right (or full-width on mobile) with clear secondary Cancel/Back action.

---

## 2. The 8px Spatial Rhythm

Use multiples of `4px` / `8px` strictly across all spacing:

| Token | Value | Typical Use |
|---|---|---|
| `space-1` | `4px` | Icon-to-label micro-gap, badge padding |
| `space-2` | `8px` | Tight inline controls, form label-to-input gap |
| `space-3` | `12px` | Button padding vertical, compact list item gap |
| `space-4` | `16px` | Standard card inner gap, mobile page margin |
| `space-5` | `20px` | Compact card padding (`p-5`) |
| `space-6` | `24px` | Standard card padding (`p-6`), grid gap (`gap-6`) |
| `space-8` | `32px` | Section-to-section spacing (`gap-8`), desktop margin |
| `space-12` | `48px` | Major layout band separation |

**Golden Rule**: Outer padding of a container must always be **greater than or equal to** the gap between its children (`card padding >= internal item gap`).

---

## 3. Typography Scale & Hierarchy

Limit each project to **at most 2 font families** (plus optional monospace for code/IDs):
- **Primary Sans** (UI, body, controls): `Plus Jakarta Sans`, `Inter`, or system UI stack.
- **Optional Display / Editorial Serif**: `Shippori Mincho`, `Newsreader`, `Fraunces`, or `Cinzel` for brand marks and editorial titles only.
- **Mono**: `JetBrains Mono` / `ui-monospace` with `font-variant-numeric: tabular-nums` for hex codes, IDs, prices, and metrics.

| Role | Size / Line-Height | Weight | Tracking |
|---|---|---|---|
| Display / Hero | `clamp(1.875rem, 4vw, 3rem)` / `1.1` | `700–800` | `-0.025em` |
| Page Title (H1) | `1.5rem–1.875rem` / `1.2` | `700–800` | `-0.02em` |
| Section Heading (H2) | `1.125rem–1.25rem` / `1.3` | `700` | `-0.015em` |
| Card Title (H3) | `0.9375rem–1rem` / `1.4` | `700` | `-0.01em` |
| Body Copy | `0.9375rem–1rem` (`15–16px`) / `1.6` | `400–500` | `0` |
| UI Control / Label | `0.8125rem–0.875rem` (`13–14px`) / `1.4` | `600` | `0` |
| Eyebrow / Meta | `0.6875rem–0.75rem` (`11–12px`) / `1.3` | `700` | `+0.06em` uppercase |

- Keep body prose lines between `45ch` and `72ch`.
- Never use font size below `11px` for readable information.

---

## 4. Responsive Rules & Safe Overflow

- **Mobile (`375px–639px`)**: Single-column grids, `44px` minimum tap height on buttons/tabs, bottom or stacked action bars, no hover-only critical information.
- **Tablet (`640px–1023px`)**: 2-column grids, collapsible nav or compact pill tabs.
- **Desktop (`1024px+`)**: Multi-column split views (`lg:grid-cols-12`), persistent utility rails, keyboard shortcuts (`/`, `Space`, `Esc`, `←/→`).
- Always test long strings (`truncate`, `min-w-0` inside flex/grid children) so cards never blow out horizontally.

---

## 5. Mandatory UI States

Never ship only the "happy path". Every data-driven view must design:
1. **Loading**: Skeleton blocks matching the final card geometry (zero layout jump).
2. **Empty**: Clear explanation + single actionable button (e.g., "Reset filters" or "Create first item").
3. **Error**: Inline, calm alert banner explaining what failed + Retry button.
4. **Disabled / Pending**: `opacity-50 pointer-events-none` + spinner or status text so double-submits are prevented.
5. **Focus-Visible**: Crisp `2px` outline using `--wada-primary` with `2px` offset for keyboard users.
