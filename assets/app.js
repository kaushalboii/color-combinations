/**
 * ==========================================================================
 * SANZO WADA COLOR STUDIO (和田 三造 色彩研究所)
 * Professional Interactive Color Science & Design Laboratory
 * ==========================================================================
 */

(function () {
  'use strict';

  // State
  let activeTab = 'gallery'; // 'gallery', 'simulator', 'poster', 'accessibility', 'export'
  let currentPaletteId = 1; // Active palette in focus
  let currentPalette = null;
  let activeFilter = 'all'; // 'all', '2-color', '3-color', '4-color', 'warm', 'cool', 'earthy', 'high-contrast', 'pastel', 'moody', 'bookmarked'
  let activeHue = null;
  let searchQuery = '';
  let activeSort = 'id-asc'; // 'id-asc', 'id-desc', 'contrast-desc', 'warmth-desc'
  let activeColorFormat = 'hex'; // 'hex', 'rgb', 'cmyk', 'hsl'
  let activeViewMode = 'grid'; // 'grid', 'poster', 'table'
  let bookmarks = new Set(JSON.parse(localStorage.getItem('wada_bookmarks') || '[]'));
  let soundEnabled = localStorage.getItem('wada_sound') !== 'false';
  let simulatorTheme = 'light'; // 'light', 'dark'
  let visionFilter = 'normal'; // 'normal', 'protanopia', 'deuteranopia', 'tritanopia', 'achromatopsia'

  // Pagination
  let visibleCount = 36;
  const BATCH_SIZE = 36;
  let filteredCombinations = [];

  // Web Audio Synthesizer (Organic tactile feedback)
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playSound(type = 'tick') {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === 'tick') {
        // High soft woodblock tick
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.025);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
        osc.start(now);
        osc.stop(now + 0.025);
      } else if (type === 'pop') {
        // Confirm pop
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (type === 'chime') {
        // Chord shimmer
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, now + i * 0.04);
          g.gain.setValueAtTime(0.04, now + i * 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 0.25);
          o.start(now + i * 0.04);
          o.stop(now + i * 0.04 + 0.25);
        });
      }
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  // Toast Notification System
  function showToast(message, icon = '✓') {
    playSound('pop');
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `<span class="text-amber-400 font-bold">${icon}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(12px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 200);
    }, 2200);
  }

  // Format Helper
  function formatColor(color, mode = activeColorFormat) {
    if (!color) return '';
    if (mode === 'rgb') return `rgb(${color.rgb.join(', ')})`;
    if (mode === 'cmyk') return `cmyk(${color.cmyk.join(', ')})`;
    if (mode === 'hsl') return `hsl(${color.hsl[0]}, ${color.hsl[1]}%, ${color.hsl[2]}%)`;
    return color.hex.toLowerCase();
  }

  // Copy with Toast
  function copyText(text, label = 'Copied to clipboard!') {
    navigator.clipboard.writeText(text).then(() => {
      showToast(label, '📋');
    }).catch(() => {
      showToast('Copy failed, please copy manually.', '⚠️');
    });
  }

  // Color Vision Deficiency Simulation Filter (Matrices)
  function simulateColor(rgb, type) {
    const [r, g, b] = rgb;
    if (type === 'protanopia') {
      return [
        Math.round(0.56667 * r + 0.43333 * g),
        Math.round(0.55833 * r + 0.44167 * g),
        Math.round(0.24167 * g + 0.75833 * b)
      ];
    }
    if (type === 'deuteranopia') {
      return [
        Math.round(0.625 * r + 0.375 * g),
        Math.round(0.70 * r + 0.30 * g),
        Math.round(0.30 * g + 0.70 * b)
      ];
    }
    if (type === 'tritanopia') {
      return [
        Math.round(0.95 * r + 0.05 * g),
        Math.round(0.43333 * g + 0.56667 * b),
        Math.round(0.475 * g + 0.525 * b)
      ];
    }
    if (type === 'achromatopsia') {
      const y = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      return [y, y, y];
    }
    return rgb;
  }

  function rgbToHex(rgb) {
    return '#' + rgb.map((x) => x.toString(16).padStart(2, '0')).join('');
  }

  // Set Active Palette (Hero Stage & Labs)
  function selectPalette(id, notify = true) {
    if (!window.COMBINATIONS) return;
    const combo = window.COMBINATIONS.find((c) => c.id === id);
    if (!combo) return;

    currentPaletteId = id;
    currentPalette = combo;

    // Update Hero Stage
    renderHeroStage();

    // Update active lab if open
    if (activeTab === 'simulator') renderSimulatorLab();
    if (activeTab === 'poster') renderPosterLab();
    if (activeTab === 'accessibility') renderAccessibilityLab();
    if (activeTab === 'export') renderExportLab();

    // Update URL hash for sharing
    history.replaceState(null, '', `#palette-${id}`);

    if (notify) {
      playSound('tick');
    }
  }

  // Render Hero Stage (Living interactive header stage)
  function renderHeroStage() {
    const combo = currentPalette;
    if (!combo) return;

    const heroContainer = document.getElementById('hero-palette-stage');
    if (!heroContainer) return;

    const isBookmarked = bookmarks.has(combo.id);

    // Color bars
    const barsHtml = combo.colors.map((c, i) => {
      const val = formatColor(c, activeColorFormat);
      return `
        <div class="hero-palette-bar flex-1 h-32 sm:h-40 flex flex-col justify-end p-4 cursor-pointer group" style="background-color: ${c.hex};" data-copy-val="${val}" title="Click to copy ${val}">
          <div class="bg-black/80 backdrop-blur-md text-white p-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <div class="font-bold text-xs truncate">${c.name}</div>
            <div class="font-mono-code text-[11px] text-zinc-300 mt-0.5">${val}</div>
          </div>
        </div>
      `;
    }).join('');

    heroContainer.innerHTML = `
      <div class="w-full bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-lg">
        <!-- Palette Header Bar -->
        <div class="p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 bg-zinc-50/50">
          <div class="flex items-center gap-3">
            <span class="font-mono-code text-xl sm:text-2xl font-black text-zinc-900">№ ${combo.id}</span>
            <div class="hanko-seal">配色総鑑</div>
            <span class="text-sm font-semibold text-zinc-700 hidden sm:inline">${combo.color_names.join(' • ')}</span>
          </div>

          <!-- Quick Action Buttons -->
          <div class="flex items-center gap-2">
            <button class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 hover:border-zinc-900 bg-white text-xs font-semibold text-zinc-700 transition-all" onclick="window.switchStudioTab('simulator')">
              <span>📱</span>
              <span>Test in Simulator</span>
            </button>
            <button class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 hover:border-zinc-900 bg-white text-xs font-semibold text-zinc-700 transition-all" onclick="window.switchStudioTab('poster')">
              <span>🖼️</span>
              <span>Poster Studio</span>
            </button>
            <button class="p-2 rounded-lg border ${isBookmarked ? 'border-red-300 text-red-500 bg-red-50' : 'border-zinc-300 text-zinc-400 hover:text-zinc-800 bg-white'} transition-colors" onclick="window.togglePaletteBookmark(${combo.id})" title="Save to Bookmarks">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Interactive Color Bars Stage -->
        <div class="flex w-full select-none">
          ${barsHtml}
        </div>

        <!-- Palette Details Footer -->
        <div class="p-3 sm:px-6 bg-zinc-50/80 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600 border-t border-zinc-100">
          <div class="flex items-center gap-2">
            <span class="font-medium">Tags:</span>
            ${(combo.tags || []).map((t) => `<span class="px-2 py-0.5 rounded-full font-semibold bg-zinc-200/60 text-zinc-700 text-[11px]">${t}</span>`).join('')}
          </div>
          <div class="flex items-center gap-4 font-mono-code text-[11px]">
            <span>Contrast: <strong class="text-zinc-900">${combo.max_contrast}:1</strong></span>
            <button class="hover:text-blue-600 font-semibold" onclick="window.copyPaletteCss(${combo.id})">📋 Copy CSS Variables</button>
            <button class="hover:text-blue-600 font-semibold" onclick="window.downloadPaletteCardPng(${combo.id})">📥 Download PNG Card</button>
          </div>
        </div>
      </div>
    `;
  }

  // Filter Combinations
  function filterCombinations() {
    if (!window.COMBINATIONS) return [];
    let list = [...window.COMBINATIONS];

    // Category / Mood Pill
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

    // Hue family
    if (activeHue) {
      list = list.filter((c) => c.hue_families && c.hue_families.includes(activeHue));
    }

    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((c) => {
        if (c.id.toString() === q || `#${c.id}` === q) return true;
        if (c.color_names.some((name) => name.toLowerCase().includes(q))) return true;
        if (c.hex_codes.some((hex) => hex.toLowerCase().includes(q))) return true;
        if (c.tags && c.tags.some((tag) => tag.toLowerCase().includes(q))) return true;
        return false;
      });
    }

    // Sorting
    if (activeSort === 'id-desc') {
      list.sort((a, b) => b.id - a.id);
    } else if (activeSort === 'contrast-desc') {
      list.sort((a, b) => (b.max_contrast || 0) - (a.max_contrast || 0));
    } else if (activeSort === 'warmth-desc') {
      // Sort by warmth (percentage of warm hues)
      const warmthScore = (c) => c.colors.reduce((acc, col) => acc + (col.hsl[0] <= 60 || col.hsl[0] >= 310 ? 1 : 0), 0);
      list.sort((a, b) => warmthScore(b) - warmthScore(a));
    } else {
      list.sort((a, b) => a.id - b.id);
    }

    return list;
  }

  // Render Archive Gallery Grid
  function renderGallery() {
    const galleryEl = document.getElementById('gallery-items');
    if (!galleryEl) return;

    filteredCombinations = filterCombinations();
    const countBadge = document.getElementById('gallery-count-badge');
    if (countBadge) countBadge.textContent = `${filteredCombinations.length} Palettes`;

    if (filteredCombinations.length === 0) {
      galleryEl.innerHTML = `
        <div class="col-span-full py-16 text-center text-zinc-400 flex flex-col items-center">
          <p class="text-lg font-bold text-zinc-700">No color combinations found</p>
          <p class="text-sm mt-1">Try resetting your filters or search keywords.</p>
          <button class="mt-4 px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800" onclick="window.resetStudioFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    const items = filteredCombinations.slice(0, visibleCount);

    if (activeViewMode === 'grid') {
      galleryEl.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
      galleryEl.innerHTML = items.map((combo) => {
        const isBookmarked = bookmarks.has(combo.id);
        const isSelected = combo.id === currentPaletteId;

        const swatches = combo.colors.map((c) => {
          const val = formatColor(c, activeColorFormat);
          return `
            <div class="swatch-interactive flex-1 h-32 flex flex-col justify-end p-2 relative cursor-pointer" style="background-color: ${c.hex};" data-copy-val="${val}" title="Click to copy ${val}">
              <div class="swatch-quick-bar bg-black/80 backdrop-blur-sm text-white p-1 rounded text-center">
                <div class="text-[10px] font-bold truncate leading-tight">${c.name}</div>
                <div class="font-mono-code text-[9px] text-zinc-300 mt-0.5">${val}</div>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="studio-card overflow-hidden flex flex-col justify-between ${isSelected ? 'ring-2 ring-zinc-900 shadow-xl' : ''}" id="card-combo-${combo.id}">
            <!-- Card Header -->
            <div class="p-3.5 pb-2.5 flex items-center justify-between border-b border-zinc-100">
              <div class="flex items-center gap-2 cursor-pointer" onclick="window.selectStudioPalette(${combo.id})">
                <span class="font-mono-code text-sm font-extrabold text-zinc-900">№ ${combo.id}</span>
                <span class="text-xs text-zinc-400 font-medium">${combo.color_count} colors</span>
              </div>
              <div class="flex items-center gap-1">
                <button class="p-1.5 rounded-md hover:bg-zinc-100 ${isBookmarked ? 'text-red-500' : 'text-zinc-400 hover:text-zinc-700'}" onclick="window.togglePaletteBookmark(${combo.id})" title="Bookmark">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                  </svg>
                </button>
                <button class="px-2 py-1 text-xs font-semibold rounded bg-zinc-100 hover:bg-zinc-900 hover:text-white transition-all" onclick="window.selectStudioPalette(${combo.id})">
                  Select
                </button>
              </div>
            </div>

            <!-- Swatches -->
            <div class="flex w-full select-none" onclick="window.selectStudioPalette(${combo.id})">
              ${swatches}
            </div>

            <!-- Card Bottom Bar -->
            <div class="p-3 bg-zinc-50/70 border-t border-zinc-100 flex items-center justify-between text-xs">
              <span class="text-zinc-500 font-medium">Contrast: <strong class="text-zinc-800">${combo.max_contrast}:1</strong></span>
              <div class="flex items-center gap-2">
                <button class="hover:text-blue-600 font-mono-code text-[11px] font-semibold" onclick="window.copyPaletteCss(${combo.id})">CSS</button>
                <button class="hover:text-blue-600 font-mono-code text-[11px] font-semibold" onclick="window.downloadPaletteCardPng(${combo.id})">PNG</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    } else if (activeViewMode === 'poster') {
      galleryEl.className = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6';
      galleryEl.innerHTML = items.map((combo) => {
        const c = combo.colors;
        return `
          <div class="studio-card poster-art-frame p-6 rounded-2xl flex flex-col justify-between aspect-[3/4] cursor-pointer" onclick="window.selectStudioPalette(${combo.id})">
            <div class="flex justify-between items-start z-10">
              <div>
                <div class="hanko-seal text-[10px] py-0.5 px-2">和田 三造</div>
                <h4 class="font-serif text-lg font-bold mt-1 text-zinc-900">№ ${combo.id}</h4>
              </div>
              <span class="font-mono-code text-xs px-2 py-0.5 rounded border border-zinc-800">${combo.color_count}C</span>
            </div>
            <div class="my-auto py-6 relative flex items-center justify-center">
              <div class="w-36 h-36 rounded-full shadow-lg" style="background-color: ${c[0].hex};"></div>
              <div class="w-24 h-24 absolute -bottom-2 -left-2 rounded-xl shadow-md" style="background-color: ${c[1].hex};"></div>
              ${c[2] ? `<div class="w-20 h-20 absolute -top-2 -right-2 rounded-full shadow-md" style="background-color: ${c[2].hex};"></div>` : ''}
              ${c[3] ? `<div class="w-14 h-14 absolute bottom-1 right-8 rounded-lg shadow-sm" style="background-color: ${c[3].hex};"></div>` : ''}
            </div>
            <div class="z-10 bg-white/95 backdrop-blur-sm p-3 rounded-xl border border-zinc-200">
              <div class="flex h-5 rounded overflow-hidden mb-1.5 shadow-inner">
                ${c.map((col) => `<span class="flex-1" style="background-color: ${col.hex}"></span>`).join('')}
              </div>
              <div class="text-[11px] font-medium text-zinc-600 truncate">${combo.color_names.join(' • ')}</div>
            </div>
          </div>
        `;
      }).join('');
    } else if (activeViewMode === 'table') {
      galleryEl.className = 'w-full bg-white border border-zinc-200 rounded-xl overflow-x-auto';
      galleryEl.innerHTML = `
        <table class="w-full text-left border-collapse text-xs">
          <thead>
            <tr class="bg-zinc-50 border-b border-zinc-200 text-zinc-500 uppercase tracking-wider font-semibold">
              <th class="p-3">ID</th>
              <th class="p-3">Swatches</th>
              <th class="p-3">Colors</th>
              <th class="p-3">Tags</th>
              <th class="p-3">Contrast</th>
              <th class="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-zinc-100">
            ${items.map((combo) => `
              <tr class="hover:bg-zinc-50/80 transition-colors cursor-pointer" onclick="window.selectStudioPalette(${combo.id})">
                <td class="p-3 font-mono-code font-bold">#${combo.id}</td>
                <td class="p-3">
                  <div class="flex h-5 w-24 rounded overflow-hidden shadow-sm">
                    ${combo.colors.map((c) => `<span class="flex-1" style="background-color: ${c.hex}"></span>`).join('')}
                  </div>
                </td>
                <td class="p-3 font-medium">${combo.color_names.join(', ')}</td>
                <td class="p-3">
                  <div class="flex gap-1">
                    ${(combo.tags || []).slice(0, 3).map((t) => `<span class="px-1.5 py-0.5 rounded bg-zinc-100 text-[10px]">${t}</span>`).join('')}
                  </div>
                </td>
                <td class="p-3 font-mono-code font-bold">${combo.max_contrast}:1</td>
                <td class="p-3 text-right">
                  <button class="px-2.5 py-1 rounded bg-zinc-100 hover:bg-zinc-900 hover:text-white font-semibold" onclick="event.stopPropagation(); window.selectStudioPalette(${combo.id})">Select</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }
  }

  // Render UI Simulator Lab (Tab 2)
  function renderSimulatorLab() {
    const lab = document.getElementById('lab-simulator-content');
    if (!lab) return;

    const combo = currentPalette;
    if (!combo) return;

    const c = combo.colors;
    const bg = c[0];
    const surface = c[1] || c[0];
    const primary = c[2] || c[0];
    const accent = c[3] || c[1];

    const isDark = simulatorTheme === 'dark';
    const surfaceBg = isDark ? '#18181b' : '#ffffff';
    const surfaceText = isDark ? '#f4f4f5' : '#18181b';
    const surfaceMuted = isDark ? '#a1a1aa' : '#71717a';
    const surfaceBorder = isDark ? '#27272a' : '#e4e4e7';

    lab.innerHTML = `
      <div class="flex flex-col gap-6">
        <!-- Lab Header Toolbar -->
        <div class="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-xl border border-zinc-200">
          <div class="flex items-center gap-3">
            <span class="font-mono-code text-lg font-bold">Palette #${combo.id}</span>
            <div class="flex h-5 w-20 rounded overflow-hidden">
              ${c.map((col) => `<span class="flex-1" style="background-color: ${col.hex}"></span>`).join('')}
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-zinc-500">Surface Theme:</span>
            <button class="px-3 py-1 text-xs font-semibold rounded-lg border ${!isDark ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white text-zinc-700 border-zinc-300'}" onclick="window.setSimulatorTheme('light')">Light Surface</button>
            <button class="px-3 py-1 text-xs font-semibold rounded-lg border ${isDark ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white text-zinc-700 border-zinc-300'}" onclick="window.setSimulatorTheme('dark')">Dark Surface</button>
          </div>
        </div>

        <!-- 4 Multi-Model Interactive UI Showcases -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <!-- 1. SaaS Financial Analytics Card -->
          <div class="rounded-2xl p-6 border shadow-lg transition-all" style="background-color: ${bg.hex}; border-color: rgba(0,0,0,0.1);">
            <div class="rounded-xl p-6 shadow-md transition-colors" style="background-color: ${surfaceBg}; color: ${surfaceText}; border: 1px solid ${surfaceBorder};">
              <div class="flex justify-between items-center mb-4">
                <div>
                  <div class="text-[11px] font-bold uppercase tracking-wider" style="color: ${surfaceMuted};">Live Revenue Forecast</div>
                  <div class="text-2xl font-black mt-1">$142,850.00</div>
                </div>
                <span class="px-2.5 py-1 rounded-full text-xs font-bold" style="background-color: ${primary.hex}; color: #ffffff;">
                  +18.4%
                </span>
              </div>
              <div class="h-16 w-full rounded-lg mb-5 flex items-end gap-2 p-2" style="background: rgba(0,0,0,0.03);">
                <div class="flex-1 rounded-t" style="height: 40%; background-color: ${primary.hex};"></div>
                <div class="flex-1 rounded-t" style="height: 65%; background-color: ${accent.hex};"></div>
                <div class="flex-1 rounded-t" style="height: 50%; background-color: ${primary.hex}; opacity: 0.7;"></div>
                <div class="flex-1 rounded-t" style="height: 85%; background-color: ${primary.hex};"></div>
                <div class="flex-1 rounded-t" style="height: 100%; background-color: ${accent.hex};"></div>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-xs font-medium" style="color: ${surfaceMuted};">Assigned: ${combo.color_names[0]}</span>
                <button class="px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-transform active:scale-95" style="background-color: ${primary.hex}; color: #ffffff;">
                  View Reports
                </button>
              </div>
            </div>
          </div>

          <!-- 2. Mobile Music Player Widget -->
          <div class="rounded-2xl p-6 border shadow-lg flex items-center justify-center" style="background-color: ${surface.hex}; border-color: rgba(0,0,0,0.1);">
            <div class="w-full max-w-sm rounded-2xl p-5 shadow-xl" style="background-color: ${surfaceBg}; color: ${surfaceText}; border: 1px solid ${surfaceBorder};">
              <div class="w-full aspect-video rounded-xl mb-4 flex items-center justify-center relative overflow-hidden" style="background: linear-gradient(135deg, ${c[0].hex}, ${c[1].hex});">
                <span class="font-serif text-3xl font-bold text-white/90 drop-shadow">和田 三造</span>
                <div class="absolute bottom-2 right-2 text-[10px] font-mono-code px-2 py-0.5 rounded bg-black/40 text-white backdrop-blur">№ ${combo.id}</div>
              </div>
              <div class="flex justify-between items-center mb-1">
                <h4 class="font-bold text-sm truncate">Showa Harmonization Audio</h4>
                <button class="text-xs" style="color: ${primary.hex};">❤️</button>
              </div>
              <p class="text-xs mb-4" style="color: ${surfaceMuted};">Sanzo Wada Collection (1930s)</p>
              <div class="w-full h-1.5 rounded-full mb-4 overflow-hidden" style="background: rgba(0,0,0,0.08);">
                <div class="h-full rounded-full" style="width: 62%; background-color: ${primary.hex};"></div>
              </div>
              <div class="flex justify-between items-center text-xs font-mono-code" style="color: ${surfaceMuted};">
                <span>02:18</span>
                <div class="flex gap-4 items-center">
                  <button class="hover:opacity-80">⏮</button>
                  <button class="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md" style="background-color: ${primary.hex};">▶</button>
                  <button class="hover:opacity-80">⏭</button>
                </div>
                <span>03:45</span>
              </div>
            </div>
          </div>

          <!-- 3. E-Commerce Product Showcase -->
          <div class="rounded-2xl p-6 border shadow-lg" style="background-color: ${bg.hex}; border-color: rgba(0,0,0,0.1);">
            <div class="rounded-xl p-5 shadow-md flex gap-4 items-center" style="background-color: ${surfaceBg}; color: ${surfaceText}; border: 1px solid ${surfaceBorder};">
              <div class="w-24 h-24 rounded-lg flex items-center justify-center font-serif text-2xl text-white shadow-sm flex-shrink-0" style="background: ${accent.hex};">
                磁器
              </div>
              <div class="flex-1">
                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded" style="background-color: ${primary.hex}20; color: ${primary.hex};">Artisan Edition</span>
                <h4 class="font-bold text-sm mt-1">Japanese Minimalist Ceramic</h4>
                <div class="font-mono-code font-bold text-base mt-1">$89.00</div>
                <button class="mt-3 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white shadow-sm" style="background-color: ${primary.hex};">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          <!-- 4. Editorial Typography Card -->
          <div class="rounded-2xl p-6 border shadow-lg flex flex-col justify-between" style="background-color: ${surfaceBg}; color: ${surfaceText}; border: 1px solid ${surfaceBorder};">
            <div>
              <div class="flex items-center gap-2 mb-3">
                <span class="hanko-seal text-[10px] py-0.5 px-2">色彩美学</span>
                <span class="text-xs font-serif text-zinc-500">昭和初期の配色設計</span>
              </div>
              <h3 class="font-serif text-2xl font-black mb-3 leading-tight" style="color: ${primary.hex};">
                "Color harmony is not an accident of nature, but a deliberate orchestration of resonance."
              </h3>
              <p class="text-xs leading-relaxed" style="color: ${surfaceMuted};">
                Wada's curation seamlessly marries natural botanical pigments with early industrial dyes.
              </p>
            </div>
            <div class="pt-4 border-t flex justify-between items-center text-[11px] font-mono-code" style="border-color: ${surfaceBorder}; color: ${surfaceMuted};">
              <span>Sanzo Wada Dictionary</span>
              <span class="font-bold" style="color: ${primary.hex};">${primary.name}</span>
            </div>
          </div>

        </div>
      </div>
    `;
  }

  // Render Poster Lab & Gradient Generator (Tab 3)
  function renderPosterLab() {
    const lab = document.getElementById('lab-poster-content');
    if (!lab) return;

    const combo = currentPalette;
    if (!combo) return;

    const c = combo.colors;
    const gradientCss = combo.color_count === 2
      ? `linear-gradient(135deg, ${c[0].hex} 0%, ${c[1].hex} 100%)`
      : combo.color_count === 3
      ? `linear-gradient(135deg, ${c[0].hex} 0%, ${c[1].hex} 50%, ${c[2].hex} 100%)`
      : `linear-gradient(135deg, ${c[0].hex} 0%, ${c[1].hex} 33%, ${c[2].hex} 66%, ${c[3].hex} 100%)`;

    lab.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        <!-- Live Poster Canvas Render -->
        <div class="flex flex-col items-center">
          <div id="poster-art-target" class="poster-art-frame w-full max-w-md p-8 rounded-2xl flex flex-col justify-between aspect-[3/4] shadow-2xl relative overflow-hidden">
            <div class="flex justify-between items-start z-10">
              <div>
                <div class="hanko-seal mb-2">和田 三造</div>
                <div class="font-serif-jp text-xs tracking-widest text-zinc-600">A DICTIONARY OF COLOR COMBINATIONS</div>
                <h2 class="font-serif-jp text-3xl font-extrabold mt-1 text-zinc-900 tracking-wide">№ ${combo.id}</h2>
              </div>
              <div class="text-right font-mono-code text-xs text-zinc-600">
                <div>TOKYO 1930s</div>
                <div>${combo.color_count} SHADES</div>
              </div>
            </div>

            <!-- Visual Art Elements -->
            <div class="my-auto py-8 relative flex items-center justify-center">
              <div class="w-52 h-52 rounded-full shadow-2xl transition-transform hover:scale-105" style="background-color: ${c[0].hex};"></div>
              <div class="w-36 h-36 absolute -bottom-5 -left-4 rounded-2xl shadow-xl transition-transform hover:scale-105" style="background-color: ${c[1].hex};"></div>
              ${c[2] ? `<div class="w-28 h-28 absolute -top-4 -right-2 rounded-full shadow-lg transition-transform hover:scale-105" style="background-color: ${c[2].hex};"></div>` : ''}
              ${c[3] ? `<div class="w-16 h-16 absolute bottom-2 right-12 rounded-lg shadow-md transition-transform hover:scale-105" style="background-color: ${c[3].hex};"></div>` : ''}
            </div>

            <!-- Poster Footer Strip -->
            <div class="z-10 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-zinc-200">
              <div class="flex h-6 rounded-md overflow-hidden mb-2 shadow-inner">
                ${c.map((col) => `<span class="flex-1" style="background-color: ${col.hex};"></span>`).join('')}
              </div>
              <div class="text-xs font-serif-jp text-zinc-800 flex justify-between font-bold">
                <span>${combo.color_names.join(' ・ ')}</span>
              </div>
            </div>
          </div>

          <div class="mt-4 flex gap-3">
            <button class="px-5 py-2.5 bg-zinc-900 text-white rounded-xl text-xs font-bold hover:bg-zinc-800 shadow-md flex items-center gap-2" onclick="window.downloadPaletteCardPng(${combo.id})">
              <span>📥 Download High-Res Poster (PNG)</span>
            </button>
          </div>
        </div>

        <!-- Generative Gradient Studio -->
        <div class="flex flex-col gap-6">
          <div class="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-4">
            <h3 class="font-bold text-base text-zinc-900">CSS Mesh Gradient</h3>
            <div class="w-full h-44 rounded-xl shadow-inner border border-black/10 transition-all" style="background: ${gradientCss};"></div>
            <div class="flex justify-between items-center mt-1">
              <span class="text-xs font-mono-code text-zinc-500 truncate max-w-xs">${gradientCss}</span>
              <button class="px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-900 hover:text-white text-xs font-bold transition-all" onclick="navigator.clipboard.writeText('background: ${gradientCss};')">
                Copy CSS
              </button>
            </div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3">
            <h3 class="font-bold text-base text-zinc-900">Color DNA</h3>
            ${c.map((col) => `
              <div class="flex items-center justify-between p-2.5 rounded-lg border border-zinc-100 bg-zinc-50/50">
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-md border" style="background-color: ${col.hex};"></span>
                  <span class="text-xs font-bold text-zinc-800">${col.name}</span>
                </div>
                <div class="flex items-center gap-3 font-mono-code text-xs text-zinc-500">
                  <span>${col.hex}</span>
                  <span>HSL(${col.hsl[0]}, ${col.hsl[1]}%, ${col.hsl[2]}%)</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  }

  // Render Accessibility & Vision Lab (Tab 4)
  function renderAccessibilityLab() {
    const lab = document.getElementById('lab-accessibility-content');
    if (!lab) return;

    const combo = currentPalette;
    if (!combo) return;

    // Simulated swatches
    const simColors = combo.colors.map((c) => {
      const simRgb = simulateColor(c.rgb, visionFilter);
      return {
        ...c,
        simHex: rgbToHex(simRgb),
        simRgb: simRgb
      };
    });

    lab.innerHTML = `
      <div class="flex flex-col gap-6">
        <!-- Vision Simulation Selector -->
        <div class="p-4 bg-white rounded-xl border border-zinc-200 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div>
            <h4 class="font-bold text-sm text-zinc-900">Color Vision Simulator</h4>
            <p class="text-xs text-zinc-500">Preview Palette #${combo.id} as perceived by individuals with color vision deficiencies.</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${[
              ['normal', 'Normal Vision'],
              ['protanopia', 'Protanopia (Red-blind)'],
              ['deuteranopia', 'Deuteranopia (Green-blind)'],
              ['tritanopia', 'Tritanopia (Blue-blind)'],
              ['achromatopsia', 'Achromatopsia (Monochrome)']
            ].map(([key, name]) => `
              <button class="px-3 py-1 text-xs font-semibold rounded-lg border ${visionFilter === key ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-800'}" onclick="window.setVisionFilter('${key}')">${name}</button>
            `).join('')}
          </div>
        </div>

        <!-- Simulated Swatches Bar -->
        <div class="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div class="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">Simulated Spectrum (${visionFilter.toUpperCase()})</div>
          <div class="flex h-24 rounded-xl overflow-hidden shadow-md">
            ${simColors.map((c) => `
              <div class="flex-1 flex flex-col justify-end p-2.5 text-white" style="background-color: ${c.simHex};">
                <span class="text-[11px] font-bold drop-shadow">${c.name}</span>
                <span class="font-mono-code text-[10px] opacity-80">${c.simHex}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- WCAG 2.1 Contrast Matrix -->
        <div class="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-4">
          <div class="flex justify-between items-center">
            <div>
              <h4 class="font-bold text-sm text-zinc-900">WCAG 2.1 Pairwise Contrast Matrix</h4>
              <p class="text-xs text-zinc-500 mt-0.5">Tested against normal body text (4.5:1 AA / 7.0:1 AAA) and large display text (3.0:1).</p>
            </div>
            <span class="text-xs font-mono-code font-bold bg-zinc-100 text-zinc-800 px-2.5 py-1 rounded-md">Max Contrast: ${combo.max_contrast}:1</span>
          </div>

          <div class="overflow-x-auto border border-zinc-200 rounded-xl">
            <table class="w-full text-left border-collapse text-xs">
              <thead class="bg-zinc-50 border-b border-zinc-200 uppercase tracking-wider text-zinc-500 font-semibold">
                <tr>
                  <th class="p-3.5">Color Pair</th>
                  <th class="p-3.5">Contrast Ratio</th>
                  <th class="p-3.5">WCAG AA</th>
                  <th class="p-3.5">WCAG AAA</th>
                  <th class="p-3.5">Live Text Preview</th>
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
                          <span class="w-4 h-4 rounded-full border border-black/10" style="background-color: ${c1.hex};"></span>
                          <span class="font-bold">${c1.name}</span>
                          <span class="text-zinc-400">vs</span>
                          <span class="w-4 h-4 rounded-full border border-black/10" style="background-color: ${c2.hex};"></span>
                          <span class="font-bold">${c2.name}</span>
                        </div>
                      </td>
                      <td class="p-3.5 font-mono-code font-bold text-zinc-900 text-sm">${ct.ratio}:1</td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded text-[11px] font-bold ${ct.wcag_aa ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                          ${ct.wcag_aa ? '✓ PASS' : '✕ FAIL'}
                        </span>
                      </td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded text-[11px] font-bold ${ct.wcag_aaa ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-100 text-zinc-500'}">
                          ${ct.wcag_aaa ? '✓ PASS' : '✕ FAIL'}
                        </span>
                      </td>
                      <td class="p-3.5">
                        <span class="px-3 py-1 rounded text-xs font-semibold" style="background-color: ${c1.hex}; color: ${c2.hex};">
                          The quick brown fox
                        </span>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  }

  // Render Export Lab (Tab 5)
  function renderExportLab() {
    const lab = document.getElementById('lab-export-content');
    if (!lab) return;

    const combo = currentPalette;
    if (!combo) return;

    const cssCode = `:root {\n` + combo.colors.map((c, i) => `  --wada-color-${i + 1}: ${c.hex}; /* ${c.name} */`).join('\n') + `\n}`;
    const tailwindCode = `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n        wada: {\n` + combo.colors.map((c, i) => `          '${i + 1}': '${c.hex}', // ${c.name}`).join('\n') + `\n        }\n      }\n    }\n  }\n};`;
    const scssCode = combo.colors.map((c, i) => `$wada-color-${i + 1}: ${c.hex}; // ${c.name}`).join('\n');
    const jsonCode = JSON.stringify(combo, null, 2);

    lab.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- CSS Variables -->
        <div class="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="font-bold text-xs uppercase tracking-wider text-zinc-400">CSS Custom Properties</span>
            <button class="px-2.5 py-1 text-xs font-bold rounded bg-zinc-100 hover:bg-zinc-900 hover:text-white transition-all" onclick="navigator.clipboard.writeText(\`${cssCode}\`)">Copy CSS</button>
          </div>
          <pre class="bg-zinc-900 text-zinc-200 p-4 rounded-xl text-xs font-mono-code overflow-x-auto"><code>${cssCode}</code></pre>
        </div>

        <!-- Tailwind Configuration -->
        <div class="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="font-bold text-xs uppercase tracking-wider text-zinc-400">Tailwind Config Preset</span>
            <button class="px-2.5 py-1 text-xs font-bold rounded bg-zinc-100 hover:bg-zinc-900 hover:text-white transition-all" onclick="navigator.clipboard.writeText(\`${tailwindCode}\`)">Copy Tailwind</button>
          </div>
          <pre class="bg-zinc-900 text-zinc-200 p-4 rounded-xl text-xs font-mono-code overflow-x-auto"><code>${tailwindCode}</code></pre>
        </div>

        <!-- SCSS Variables -->
        <div class="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="font-bold text-xs uppercase tracking-wider text-zinc-400">SCSS / SASS Variables</span>
            <button class="px-2.5 py-1 text-xs font-bold rounded bg-zinc-100 hover:bg-zinc-900 hover:text-white transition-all" onclick="navigator.clipboard.writeText(\`${scssCode}\`)">Copy SCSS</button>
          </div>
          <pre class="bg-zinc-900 text-zinc-200 p-4 rounded-xl text-xs font-mono-code overflow-x-auto"><code>${scssCode}</code></pre>
        </div>

        <!-- Raw JSON -->
        <div class="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="font-bold text-xs uppercase tracking-wider text-zinc-400">JSON Data</span>
            <button class="px-2.5 py-1 text-xs font-bold rounded bg-zinc-100 hover:bg-zinc-900 hover:text-white transition-all" onclick="navigator.clipboard.writeText(\`${jsonCode}\`)">Copy JSON</button>
          </div>
          <pre class="bg-zinc-900 text-zinc-200 p-4 rounded-xl text-xs font-mono-code max-h-48 overflow-y-auto"><code>${jsonCode}</code></pre>
        </div>

      </div>
    `;
  }

  // Canvas PNG Generator (Generates aesthetic 1200x800 card for Twitter / Dribbble / Portfolio)
  function downloadPaletteCardPng(comboId) {
    const combo = window.COMBINATIONS.find((c) => c.id === comboId);
    if (!combo) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 750;
    const ctx = canvas.getContext('2d');

    // Background washi paper color
    ctx.fillStyle = '#fbf9f5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle border
    ctx.strokeStyle = '#e6e2da';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    // Title & Japanese Stamp
    ctx.fillStyle = '#c83b2b';
    ctx.font = 'bold 20px serif';
    ctx.fillText('和田 三造', 80, 100);

    ctx.fillStyle = '#18181b';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(`A Dictionary of Color Combinations — № ${combo.id}`, 80, 150);

    ctx.fillStyle = '#71717a';
    ctx.font = '16px monospace';
    ctx.fillText(`TOKYO 1930s • ${combo.color_count} HARMONIZED COLORS`, 80, 185);

    // Swatches
    const swatchWidth = (canvas.width - 160) / combo.color_count;
    const swatchY = 220;
    const swatchHeight = 360;

    combo.colors.forEach((col, idx) => {
      const x = 80 + idx * swatchWidth;
      // Main color rect
      ctx.fillStyle = col.hex;
      ctx.fillRect(x, swatchY, swatchWidth, swatchHeight);

      // Label background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, swatchY + swatchHeight - 80, swatchWidth, 80);

      // Border between labels
      ctx.strokeStyle = '#e6e2da';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, swatchY + swatchHeight - 80, swatchWidth, 80);

      // Text labels
      ctx.fillStyle = '#18181b';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(col.name, x + 20, swatchY + swatchHeight - 48);

      ctx.fillStyle = '#71717a';
      ctx.font = '14px monospace';
      ctx.fillText(col.hex.toUpperCase(), x + 20, swatchY + swatchHeight - 24);
    });

    // Footer
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '14px monospace';
    ctx.fillText('Sanzo Wada Color Studio • kaushalboii.github.io/color-combinations', 80, 680);

    // Download PNG
    const link = document.createElement('a');
    link.download = `sanzo-wada-palette-${combo.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast(`Exported Palette #${combo.id} PNG Card!`, '🖼️');
  }

  // Switch Studio Tab
  function switchStudioTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll('.studio-nav-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.getAttribute('data-tab') === tabName);
    });

    // Toggle panels
    document.getElementById('panel-gallery').classList.toggle('hidden', tabName !== 'gallery');
    document.getElementById('panel-simulator').classList.toggle('hidden', tabName !== 'simulator');
    document.getElementById('panel-poster').classList.toggle('hidden', tabName !== 'poster');
    document.getElementById('panel-accessibility').classList.toggle('hidden', tabName !== 'accessibility');
    document.getElementById('panel-export').classList.toggle('hidden', tabName !== 'export');

    playSound('tick');

    if (tabName === 'simulator') renderSimulatorLab();
    if (tabName === 'poster') renderPosterLab();
    if (tabName === 'accessibility') renderAccessibilityLab();
    if (tabName === 'export') renderExportLab();
  }

  // Public Methods for Inline Event Handlers
  window.switchStudioTab = switchStudioTab;
  window.selectStudioPalette = selectPalette;
  window.downloadPaletteCardPng = downloadPaletteCardPng;

  window.togglePaletteBookmark = function (id) {
    if (bookmarks.has(id)) {
      bookmarks.delete(id);
      showToast(`Removed Palette #${id} from bookmarks`, '💔');
    } else {
      bookmarks.add(id);
      showToast(`Saved Palette #${id} to bookmarks!`, '❤️');
    }
    localStorage.setItem('wada_bookmarks', JSON.stringify([...bookmarks]));
    renderHeroStage();
    renderGallery();
  };

  window.copyPaletteCss = function (id) {
    const combo = window.COMBINATIONS.find((c) => c.id === id);
    if (!combo) return;
    const css = `:root {\n` + combo.colors.map((c, i) => `  --wada-color-${i + 1}: ${c.hex}; /* ${c.name} */`).join('\n') + `\n}`;
    copyText(css, `Copied Palette #${id} CSS Variables!`);
  };

  window.setSimulatorTheme = function (theme) {
    simulatorTheme = theme;
    renderSimulatorLab();
  };

  window.setVisionFilter = function (filter) {
    visionFilter = filter;
    renderAccessibilityLab();
  };

  window.resetStudioFilters = function () {
    activeFilter = 'all';
    activeHue = null;
    searchQuery = '';
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    document.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c.getAttribute('data-filter') === 'all'));
    document.querySelectorAll('.hue-dot').forEach((d) => d.classList.remove('active'));
    renderGallery();
  };

  // Event Listeners Initialization
  function setupListeners() {
    // Navigation tabs
    document.querySelectorAll('.studio-nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        switchStudioTab(tab.getAttribute('data-tab'));
      });
    });

    // Sound toggle
    const soundBtn = document.getElementById('btn-sound-toggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem('wada_sound', soundEnabled);
        soundBtn.textContent = soundEnabled ? '🔊 Sound On' : '🔇 Muted';
        showToast(soundEnabled ? 'Audio feedback enabled' : 'Audio muted', '🎵');
      });
    }

    // Random Palette Button
    const randomBtn = document.getElementById('btn-random-hero');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        playSound('chime');
        const randomId = Math.floor(Math.random() * window.COMBINATIONS.length) + 1;
        selectPalette(randomId);
        showToast(`Rolled Palette #${randomId}!`, '🎲');
      });
    }

    // Jump Input
    const jumpInput = document.getElementById('jump-input');
    if (jumpInput) {
      jumpInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const num = parseInt(jumpInput.value.replace('#', '').trim(), 10);
          if (num >= 1 && num <= 348) {
            selectPalette(num);
            jumpInput.value = '';
          } else {
            showToast('Please enter an ID between 1 and 348', '⚠️');
          }
        }
      });
    }

    // Search Input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        visibleCount = BATCH_SIZE;
        renderGallery();
      });
    }

    // Category Filter Chips
    document.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        activeFilter = chip.getAttribute('data-filter');
        visibleCount = BATCH_SIZE;
        renderGallery();
        playSound('tick');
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
        renderGallery();
        playSound('tick');
      });
    });

    // Sort Dropdown
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        activeSort = e.target.value;
        renderGallery();
      });
    }

    // Color Format Dropdown
    const formatSelect = document.getElementById('format-select');
    if (formatSelect) {
      formatSelect.addEventListener('change', (e) => {
        activeColorFormat = e.target.value;
        renderHeroStage();
        renderGallery();
      });
    }

    // View Mode Buttons
    const viewGrid = document.getElementById('view-grid');
    const viewPoster = document.getElementById('view-poster');
    const viewTable = document.getElementById('view-table');

    if (viewGrid) {
      viewGrid.addEventListener('click', () => {
        activeViewMode = 'grid';
        viewGrid.classList.add('bg-white', 'shadow-sm');
        viewPoster.classList.remove('bg-white', 'shadow-sm');
        viewTable.classList.remove('bg-white', 'shadow-sm');
        renderGallery();
      });
    }
    if (viewPoster) {
      viewPoster.addEventListener('click', () => {
        activeViewMode = 'poster';
        viewPoster.classList.add('bg-white', 'shadow-sm');
        viewGrid.classList.remove('bg-white', 'shadow-sm');
        viewTable.classList.remove('bg-white', 'shadow-sm');
        renderGallery();
      });
    }
    if (viewTable) {
      viewTable.addEventListener('click', () => {
        activeViewMode = 'table';
        viewTable.classList.add('bg-white', 'shadow-sm');
        viewGrid.classList.remove('bg-white', 'shadow-sm');
        viewPoster.classList.remove('bg-white', 'shadow-sm');
        renderGallery();
      });
    }

    // Swatch click copy delegation
    document.addEventListener('click', (e) => {
      const copyEl = e.target.closest('[data-copy-val]');
      if (copyEl) {
        e.stopPropagation();
        const val = copyEl.getAttribute('data-copy-val');
        copyText(val, `Copied ${val}!`);
      }
    });

    // Global Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        const randomBtn = document.getElementById('btn-random-hero');
        if (randomBtn) randomBtn.click();
      } else if (e.key === '/') {
        e.preventDefault();
        const s = document.getElementById('search-input');
        if (s) s.focus();
      } else if (e.key === '1') {
        switchStudioTab('gallery');
      } else if (e.key === '2') {
        switchStudioTab('simulator');
      } else if (e.key === '3') {
        switchStudioTab('poster');
      } else if (e.key === '4') {
        switchStudioTab('accessibility');
      } else if (e.key === '5') {
        switchStudioTab('export');
      }
    });

    // Infinite scroll
    window.addEventListener('scroll', () => {
      if (activeTab === 'gallery') {
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 900) {
          if (visibleCount < filteredCombinations.length) {
            visibleCount += BATCH_SIZE;
            renderGallery();
          }
        }
      }
    }, { passive: true });
  }

  // Check URL Hash for initial palette
  function checkUrlHash() {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#palette-')) {
      const id = parseInt(hash.replace('#palette-', ''), 10);
      if (id >= 1 && id <= 348) {
        currentPaletteId = id;
      }
    }
  }

  // Init
  function init() {
    checkUrlHash();
    selectPalette(currentPaletteId, false);
    renderGallery();
    setupListeners();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
