/**
 * Sanzo Wada - A Dictionary of Color Combinations Web Application
 */

(function () {
  'use strict';

  // State
  let activeComboMode = 'All'; // 'All', '2', '3', '4'
  let activeColorMode = 'Hex'; // 'Hex', 'RGB', 'CMYK'
  let filteredCombinations = [];
  let currentlyRenderedCount = 0;
  const BATCH_SIZE = 40;

  // DOM Elements
  const container = document.getElementById('combinations-container');
  const countIndicator = document.getElementById('visible-count');
  const comboModeBtn = document.getElementById('combo-mode-btn');
  const comboModeLabel = document.getElementById('combo-mode-label');
  const comboModeDropdown = document.getElementById('combo-mode-dropdown');
  const colorModeBtn = document.getElementById('color-mode-btn');
  const colorModeLabel = document.getElementById('color-mode-label');
  const colorModeDropdown = document.getElementById('color-mode-dropdown');
  const aboutBtn = document.getElementById('about-btn');
  const aboutModal = document.getElementById('about-modal');
  const aboutCloseBtn = document.getElementById('about-close-btn');
  const aboutBackdrop = document.getElementById('about-backdrop');
  const indexBtn = document.getElementById('index-btn');
  const indexModal = document.getElementById('index-modal');
  const indexCloseBtn = document.getElementById('index-close-btn');
  const indexBackdrop = document.getElementById('index-backdrop');
  const indexList = document.getElementById('index-list');
  const indexSearchInput = document.getElementById('index-search');

  // Formatter for color values
  function formatColorValue(color, mode) {
    if (mode === 'RGB') {
      return `RGB(${color.rgb.join(', ')})`;
    }
    if (mode === 'CMYK') {
      return `CMYK(${color.cmyk.join(', ')})`;
    }
    return color.hex.toLowerCase();
  }

  // Filter combinations based on activeComboMode
  function applyFilters() {
    if (!window.COMBINATIONS) return;
    if (activeComboMode === 'All') {
      filteredCombinations = window.COMBINATIONS;
    } else {
      const targetCount = parseInt(activeComboMode, 10);
      filteredCombinations = window.COMBINATIONS.filter(
        (c) => c.color_count === targetCount
      );
    }
    if (countIndicator) {
      countIndicator.textContent = `${filteredCombinations.length} combinations`;
    }
  }

  // Render a batch of combination cards
  function renderBatch() {
    if (currentlyRenderedCount >= filteredCombinations.length) return;

    const nextBatch = filteredCombinations.slice(
      currentlyRenderedCount,
      currentlyRenderedCount + BATCH_SIZE
    );

    const fragment = document.createDocumentFragment();

    nextBatch.forEach((combo) => {
      const card = document.createElement('div');
      card.id = `combination-${combo.id}`;
      card.className = 'text-center pt-24 md:pt-32 last:mb-0';

      // Width calculation for color squares
      let colWidthClass = 'w-full lg:w-1/4';
      if (combo.color_count === 2) colWidthClass = 'w-full sm:w-1/2 lg:w-1/4';
      else if (combo.color_count === 3) colWidthClass = 'w-full sm:w-1/3 lg:w-1/4';
      else if (combo.color_count === 4) colWidthClass = 'w-full sm:w-1/2 lg:w-1/4';

      // Swatches HTML
      const swatchesHtml = combo.colors
        .map(
          (color) => `
        <div class="${colWidthClass} px-2 sm:px-0">
          <div class="relative w-full shadow-sm sm:shadow-none" style="padding-top:100%">
            <div class="absolute inset-0 flex items-center justify-center transition-transform hover:scale-[1.01]" style="background-color:${color.hex}"></div>
          </div>
        </div>
      `
        )
        .join('');

      // Labels HTML
      const labelsHtml = combo.colors
        .map((color, colorIdx) => {
          const colorVal = formatColorValue(color, activeColorMode);
          return `
        <div class="${colWidthClass} pt-4 px-2 sm:px-0 text-left lg:text-center">
          <div class="flex justify-between items-center sm:justify-start mb-2 lg:mb-0 lg:block">
            <p class="lg:mb-3 mr-3 lg:mr-0 font-medium text-gray-900">
              ${color.name}<span class="lg:hidden">:</span>
            </p>
            <div class="copy-btn-wrap relative inline-block lg:mb-3">
              <button 
                data-color-value="${colorVal}" 
                class="color-copy-trigger hover-blue text-sm font-mono tracking-tight" 
                aria-label="Copy ${color.name} ${colorVal}"
              >
                ${colorVal}
              </button>
              <span class="copy--tooltip">copy</span>
            </div>
          </div>
          <div class="pt-0 mb-4">
            <button 
              class="related-toggle-btn flex items-center gap-1.5 lg:justify-center w-full text-xs sm:text-sm text-gray-600 hover-blue transition-colors" 
              data-color-id="${color.color_id}" 
              data-combo-id="${combo.id}"
              aria-expanded="false"
            >
              <span>+</span>
              <span>related combinations</span>
              <span>+</span>
            </button>
            <div class="related-tray hidden text-left" id="related-tray-${combo.id}-${color.color_id}"></div>
          </div>
        </div>
      `;
        })
        .join('');

      card.innerHTML = `
        <h3 class="h3 mb-10 md:mb-14 font-light tracking-wide text-gray-800">Combination #${combo.id}</h3>
        <div class="flex flex-wrap justify-center max-w-5xl mx-auto">
          ${swatchesHtml}
        </div>
        <div class="flex flex-wrap justify-center max-w-5xl mx-auto">
          ${labelsHtml}
        </div>
      `;

      fragment.appendChild(card);
    });

    container.appendChild(fragment);
    currentlyRenderedCount += nextBatch.length;
  }

  // Refresh visible values when color mode changes
  function updateDisplayedColorValues() {
    const buttons = container.querySelectorAll('.color-copy-trigger');
    buttons.forEach((btn) => {
      // Find the associated color hex or data
      const wrap = btn.closest('.copy-btn-wrap');
      const card = btn.closest('[id^="combination-"]');
      if (!card) return;
      const comboId = parseInt(card.id.replace('combination-', ''), 10);
      const combo = window.COMBINATIONS.find((c) => c.id === comboId);
      if (!combo) return;

      // Find color index
      const colDivs = Array.from(card.querySelectorAll('.text-left, .lg\\:text-center'));
      const colIdx = colDivs.indexOf(btn.closest('.pt-4'));
      if (colIdx >= 0 && combo.colors[colIdx]) {
        const newVal = formatColorValue(combo.colors[colIdx], activeColorMode);
        btn.textContent = newVal;
        btn.setAttribute('data-color-value', newVal);
      }
    });
  }

  // Full re-render when combination filter changes
  function resetAndRender() {
    container.innerHTML = '';
    currentlyRenderedCount = 0;
    applyFilters();
    renderBatch();
  }

  // Scroll listener for infinite scroll
  function handleScroll() {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 900
    ) {
      renderBatch();
    }
  }

  // Copy to clipboard
  function handleCopy(btn) {
    const val = btn.getAttribute('data-color-value');
    if (!val) return;

    navigator.clipboard.writeText(val).then(() => {
      const wrap = btn.closest('.copy-btn-wrap');
      if (wrap) {
        wrap.classList.add('copied');
        const tooltip = wrap.querySelector('.copy--tooltip');
        if (tooltip) tooltip.textContent = 'copied!';
        setTimeout(() => {
          wrap.classList.remove('copied');
          if (tooltip) tooltip.textContent = 'copy';
        }, 1500);
      }
    }).catch(err => {
      console.warn('Clipboard write failed:', err);
    });
  }

  // Toggle Related Combinations Drawer
  function handleToggleRelated(btn) {
    const colorId = parseInt(btn.getAttribute('data-color-id'), 10);
    const comboId = parseInt(btn.getAttribute('data-combo-id'), 10);
    const tray = document.getElementById(`related-tray-${comboId}-${colorId}`);
    if (!tray) return;

    const isExpanded = btn.getAttribute('aria-expanded') === 'true';

    if (isExpanded) {
      tray.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span>+</span> <span>related combinations</span> <span>+</span>';
    } else {
      // Find the color definition
      const color = window.COLORS.find((c) => c.color_id === colorId);
      if (!color) return;

      // Get related combinations (excluding current combo)
      const relatedIds = color.combinations.filter((id) => id !== comboId);

      if (relatedIds.length === 0) {
        tray.innerHTML = `
          <div class="related-combos-container text-xs text-gray-500 py-2">
            No other combinations feature this color.
          </div>
        `;
      } else {
        const itemsHtml = relatedIds
          .map((id) => {
            const relCombo = window.COMBINATIONS.find((c) => c.id === id);
            if (!relCombo) return '';
            const swatches = relCombo.colors
              .map(
                (c) =>
                  `<span class="mini-swatch-item" style="background-color:${c.hex}"></span>`
              )
              .join('');
            return `
            <a href="#combination-${id}" class="related-combo-item" data-jump-id="${id}">
              <span class="font-medium text-xs">#${id}</span>
              <div class="mini-swatch-row w-24 sm:w-28 ml-2">
                ${swatches}
              </div>
            </a>
          `;
          })
          .join('');

        tray.innerHTML = `
          <div class="related-combos-container">
            <div class="text-[11px] uppercase tracking-wider text-gray-400 font-semibold px-1">
              Appears in ${relatedIds.length} other ${relatedIds.length === 1 ? 'palette' : 'palettes'}:
            </div>
            ${itemsHtml}
          </div>
        `;
      }

      tray.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
      btn.innerHTML = '<span>−</span> <span>related combinations</span> <span>−</span>';
    }
  }

  // Populate Index Modal
  function populateIndex(searchQuery = '') {
    if (!indexList || !window.COMBINATIONS) return;

    const query = searchQuery.trim().toLowerCase();

    // Filter index list based on activeComboMode and optional search query
    let list = window.COMBINATIONS;
    if (activeComboMode !== 'All') {
      const targetCount = parseInt(activeComboMode, 10);
      list = list.filter((c) => c.color_count === targetCount);
    }

    if (query) {
      list = list.filter((c) => {
        if (c.id.toString() === query || `#${c.id}` === query) return true;
        return c.colors.some((col) => col.name.toLowerCase().includes(query) || col.hex.toLowerCase().includes(query));
      });
    }

    if (list.length === 0) {
      indexList.innerHTML = `<li class="text-sm text-gray-500 py-6 text-center">No matching combinations found.</li>`;
      return;
    }

    const html = list
      .map((combo) => {
        const swatches = combo.colors
          .map(
            (c) => `<span class="mini-swatch-item" style="background-color:${c.hex}"></span>`
          )
          .join('');

        return `
        <li class="mb-3">
          <a href="#combination-${combo.id}" class="index-item-link flex items-center justify-between p-2 rounded hover:bg-gray-100 transition-colors" data-id="${combo.id}">
            <span class="font-mono text-sm font-medium w-14 text-gray-800">#${combo.id}</span>
            <div class="mini-swatch-row flex-1 max-w-[180px] sm:max-w-[200px]">
              ${swatches}
            </div>
          </a>
        </li>
      `;
      })
      .join('');

    indexList.innerHTML = html;
  }

  // Jump to combination (smooth scroll and ensure it is rendered)
  function jumpToCombination(comboId) {
    // If not rendered yet, render all up to that index
    const targetIdx = filteredCombinations.findIndex((c) => c.id === comboId);
    if (targetIdx >= currentlyRenderedCount) {
      while (currentlyRenderedCount <= targetIdx && currentlyRenderedCount < filteredCombinations.length) {
        renderBatch();
      }
    }

    setTimeout(() => {
      const el = document.getElementById(`combination-${comboId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  }

  // Event Delegation for container
  container.addEventListener('click', (e) => {
    // Copy trigger
    const copyBtn = e.target.closest('.color-copy-trigger');
    if (copyBtn) {
      e.preventDefault();
      handleCopy(copyBtn);
      return;
    }

    // Related combinations toggle
    const relatedBtn = e.target.closest('.related-toggle-btn');
    if (relatedBtn) {
      e.preventDefault();
      handleToggleRelated(relatedBtn);
      return;
    }

    // Related combo jump link
    const relatedItem = e.target.closest('.related-combo-item');
    if (relatedItem) {
      e.preventDefault();
      const jumpId = parseInt(relatedItem.getAttribute('data-jump-id'), 10);
      jumpToCombination(jumpId);
      return;
    }
  });

  // Index modal click delegate
  if (indexList) {
    indexList.addEventListener('click', (e) => {
      const link = e.target.closest('.index-item-link');
      if (link) {
        e.preventDefault();
        const id = parseInt(link.getAttribute('data-id'), 10);
        closeIndexModal();
        jumpToCombination(id);
      }
    });
  }

  // Dropdown Toggles
  function setupDropdown(btn, menu, onSelect) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = !menu.classList.contains('hidden');
      closeAllDropdowns();
      if (!isOpen) {
        menu.classList.remove('hidden');
        btn.classList.add('active');
      }
    });

    menu.addEventListener('click', (e) => {
      const item = e.target.closest('.dropdown-item');
      if (item) {
        const val = item.getAttribute('data-val');
        onSelect(val);
        closeAllDropdowns();
      }
    });
  }

  function closeAllDropdowns() {
    if (comboModeDropdown) comboModeDropdown.classList.add('hidden');
    if (colorModeDropdown) colorModeDropdown.classList.add('hidden');
    if (comboModeBtn) comboModeBtn.classList.remove('active');
    if (colorModeBtn) colorModeBtn.classList.remove('active');
  }

  document.addEventListener('click', closeAllDropdowns);

  // Combination Mode Setup
  setupDropdown(comboModeBtn, comboModeDropdown, (val) => {
    if (activeComboMode === val) return;
    activeComboMode = val;
    comboModeLabel.textContent = val;
    comboModeDropdown.querySelectorAll('.dropdown-item').forEach((item) => {
      item.classList.toggle('selected', item.getAttribute('data-val') === val);
    });
    resetAndRender();
    if (!indexModal.classList.contains('hidden')) {
      populateIndex(indexSearchInput ? indexSearchInput.value : '');
    }
  });

  // Color Mode Setup
  setupDropdown(colorModeBtn, colorModeDropdown, (val) => {
    if (activeColorMode === val) return;
    activeColorMode = val;
    colorModeLabel.textContent = val;
    colorModeDropdown.querySelectorAll('.dropdown-item').forEach((item) => {
      item.classList.toggle('selected', item.getAttribute('data-val') === val);
    });
    updateDisplayedColorValues();
  });

  // Modal helpers
  function openAboutModal() {
    closeAllDropdowns();
    aboutModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeAboutModal() {
    aboutModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function openIndexModal() {
    closeAllDropdowns();
    populateIndex(indexSearchInput ? indexSearchInput.value : '');
    indexModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (indexSearchInput) indexSearchInput.focus();
  }

  function closeIndexModal() {
    indexModal.classList.add('hidden');
    document.body.style.overflow = '';
    if (indexSearchInput) indexSearchInput.value = '';
  }

  if (aboutBtn) aboutBtn.addEventListener('click', openAboutModal);
  if (aboutCloseBtn) aboutCloseBtn.addEventListener('click', closeAboutModal);
  if (aboutBackdrop) aboutBackdrop.addEventListener('click', closeAboutModal);

  if (indexBtn) indexBtn.addEventListener('click', openIndexModal);
  if (indexCloseBtn) indexCloseBtn.addEventListener('click', closeIndexModal);
  if (indexBackdrop) indexBackdrop.addEventListener('click', closeIndexModal);

  if (indexSearchInput) {
    indexSearchInput.addEventListener('input', (e) => {
      populateIndex(e.target.value);
    });
  }

  // Keyboard shortcut (Escape closes modals)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAboutModal();
      closeIndexModal();
      closeAllDropdowns();
    }
  });

  // Scroll listener
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Initialize
  function init() {
    applyFilters();
    renderBatch();
    // Render second batch right away so page has enough height for initial viewport
    renderBatch();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
