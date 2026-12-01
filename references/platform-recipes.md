# Platform & Framework Recipes

Drop-in patterns for integrating Wada Color Studio tokens and UI structure into any codebase.

---

## 1. Generate Tokens via CLI (Any Project)

From the skill/package directory (or `npx` / local script):

```bash
# 1. CSS Custom Properties (Light + Dark mode)
node scripts/generate_ui_tokens.js --palette 6 --format css > src/styles/wada-tokens.css

# 2. Tailwind Config Extension
node scripts/generate_ui_tokens.js --palette 84 --format tailwind

# 3. JSON Tokens (for Flutter, Compose, SwiftUI, Figma Tokens, React Native)
node scripts/generate_ui_tokens.js --palette 156 --format json
```

---

## 2. React / Next.js + Tailwind CSS

### Install Package
```bash
npm install git+https://github.com/kaushalboii/color-combinations.git
```

### `tailwind.config.js`
```js
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,html}'],
  plugins: [
    require('@kaushalboii/color-combinations/tailwind')
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--wada-bg)',
        surface: {
          DEFAULT: 'var(--wada-surface)',
          subtle: 'var(--wada-surface-subtle)',
        },
        border: 'var(--wada-border)',
        ink: {
          DEFAULT: 'var(--wada-text)',
          muted: 'var(--wada-text-muted)',
        },
      },
    },
  },
};
```

### Runtime Theme Switching (`applyUiTheme`)
```tsx
import { useEffect } from 'react';
import { applyUiTheme } from '@kaushalboii/color-combinations';

export function ThemeSync({ paletteId = 6, mode = 'light' }: { paletteId?: number; mode?: 'light' | 'dark' }) {
  useEffect(() => {
    applyUiTheme(paletteId, mode);
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }, [paletteId, mode]);

  return null;
}
```

### Structured React Page Skeleton
```tsx
export function AppPageShell({ title, subtitle, actions, children }: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-canvas text-ink antialiased">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="truncate text-xs text-ink-muted">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
```

---

## 3. Vanilla HTML / CSS / JS

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Wada Styled App</title>
  <style>
    :root {
      --wada-bg: #fbf9f5;
      --wada-surface: #ffffff;
      --wada-surface-subtle: #f3efe6;
      --wada-border: #e6e0d4;
      --wada-text: #141416;
      --wada-text-muted: #595650;
      --wada-primary: #051230;
      --wada-text-on-primary: #ffffff;
    }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, sans-serif;
      background: var(--wada-bg);
      color: var(--wada-text);
      line-height: 1.6;
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 24px 16px; }
    .card {
      background: var(--wada-surface);
      border: 1px solid var(--wada-border);
      border-radius: 16px;
      padding: 24px;
    }
    .btn-primary {
      background: var(--wada-primary);
      color: var(--wada-text-on-primary);
      border: none;
      border-radius: 10px;
      padding: 10px 18px;
      font-weight: 700;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <main class="container">
    <section class="card">
      <h1>Structured Surface</h1>
      <p style="color: var(--wada-text-muted); max-width: 60ch;">
        Calm neutral canvas with WCAG-verified typography and Wada chromatic accents.
      </p>
      <button class="btn-primary">Primary Action</button>
    </section>
  </main>
</body>
</html>
```

---

## 4. Native Mobile & Cross-Platform (SwiftUI / Jetpack Compose / Flutter)

Run `node scripts/generate_ui_tokens.js --palette 6 --format json` and map fields directly:
- `light.bg` / `dark.bg` → `Scaffold` / `background`
- `light.surface` / `dark.surface` → `Card` / `surfaceContainerLow`
- `light.surfaceSubtle` / `dark.surfaceSubtle` → `surfaceContainer` / pill chip background
- `light.border` / `dark.border` → `outlineVariant` / `1.dp` border stroke
- `light.text` / `dark.text` → `onBackground` / `onSurface`
- `light.textMuted` / `dark.textMuted` → `onSurfaceVariant`
- `light.primary` & `light.onPrimary` → `primary` & `onPrimary`
- `light.secondary` & `light.onSecondary` → `secondary` & `onSecondary`
- `light.accent` & `light.onAccent` → `tertiary` & `onTertiary`
