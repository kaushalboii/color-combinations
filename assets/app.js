/**
 * Sanzo Wada Color Studio (和田 三造 色彩研究所)
 * Advanced Interactive Design & Exploration Studio
 */

(function () {
  'use strict';

  // State
  let activeFilter = 'all';
  let activeHue = null;
  let activeSearch = '';
  let activeColorFormat = 'hex'; // 'hex', 'rgb', 'cmyk', 'hsl'
  let activeView = 'grid'; // 'grid', 'poster', 'table'
  let bookmarks = new Set(JSON.parse(localStorage.getItem('wada_bookmarks') || '[]'));
  let inspectTarget = null;
  let inspectTab = 'ui'; // 'ui', 'poster', 'contrast', 'export', 'related'

  // Pagination / Virtual loading
  let visibleCount = 36;
  const BATCH_SIZE = 36;
  let filteredCombos = [];

  // DOM Elements
  const gallery = document.getElementById('studio-gallery');
  const countBadge = document.getElementById('palette-count-badge');
  const searchInput = document.getElementById('studio-search');
  const randomBtn = document.getElementById('btn-random');
  const formatSelect = document.getElementById('format-select');
  const viewGridBtn = document.getElementById('view-grid-btn');
  const viewPosterBtn = document.getElementById('view-poster-btn');
  const viewTableBtn = document.getElementById('view-table-btn');
  const bookmarksBtn = document.getElementById('btn-bookmarks');
  const bookmarksCount = document.getElementById('bookmarks-count');

  // Modals
  const inspectModal = document.getElementById('inspect-modal');
  const inspectClose = document.getElementById('inspect-close');
  const inspectBackdrop = document.getElementById('inspect-backdrop');
  const toastContainer = document.getElementById('toast-container');

  // Format Helper
  function formatColor(color, mode) {
    if (!color) return '';
    if (mode === 'rgb') return `rgb(${color.rgb.join(', ')})`;
    if (mode === 'cmyk') return `cmyk(${color.cmyk.join(', ')})`;
    if (mode === 'hsl') return `hsl(${color.hsl[0]}, ${color.hsl[1]}%, ${color.hsl[2]}%)`;
    return color.hex.toLowerCase();
  }

  // Toast System
  function showToast(message, icon = '✓') {
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerHTML = `<span class="text-amber-400 font-bold">${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 2200);
  }

  // Copy with feedback
  function copyText(text, label = 'Copied to clipboard!') {
    navigator.clipboard.writeText(text).then(() => {
      showToast(label, '📋');
    }).catch(() => {
      showToast('Copy failed, please copy manually.', '⚠️');
    });
  }

  // Filter Logic
  function getFiltered() {
    if (!window.COMBINATIONS) return [];
    let list = window.COMBINATIONS;

    // Filter by category pill
    if (activeFilter === '2-color') {
      list = list.filter((c) => c.color_count === 2);
    } else if (activeFilter === '3-color') {
      list = list.filter((c) => c.color_count === 3);
    } else if (activeFilter === '4-color') {
      list = list.filter((c) => c.color_count === 4);
    } else if (activeFilter === 'bookmarked') {
      list = list.filter((c) => bookmarks.has(c.id));
    } else if (activeFilter !== 'all') {
      list = list.filter((c) => c.tags && c.tags.includes(activeFilter));
    }

    // Filter by Hue
    if (activeHue) {
      list = list.filter((c) => c.hue_families && c.hue_families.includes(activeHue));
    }

    // Search query
    if (activeSearch) {
      const q = activeSearch.toLowerCase();
      list = list.filter((c) => {
        if (c.id.toString() === q || `#${c.id}` === q) return true;
        if (c.color_names.some((name) => name.toLowerCase().includes(q))) return true;
        if (c.hex_codes.some((hex) => hex.toLowerCase().includes(q))) return true;
        if (c.tags && c.tags.some((tag) => tag.toLowerCase().includes(q))) return true;
        return false;
      });
    }

    return list;
  }

  function updateCount() {
    if (countBadge) {
      countBadge.textContent = `${filteredCombos.length} Palettes`;
    }
    if (bookmarksCount) {
      bookmarksCount.textContent = bookmarks.size;
    }
  }

  // Render Grid Card
  function renderGridCard(combo) {
    const isBookmarked = bookmarks.has(combo.id);
    const swatchesHtml = combo.colors
      .map((c) => {
        const val = formatColor(c, activeColorFormat);
        return `
        <div class="swatch-block flex-1 flex flex-col justify-end p-2.5 h-36 relative group cursor-pointer transition-all" style="background-color: ${c.hex};" data-copy-color="${val}">
          <div class="swatch-overlay bg-black/75 backdrop-blur-sm text-white p-1.5 rounded text-center">
            <div class="text-[11px] font-semibold truncate leading-tight">${c.name}</div>
            <div class="font-mono-code text-[10px] text-zinc-300 mt-0.5">${val}</div>
          </div>
        </div>
      `;
      })
      .join('');

    const tagsHtml = (combo.tags || [])
      .filter((t) => !t.endsWith('-color'))
      .map((t) => `<span class="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600">${t}</span>`)
      .join('');

    return `
      <div class="studio-card bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between" id="palette-card-${combo.id}">
        <!-- Card Header -->
        <div class="p-3.5 pb-2.5 flex items-center justify-between border-b border-zinc-100">
          <div class="flex items-center gap-2">
            <span class="font-mono-code text-sm font-bold text-zinc-900">#${combo.id}</span>
            <span class="text-xs text-zinc-400 font-medium">${combo.color_count} colors</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button class="bookmark-btn p-1.5 rounded-md hover:bg-zinc-100 transition-colors ${isBookmarked ? 'text-red-500' : 'text-zinc-400 hover:text-zinc-700'}" data-combo-id="${combo.id}" title="${isBookmarked ? 'Remove Bookmark' : 'Add to Bookmarks'}">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
            </button>
            <button class="inspect-btn p-1.5 rounded-md bg-zinc-100 hover:bg-zinc-900 hover:text-white transition-all" data-inspect-id="${combo.id}" title="Inspect Studio & Mockup">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Color Swatches Bar -->
        <div class="flex w-full select-none">
          ${swatchesHtml}
        </div>

        <!-- Card Footer -->
        <div class="p-3.5 pt-3 bg-zinc-50/50 flex flex-col gap-2.5">
          <div class="flex flex-wrap gap-1">
            ${tagsHtml}
          </div>
          <div class="flex items-center justify-between pt-1 border-t border-zinc-100 text-xs">
            <span class="text-zinc-500 font-medium">Contrast: <strong class="text-zinc-800">${combo.max_contrast || '1.0'}:1</strong></span>
            <button class="copy-css-btn text-[11px] font-mono-code font-medium text-zinc-600 hover:text-blue-600 flex items-center gap-1" data-copy-css="${combo.id}">
              <span>Copy CSS</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Render Poster Card (Editorial Bauhaus/Showa Style)
  function renderPosterCard(combo) {
    const c0 = combo.colors[0];
    const c1 = combo.colors[1];
    const c2 = combo.colors[2] || c0;
    const c3 = combo.colors[3] || c1;

    return `
      <div class="studio-card poster-showcase p-6 rounded-xl flex flex-col justify-between aspect-[3/4] relative overflow-hidden cursor-pointer" data-inspect-id="${combo.id}">
        <!-- Top Title -->
        <div class="flex justify-between items-start z-10">
          <div>
            <div class="font-serif-jp text-xs tracking-widest text-zinc-500">配色総鑑 第${combo.id}番</div>
            <h4 class="font-serif-jp text-xl font-bold mt-1 text-zinc-900 tracking-wide">Palette #${combo.id}</h4>
          </div>
          <span class="font-mono-code text-xs px-2 py-0.5 rounded border border-zinc-800 text-zinc-800">${combo.color_count}C</span>
        </div>

        <!-- Graphic Abstract Composition -->
        <div class="my-auto py-4 flex items-center justify-center relative">
          <div class="w-36 h-36 rounded-full shadow-lg" style="background-color: ${c0.hex};"></div>
          <div class="w-24 h-24 absolute -bottom-2 -left-2 rounded-lg shadow-md" style="background-color: ${c1.hex};"></div>
          <div class="w-20 h-20 absolute -top-1 -right-1 rounded-full shadow-md" style="background-color: ${c2.hex};"></div>
          ${combo.color_count === 4 ? `<div class="w-12 h-12 absolute -bottom-3 right-8 rounded-full border-2 border-white shadow-sm" style="background-color: ${c3.hex};"></div>` : ''}
        </div>

        <!-- Color Strip Details -->
        <div class="z-10 bg-white/90 backdrop-blur-md p-3 rounded-lg border border-zinc-200">
          <div class="flex h-5 rounded overflow-hidden mb-2">
            ${combo.colors.map((c) => `<span class="flex-1" style="background-color: ${c.hex}"></span>`).join('')}
          </div>
          <div class="flex justify-between text-[11px] font-mono-code text-zinc-600 truncate">
            <span>${combo.colors.map((c) => c.name).join(' • ')}</span>
          </div>
        </div>
      </div>
    `;
  }

  // Render Table Row
  function renderTableRow(combo) {
    const swatches = combo.colors
      .map((c) => `
        <div class="inline-flex items-center gap-1.5 mr-3 mb-1">
          <span class="w-4 h-4 rounded-full border border-black/10 inline-block" style="background-color: ${c.hex}"></span>
          <span class="text-xs font-medium text-zinc-800">${c.name}</span>
          <span class="text-[11px] font-mono-code text-zinc-400">(${formatColor(c, activeColorFormat)})</span>
        </div>
      `)
      .join('');

    return `
      <tr class="border-b border-zinc-100 hover:bg-zinc-50/80 transition-colors cursor-pointer" data-inspect-id="${combo.id}">
        <td class="p-3.5 font-mono-code font-bold text-sm text-zinc-900">#${combo.id}</td>
        <td class="p-3.5">
          <div class="flex h-6 w-28 rounded overflow-hidden shadow-sm">
            ${combo.colors.map((c) => `<span class="flex-1 h-full" style="background-color: ${c.hex}"></span>`).join('')}
          </div>
        </td>
        <td class="p-3.5 text-xs">
          <div class="flex flex-wrap">${swatches}</div>
        </td>
        <td class="p-3.5 text-right">
          <button class="px-2.5 py-1 text-xs font-medium rounded border border-zinc-300 hover:border-zinc-800 bg-white" data-inspect-id="${combo.id}">Inspect</button>
        </td>
      </tr>
    `;
  }

  // Main Render Function
  function render() {
    filteredCombos = getFiltered();
    updateCount();

    if (filteredCombos.length === 0) {
      gallery.innerHTML = `
        <div class="col-span-full py-20 text-center text-zinc-400 flex flex-col items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="mb-3 text-zinc-300">
            <circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>
          </svg>
          <p class="text-lg font-medium text-zinc-700">No color combinations found</p>
          <p class="text-sm mt-1">Try clearing your search query or filters.</p>
          <button id="reset-filters-btn" class="mt-4 px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeFilter = 'all';
          activeHue = null;
          activeSearch = '';
          if (searchInput) searchInput.value = '';
          document.querySelectorAll('.pill-filter').forEach((p) => p.classList.toggle('active', p.getAttribute('data-filter') === 'all'));
          document.querySelectorAll('.hue-dot').forEach((d) => d.classList.remove('active'));
          render();
        });
      }
      return;
    }

    const slice = filteredCombos.slice(0, visibleCount);

    if (activeView === 'grid') {
      gallery.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
      gallery.innerHTML = slice.map(renderGridCard).join('');
    } else if (activeView === 'poster') {
      gallery.className = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6';
      gallery.innerHTML = slice.map(renderPosterCard).join('');
    } else if (activeView === 'table') {
      gallery.className = 'w-full bg-white border border-zinc-200 rounded-xl overflow-x-auto';
      gallery.innerHTML = `
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-zinc-200 text-xs font-semibold text-zinc-500 uppercase tracking-wider bg-zinc-50">
              <th class="p-3.5">ID</th>
              <th class="p-3.5">Palette</th>
              <th class="p-3.5">Colors & Values</th>
              <th class="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${slice.map(renderTableRow).join('')}
          </tbody>
        </table>
      `;
    }
  }

  // Infinite Scroll Handler
  function handleScroll() {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 800) {
      if (visibleCount < filteredCombos.length) {
        visibleCount += BATCH_SIZE;
        render();
      }
    }
  }

  // Bookmark Toggle
  function toggleBookmark(id) {
    if (bookmarks.has(id)) {
      bookmarks.delete(id);
      showToast(`Removed Palette #${id} from bookmarks`, '💔');
    } else {
      bookmarks.add(id);
      showToast(`Saved Palette #${id} to bookmarks!`, '❤️');
    }
    localStorage.setItem('wada_bookmarks', JSON.stringify([...bookmarks]));
    updateCount();
    render();
  }

  // Generate CSS Variables code
  function getPaletteCss(combo) {
    return `:root {\n` + combo.colors.map((c, i) => `  --wada-${combo.id}-color-${i + 1}: ${c.hex}; /* ${c.name} */`).join('\n') + `\n}`;
  }

  // Generate Tailwind Config code
  function getPaletteTailwind(combo) {
    const obj = {};
    combo.colors.forEach((c, i) => {
      obj[`wada-${i + 1}`] = c.hex;
    });
    return `// Tailwind config colors\ncolors: ${JSON.stringify({ [`palette-${combo.id}`]: obj }, null, 2)}`;
  }

  // Generate SVG Swatch
  function downloadPaletteSvg(combo) {
    const width = 600;
    const height = 300;
    const swatchWidth = width / combo.color_count;

    const rects = combo.colors.map((c, i) => `
      <rect x="${i * swatchWidth}" y="0" width="${swatchWidth}" height="220" fill="${c.hex}" />
      <rect x="${i * swatchWidth}" y="220" width="${swatchWidth}" height="80" fill="#ffffff" stroke="#e4e4e7" stroke-width="1" />
      <text x="${i * swatchWidth + 16}" y="250" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="14" font-weight="bold" fill="#18181b">${c.name}</text>
      <text x="${i * swatchWidth + 16}" y="272" font-family="monospace" font-size="12" fill="#71717a">${c.hex}</text>
    `).join('');

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        ${rects}
      </svg>
    `;

    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sanzo-wada-palette-${combo.id}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded SVG for Palette #${combo.id}`, '📥');
  }

  // Open Studio Inspector Modal
  function openInspectModal(comboId) {
    const combo = window.COMBINATIONS.find((c) => c.id === comboId);
    if (!combo) return;
    inspectTarget = combo;

    // Render Modal Header
    document.getElementById('inspect-palette-num').textContent = `#${combo.id}`;
    document.getElementById('inspect-palette-title').textContent = `${combo.color_names.join(' • ')}`;
    document.getElementById('inspect-palette-tags').innerHTML = (combo.tags || []).map((t) => `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-700">${t}</span>`).join('');

    renderInspectTabs();
    inspectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeInspectModal() {
    inspectModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // Render Inspect Content based on active tab
  function renderInspectTabs() {
    const combo = inspectTarget;
    if (!combo) return;

    const contentArea = document.getElementById('inspect-content-area');

    // UI Mockup Simulator Tab
    if (inspectTab === 'ui') {
      const bg = combo.colors[0];
      const card = combo.colors[1];
      const accent = combo.colors[2] || combo.colors[0];
      const accent2 = combo.colors[3] || combo.colors[1];

      contentArea.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <!-- Live Interactive Phone Card Mockup -->
          <div class="rounded-2xl p-6 shadow-xl border border-zinc-200 transition-colors" style="background-color: ${bg.hex};">
            <div class="p-6 rounded-xl shadow-md" style="background-color: ${card.hex}; color: ${combo.max_contrast >= 4.5 ? bg.hex : '#ffffff'};">
              <div class="flex justify-between items-center mb-4">
                <span class="text-xs font-bold uppercase tracking-wider opacity-80">${combo.color_names[0]} &amp; ${combo.color_names[1]}</span>
                <span class="w-3 h-3 rounded-full" style="background-color: ${accent.hex};"></span>
              </div>
              <h3 class="text-xl font-bold mb-2">Modern UI Application</h3>
              <p class="text-sm opacity-90 mb-5 leading-relaxed">
                Evaluating authentic Showa-era color harmonization in digital component design.
              </p>
              <div class="flex gap-2">
                <button class="px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-transform active:scale-95" style="background-color: ${accent.hex}; color: #ffffff;">
                  Primary Action
                </button>
                <button class="px-4 py-2 rounded-lg text-sm font-semibold border" style="border-color: ${accent2.hex}; color: ${accent2.hex};">
                  Secondary
                </button>
              </div>
            </div>
          </div>

          <!-- Color Swatch Breakdown & Hex Copy -->
          <div class="flex flex-col gap-3">
            <h4 class="font-bold text-sm uppercase tracking-wider text-zinc-400">Palette Swatches</h4>
            ${combo.colors.map((c) => `
              <div class="flex items-center justify-between p-3 rounded-lg border border-zinc-200 bg-white hover:border-zinc-400 transition-colors">
                <div class="flex items-center gap-3">
                  <span class="w-8 h-8 rounded-md shadow-sm border border-black/10" style="background-color: ${c.hex};"></span>
                  <div>
                    <div class="font-bold text-sm text-zinc-900">${c.name}</div>
                    <div class="text-xs text-zinc-400">${c.hue_family.toUpperCase()} • Swatch Book ${c.swatch}</div>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <span class="font-mono-code text-xs font-bold text-zinc-700 bg-zinc-100 px-2 py-1 rounded">${c.hex}</span>
                  <button class="p-1.5 hover:bg-zinc-100 rounded text-zinc-500 hover:text-zinc-900" onclick="navigator.clipboard.writeText('${c.hex}')" title="Copy Hex">
                    📋
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Art Poster Tab
    else if (inspectTab === 'poster') {
      const c = combo.colors;
      contentArea.innerHTML = `
        <div class="flex flex-col items-center">
          <div class="poster-showcase w-full max-w-md p-8 rounded-2xl flex flex-col justify-between aspect-[3/4] shadow-2xl relative overflow-hidden">
            <div class="flex justify-between items-start z-10">
              <div>
                <div class="hanko-stamp mb-2">和田 三造</div>
                <div class="font-serif-jp text-xs tracking-widest text-zinc-500">A DICTIONARY OF COLOR COMBINATIONS</div>
                <h2 class="font-serif-jp text-3xl font-bold mt-1 text-zinc-900">№ ${combo.id}</h2>
              </div>
              <div class="text-right font-mono-code text-xs text-zinc-500">
                <div>TOKYO 1930</div>
                <div>${combo.color_count} COLORS</div>
              </div>
            </div>

            <!-- Visual Art Elements -->
            <div class="my-auto py-8 relative flex items-center justify-center">
              <div class="w-48 h-48 rounded-full shadow-2xl transition-transform hover:scale-105" style="background-color: ${c[0].hex};"></div>
              <div class="w-32 h-32 absolute -bottom-4 -left-4 rounded-xl shadow-xl transition-transform hover:scale-105" style="background-color: ${c[1].hex};"></div>
              ${c[2] ? `<div class="w-24 h-24 absolute -top-4 -right-2 rounded-full shadow-lg transition-transform hover:scale-105" style="background-color: ${c[2].hex};"></div>` : ''}
              ${c[3] ? `<div class="w-16 h-16 absolute bottom-2 right-12 rounded-lg shadow-md transition-transform hover:scale-105" style="background-color: ${c[3].hex};"></div>` : ''}
            </div>

            <!-- Poster Footer -->
            <div class="z-10 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-zinc-200">
              <div class="flex h-6 rounded-md overflow-hidden mb-2 shadow-inner">
                ${c.map((col) => `<span class="flex-1" style="background-color: ${col.hex};"></span>`).join('')}
              </div>
              <div class="text-xs font-serif-jp text-zinc-700 flex justify-between">
                <span>${c.map((col) => col.name).join(' ・ ')}</span>
              </div>
            </div>
          </div>
          <div class="mt-4 flex gap-3">
            <button id="download-svg-btn" class="px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 flex items-center gap-2">
              <span>📥 Download SVG Swatch</span>
            </button>
          </div>
        </div>
      `;
      const dlBtn = document.getElementById('download-svg-btn');
      if (dlBtn) dlBtn.addEventListener('click', () => downloadPaletteSvg(combo));
    }

    // Contrast & WCAG Matrix Tab
    else if (inspectTab === 'contrast') {
      contentArea.innerHTML = `
        <div class="flex flex-col gap-5">
          <div class="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs text-amber-800">
            <strong>WCAG 2.1 Contrast Standards:</strong> AAA requires a ratio of at least <strong>7.0:1</strong> for normal text. AA requires at least <strong>4.5:1</strong>. Large text requires <strong>3.0:1</strong>.
          </div>

          <div class="overflow-x-auto border border-zinc-200 rounded-xl">
            <table class="w-full text-left border-collapse text-sm">
              <thead class="bg-zinc-50 border-b border-zinc-200 text-xs font-semibold text-zinc-500 uppercase">
                <tr>
                  <th class="p-3.5">Color Pair</th>
                  <th class="p-3.5">Contrast Ratio</th>
                  <th class="p-3.5">WCAG AA (Normal)</th>
                  <th class="p-3.5">WCAG AAA (Enhanced)</th>
                  <th class="p-3.5">Preview (Sample Text)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-zinc-100">
                ${(combo.contrasts || []).map((ct) => {
                  const c1 = combo.colors[ct.pair[0]];
                  const c2 = combo.colors[ct.pair[1]];
                  return `
                    <tr>
                      <td class="p-3.5">
                        <div class="flex items-center gap-2">
                          <span class="w-4 h-4 rounded-full" style="background-color: ${c1.hex};"></span>
                          <span class="font-medium">${c1.name}</span>
                          <span class="text-zinc-400">vs</span>
                          <span class="w-4 h-4 rounded-full" style="background-color: ${c2.hex};"></span>
                          <span class="font-medium">${c2.name}</span>
                        </div>
                      </td>
                      <td class="p-3.5 font-mono-code font-bold text-zinc-900">${ct.ratio}:1</td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded text-xs font-bold ${ct.wcag_aa ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
                          ${ct.wcag_aa ? '✓ PASS' : '✕ FAIL'}
                        </span>
                      </td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded text-xs font-bold ${ct.wcag_aaa ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-500'}">
                          ${ct.wcag_aaa ? '✓ PASS' : '✕ FAIL'}
                        </span>
                      </td>
                      <td class="p-3.5">
                        <span class="px-3 py-1 rounded text-xs font-semibold" style="background-color: ${c1.hex}; color: ${c2.hex};">
                          Typography Text
                        </span>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    // Export Code Tab
    else if (inspectTab === 'export') {
      const cssCode = getPaletteCss(combo);
      const tailwindCode = getPaletteTailwind(combo);
      const jsonCode = JSON.stringify(combo, null, 2);

      contentArea.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col gap-2">
            <div class="flex justify-between items-center">
              <span class="font-bold text-xs uppercase tracking-wider text-zinc-500">CSS Custom Properties</span>
              <button class="text-xs font-bold text-zinc-700 hover:text-black" onclick="navigator.clipboard.writeText(\`${cssCode}\`)">Copy CSS</button>
            </div>
            <pre class="bg-zinc-900 text-zinc-200 p-4 rounded-xl text-xs font-mono-code overflow-x-auto"><code>${cssCode}</code></pre>
          </div>

          <div class="flex flex-col gap-2">
            <div class="flex justify-between items-center">
              <span class="font-bold text-xs uppercase tracking-wider text-zinc-500">Tailwind CSS Preset</span>
              <button class="text-xs font-bold text-zinc-700 hover:text-black" onclick="navigator.clipboard.writeText(\`${tailwindCode}\`)">Copy Tailwind</button>
            </div>
            <pre class="bg-zinc-900 text-zinc-200 p-4 rounded-xl text-xs font-mono-code overflow-x-auto"><code>${tailwindCode}</code></pre>
          </div>

          <div class="col-span-full flex flex-col gap-2">
            <div class="flex justify-between items-center">
              <span class="font-bold text-xs uppercase tracking-wider text-zinc-500">JSON Object</span>
              <button class="text-xs font-bold text-zinc-700 hover:text-black" onclick="navigator.clipboard.writeText(\`${jsonCode}\`)">Copy JSON</button>
            </div>
            <pre class="bg-zinc-900 text-zinc-200 p-4 rounded-xl text-xs font-mono-code max-h-48 overflow-y-auto"><code>${jsonCode}</code></pre>
          </div>
        </div>
      `;
    }

    // Related Palettes Tab
    else if (inspectTab === 'related') {
      // Find all palettes sharing at least one color with this combo
      const colorIds = combo.colors.map((c) => c.color_id);
      const sharedMap = new Map();

      combo.colors.forEach((c) => {
        const colorDef = window.COLORS.find((col) => col.color_id === c.color_id);
        if (colorDef) {
          colorDef.combinations.forEach((cid) => {
            if (cid !== combo.id) {
              sharedMap.set(cid, (sharedMap.get(cid) || 0) + 1);
            }
          });
        }
      });

      const relatedIds = [...sharedMap.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 16)
        .map((e) => e[0]);

      contentArea.innerHTML = `
        <div class="flex flex-col gap-4">
          <p class="text-xs text-zinc-500">
            Palettes from Sanzo Wada's collection that share common shades with Palette #${combo.id}:
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            ${relatedIds.map((id) => {
              const rel = window.COMBINATIONS.find((c) => c.id === id);
              if (!rel) return '';
              return `
                <div class="p-3 border border-zinc-200 rounded-lg hover:border-zinc-800 transition-colors flex items-center justify-between cursor-pointer" onclick="window.openStudioInspect(${id})">
                  <div class="flex items-center gap-2">
                    <span class="font-mono-code text-xs font-bold text-zinc-900">#${rel.id}</span>
                    <span class="text-[11px] text-zinc-400">${rel.color_count}C</span>
                  </div>
                  <div class="flex h-4 w-20 rounded overflow-hidden">
                    ${rel.colors.map((c) => `<span class="flex-1" style="background-color: ${c.hex}"></span>`).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }
  }

  window.openStudioInspect = function (id) {
    openInspectModal(id);
  };

  // Event Listeners Setup
  function initListeners() {
    // Gallery delegation
    gallery.addEventListener('click', (e) => {
      // Swatch color copy
      const swatch = e.target.closest('[data-copy-color]');
      if (swatch) {
        e.stopPropagation();
        const val = swatch.getAttribute('data-copy-color');
        copyText(val, `Copied ${val}!`);
        return;
      }

      // Bookmark trigger
      const bBtn = e.target.closest('.bookmark-btn');
      if (bBtn) {
        e.stopPropagation();
        const id = parseInt(bBtn.getAttribute('data-combo-id'), 10);
        toggleBookmark(id);
        return;
      }

      // Copy CSS trigger
      const cssBtn = e.target.closest('.copy-css-btn');
      if (cssBtn) {
        e.stopPropagation();
        const id = parseInt(cssBtn.getAttribute('data-copy-css'), 10);
        const combo = window.COMBINATIONS.find((c) => c.id === id);
        if (combo) copyText(getPaletteCss(combo), `Copied Palette #${id} CSS Variables!`);
        return;
      }

      // Inspect trigger
      const iBtn = e.target.closest('[data-inspect-id]');
      if (iBtn) {
        const id = parseInt(iBtn.getAttribute('data-inspect-id'), 10);
        openInspectModal(id);
        return;
      }
    });

    // Pill Filters
    document.querySelectorAll('.pill-filter').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.pill-filter').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        activeFilter = pill.getAttribute('data-filter');
        visibleCount = BATCH_SIZE;
        render();
      });
    });

    // Hue Dots
    document.querySelectorAll('.hue-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const hue = dot.getAttribute('data-hue');
        if (activeHue === hue) {
          activeHue = null;
          dot.classList.remove('active');
        } else {
          document.querySelectorAll('.hue-dot').forEach((d) => d.classList.remove('active'));
          dot.classList.add('active');
          activeHue = hue;
        }
        visibleCount = BATCH_SIZE;
        render();
      });
    });

    // Search Input
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        activeSearch = e.target.value.trim();
        visibleCount = BATCH_SIZE;
        render();
      });
    }

    // Random Palette Button
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        if (!window.COMBINATIONS) return;
        const randomId = Math.floor(Math.random() * window.COMBINATIONS.length) + 1;
        openInspectModal(randomId);
        showToast(`Random Pick: Palette #${randomId}!`, '🎲');
      });
    }

    // Format Selector
    if (formatSelect) {
      formatSelect.addEventListener('change', (e) => {
        activeColorFormat = e.target.value;
        render();
      });
    }

    // View Switchers
    if (viewGridBtn) {
      viewGridBtn.addEventListener('click', () => {
        activeView = 'grid';
        viewGridBtn.classList.add('bg-white', 'shadow-sm');
        viewPosterBtn.classList.remove('bg-white', 'shadow-sm');
        viewTableBtn.classList.remove('bg-white', 'shadow-sm');
        render();
      });
    }

    if (viewPosterBtn) {
      viewPosterBtn.addEventListener('click', () => {
        activeView = 'poster';
        viewPosterBtn.classList.add('bg-white', 'shadow-sm');
        viewGridBtn.classList.remove('bg-white', 'shadow-sm');
        viewTableBtn.classList.remove('bg-white', 'shadow-sm');
        render();
      });
    }

    if (viewTableBtn) {
      viewTableBtn.addEventListener('click', () => {
        activeView = 'table';
        viewTableBtn.classList.add('bg-white', 'shadow-sm');
        viewGridBtn.classList.remove('bg-white', 'shadow-sm');
        viewPosterBtn.classList.remove('bg-white', 'shadow-sm');
        render();
      });
    }

    // Bookmarks Filter Pill Shortcut
    if (bookmarksBtn) {
      bookmarksBtn.addEventListener('click', () => {
        document.querySelectorAll('.pill-filter').forEach((p) => p.classList.remove('active'));
        const bmPill = document.querySelector('[data-filter="bookmarked"]');
        if (bmPill) bmPill.classList.add('active');
        activeFilter = 'bookmarked';
        visibleCount = BATCH_SIZE;
        render();
      });
    }

    // Modal tabs
    document.querySelectorAll('.inspect-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.inspect-tab-btn').forEach((b) => b.classList.remove('active', 'border-b-2', 'border-zinc-900', 'text-zinc-900'));
        btn.classList.add('active', 'border-b-2', 'border-zinc-900', 'text-zinc-900');
        inspectTab = btn.getAttribute('data-tab');
        renderInspectTabs();
      });
    });

    // Close Modal listeners
    if (inspectClose) inspectClose.addEventListener('click', closeInspectModal);
    if (inspectBackdrop) inspectBackdrop.addEventListener('click', closeInspectModal);

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeInspectModal();
      } else if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (randomBtn) randomBtn.click();
      } else if (e.key === '/' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        if (searchInput) searchInput.focus();
      }
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  function init() {
    initListeners();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
