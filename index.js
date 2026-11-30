/**
 * Wada Color Studio (和田 三造 色彩研究所)
 * 348 Curated Historical Japanese Color Harmonies by Sanzo Wada (1930s)
 * Universal Module (CommonJS & Browser)
 */

const fs = typeof window === 'undefined' ? require('fs') : null;
const path = typeof window === 'undefined' ? require('path') : null;

let COMBINATIONS = [];
let COLORS = [];

if (typeof window !== 'undefined' && window.COMBINATIONS) {
  COMBINATIONS = window.COMBINATIONS;
  COLORS = window.COLORS || [];
} else if (typeof require !== 'undefined') {
  try {
    const rawData = fs.readFileSync(path.join(__dirname, 'assets/data.js'), 'utf8');
    const mockWindow = {};
    const runner = new Function('window', rawData);
    runner(mockWindow);
    COMBINATIONS = mockWindow.COMBINATIONS || [];
    COLORS = mockWindow.COLORS || [];
  } catch (e) {
    // Fallback if bundled
  }
}

/**
 * Get a Wada palette by number (#1 to #348)
 * @param {number} id - Palette number (1-348)
 * @returns {object|null}
 */
function getPalette(id) {
  const num = parseInt(id, 10);
  return COMBINATIONS.find(c => c.id === num) || null;
}

/**
 * Get a random Wada palette with optional filters
 * @param {object} [filter] - Filter criteria
 * @param {number} [filter.colorCount] - 2, 3, or 4 colors
 * @param {string} [filter.hueFamily] - 'red', 'blue', 'green', 'orange', 'yellow', 'purple', 'cyan', 'neutral'
 * @param {number} [filter.minContrast] - Minimum WCAG contrast ratio (e.g. 4.5 for AA)
 * @returns {object}
 */
function getRandomPalette(filter = {}) {
  let pool = COMBINATIONS;
  if (filter.colorCount) {
    pool = pool.filter(c => c.color_count === filter.colorCount);
  }
  if (filter.hueFamily) {
    const target = filter.hueFamily.toLowerCase();
    pool = pool.filter(c => c.hue_families && c.hue_families.includes(target));
  }
  if (filter.minContrast) {
    pool = pool.filter(c => (c.max_contrast || 0) >= filter.minContrast);
  }
  if (pool.length === 0) pool = COMBINATIONS;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Search palettes by color name, hex code, or tags
 * @param {string} query - Keyword
 * @returns {Array}
 */
function searchPalettes(query) {
  if (!query) return COMBINATIONS;
  const q = query.trim().toLowerCase();
  return COMBINATIONS.filter(c => {
    if (String(c.id) === q || String(c.id) === q.replace('#', '')) return true;
    if (c.color_names && c.color_names.some(n => n.toLowerCase().includes(q))) return true;
    if (c.hex_codes && c.hex_codes.some(h => h.toLowerCase().includes(q))) return true;
    if (c.tags && c.tags.some(t => t.toLowerCase().includes(q))) return true;
    return false;
  });
}

/**
 * Calculate relative luminance of a HEX color
 * @param {string} hex
 * @returns {number}
 */
function getLuminance(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;
  const toLinear = (c) => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * Returns '#141416' (dark text) or '#ffffff' (white text) for maximum WCAG readability
 * @param {string} hex
 * @returns {string}
 */
function getTextContrastColor(hex) {
  if (!hex) return '#ffffff';
  const lum = getLuminance(hex);
  return (lum + 0.05) / 0.05 >= 1.05 / (lum + 0.05) ? '#141416' : '#ffffff';
}

/**
 * Calculate exact WCAG 2.1 contrast ratio between two HEX colors
 * @param {string} hex1
 * @param {string} hex2
 * @returns {number}
 */
function calculateContrastRatio(hex1, hex2) {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const brighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return parseFloat(((brighter + 0.05) / (darker + 0.05)).toFixed(2));
}

/**
 * Finds the highest-contrast text & background pair in a palette
 * @param {object|number} paletteOrId
 * @returns {{background: string, text: string, ratio: number, passesAA: boolean, passesAAA: boolean}}
 */
function getAccessiblePair(paletteOrId) {
  const palette = typeof paletteOrId === 'number' ? getPalette(paletteOrId) : paletteOrId;
  if (!palette || !palette.colors || palette.colors.length < 2) {
    return { background: '#ffffff', text: '#141416', ratio: 21.0, passesAA: true, passesAAA: true };
  }

  let bestPair = null;
  let maxRatio = 0;

  for (let i = 0; i < palette.colors.length; i++) {
    for (let j = i + 1; j < palette.colors.length; j++) {
      const c1 = palette.colors[i];
      const c2 = palette.colors[j];
      const ratio = calculateContrastRatio(c1.hex, c2.hex);
      if (ratio > maxRatio) {
        maxRatio = ratio;
        const lum1 = getLuminance(c1.hex);
        const lum2 = getLuminance(c2.hex);
        bestPair = {
          background: lum1 > lum2 ? c1.hex : c2.hex,
          text: lum1 > lum2 ? c2.hex : c1.hex,
          ratio: ratio,
          passesAA: ratio >= 4.5,
          passesAAA: ratio >= 7.0
        };
      }
    }
  }

  return bestPair;
}

/**
 * Automatically applies a Wada Sanzo color palette to the DOM via CSS Custom Properties
 * @param {object|number} paletteOrId - Palette object or number
 * @param {HTMLElement} [targetElement] - Target element (default: document.documentElement)
 * @returns {object} The applied colors
 */
function applyTheme(paletteOrId, targetElement = null) {
  const palette = typeof paletteOrId === 'number' ? getPalette(paletteOrId) : paletteOrId;
  if (!palette || !palette.colors) return null;

  const el = targetElement || (typeof document !== 'undefined' ? document.documentElement : null);
  const colors = palette.colors;
  const c0 = colors[0];
  const c1 = colors[1] || c0;
  const c2 = colors[2] || c1;
  const c3 = colors[3] || c0;

  const applied = {
    primary: c0.hex,
    secondary: c1.hex,
    accent: c2.hex,
    neutral: c3.hex,
    textOnPrimary: getTextContrastColor(c0.hex),
    textOnSecondary: getTextContrastColor(c1.hex),
    textOnAccent: getTextContrastColor(c2.hex),
    maxContrast: palette.max_contrast
  };

  if (el && el.style) {
    el.style.setProperty('--wada-primary', applied.primary);
    el.style.setProperty('--wada-secondary', applied.secondary);
    el.style.setProperty('--wada-accent', applied.accent);
    el.style.setProperty('--wada-neutral', applied.neutral);
    el.style.setProperty('--wada-text-on-primary', applied.textOnPrimary);
    el.style.setProperty('--wada-text-on-secondary', applied.textOnSecondary);
    el.style.setProperty('--wada-text-on-accent', applied.textOnAccent);
    el.style.setProperty('--wada-palette-id', String(palette.id));
  }

  return applied;
}

const wadaColorStudio = {
  COMBINATIONS,
  COLORS,
  getPalette,
  getRandomPalette,
  searchPalettes,
  getAccessiblePair,
  applyTheme,
  getTextContrastColor,
  calculateContrastRatio
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = wadaColorStudio;
}
if (typeof window !== 'undefined') {
  window.WadaColorStudio = wadaColorStudio;
}
