/**
 * Wada Color Studio - Tailwind CSS Plugin
 * Adds wada-primary, wada-secondary, wada-accent, etc. powered by CSS variables
 */

module.exports = function wadaTailwindPlugin({ addUtilities, matchUtilities, theme }) {
  addUtilities({
    '.bg-wada-primary': { backgroundColor: 'var(--wada-primary, #d96629)' },
    '.bg-wada-secondary': { backgroundColor: 'var(--wada-secondary, #0093a5)' },
    '.bg-wada-accent': { backgroundColor: 'var(--wada-accent, #c5a56e)' },
    '.bg-wada-neutral': { backgroundColor: 'var(--wada-neutral, #111314)' },

    '.text-wada-primary': { color: 'var(--wada-primary, #d96629)' },
    '.text-wada-secondary': { color: 'var(--wada-secondary, #0093a5)' },
    '.text-wada-accent': { color: 'var(--wada-accent, #c5a56e)' },
    '.text-wada-neutral': { color: 'var(--wada-neutral, #111314)' },
    '.text-wada-on-primary': { color: 'var(--wada-text-on-primary, #ffffff)' },
    '.text-wada-on-secondary': { color: 'var(--wada-text-on-secondary, #ffffff)' },
    '.text-wada-on-accent': { color: 'var(--wada-text-on-accent, #141416)' },

    '.border-wada-primary': { borderColor: 'var(--wada-primary, #d96629)' },
    '.border-wada-secondary': { borderColor: 'var(--wada-secondary, #0093a5)' },
    '.border-wada-accent': { borderColor: 'var(--wada-accent, #c5a56e)' },
    '.ring-wada-primary': { '--tw-ring-color': 'var(--wada-primary, #d96629)' },
    '.ring-wada-secondary': { '--tw-ring-color': 'var(--wada-secondary, #0093a5)' }
  });
};
