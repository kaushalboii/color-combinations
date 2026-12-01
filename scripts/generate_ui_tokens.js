#!/usr/bin/env node
/**
 * Generate production-ready Light & Dark UI design tokens from Sanzo Wada's 348 palettes.
 *
 * Usage:
 *   node scripts/generate_ui_tokens.js --palette 6 --format css
 *   node scripts/generate_ui_tokens.js --palette 84 --format tailwind
 *   node scripts/generate_ui_tokens.js --search "indigo" --format json
 *   node scripts/generate_ui_tokens.js --hue blue --min-contrast 4.5 --format css
 */

const path = require('path');
const wada = require(path.join(__dirname, '..', 'index.js'));

function parseArgs(argv) {
  const opts = {
    palette: null,
    search: null,
    hue: null,
    minContrast: null,
    colors: null,
    format: 'css',
    random: false
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--palette' || a === '-p') opts.palette = argv[++i];
    else if (a === '--search' || a === '-s') opts.search = argv[++i];
    else if (a === '--hue') opts.hue = argv[++i];
    else if (a === '--min-contrast') opts.minContrast = parseFloat(argv[++i]);
    else if (a === '--colors') opts.colors = parseInt(argv[++i], 10);
    else if (a === '--format' || a === '-f') opts.format = (argv[++i] || 'css').toLowerCase();
    else if (a === '--random' || a === '-r') opts.random = true;
    else if (a === '--help' || a === '-h') opts.help = true;
  }
  return opts;
}

function selectPalette(opts) {
  if (opts.palette) {
    const p = wada.getPalette(opts.palette);
    if (!p) throw new Error(`Palette #${opts.palette} not found (valid range: 1-348).`);
    return p;
  }
  if (opts.search) {
    let matches = wada.searchPalettes(opts.search);
    if (opts.minContrast) matches = matches.filter(m => (m.max_contrast || 0) >= opts.minContrast);
    if (opts.colors) matches = matches.filter(m => m.color_count === opts.colors);
    if (!matches.length) throw new Error(`No palettes matched search "${opts.search}".`);
    return matches[0];
  }
  if (opts.hue || opts.minContrast || opts.colors || opts.random) {
    return wada.getRandomPalette({
      hueFamily: opts.hue || undefined,
      minContrast: opts.minContrast || undefined,
      colorCount: opts.colors || undefined
    });
  }
  return wada.getPalette(6);
}

function formatCss(tokens) {
  const { light, dark } = tokens;
  return `/* Sanzo Wada Palette #${tokens.paletteId}: ${tokens.paletteNames.join(' • ')} */
:root {
  --wada-bg: ${light.bg};
  --wada-surface: ${light.surface};
  --wada-surface-subtle: ${light.surfaceSubtle};
  --wada-border: ${light.border};
  --wada-text: ${light.text};
  --wada-text-muted: ${light.textMuted};
  --wada-primary: ${light.primary};
  --wada-text-on-primary: ${light.onPrimary};
  --wada-secondary: ${light.secondary};
  --wada-text-on-secondary: ${light.onSecondary};
  --wada-accent: ${light.accent};
  --wada-text-on-accent: ${light.onAccent};
  --wada-neutral: ${light.neutral};
}

.dark {
  --wada-bg: ${dark.bg};
  --wada-surface: ${dark.surface};
  --wada-surface-subtle: ${dark.surfaceSubtle};
  --wada-border: ${dark.border};
  --wada-text: ${dark.text};
  --wada-text-muted: ${dark.textMuted};
  --wada-primary: ${dark.primary};
  --wada-text-on-primary: ${dark.onPrimary};
  --wada-secondary: ${dark.secondary};
  --wada-text-on-secondary: ${dark.onSecondary};
  --wada-accent: ${dark.accent};
  --wada-text-on-accent: ${dark.onAccent};
  --wada-neutral: ${dark.neutral};
}`;
}

function formatTailwind(tokens) {
  return `// Sanzo Wada Palette #${tokens.paletteId}: ${tokens.paletteNames.join(' • ')}
// Pair CSS variables from --format css with Tailwind theme tokens:
module.exports = {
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
        primary: {
          DEFAULT: 'var(--wada-primary)',
          foreground: 'var(--wada-text-on-primary)',
        },
        secondary: {
          DEFAULT: 'var(--wada-secondary)',
          foreground: 'var(--wada-text-on-secondary)',
        },
        accent: {
          DEFAULT: 'var(--wada-accent)',
          foreground: 'var(--wada-text-on-accent)',
        },
      },
    },
  },
};`;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log('Usage: node scripts/generate_ui_tokens.js [--palette ID] [--search QUERY] [--hue FAMILY] [--min-contrast N] [--colors 2|3|4] [--random] [--format css|tailwind|json]');
    process.exit(0);
  }
  const palette = selectPalette(opts);
  const tokens = wada.getUiTokens(palette, 'both');
  if (opts.format === 'json') {
    console.log(JSON.stringify(tokens, null, 2));
  } else if (opts.format === 'tailwind') {
    console.log(formatTailwind(tokens));
  } else {
    console.log(formatCss(tokens));
  }
}

main();
