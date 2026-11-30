/**
 * ==========================================================================
 * SANZO WADA COLOR STUDIO (和田 三造 色彩研究所)
 * Professional Interactive Color Science & Design Laboratory
 * ==========================================================================
 */

(function () {
  'use strict';

  // --- SVG Icon Library (Bespoke & Minimalist) ---
  const ICONS = {
    dice: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M12 12h.01"/><path d="M16 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M8 8h.01"/></svg>`,
    heart: (filled = false) => `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    sun: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    soundOn: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    soundOff: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`,
    archive: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>`,
    simulator: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
    poster: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
    accessibility: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/></svg>`,
    export: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
    copy: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    download: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
    arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
    arrowUp: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    eye: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    search: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    // --- Bespoke Architectural & Sartorial SVG Icons (Zero Emojis) ---
    cube3d: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.12 6.4-9-5a2 2 0 0 0-2 0l-9 5A2 2 0 0 0 0.12 8.13v7.74a2 2 0 0 0 1 1.73l9 5a2 2 0 0 0 2 0l9-5a2 2 0 0 0 1-1.73V8.13a2 2 0 0 0-1-1.73Z"/><path d="M12 22V12"/><path d="m21.12 6.4-9.12 5.6-9.12-5.6"/></svg>`,
    blueprint2d: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/><path d="M15 9v12"/></svg>`,
    sunWarm: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2"/><path d="M12 19v2"/><path d="M5 5l1.5 1.5"/><path d="M17.5 17.5l1.5 1.5"/><path d="M3 12h2"/><path d="M19 12h2"/><path d="M5 19l1.5-1.5"/><path d="M17.5 6.5l1.5-1.5"/></svg>`,
    sunDay: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v3"/><path d="M12 20v3"/><path d="M4.22 4.22l2.12 2.12"/><path d="M17.66 17.66l2.12 2.12"/><path d="M1 12h3"/><path d="M20 12h3"/><path d="M4.22 19.78l2.12-2.12"/><path d="M17.66 6.34l2.12-2.12"/></svg>`,
    sunsetGolden: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"/><path d="m4.93 10.93 1.41-1.41"/><path d="M2 18h20"/><path d="M20 14h-2"/><path d="M6 14H4"/><path d="m17.66 9.52 1.41 1.41"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>`,
    moonSumi: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    interiorRoom: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    fashionOutfit: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`,
    swatches: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    uiMockup: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
    wcagContrast: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20Z" fill="currentColor"/></svg>`,
    orbit: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/><path d="m19 12 3-3-3-3"/><path d="m5 12-3 3 3 3"/></svg>`,
    zoom: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/></svg>`,
    swap: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>`,
    turntable: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`,
    camera: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    silhouette: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>`,
    mediaPrev: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5" stroke="currentColor" stroke-width="2"/></svg>`,
    mediaPlay: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    mediaNext: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19" stroke="currentColor" stroke-width="2"/></svg>`
  };

  // State
  let activeTab = 'gallery'; // 'gallery', 'realworld', 'simulator', 'poster', 'accessibility', 'export'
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
  let realWorldMode = 'interior'; // 'interior', 'fashion', 'docs'
  let roomLighting = 'warm'; // 'warm', 'daylight', 'golden', 'sumi'
  let fashionSilhouette = 'smart'; // 'smart', 'streetwear', 'robe'
  let slotOffset = 0; // offset to rotate colors across elements
  let quickInspectorPaletteId = 1;
  let quickInspectorActiveTab = 'interior'; // 'interior', 'fashion', 'swatches', 'simulator', 'contrast'
  let isQuickInspectorOpen = false;
  let quickInspector3DMode = '3d'; // '3d' or '2d'
  let realWorld3DMode = '3d'; // '3d' or '2d'
  let current3DScene = null;
  let current3DRenderer = null;
  let current3DAnimId = null;
  let current3DControls = null;
  let current3DCamera = null;
  let current3DAutoRotate = true;
  let current3DMode = 'interior';
  let customFashionModel = null; // Loaded THREE.Group from .glb / .gltf
  let customFashionModelName = '';
  let userPreferredModel = 'default'; // 'default', 'custom', 'procedural'

  // Deep clone skinned meshes & skeletons without bone-disconnect explosion
  function cloneSkinnedModel(source) {
    if (!source) return null;
    const sourceLookup = new Map();
    const cloneLookup = new Map();
    const clone = source.clone(true);

    function parallelTraverse(a, b) {
      sourceLookup.set(b, a);
      cloneLookup.set(a, b);
      for (let i = 0; i < a.children.length; i++) {
        if (b.children[i]) parallelTraverse(a.children[i], b.children[i]);
      }
    }
    parallelTraverse(source, clone);

    clone.traverse((node) => {
      if (!node.isSkinnedMesh) return;
      const sourceMesh = sourceLookup.get(node);
      if (!sourceMesh || !sourceMesh.skeleton) return;
      const sourceBones = sourceMesh.skeleton.bones;

      node.skeleton = sourceMesh.skeleton.clone();
      node.bindMatrix.copy(sourceMesh.bindMatrix);
      node.bindMatrixInverse.copy(sourceMesh.bindMatrixInverse);
      node.skeleton.bones = sourceBones.map((bone) => cloneLookup.get(bone) || bone);
      node.bind(node.skeleton, node.bindMatrix);
    });
    return clone;
  }

  // Accurately compute true visual bounding box from skinned bones or meshes
  function getModelBoundingBox(object) {
    object.updateMatrixWorld(true);
    let hasBones = false;
    const boneBox = new THREE.Box3();

    object.traverse((child) => {
      if (child.isBone) {
        hasBones = true;
        const wp = new THREE.Vector3();
        child.getWorldPosition(wp);
        boneBox.expandByPoint(wp);
      }
    });

    if (hasBones && !boneBox.isEmpty()) {
      return boneBox;
    }
    return new THREE.Box3().setFromObject(object);
  }

  function loadFashionModelFile(file) {
    if (!file) return;
    const name = (file.name || '').toLowerCase();
    if (!name.endsWith('.glb') && !name.endsWith('.gltf')) {
      showToast('Please select a 3D model in .glb or .gltf format', ICONS.close);
      return;
    }
    showToast(`Loading 3D Model: ${file.name}...`, ICONS.cube3d);
    const reader = new FileReader();
    reader.onload = function(e) {
      if (!window.THREE || !window.THREE.GLTFLoader) {
        showToast('GLTF Loader not available', ICONS.close);
        return;
      }
      const loader = new THREE.GLTFLoader();
      loader.parse(e.target.result, '', function(gltf) {
        userPreferredModel = 'custom';
        customFashionModel = gltf.scene;
        customFashionModelName = file.name;
        showToast(`Loaded 3D Person: ${file.name}`, ICONS.check);
        renderQuickInspectorContent(false);
        if (activeTab === 'realworld') renderRealWorldLab();
      }, function(err) {
        console.error('Error parsing GLTF file:', err);
        showToast('Failed to parse 3D model file', ICONS.close);
      });
    };
    reader.onerror = function() {
      showToast('Failed to read file', ICONS.close);
    };
    reader.readAsArrayBuffer(file);
  }

  function triggerFashionModelUpload() {
    let input = document.getElementById('fashion-model-file-input');
    if (!input) {
      input = document.createElement('input');
      input.id = 'fashion-model-file-input';
      input.type = 'file';
      input.accept = '.glb,.gltf';
      input.style.display = 'none';
      input.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
          loadFashionModelFile(e.target.files[0]);
        }
        e.target.value = '';
      });
      document.body.appendChild(input);
    }
    input.click();
  }

  function resetFashionModel() {
    userPreferredModel = 'procedural';
    customFashionModel = null;
    customFashionModelName = '';
    showToast('Switched to built-in runway silhouette', ICONS.check);
    renderQuickInspectorContent(false);
    if (activeTab === 'realworld') renderRealWorldLab();
  }

  function attachFashionDropZone(element) {
    if (!element || element._hasDropZone) return;
    element._hasDropZone = true;
    element.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.stopPropagation();
      element.classList.add('ring-2', 'ring-[var(--wada-vermilion)]');
    });
    element.addEventListener('dragleave', (e) => {
      e.preventDefault();
      e.stopPropagation();
      element.classList.remove('ring-2', 'ring-[var(--wada-vermilion)]');
    });
    element.addEventListener('drop', (e) => {
      e.preventDefault();
      e.stopPropagation();
      element.classList.remove('ring-2', 'ring-[var(--wada-vermilion)]');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        loadFashionModelFile(e.dataTransfer.files[0]);
      }
    });
  }

  let isCheckingDefaultModel = false;
  function checkAndLoadDefaultFashionModel() {
    if (userPreferredModel === 'procedural') return;
    if (customFashionModel || isCheckingDefaultModel) return;
    if (typeof THREE === 'undefined' || typeof THREE.GLTFLoader === 'undefined') return;
    isCheckingDefaultModel = true;
    const loader = new THREE.GLTFLoader();
    loader.load('assets/models/human.glb', function(gltf) {
      if (userPreferredModel === 'procedural') return;
      customFashionModel = gltf.scene;
      customFashionModelName = 'human.glb';
      if (isQuickInspectorOpen && quickInspectorActiveTab === 'fashion') {
        renderQuickInspectorContent(false);
      }
      if (activeTab === 'realworld') {
        renderRealWorldLab();
      }
    }, undefined, function() {
      isCheckingDefaultModel = false;
    });
  }

  // Theme State
  const storedTheme = localStorage.getItem('wada_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  let activeTheme = storedTheme ? storedTheme : (prefersDark ? 'dark' : 'light');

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
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.025);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
        osc.start(now);
        osc.stop(now + 0.025);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (type === 'chime') {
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
  function showToast(message, iconSvg = ICONS.check) {
    playSound('pop');
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `<span class="text-amber-500 font-bold">${iconSvg}</span><span>${message}</span>`;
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

  // Dynamic Text Contrast Helper (Returns optimal readable text color: dark or light)
  function getTextContrastColor(hex) {
    if (!hex) return '#ffffff';
    let c = String(hex).replace('#', '').trim();
    if (c.length === 3) c = c.split('').map((x) => x + x).join('');
    const r = parseInt(c.substring(0, 2), 16) || 0;
    const g = parseInt(c.substring(2, 4), 16) || 0;
    const b = parseInt(c.substring(4, 6), 16) || 0;
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 148 ? '#141416' : '#ffffff';
  }
  window.getTextContrastColor = getTextContrastColor;

  // Copy with Toast
  function copyText(text, label = 'Copied to clipboard!') {
    navigator.clipboard.writeText(text).then(() => {
      showToast(label, ICONS.copy);
    }).catch(() => {
      showToast('Copy failed, please copy manually.', ICONS.check);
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

  // Theme Management (Light / Dark)
  function applyTheme(theme) {
    activeTheme = theme;
    localStorage.setItem('wada_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    updateThemeToggleBtn();
    renderHeroStage();
    if (activeTab === 'realworld') renderRealWorldLab();
    if (activeTab === 'simulator') renderSimulatorLab();
    if (activeTab === 'poster') renderPosterLab();
    if (activeTab === 'accessibility') renderAccessibilityLab();
    if (activeTab === 'export') renderExportLab();
  }

  function toggleTheme() {
    const next = activeTheme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} theme`, next === 'dark' ? ICONS.moon : ICONS.sun);
  }

  function updateThemeToggleBtn() {
    const btn = document.getElementById('btn-theme-toggle');
    if (!btn) return;
    if (activeTheme === 'dark') {
      btn.innerHTML = `${ICONS.sun}<span>Light</span>`;
      btn.title = 'Switch to Light Theme';
    } else {
      btn.innerHTML = `${ICONS.moon}<span>Dark</span>`;
      btn.title = 'Switch to Dark Theme';
    }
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

    // Update floating dock and in-place inspector if open
    updateStickyDock();
    if (isQuickInspectorOpen) renderQuickInspectorContent();

    // Update active lab if open
    if (activeTab === 'realworld') renderRealWorldLab();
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
      const textCol = getTextContrastColor(c.hex);
      const isDarkText = textCol === '#141416';
      return `
        <div class="hero-palette-bar flex-1 h-32 sm:h-40 flex flex-col justify-end p-3 sm:p-4 cursor-pointer group relative overflow-hidden" style="background-color: ${c.hex};" onclick="window.openQuickInspector(${combo.id})" title="Click to open 3D Spatial Model & Fashion • ${c.name} (${val})">
          
          <!-- Persistent Base Label with High-Contrast Typography -->
          <div class="transition-opacity duration-200 group-hover:opacity-0 flex flex-col justify-end select-none">
            <span class="text-[11px] sm:text-xs font-extrabold truncate ${isDarkText ? 'text-zinc-900 drop-shadow-xs' : 'text-white drop-shadow-sm'}">${c.name}</span>
            <span class="font-mono-code text-[10px] sm:text-[11px] font-semibold ${isDarkText ? 'text-zinc-800/90' : 'text-white/90'}">${val}</span>
          </div>

          <!-- Interactive Hover Action Popover -->
          <div class="bg-black/85 backdrop-blur-md text-white p-2 sm:p-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between shadow-lg absolute inset-x-2 bottom-2 sm:inset-x-3 sm:bottom-3 z-10">
            <div class="min-w-0 pr-2">
              <div class="font-bold text-xs truncate">${c.name}</div>
              <div class="font-mono-code text-[11px] text-zinc-300 mt-0.5">${val}</div>
            </div>
            <button class="p-1.5 rounded-md bg-white/10 hover:bg-white/25 text-white flex-shrink-0 transition-colors" onclick="event.stopPropagation(); window.copyText('${val}', 'Copied ${val}!')" title="Copy ${val}">
              ${ICONS.copy}
            </button>
          </div>
        </div>
      `;
    }).join('');

    heroContainer.innerHTML = `
      <div class="w-full bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] overflow-hidden shadow-lg">
        <!-- Palette Header Bar -->
        <div class="p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--wada-border)] bg-[var(--wada-surface-subtle)]">
          <div class="flex items-center gap-3">
            <span class="font-mono-code text-xl sm:text-2xl font-black text-[var(--wada-text)]">№ ${combo.id}</span>
            <div class="hanko-seal">配色総鑑</div>
            <span class="text-sm font-semibold text-[var(--wada-text-muted)] hidden sm:inline">${combo.color_names.join(' • ')}</span>
          </div>

          <!-- Quick Action Buttons -->
          <div class="flex items-center gap-2 flex-wrap">
            <button class="btn-wada-primary text-xs py-1.5 px-3 flex items-center gap-1.5 shadow-sm" onclick="window.switchStudioTab('realworld')" title="Open 3D Interior Architecture & Fashion Lab">
              ${ICONS.interiorRoom}
              <span>Interior &amp; Fashion 3D</span>
            </button>
            <button class="btn-wada-secondary text-xs py-1.5 px-2.5 flex items-center gap-1" onclick="window.openQuickInspector(${combo.id})" title="Inspect in 3D Modal Right Here">
              ${ICONS.cube3d}
              <span>3D Modal</span>
            </button>
            <button class="btn-wada-secondary text-xs" onclick="window.switchStudioTab('simulator')">
              ${ICONS.simulator}
              <span>Simulator</span>
            </button>
            <button class="btn-wada-secondary text-xs" onclick="window.switchStudioTab('poster')">
              ${ICONS.poster}
              <span>Poster</span>
            </button>
            <button class="btn-wada-icon ${isBookmarked ? 'text-red-500 border-red-400' : ''}" onclick="window.togglePaletteBookmark(${combo.id})" title="Save to Bookmarks">
              ${ICONS.heart(isBookmarked)}
            </button>
          </div>
        </div>

        <!-- Interactive Color Bars Stage -->
        <div class="flex w-full select-none">
          ${barsHtml}
        </div>

        <!-- Palette Details Footer -->
        <div class="p-3 sm:px-6 bg-[var(--wada-surface)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--wada-text-muted)] border-t border-[var(--wada-border)]">
          <div class="flex items-center gap-2">
            <span class="font-bold text-[var(--wada-text-subtle)] uppercase text-[10px] tracking-wider">Tags:</span>
            ${(combo.tags || []).map((t) => `<span class="px-2 py-0.5 rounded-full font-semibold bg-[var(--wada-surface-subtle)] text-[var(--wada-text)] text-[11px] border border-[var(--wada-border)]">${t}</span>`).join('')}
          </div>
          <div class="flex items-center gap-4 font-mono-code text-[11px]">
            <span>Contrast: <strong class="text-[var(--wada-text)]">${combo.max_contrast}:1</strong></span>
            <button class="hover:text-blue-500 font-semibold inline-flex items-center gap-1" onclick="window.copyPaletteCss(${combo.id})">${ICONS.copy}<span>Copy CSS</span></button>
            <button class="hover:text-blue-500 font-semibold inline-flex items-center gap-1" onclick="window.downloadPaletteCardPng(${combo.id})">${ICONS.download}<span>PNG Card</span></button>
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
        <div class="col-span-full py-16 text-center text-[var(--wada-text-muted)] flex flex-col items-center">
          <p class="text-lg font-bold text-[var(--wada-text)]">No color combinations found</p>
          <p class="text-sm mt-1">Try resetting your filters or search keywords.</p>
          <button class="mt-4 btn-wada-primary text-xs" onclick="window.resetStudioFilters()">Reset Filters</button>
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
          const textCol = getTextContrastColor(c.hex);
          const isDarkText = textCol === '#141416';
          return `
            <div class="swatch-interactive flex-1 h-32 flex flex-col justify-end p-2 relative cursor-pointer overflow-hidden" style="background-color: ${c.hex};" title="Click to view 3D Spatial Model &amp; Fashion • ${c.name} (${val})">
              
              <!-- Clean Default Minimal Label -->
              <div class="transition-opacity duration-150 group-hover:opacity-0 select-none pb-0.5 px-0.5">
                <span class="text-[10px] font-bold block truncate leading-tight ${isDarkText ? 'text-zinc-900 drop-shadow-xs' : 'text-white drop-shadow-sm'}">${c.name}</span>
                <span class="font-mono-code text-[9px] font-semibold block ${isDarkText ? 'text-zinc-800/85' : 'text-white/85'}">${val}</span>
              </div>

              <!-- Hover Flyout Bar -->
              <div class="swatch-quick-bar bg-black/85 backdrop-blur-sm text-white p-1.5 rounded-lg text-center flex items-center justify-between shadow-xs absolute inset-x-1.5 bottom-1.5 z-10">
                <div class="min-w-0 pr-1 text-left flex-1">
                  <div class="text-[10px] font-bold truncate leading-tight">${c.name}</div>
                  <div class="font-mono-code text-[9px] text-zinc-300 mt-0.5">${val}</div>
                </div>
                <button class="p-1 rounded text-zinc-400 hover:text-white hover:bg-white/20 flex-shrink-0 transition-colors" onclick="event.stopPropagation(); window.copyText('${val}', 'Copied ${val}!')" title="Copy ${val}">
                  ${ICONS.copy}
                </button>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="studio-card overflow-hidden flex flex-col justify-between cursor-pointer ${isSelected ? 'ring-2 ring-[var(--wada-vermilion)] shadow-xl' : ''}" id="card-combo-${combo.id}" onclick="window.openQuickInspector(${combo.id})">
            <!-- Card Header -->
            <div class="p-3.5 pb-2.5 flex items-center justify-between border-b border-[var(--wada-border)] bg-[var(--wada-surface)]">
              <div class="flex items-center gap-2">
                <span class="font-mono-code text-sm font-extrabold text-[var(--wada-text)]">№ ${combo.id}</span>
                <span class="text-xs text-[var(--wada-text-subtle)] font-medium">${combo.color_count} colors</span>
              </div>
              <div class="flex items-center gap-1.5">
                <button class="btn-wada-icon w-7 h-7 ${isBookmarked ? 'text-red-500 border-red-300' : ''}" onclick="event.stopPropagation(); window.togglePaletteBookmark(${combo.id})" title="Bookmark">
                  ${ICONS.heart(isBookmarked)}
                </button>
                <button class="btn-wada-primary text-[11px] py-1 px-2.5 flex items-center gap-1 shadow-xs" onclick="event.stopPropagation(); window.openQuickInspector(${combo.id})" title="Inspect Palette in 3D">
                  ${ICONS.cube3d}
                  <span>3D View</span>
                </button>
              </div>
            </div>

            <!-- Swatches -->
            <div class="flex w-full select-none">
              ${swatches}
            </div>

            <!-- Card Bottom Bar -->
            <div class="p-3 bg-[var(--wada-surface-subtle)] border-t border-[var(--wada-border)] flex items-center justify-between text-xs">
              <span class="text-[var(--wada-text-muted)] font-medium">Contrast: <strong class="text-[var(--wada-text)]">${combo.max_contrast}:1</strong></span>
              <div class="flex items-center gap-1.5">
                <button class="btn-wada-secondary text-[10px] py-0.5 px-2 font-mono-code hover:text-[var(--wada-vermilion)]" onclick="event.stopPropagation(); window.selectPalette(${combo.id}); window.switchStudioTab('realworld');" title="Open Full 3D Interior &amp; Fashion Lab">Full Lab</button>
                <button class="btn-wada-secondary text-[10px] py-0.5 px-2 font-mono-code" onclick="event.stopPropagation(); window.copyPaletteCss(${combo.id})">CSS</button>
                <button class="btn-wada-secondary text-[10px] py-0.5 px-2 font-mono-code" onclick="event.stopPropagation(); window.downloadPaletteCardPng(${combo.id})">PNG</button>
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
          <div class="studio-card poster-art-frame p-6 rounded-2xl flex flex-col justify-between aspect-[3/4] cursor-pointer" onclick="window.openQuickInspector(${combo.id})" title="Click to inspect Palette #${combo.id} in 3D">
            <div class="flex justify-between items-start z-10">
              <div>
                <div class="hanko-seal text-[10px] py-0.5 px-2">和田 三造</div>
                <h4 class="font-serif text-lg font-bold mt-1 text-[var(--wada-text)]">№ ${combo.id}</h4>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="font-mono-code text-xs px-2 py-0.5 rounded border border-[var(--wada-border)] bg-[var(--wada-surface)] text-[var(--wada-text)]">${combo.color_count}C</span>
                <button class="btn-wada-primary text-[10px] py-0.5 px-2 flex items-center gap-1 shadow-xs" onclick="event.stopPropagation(); window.openQuickInspector(${combo.id})" title="Inspect in 3D">${ICONS.cube3d}<span>3D View</span></button>
              </div>
            </div>
            <div class="my-auto py-6 relative flex items-center justify-center">
              <div class="w-36 h-36 rounded-full shadow-lg" style="background-color: ${c[0].hex};"></div>
              <div class="w-24 h-24 absolute -bottom-2 -left-2 rounded-xl shadow-md" style="background-color: ${c[1].hex};"></div>
              ${c[2] ? `<div class="w-20 h-20 absolute -top-2 -right-2 rounded-full shadow-md" style="background-color: ${c[2].hex};"></div>` : ''}
              ${c[3] ? `<div class="w-14 h-14 absolute bottom-1 right-8 rounded-lg shadow-sm" style="background-color: ${c[3].hex};"></div>` : ''}
            </div>
            <div class="z-10 bg-[var(--wada-surface)]/95 backdrop-blur-sm p-3 rounded-xl border border-[var(--wada-border)]">
              <div class="flex h-4 w-28 rounded overflow-hidden mb-1 shadow-inner">
                ${c.map((col) => `<span class="flex-1" style="background-color: ${col.hex}"></span>`).join('')}
              </div>
              <div class="text-[11px] font-medium text-[var(--wada-text-muted)] truncate">${combo.color_names.join(' • ')}</div>
            </div>
          </div>
        `;
      }).join('');
    } else if (activeViewMode === 'table') {
      galleryEl.className = 'w-full bg-[var(--wada-surface)] border border-[var(--wada-border)] rounded-xl overflow-x-auto';
      galleryEl.innerHTML = `
        <table class="w-full text-left border-collapse text-xs">
          <thead>
            <tr class="bg-[var(--wada-surface-subtle)] border-b border-[var(--wada-border)] text-[var(--wada-text-muted)] uppercase tracking-wider font-semibold">
              <th class="p-3">ID</th>
              <th class="p-3">Swatches</th>
              <th class="p-3">Colors</th>
              <th class="p-3">Tags</th>
              <th class="p-3">Contrast</th>
              <th class="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--wada-border)]">
            ${items.map((combo) => `
              <tr class="hover:bg-[var(--wada-surface-hover)] transition-colors cursor-pointer" onclick="window.openQuickInspector(${combo.id})">
                <td class="p-3 font-mono-code font-bold text-[var(--wada-text)]">#${combo.id}</td>
                <td class="p-3">
                  <div class="flex h-5 w-24 rounded overflow-hidden shadow-sm">
                    ${combo.colors.map((c) => `<span class="flex-1" style="background-color: ${c.hex}"></span>`).join('')}
                  </div>
                </td>
                <td class="p-3 font-medium text-[var(--wada-text)]">${combo.color_names.join(', ')}</td>
                <td class="p-3">
                  <div class="flex gap-1">
                    ${(combo.tags || []).slice(0, 3).map((t) => `<span class="px-1.5 py-0.5 rounded bg-[var(--wada-surface-subtle)] text-[10px] text-[var(--wada-text-muted)]">${t}</span>`).join('')}
                  </div>
                </td>
                <td class="p-3 font-mono-code font-bold text-[var(--wada-text)]">${combo.max_contrast}:1</td>
                <td class="p-3 text-right">
                  <button class="btn-wada-primary text-[11px] py-1 px-2.5 inline-flex items-center gap-1 shadow-xs" onclick="event.stopPropagation(); window.openQuickInspector(${combo.id})" title="Inspect in 3D">${ICONS.cube3d}<span>3D View</span></button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }
  }

  // Shared Lighting Environments Configuration
  const LIGHTING_PROFILES = {
    warm: {
      name: 'Warm Evening (2700K)',
      desc: 'Soft incandescent amber glow; ideal for residential living rooms, cozy lounges, and dining pavilions.',
      ambientTint: 'rgba(255, 230, 190, 0.15)',
      wallGlow: 'rgba(255, 215, 140, 0.22)',
      lampBeamOpacity: '0.45',
      lampLightColor: '#ffdf9e',
      shadowColor: 'rgba(40, 20, 10, 0.45)',
      floorShine: 'rgba(255, 220, 160, 0.18)'
    },
    daylight: {
      name: 'Studio Daylight (5000K)',
      desc: 'Crisp natural sun exposure; faithful color rendering for kitchens, modern galleries, and workspaces.',
      ambientTint: 'rgba(240, 248, 255, 0.12)',
      wallGlow: 'rgba(255, 255, 255, 0.2)',
      lampBeamOpacity: '0.15',
      lampLightColor: '#ffffff',
      shadowColor: 'rgba(20, 30, 45, 0.35)',
      floorShine: 'rgba(255, 255, 255, 0.25)'
    },
    golden: {
      name: 'Golden Hour (3200K)',
      desc: 'Low-angle late afternoon sunbeams; rich warm contrasts and dramatic elongated shadows.',
      ambientTint: 'rgba(255, 185, 95, 0.25)',
      wallGlow: 'rgba(255, 190, 90, 0.35)',
      lampBeamOpacity: '0.35',
      lampLightColor: '#ffc87a',
      shadowColor: 'rgba(60, 25, 5, 0.5)',
      floorShine: 'rgba(255, 195, 110, 0.3)'
    },
    sumi: {
      name: 'Sumi Midnight (2200K)',
      desc: 'Shadow-drenched Tanizaki aesthetic (陰翳礼讃); architectural darkness with glowing paper lantern radiance.',
      ambientTint: 'rgba(10, 12, 18, 0.55)',
      wallGlow: 'rgba(255, 190, 100, 0.08)',
      lampBeamOpacity: '0.85',
      lampLightColor: '#ffaa44',
      shadowColor: 'rgba(0, 0, 0, 0.75)',
      floorShine: 'rgba(255, 180, 70, 0.15)'
    }
  };

  // ==========================================================================

  // ==========================================================================
  // THREE.JS 3D WEBGL VISUALIZER ENGINE (INTERIOR ROOM & FASHION MANNEQUIN)
  // ==========================================================================
  function cleanup3DScene() {
    if (current3DAnimId) {
      cancelAnimationFrame(current3DAnimId);
      current3DAnimId = null;
    }
    if (current3DControls) {
      try { current3DControls.dispose(); } catch (e) {}
      current3DControls = null;
    }
    if (current3DScene) {
      if (current3DScene._ro) {
        try { current3DScene._ro.disconnect(); } catch (e) {}
      }
      current3DScene.traverse((obj) => {
        if (obj.geometry) {
          try { obj.geometry.dispose(); } catch (e) {}
        }
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => { try { m.dispose(); } catch (e) {} });
          } else {
            try { obj.material.dispose(); } catch (e) {}
          }
        }
      });
      current3DScene = null;
    }
    if (current3DRenderer) {
      if (current3DRenderer.domElement && current3DRenderer.domElement.parentNode) {
        current3DRenderer.domElement.parentNode.removeChild(current3DRenderer.domElement);
      }
      try { current3DRenderer.dispose(); } catch (e) {}
      current3DRenderer = null;
    }
    current3DCamera = null;
  }

  // --- PROCEDURAL ARCHITECTURAL CANVAS TEXTURES ---
  let cachedWoodTexture = null;
  let cachedPlasterTexture = null;
  let cachedFabricTexture = null;
  let cachedShadowTexture = null;
  let cachedPedestalTexture = null;

  function getWoodPlankTexture() {
    if (cachedWoodTexture) return cachedWoodTexture;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Japanese White Oak / Hinoki base
    ctx.fillStyle = '#c5b6a3';
    ctx.fillRect(0, 0, 1024, 1024);

    const planks = 8;
    const ph = 1024 / planks;
    const shades = ['#c8baa8', '#c0b19d', '#baa993', '#c6b8a5', '#beb09b', '#c3b4a0', '#b8a791', '#c7b9a6'];

    for (let i = 0; i < planks; i++) {
      const y = i * ph;
      ctx.fillStyle = shades[i % shades.length];
      ctx.fillRect(0, y, 1024, ph);

      // Natural wood grain filaments
      ctx.fillStyle = 'rgba(60, 45, 30, 0.035)';
      for (let g = 0; g < 35; g++) {
        const gy = y + Math.random() * ph;
        ctx.fillRect(0, gy, 1024, 0.75 + Math.random() * 1.5);
      }

      // Plank bevel seam: dark groove + top highlight
      ctx.fillStyle = 'rgba(35, 25, 18, 0.5)';
      ctx.fillRect(0, y, 1024, 2.5);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.fillRect(0, y + 2.5, 1024, 1);
    }

    // Staggered vertical plank ends
    ctx.fillStyle = 'rgba(35, 25, 18, 0.5)';
    const staggers = [320, 780, 210, 640, 480, 890, 160, 570];
    for (let i = 0; i < planks; i++) {
      ctx.fillRect(staggers[i], i * ph, 2, ph);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    cachedWoodTexture = tex;
    return tex;
  }

  function getPlasterTexture() {
    if (cachedPlasterTexture) return cachedPlasterTexture;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);

    const imgData = ctx.getImageData(0, 0, 512, 512);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const noise = (Math.random() - 0.5) * 40;
      const v = Math.min(255, Math.max(0, 128 + noise));
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
    }
    ctx.putImageData(imgData, 0, 0);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    cachedPlasterTexture = tex;
    return tex;
  }

  function getFabricTexture() {
    if (cachedFabricTexture) return cachedFabricTexture;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let x = 0; x < 256; x += 4) {
      ctx.fillRect(x, 0, 2, 256);
    }
    ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
    for (let y = 0; y < 256; y += 4) {
      ctx.fillRect(0, y, 256, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 16);
    cachedFabricTexture = tex;
    return tex;
  }

  function getContactShadowTexture() {
    if (cachedShadowTexture) return cachedShadowTexture;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const grad = ctx.createRadialGradient(256, 256, 0, 256, 256, 250);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.3, 'rgba(0, 0, 0, 0.45)');
    grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(canvas);
    cachedShadowTexture = tex;
    return tex;
  }

  function getPedestalMarbleTexture() {
    if (cachedPedestalTexture) return cachedPedestalTexture;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#161619';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle stone flecks & micro-grain (cool slate / basalt mineral specs)
    for (let i = 0; i < 350; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 0.5 + Math.random() * 1.5;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 255, 255, 0.05)' : 'rgba(180, 185, 195, 0.04)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle organic marble veining
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1.5;
    for (let v = 0; v < 3; v++) {
      ctx.beginPath();
      let sx = Math.random() * 512;
      let sy = Math.random() * 512;
      ctx.moveTo(sx, sy);
      for (let s = 0; s < 5; s++) {
        sx += (Math.random() - 0.5) * 120;
        sy += (Math.random() - 0.5) * 120;
        ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    cachedPedestalTexture = tex;
    return tex;
  }

  function init3DScene(container, combo, mode) {
    if (!container) return;
    if (typeof THREE === 'undefined') {
      container.innerHTML = `
        <div class="flex flex-col items-center justify-center h-full p-8 text-center text-[var(--wada-text-muted)]">
          <p class="font-mono-code text-xs">Three.js WebGL Engine Initializing...</p>
        </div>
      `;
      return;
    }

    cleanup3DScene();
    current3DMode = mode;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    current3DScene = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    current3DCamera = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    current3DRenderer = renderer;

    let controls = null;
    if (typeof THREE.OrbitControls === 'function') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.autoRotate = current3DAutoRotate;
      controls.autoRotateSpeed = 1.0;
      controls.maxPolarAngle = Math.PI / 2 - 0.02;
      controls.minDistance = 1.8;
      controls.maxDistance = 16.0;
      controls.touches = {
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
      };
      current3DControls = controls;
    }

    const colors = combo.colors;
    const n = colors.length;
    const c0 = colors[(0 + slotOffset) % n];
    const c1 = colors[(1 + slotOffset) % n] || c0;
    const c2 = colors[(2 + slotOffset) % n] || c1;
    const c3 = colors[(3 + slotOffset) % n] || c0;

    if (mode === 'interior') {
      buildInterior3DScene(scene, camera, controls, c0, c1, c2, c3);
    } else {
      buildFashion3DScene(scene, camera, controls, c0, c1, c2, c3);
      attachFashionDropZone(container);
    }

    // Direct Raycaster Click Interaction on 3D Space (Click to inspect & copy color)
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let ptrDownTime = 0;
    let ptrDownPos = { x: 0, y: 0 };

    renderer.domElement.style.cursor = 'grab';

    renderer.domElement.addEventListener('pointerdown', (e) => {
      ptrDownTime = Date.now();
      ptrDownPos = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    });

    renderer.domElement.addEventListener('pointerup', (e) => {
      renderer.domElement.style.cursor = 'grab';
      const dist = Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y);
      if (dist > 18 || Date.now() - ptrDownTime > 650) return;

      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(scene.children, true);

      for (let i = 0; i < hits.length; i++) {
        let obj = hits[i].object;
        let roleData = null;
        let curr = obj;
        while (curr) {
          if (curr.userData && curr.userData.colorRole) {
            roleData = curr.userData;
            break;
          }
          curr = curr.parent;
        }

        if (roleData) {
          const { colorRole, colorName, hexCode, percent } = roleData;
          copyText(hexCode, `${colorRole}: ${colorName} (${hexCode}) • ${percent}`);
          playSound('pop');
          break;
        } else if (obj && obj.material && obj.material.color) {
          const hex = '#' + obj.material.color.getHexString();
          copyText(hex, `3D Surface: ${hex}`);
          playSound('pop');
          break;
        }
      }
    });

    function renderLoop() {
      current3DAnimId = requestAnimationFrame(renderLoop);
      if (current3DControls) current3DControls.update();
      renderer.render(scene, camera);
    }
    renderLoop();

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => {
        if (!container || !current3DRenderer || !current3DCamera) return;
        const nw = container.clientWidth;
        const nh = container.clientHeight;
        if (nw > 0 && nh > 0) {
          current3DCamera.aspect = nw / nh;
          current3DCamera.updateProjectionMatrix();
          current3DRenderer.setSize(nw, nh);
        }
      });
      ro.observe(container);
      scene._ro = ro;
    }
  }

  function buildInterior3DScene(scene, camera, controls, c0, c1, c2, c3) {
    scene.background = new THREE.Color(0x131316);

    const lightKey = roomLighting || 'warm';
    let skyCol = 0xfff3e2, gndCol = 0x3d332a, ambInt = 0.65;
    let sunCol = 0xffe9cc, sunInt = 1.0;
    let lampCol = 0xffdfa0, lampInt = 2.4;

    if (lightKey === 'daylight') {
      skyCol = 0xf2f7ff; gndCol = 0x30353c; ambInt = 0.85;
      sunCol = 0xffffff; sunInt = 1.15;
      lampCol = 0xffffff; lampInt = 1.3;
    } else if (lightKey === 'golden') {
      skyCol = 0xffe2c4; gndCol = 0x402b1c; ambInt = 0.65;
      sunCol = 0xffaa5e; sunInt = 1.45;
      lampCol = 0xffc278; lampInt = 2.8;
    } else if (lightKey === 'sumi') {
      skyCol = 0x222634; gndCol = 0x14161f; ambInt = 0.35;
      sunCol = 0x3e4a60; sunInt = 0.28;
      lampCol = 0xff9933; lampInt = 3.6;
    }

    const hemiLight = new THREE.HemisphereLight(skyCol, gndCol, ambInt);
    scene.add(hemiLight);

    const sun = new THREE.DirectionalLight(sunCol, sunInt);
    sun.position.set(7, 9, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 28;
    sun.shadow.camera.left = -8;
    sun.shadow.camera.right = 8;
    sun.shadow.camera.top = 8;
    sun.shadow.camera.bottom = -8;
    sun.shadow.bias = -0.0008;
    scene.add(sun);

    // Floor with procedural wood grain planks
    const woodTex = getWoodPlankTexture();
    const floorGeo = new THREE.PlaneGeometry(16, 16);
    const floorMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.52,
      metalness: 0.03
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    floor.userData = { colorRole: '🪵 Smoked White Oak Hardwood Floor', colorName: 'Natural Oak', hexCode: '#2b241c', percent: 'Plank' };
    scene.add(floor);

    // Ground Contact Shadows
    const shadowTex = getContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.6,
      depthWrite: false
    });

    const sofaShadow = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.8), shadowMat);
    sofaShadow.rotation.x = -Math.PI / 2;
    sofaShadow.position.set(0, 0.008, 0.05);
    scene.add(sofaShadow);

    const tableShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), shadowMat);
    tableShadow.rotation.x = -Math.PI / 2;
    tableShadow.position.set(0, 0.008, 1.45);
    scene.add(tableShadow);

    const chairShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.0), shadowMat);
    chairShadow.rotation.x = -Math.PI / 2;
    chairShadow.position.set(2.9, 0.008, 1.4);
    scene.add(chairShadow);

    // Woven Wool Area Rug
    const fabricTex = getFabricTexture();
    const rugGeo = new THREE.PlaneGeometry(6.6, 4.5);
    const rugMat = new THREE.MeshStandardMaterial({
      color: 0xeee9df,
      bumpMap: fabricTex,
      bumpScale: 0.015,
      roughness: 0.94
    });
    const rug = new THREE.Mesh(rugGeo, rugMat);
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.018, 0.6);
    rug.receiveShadow = true;
    rug.userData = { colorRole: '🧶 Woven Fluted Wool Rug', colorName: 'Warm Ecru', hexCode: '#eee9df', percent: 'Textile' };
    scene.add(rug);

    // 60% Wall Envelope with Limewash / Washi Paper Bump
    const plasterTex = getPlasterTexture();
    const wallMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c0.hex),
      bumpMap: plasterTex,
      bumpScale: 0.018,
      roughness: 0.88,
      metalness: 0.01
    });

    const wallData = { colorRole: '🏛️ 60% Wall Envelope', colorName: c0.name, hexCode: c0.hex, percent: '60%' };
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.2, 5.6, 0.2), wallMat);
    backWall.position.set(0, 2.8, -2.4);
    backWall.receiveShadow = true;
    backWall.userData = wallData;
    scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 5.6, 7.8), wallMat);
    leftWall.position.set(-5.6, 2.8, 1.4);
    leftWall.receiveShadow = true;
    leftWall.userData = wallData;
    scene.add(leftWall);

    // Architectural Skirting Trim (Baseboard)
    const baseboardMat = new THREE.MeshStandardMaterial({ color: 0x1e1d1b, roughness: 0.45 });
    const backTrim = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.16, 0.05), baseboardMat);
    backTrim.position.set(0, 0.08, -2.28);
    scene.add(backTrim);

    const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 7.8), baseboardMat);
    leftTrim.position.set(-5.48, 0.08, 1.4);
    scene.add(leftTrim);

    // Floor-to-Ceiling Architectural Corner Window Frame on Left Wall
    const windowFrameMat = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.4 });
    const winGroup = new THREE.Group();
    winGroup.position.set(-5.45, 2.7, 1.5);

    const winBorder = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.4, 3.8), windowFrameMat);
    winGroup.add(winBorder);
    const winVert = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.36, 0.08), windowFrameMat);
    winGroup.add(winVert);
    const winHoriz = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 3.76), windowFrameMat);
    winGroup.add(winHoriz);

    // Glass pane with soft reflection
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x9cb5c5,
      roughness: 0.08,
      metalness: 0.8,
      transparent: true,
      opacity: 0.28
    });
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.02, 4.3, 3.7), glassMat);
    winGroup.add(glass);
    scene.add(winGroup);

    // Serene Outside Mist Backdrop Plane
    const backdropGeo = new THREE.PlaneGeometry(8, 6);
    const backdropMat = new THREE.MeshBasicMaterial({ color: 0xc8d5db });
    const backdrop = new THREE.Mesh(backdropGeo, backdropMat);
    backdrop.rotation.y = Math.PI / 2;
    backdrop.position.set(-6.2, 2.7, 1.5);
    scene.add(backdrop);

    // Framed Museum Art Triptych
    const artFrameMat = new THREE.MeshStandardMaterial({ color: 0x1c1a17, roughness: 0.4 });
    const artFrame = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.0, 0.08), artFrameMat);
    artFrame.position.set(0, 3.3, -2.26);
    scene.add(artFrame);

    const matting = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.8, 0.04), new THREE.MeshBasicMaterial({ color: 0xf8f7f4 }));
    matting.position.set(0, 3.3, -2.22);
    scene.add(matting);

    const artGroup = new THREE.Group();
    artGroup.position.set(0, 3.3, -2.18);
    const pW = 0.75, pH = 1.4;
    const art1 = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), new THREE.MeshBasicMaterial({ color: new THREE.Color(c0.hex) }));
    art1.position.set(-0.85, 0, 0);
    art1.userData = { colorRole: '🎨 Gallery Art Triptych (Tone 1)', colorName: c0.name, hexCode: c0.hex, percent: '60%' };
    artGroup.add(art1);

    const art2 = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), new THREE.MeshBasicMaterial({ color: new THREE.Color(c1.hex) }));
    art2.position.set(0, 0, 0);
    art2.userData = { colorRole: '🎨 Gallery Art Triptych (Tone 2)', colorName: c1.name, hexCode: c1.hex, percent: '30%' };
    artGroup.add(art2);

    const art3 = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), new THREE.MeshBasicMaterial({ color: new THREE.Color(c2.hex) }));
    art3.position.set(0.85, 0, 0);
    art3.userData = { colorRole: '🎨 Gallery Art Triptych (Tone 3)', colorName: c2.name, hexCode: c2.hex, percent: '10%' };
    artGroup.add(art3);
    scene.add(artGroup);

    // 30% Japandi Modular Low-Profile Sofa
    const sofaGroup = new THREE.Group();
    const sofaMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c1.hex),
      bumpMap: fabricTex,
      bumpScale: 0.015,
      roughness: 0.72
    });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x241d18, roughness: 0.55 });

    const sofaData = { colorRole: '🛋️ 30% Japandi Modular Sofa', colorName: c1.name, hexCode: c1.hex, percent: '30%' };
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.22, 1.95), woodMat);
    sofaBase.position.set(0, 0.16, 0);
    sofaBase.castShadow = true;
    sofaBase.receiveShadow = true;
    sofaBase.userData = sofaData;
    sofaGroup.add(sofaBase);

    for (let i = -1; i <= 1; i++) {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.36, 1.76), sofaMat);
      seat.position.set(i * 1.42, 0.44, 0.06);
      seat.castShadow = true;
      seat.receiveShadow = true;
      seat.userData = sofaData;
      sofaGroup.add(seat);
    }

    const backrest = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.88, 0.44), sofaMat);
    backrest.position.set(0, 0.94, -0.68);
    backrest.castShadow = true;
    backrest.receiveShadow = true;
    backrest.userData = sofaData;
    sofaGroup.add(backrest);

    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.64, 1.95), sofaMat);
    armL.position.set(-2.24, 0.58, 0);
    armL.castShadow = true;
    armL.receiveShadow = true;
    armL.userData = sofaData;
    sofaGroup.add(armL);

    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.64, 1.95), sofaMat);
    armR.position.set(2.24, 0.58, 0);
    armR.castShadow = true;
    armR.receiveShadow = true;
    armR.userData = sofaData;
    sofaGroup.add(armR);

    [[-2.05, -0.85], [2.05, -0.85], [-2.05, 0.85], [2.05, 0.85]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.03, 0.12, 16), woodMat);
      leg.position.set(x, 0.06, z);
      leg.castShadow = true;
      sofaGroup.add(leg);
    });

    // 10% Accent Throw Pillows
    const pillowMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c2.hex),
      bumpMap: fabricTex,
      bumpScale: 0.016,
      roughness: 0.64
    });
    const pillowData = { colorRole: '✨ 10% Accent Throw Pillow', colorName: c2.name, hexCode: c2.hex, percent: '10%' };
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.24), pillowMat);
    p1.position.set(-1.48, 0.76, -0.32);
    p1.rotation.y = 0.28;
    p1.rotation.z = 0.05;
    p1.castShadow = true;
    p1.userData = pillowData;
    sofaGroup.add(p1);

    const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.24), pillowMat);
    p2.position.set(1.48, 0.76, -0.32);
    p2.rotation.y = -0.32;
    p2.rotation.z = -0.05;
    p2.castShadow = true;
    p2.userData = pillowData;
    sofaGroup.add(p2);

    scene.add(sofaGroup);

    // 10% Sculptural Accent Lounge Armchair
    const chairGroup = new THREE.Group();
    chairGroup.position.set(2.9, 0, 1.4);
    chairGroup.rotation.y = -0.65;

    const chairMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c2.hex),
      bumpMap: fabricTex,
      bumpScale: 0.015,
      roughness: 0.68
    });
    const chairData = { colorRole: '🪑 10% Accent Lounge Chair', colorName: c2.name, hexCode: c2.hex, percent: '10%' };
    const seatCh = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.32, 1.36), chairMat);
    seatCh.position.set(0, 0.38, 0);
    seatCh.castShadow = true;
    seatCh.receiveShadow = true;
    seatCh.userData = chairData;
    chairGroup.add(seatCh);

    const backCh = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.98, 0.26), chairMat);
    backCh.position.set(0, 0.94, -0.54);
    backCh.castShadow = true;
    backCh.userData = chairData;
    chairGroup.add(backCh);

    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.35, metalness: 0.85 });
    [[-0.56, -0.52], [0.56, -0.52], [-0.56, 0.52], [0.56, 0.52]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.024, 0.3, 16), woodMat);
      leg.position.set(x, 0.15, z);
      leg.castShadow = true;
      chairGroup.add(leg);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.024, 0.06, 16), brassMat);
      cap.position.set(x, 0.03, z);
      chairGroup.add(cap);
    });
    scene.add(chairGroup);

    // Honed Dark Stone Coffee Table with Ikebana Vase
    const tableGroup = new THREE.Group();
    tableGroup.position.set(0, 0, 1.45);

    const tableData = { colorRole: '☕ Honed Dark Stone Table', colorName: 'Smoked Obsidian', hexCode: '#1f2024', percent: 'Stone' };
    const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x1f2024, roughness: 0.4, metalness: 0.1 });
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.07, 40), darkStoneMat);
    tableTop.position.set(0, 0.44, 0);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    tableTop.userData = tableData;
    tableGroup.add(tableTop);

    const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 0.4, 32), darkStoneMat);
    tableBase.position.set(0, 0.2, 0);
    tableBase.castShadow = true;
    tableBase.userData = tableData;
    tableGroup.add(tableBase);

    const vaseMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(c0.hex), roughness: 0.45, metalness: 0.1 });
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.36, 24), vaseMat);
    vase.position.set(0.24, 0.65, -0.1);
    vase.castShadow = true;
    vase.userData = { colorRole: '🏺 Ceramic Ikebana Vase', colorName: c0.name, hexCode: c0.hex, percent: '60%' };
    tableGroup.add(vase);

    const stemMat = new THREE.MeshStandardMaterial({ color: 0x2b3824, roughness: 0.7 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 12), stemMat);
    stem.position.set(0.24, 0.95, -0.1);
    stem.rotation.z = 0.2;
    stem.castShadow = true;
    tableGroup.add(stem);

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x3d5432, roughness: 0.6 });
    const leaf1 = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), leafMat);
    leaf1.scale.set(1.4, 0.5, 0.8);
    leaf1.position.set(0.32, 1.12, -0.1);
    tableGroup.add(leaf1);

    const bookMat = new THREE.MeshStandardMaterial({ color: 0xf5f3ee, roughness: 0.8 });
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.02, 0.48), bookMat);
    book.position.set(-0.28, 0.48, 0.05);
    book.rotation.y = 0.35;
    book.castShadow = true;
    tableGroup.add(book);

    scene.add(tableGroup);

    // Designer Curved Arc Floor Lamp
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-3.4, 0, -0.85);

    const lampBaseMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.35 });
    const lampData = { colorRole: '💡 Designer Brass Arc Lamp', colorName: 'Unlacquered Brass', hexCode: '#d4af37', percent: 'Brass' };
    const baseLamp = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.08, 32), lampBaseMat);
    baseLamp.position.set(0, 0.04, 0);
    baseLamp.castShadow = true;
    baseLamp.userData = lampData;
    lampGroup.add(baseLamp);

    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 3.2, 16), brassMat);
    lampStem.position.set(0, 1.6, 0);
    lampStem.castShadow = true;
    lampStem.userData = lampData;
    lampGroup.add(lampStem);

    const lampCurve = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.6, 16), brassMat);
    lampCurve.position.set(0.65, 3.25, 0.28);
    lampCurve.rotation.z = -Math.PI / 4;
    lampCurve.rotation.y = Math.PI / 8;
    lampCurve.castShadow = true;
    lampCurve.userData = lampData;
    lampGroup.add(lampCurve);

    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.48, 0.38, 32), brassMat);
    shade.position.set(1.4, 3.1, 0.58);
    shade.castShadow = true;
    shade.userData = lampData;
    lampGroup.add(shade);

    const lampLight = new THREE.PointLight(lampCol, lampInt, 11, 1.5);
    lampLight.position.set(-2.0, 2.95, -0.27);
    lampLight.castShadow = true;
    lampLight.shadow.bias = -0.001;
    scene.add(lampLight);
    scene.add(lampGroup);

    camera.position.set(4.6, 3.8, 6.8);
    if (controls) {
      controls.target.set(0, 1.2, 0.4);
      controls.update();
    }
  }

  function buildFashion3DScene(scene, camera, controls, c0, c1, c2, c3) {
    scene.background = new THREE.Color(0x131316);

    // Warm, museum-grade gallery illumination
    const ambLight = new THREE.AmbientLight(0xf5f3ee, 0.48);
    scene.add(ambLight);

    // Studio 3-Point Showroom Lighting
    const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.35);
    keyLight.position.set(3.6, 5.8, 4.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd8e4f2, 0.65);
    fillLight.position.set(-4.0, 3.6, 3.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffeed6, 1.25);
    rimLight.position.set(0, 4.8, -4.6);
    scene.add(rimLight);

    // Subtle soft ground uplight
    const floorGlow = new THREE.PointLight(0xfff5ea, 0.45, 8, 2);
    floorGlow.position.set(0, 0.3, 1.8);
    scene.add(floorGlow);

    // Textures & Procedural Shaders
    const pedestalTex = getPedestalMarbleTexture();
    const shadowTex = getContactShadowTexture();
    const fabricTex = getFabricTexture();

    // High-End Luxury Showroom Materials
    const darkBronzeMat = new THREE.MeshStandardMaterial({
      color: 0x2e2c28,
      roughness: 0.36,
      metalness: 0.82
    });

    const daisMat = new THREE.MeshStandardMaterial({
      color: 0x18181c,
      map: pedestalTex,
      roughness: 0.52,
      metalness: 0.12
    });

    const daisTopMat = new THREE.MeshStandardMaterial({
      color: 0x141416,
      roughness: 0.65,
      metalness: 0.08
    });

    // Realistic Anatomical Human Model Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xdec6b0, // Warm natural porcelain skin tone
      roughness: 0.60,
      metalness: 0.02
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x1b1918, // Deep espresso charcoal hair
      roughness: 0.82,
      metalness: 0.06
    });

    // 70% Outerwear Structured Fabric
    const coatMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c0.hex),
      bumpMap: fabricTex,
      bumpScale: 0.016,
      roughness: 0.72
    });

    // 20% Inner Layer Fine Knitwear Fabric
    const innerMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c1.hex),
      bumpMap: fabricTex,
      bumpScale: 0.014,
      roughness: 0.68
    });

    // 10% Tailored Trousers Fabric
    const pantMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c2.hex),
      bumpMap: fabricTex,
      bumpScale: 0.015,
      roughness: 0.65
    });

    // Burnished Leather Derby / Oxford Footwear
    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0x151518,
      roughness: 0.22,
      metalness: 0.20
    });

    const hornButtonMat = new THREE.MeshStandardMaterial({
      color: 0x1a1918,
      roughness: 0.28,
      metalness: 0.15
    });

    // =========================================================================
    // LUXURY RUNWAY DAIS & GROUNDING
    // =========================================================================
    // Soft radial ground shadow
    const groundShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 4.8),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.72, depthWrite: false })
    );
    groundShadow.rotation.x = -Math.PI / 2;
    groundShadow.position.set(0, 0.003, 0);
    scene.add(groundShadow);

    // Honed charcoal basalt / slate dais platform
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.95, 0.12, 64), daisMat);
    pod.position.set(0, 0.06, 0);
    pod.receiveShadow = true;
    scene.add(pod);

    // Refined antique dark bronze chamfer edge ring (subtle, non-glare)
    const rimRing = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.018, 16, 64), darkBronzeMat);
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.set(0, 0.12, 0);
    scene.add(rimRing);

    // Matte dark stone inset floor plate
    const podTop = new THREE.Mesh(new THREE.CylinderGeometry(1.80, 1.80, 0.005, 64), daisTopMat);
    podTop.position.set(0, 0.122, 0);
    podTop.receiveShadow = true;
    scene.add(podTop);

    // Contact shadow grounding the feet and stand
    const topShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 1.6),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.55, depthWrite: false })
    );
    topShadow.rotation.x = -Math.PI / 2;
    topShadow.position.set(0, 0.125, 0);
    scene.add(topShadow);

    // =========================================================================
    // REALISTIC ANATOMICAL HUMAN MODEL (RUNWAY FIGURE)
    // =========================================================================
    const mannequin = new THREE.Group();

    // Role specifications
    const skinData = { colorRole: '👤 Natural Human Runway Model', colorName: 'Warm Ochre Skin Tone', hexCode: '#d9a982', percent: 'Anatomy' };
    const hairData = { colorRole: '💇 Styled Modern Coiffure', colorName: 'Deep Espresso', hexCode: '#1c1714', percent: 'Hair' };
    const coatData = { colorRole: '🧥 70% Outerwear (Tailored Silhouette)', colorName: c0.name, hexCode: c0.hex, percent: '70%' };
    const knitData = { colorRole: '👕 20% Inner Layer (Merino Knitwear)', colorName: c1.name, hexCode: c1.hex, percent: '20%' };
    const daisData = { colorRole: '🏛️ Architectural Showroom Podium', colorName: 'Smoked Terrazzo', hexCode: '#202024', percent: 'Dais' };

    pod.userData = daisData;
    podTop.userData = daisData;

    if (!customFashionModel && userPreferredModel !== 'procedural') {
      checkAndLoadDefaultFashionModel();
    }

    // Check if user has loaded a realistic 3D human model (.glb / .gltf)
    if (customFashionModel) {
      const model = cloneSkinnedModel(customFashionModel);
      scene.add(model);

      const box = getModelBoundingBox(model);
      const size = new THREE.Vector3();
      box.getSize(size);
      const center = new THREE.Vector3();
      box.getCenter(center);

      // Target human runway figure height (~3.2 units)
      const targetHeight = 3.2;
      const scale = targetHeight / (size.y || 1);
      model.scale.set(scale, scale, scale);

      // Place firmly on dais top at y = 0.125
      const scaledMinY = box.min.y * scale;
      model.position.x = -center.x * scale;
      model.position.z = -center.z * scale;
      model.position.y = 0.125 - scaledMinY;

      model.updateMatrixWorld(true);

      let garmentIndex = 0;
      model.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          const name = (child.name || '').toLowerCase();
          const matName = (child.material && child.material.name ? child.material.name : '').toLowerCase();
          const combined = name + ' ' + matName;

          // Check if it is human anatomy (face, hair, eyes, skin, teeth) - preserve realistic textures & shaders
          const isHumanAnatomy = /skin|face|head|eye|cornea|mouth|teeth|tongue|lip|body|hand|arm|hair/i.test(combined);

          if (isHumanAnatomy) {
            child.userData = skinData;
            return;
          }

          // Garment & accessories color mapping:
          if (/top|shirt|jacket|outer|coat|hoodie|sweater/i.test(combined)) {
            // 70% Outerwear / Top
            const m = child.material ? child.material.clone() : new THREE.MeshStandardMaterial();
            m.color = new THREE.Color(c0.hex);
            m.roughness = 0.7;
            child.material = m;
            child.userData = coatData;
          } else if (/bottom|pant|trouser|jean|skirt|leg/i.test(combined)) {
            // 20% Trousers / Bottom
            const m = child.material ? child.material.clone() : new THREE.MeshStandardMaterial();
            m.color = new THREE.Color(c1.hex);
            m.roughness = 0.75;
            child.material = m;
            child.userData = { colorRole: '👖 20% Tailored Trousers', colorName: c1.name, hexCode: c1.hex, percent: '20%' };
          } else if (/foot|shoe|boot|sneaker|sole|heel/i.test(combined)) {
            // 10% Footwear / Sneakers
            const m = child.material ? child.material.clone() : new THREE.MeshStandardMaterial();
            m.color = new THREE.Color(c2.hex);
            m.roughness = 0.5;
            child.material = m;
            child.userData = { colorRole: '👟 10% Footwear & Accents', colorName: c2.name, hexCode: c2.hex, percent: '10%' };
          } else if (/glasses/i.test(combined)) {
            const m = child.material ? child.material.clone() : new THREE.MeshStandardMaterial();
            m.color = new THREE.Color(c2.hex);
            m.metalness = 0.8;
            m.roughness = 0.2;
            child.material = m;
            child.userData = { colorRole: '👓 Accessories', colorName: c2.name, hexCode: c2.hex, percent: 'Accent' };
          } else if (name.includes('joint')) {
            const m = child.material ? child.material.clone() : new THREE.MeshStandardMaterial();
            m.color = new THREE.Color(c1.hex);
            m.roughness = 0.35;
            m.metalness = 0.2;
            child.material = m;
            child.userData = { colorRole: '👕 20% Detailing & Accents', colorName: c1.name, hexCode: c1.hex, percent: '20%' };
          } else if (name.includes('surface')) {
            const m = child.material ? child.material.clone() : new THREE.MeshStandardMaterial();
            m.color = new THREE.Color(c0.hex);
            m.roughness = 0.65;
            child.material = m;
            child.userData = coatData;
          } else {
            let targetMat = coatMat;
            let targetData = coatData;
            if (garmentIndex % 3 === 0) {
              targetMat = coatMat;
              targetData = coatData;
            } else if (garmentIndex % 3 === 1) {
              targetMat = innerMat;
              targetData = { colorRole: '👕 20% Inner Layer', colorName: c1.name, hexCode: c1.hex, percent: '20%' };
            } else {
              targetMat = pantMat;
              targetData = { colorRole: '👖 10% Tailored Trousers', colorName: c2.name, hexCode: c2.hex, percent: '10%' };
            }
            garmentIndex++;

            if (child.material) {
              const m = child.material.clone();
              m.color = targetMat.color.clone();
              m.roughness = targetMat.roughness;
              child.material = m;
            } else {
              child.material = targetMat;
            }
            child.userData = targetData;
          }
        }
      });

      camera.position.set(1.2, 2.0, 4.6);
      if (controls) {
        controls.target.set(0, 1.7, 0);
        controls.update();
      }
      return;
    }

    // Sculpted Human Head Group
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 3.42, 0);
    headGroup.userData = skinData;

    // Anatomical Cranium / Head Form
    const headCranium = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 24), skinMat);
    headCranium.scale.set(0.92, 1.16, 1.02);
    headCranium.castShadow = true;
    headCranium.userData = skinData;
    headGroup.add(headCranium);

    // Tapered Jawline & Chin
    const jaw = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.09, 0.17, 24), skinMat);
    jaw.position.set(0, -0.12, 0.035);
    jaw.scale.set(0.88, 1.0, 0.90);
    jaw.castShadow = true;
    jaw.userData = skinData;
    headGroup.add(jaw);

    // Sculpted Nose (Bridge + Tip)
    const noseBridge = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.11, 0.055), skinMat);
    noseBridge.position.set(0, -0.01, 0.185);
    noseBridge.rotation.x = -0.15;
    noseBridge.userData = skinData;
    headGroup.add(noseBridge);

    const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.024, 16, 12), skinMat);
    noseTip.position.set(0, -0.055, 0.202);
    noseTip.userData = skinData;
    headGroup.add(noseTip);

    // Sculpted Lips & Philtrum
    const lips = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.024, 0.032), skinMat);
    lips.position.set(0, -0.115, 0.165);
    lips.userData = skinData;
    headGroup.add(lips);

    // Ears (Auricles)
    const earGeo = new THREE.BoxGeometry(0.035, 0.09, 0.05);
    const earL = new THREE.Mesh(earGeo, skinMat);
    earL.position.set(-0.18, -0.02, -0.02);
    earL.rotation.y = 0.2;
    earL.userData = skinData;
    headGroup.add(earL);

    const earR = new THREE.Mesh(earGeo, skinMat);
    earR.position.set(0.18, -0.02, -0.02);
    earR.rotation.y = -0.2;
    earR.userData = skinData;
    headGroup.add(earR);

    // Styled Modern Hair Silhouette
    const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.205, 32, 24), hairMat);
    hairCrown.position.set(0, 0.065, -0.025);
    hairCrown.scale.set(0.96, 1.10, 1.05);
    hairCrown.castShadow = true;
    hairCrown.userData = hairData;
    headGroup.add(hairCrown);

    const hairFringe = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.14), hairMat);
    hairFringe.position.set(0, 0.15, 0.12);
    hairFringe.rotation.x = -0.35;
    hairFringe.castShadow = true;
    hairFringe.userData = hairData;
    headGroup.add(hairFringe);

    mannequin.add(headGroup);

    // Sculpted Natural Human Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.118, 0.28, 32), skinMat);
    neck.position.set(0, 3.16, 0);
    neck.castShadow = true;
    neck.userData = skinData;
    mannequin.add(neck);

    // 20% Inner Layer: Fine-gauge merino rollneck / knitwear
    const knitCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.20, 32), innerMat);
    knitCollar.position.set(0, 3.10, 0);
    knitCollar.castShadow = true;
    knitCollar.userData = { colorRole: '👕 20% Inner Layer (Collar)', colorName: c1.name, hexCode: c1.hex, percent: '20%' };
    mannequin.add(knitCollar);

    // Contoured Inner Torso Form (Anatomical Upper Ribcage)
    const innerChest = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.44, 32), innerMat);
    innerChest.position.set(0, 2.76, 0);
    innerChest.scale.set(1.05, 1.0, 0.70);
    innerChest.castShadow = true;
    innerChest.receiveShadow = true;
    innerChest.userData = { colorRole: '👕 20% Inner Layer (Knitwear/Shirt)', colorName: c1.name, hexCode: c1.hex, percent: '20%' };
    mannequin.add(innerChest);

    // Contoured Waist
    const innerWaist = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.36, 0.40, 32), innerMat);
    innerWaist.position.set(0, 2.38, 0);
    innerWaist.scale.set(1.0, 1.0, 0.68);
    innerWaist.castShadow = true;
    innerWaist.receiveShadow = true;
    innerWaist.userData = { colorRole: '👕 20% Inner Layer (Waist)', colorName: c1.name, hexCode: c1.hex, percent: '20%' };
    mannequin.add(innerWaist);

    // Lower Pelvis Yoke
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.33, 0.38, 32), innerMat);
    pelvis.position.set(0, 2.02, 0);
    pelvis.scale.set(1.02, 1.0, 0.72);
    pelvis.castShadow = true;
    pelvis.receiveShadow = true;
    pelvis.userData = { colorRole: '👕 20% Inner Layer (Pelvis)', colorName: c1.name, hexCode: c1.hex, percent: '20%' };
    mannequin.add(pelvis);

    // Helper: Sculpted Human Hand with Metacarpals, Relaxed Fingers, & Thumb
    function createHand(isLeft) {
      const handGroup = new THREE.Group();
      handGroup.userData = skinData;
      const sign = isLeft ? -1 : 1;

      // Wrist
      const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.052, 0.065, 16), skinMat);
      wrist.position.set(0, 0, 0);
      wrist.userData = skinData;
      handGroup.add(wrist);

      // Metacarpal Palm
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.125, 0.038), skinMat);
      palm.position.set(0, -0.075, 0);
      palm.castShadow = true;
      palm.userData = skinData;
      handGroup.add(palm);

      // Naturally Curved Relaxed Fingers
      const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.105, 0.032), skinMat);
      fingers.position.set(0, -0.175, 0.006);
      fingers.rotation.x = 0.16;
      fingers.castShadow = true;
      fingers.userData = skinData;
      handGroup.add(fingers);

      // Thumb
      const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.017, 0.072, 12), skinMat);
      thumb.position.set(sign * 0.045, -0.065, 0.018);
      thumb.rotation.set(0.22, 0, sign * -0.42);
      thumb.castShadow = true;
      thumb.userData = skinData;
      handGroup.add(thumb);

      return handGroup;
    }

    // =========================================================================
    // 10% TAILORED TROUSERS & FOOTWEAR
    // =========================================================================
    const pantData = { colorRole: '👖 10% Tailored Trousers', colorName: c2.name, hexCode: c2.hex, percent: '10%' };

    // Pelvis base
    const pantYoke = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.30, 0.28, 28), pantMat);
    pantYoke.position.set(0, 1.82, 0);
    pantYoke.castShadow = true;
    pantYoke.userData = pantData;
    mannequin.add(pantYoke);

    // Anatomically contoured trousers (Thighs + Calves with sartorial taper)
    // Left leg
    const thighL = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.135, 0.76, 24), pantMat);
    thighL.position.set(-0.19, 1.40, 0);
    thighL.castShadow = true;
    thighL.receiveShadow = true;
    thighL.userData = pantData;
    mannequin.add(thighL);

    const calfL = new THREE.Mesh(new THREE.CylinderGeometry(0.134, 0.116, 0.76, 24), pantMat);
    calfL.position.set(-0.19, 0.64, 0);
    calfL.castShadow = true;
    calfL.receiveShadow = true;
    calfL.userData = pantData;
    mannequin.add(calfL);

    const cuffL = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.04, 24), pantMat);
    cuffL.position.set(-0.19, 0.28, 0);
    cuffL.userData = pantData;
    mannequin.add(cuffL);

    // Right leg
    const thighR = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.135, 0.76, 24), pantMat);
    thighR.position.set(0.19, 1.40, 0);
    thighR.castShadow = true;
    thighR.receiveShadow = true;
    thighR.userData = pantData;
    mannequin.add(thighR);

    const calfR = new THREE.Mesh(new THREE.CylinderGeometry(0.134, 0.116, 0.76, 24), pantMat);
    calfR.position.set(0.19, 0.64, 0);
    calfR.castShadow = true;
    calfR.receiveShadow = true;
    calfR.userData = pantData;
    mannequin.add(calfR);

    const cuffR = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.04, 24), pantMat);
    cuffR.position.set(0.19, 0.28, 0);
    cuffR.userData = pantData;
    mannequin.add(cuffR);

    // Sculpted Calfskin Leather Derby Dress Shoes
    function createShoe(xPos) {
      const shoeGroup = new THREE.Group();
      shoeGroup.position.set(xPos, 0, 0);
      const shoeData = { colorRole: '👞 Footwear (Derby)', colorName: 'Burnished Derby Calfskin', hexCode: '#151518', percent: 'Accessories' };

      // Almond toe cap
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 16), shoeMat);
      toe.scale.set(1.0, 0.65, 1.45);
      toe.position.set(0, 0.185, 0.16);
      toe.castShadow = true;
      toe.userData = shoeData;
      shoeGroup.add(toe);

      // Vamp & quarter
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.30), shoeMat);
      body.position.set(0, 0.19, 0.04);
      body.castShadow = true;
      body.userData = shoeData;
      shoeGroup.add(body);

      // Raised leather heel block
      const heel = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.042, 0.12), shoeMat);
      heel.position.set(0, 0.142, -0.06);
      heel.castShadow = true;
      shoeGroup.add(heel);

      // Welt edge sole
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.02, 0.42), shoeMat);
      sole.position.set(0, 0.132, 0.06);
      sole.receiveShadow = true;
      shoeGroup.add(sole);

      // Soft contact shadow under shoe
      const shoeShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.34, 0.52),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.62, depthWrite: false })
      );
      shoeShadow.rotation.x = -Math.PI / 2;
      shoeShadow.position.set(0, 0.126, 0.06);
      shoeGroup.add(shoeShadow);

      return shoeGroup;
    }
    mannequin.add(createShoe(-0.19));
    mannequin.add(createShoe(0.19));

    // =========================================================================
    // 70% DOMINANT ARCHITECTURAL OUTERWEAR SILHOUETTE
    // =========================================================================
    const sil = fashionSilhouette || 'smart';

    if (sil === 'smart') {
      // -----------------------------------------------------------------------
      // BESPOKE SINGLE-BREASTED TAILORED OVERCOAT (CLEAN COUTURE DRAPE)
      // -----------------------------------------------------------------------
      // Sculpted deltoid shoulder heads
      const deltoidL = new THREE.Mesh(new THREE.SphereGeometry(0.125, 24, 24), coatMat);
      deltoidL.position.set(-0.50, 2.90, 0);
      deltoidL.scale.set(1.0, 0.85, 0.95);
      deltoidL.castShadow = true;
      deltoidL.userData = coatData;
      mannequin.add(deltoidL);

      const deltoidR = new THREE.Mesh(new THREE.SphereGeometry(0.125, 24, 24), coatMat);
      deltoidR.position.set(0.50, 2.90, 0);
      deltoidR.scale.set(1.0, 0.85, 0.95);
      deltoidR.castShadow = true;
      deltoidR.userData = coatData;
      mannequin.add(deltoidR);

      // Natural sloped shoulder slope caps
      const shoulderL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.32, 20), coatMat);
      shoulderL.position.set(-0.28, 2.94, 0);
      shoulderL.rotation.z = -0.22;
      shoulderL.castShadow = true;
      shoulderL.userData = coatData;
      mannequin.add(shoulderL);

      const shoulderR = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.32, 20), coatMat);
      shoulderR.position.set(0.28, 2.94, 0);
      shoulderR.rotation.z = 0.22;
      shoulderR.castShadow = true;
      shoulderR.userData = coatData;
      mannequin.add(shoulderR);

      // Contoured tailored coat body wrapping around the torso with natural front reveal
      const coatBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.44, 0.58, 1.62, 32, 1, false, Math.PI * 0.32, Math.PI * 1.36),
        coatMat
      );
      coatBody.position.set(0, 1.95, -0.01);
      coatBody.castShadow = true;
      coatBody.receiveShadow = true;
      coatBody.userData = coatData;
      mannequin.add(coatBody);

      // Tailored collar stand wrapping around nape
      const collarStand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155, 0.165, 0.14, 24, 1, false, Math.PI * 0.7, Math.PI * 0.6),
        coatMat
      );
      collarStand.position.set(0, 3.12, 0);
      collarStand.castShadow = true;
      collarStand.userData = coatData;
      mannequin.add(collarStand);

      // Sculpted notched lapels with realistic V-neck roll & bevel
      const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.04), coatMat);
      lapelL.position.set(-0.20, 2.66, 0.21);
      lapelL.rotation.set(0.06, 0.18, -0.16);
      lapelL.castShadow = true;
      lapelL.userData = coatData;
      mannequin.add(lapelL);

      const lapelR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.04), coatMat);
      lapelR.position.set(0.20, 2.66, 0.21);
      lapelR.rotation.set(0.06, -0.18, 0.16);
      lapelR.castShadow = true;
      lapelR.userData = coatData;
      mannequin.add(lapelR);

      // Natural relaxed sleeves (anatomical 11° outward drop with 8° forward elbow flexion)
      // Left arm
      const upperSleeveL = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.122, 0.62, 20), coatMat);
      upperSleeveL.position.set(-0.54, 2.62, 0.02);
      upperSleeveL.rotation.set(0.06, 0, 0.16);
      upperSleeveL.castShadow = true;
      upperSleeveL.userData = coatData;
      mannequin.add(upperSleeveL);

      const forearmL = new THREE.Mesh(new THREE.CylinderGeometry(0.120, 0.108, 0.58, 20), coatMat);
      forearmL.position.set(-0.62, 2.06, 0.08);
      forearmL.rotation.set(0.14, 0, 0.08);
      forearmL.castShadow = true;
      forearmL.userData = coatData;
      mannequin.add(forearmL);

      const sleeveCuffL = new THREE.Mesh(new THREE.CylinderGeometry(0.116, 0.116, 0.04, 20), coatMat);
      sleeveCuffL.position.set(-0.65, 1.76, 0.12);
      sleeveCuffL.rotation.set(0.14, 0, 0.08);
      sleeveCuffL.userData = coatData;
      mannequin.add(sleeveCuffL);

      const knitCuffRevealL = new THREE.Mesh(new THREE.CylinderGeometry(0.106, 0.106, 0.03, 20), innerMat);
      knitCuffRevealL.position.set(-0.66, 1.73, 0.13);
      knitCuffRevealL.rotation.set(0.14, 0, 0.08);
      knitCuffRevealL.userData = knitData;
      mannequin.add(knitCuffRevealL);

      const handL = createHand(true);
      handL.position.set(-0.68, 1.68, 0.14);
      handL.rotation.set(0.14, 0, 0.08);
      mannequin.add(handL);

      // Right arm
      const upperSleeveR = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.122, 0.62, 20), coatMat);
      upperSleeveR.position.set(0.54, 2.62, 0.02);
      upperSleeveR.rotation.set(0.06, 0, -0.16);
      upperSleeveR.castShadow = true;
      upperSleeveR.userData = { colorRole: '🧥 70% Outerwear (Right Sleeve)', colorName: c0.name, hexCode: c0.hex, percent: '70%' };
      mannequin.add(upperSleeveR);

      const forearmR = new THREE.Mesh(new THREE.CylinderGeometry(0.120, 0.108, 0.58, 20), coatMat);
      forearmR.position.set(0.62, 2.06, 0.08);
      forearmR.rotation.set(0.14, 0, -0.08);
      forearmR.castShadow = true;
      forearmR.userData = { colorRole: '🧥 70% Outerwear (Right Forearm)', colorName: c0.name, hexCode: c0.hex, percent: '70%' };
      mannequin.add(forearmR);

      const sleeveCuffR = new THREE.Mesh(new THREE.CylinderGeometry(0.116, 0.116, 0.04, 20), coatMat);
      sleeveCuffR.position.set(0.65, 1.76, 0.12);
      sleeveCuffR.rotation.set(0.14, 0, -0.08);
      mannequin.add(sleeveCuffR);

      const knitCuffRevealR = new THREE.Mesh(new THREE.CylinderGeometry(0.106, 0.106, 0.03, 20), innerMat);
      knitCuffRevealR.position.set(0.66, 1.73, 0.13);
      knitCuffRevealR.rotation.set(0.14, 0, -0.08);
      mannequin.add(knitCuffRevealR);

      const handR = createHand(false);
      handR.position.set(0.68, 1.68, 0.14);
      handR.rotation.set(0.14, 0, -0.08);
      mannequin.add(handR);

      // Tailoring accents: breast welt pocket, flap pockets, horn buttons
      const weltPocket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.028, 0.03), coatMat);
      weltPocket.position.set(-0.19, 2.68, 0.22);
      weltPocket.rotation.set(0, 0.20, 0);
      mannequin.add(weltPocket);

      const flapPocketL = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.035, 0.035), coatMat);
      flapPocketL.position.set(-0.30, 2.08, 0.20);
      flapPocketL.rotation.set(0, 0.16, 0);
      mannequin.add(flapPocketL);

      const flapPocketR = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.035, 0.035), coatMat);
      flapPocketR.position.set(0.30, 2.08, 0.20);
      flapPocketR.rotation.set(0, -0.16, 0);
      mannequin.add(flapPocketR);

      [2.45, 2.25, 2.05].forEach((btnY) => {
        const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 16), hornButtonMat);
        btn.rotation.x = Math.PI / 2;
        btn.position.set(-0.02, btnY, 0.23);
        mannequin.add(btn);
      });

    } else if (sil === 'streetwear') {
      // -----------------------------------------------------------------------
      // BOXY WORKWEAR CHORE JACKET
      // -----------------------------------------------------------------------
      const jacketBody = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, 1.15, 28), coatMat);
      jacketBody.position.set(0, 2.48, 0);
      jacketBody.scale.set(1.04, 1.0, 0.72);
      jacketBody.castShadow = true;
      jacketBody.receiveShadow = true;
      jacketBody.userData = coatData;
      mannequin.add(jacketBody);

      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.10, 0.44), coatMat);
      collar.position.set(0, 3.02, 0.02);
      collar.rotation.x = -0.12;
      collar.castShadow = true;
      collar.userData = coatData;
      mannequin.add(collar);

      // Dual chest patch pockets with flaps
      const pocketL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.04), coatMat);
      pocketL.position.set(-0.24, 2.55, 0.29);
      pocketL.userData = coatData;
      mannequin.add(pocketL);

      const pocketR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.04), coatMat);
      pocketR.position.set(0.24, 2.55, 0.29);
      pocketR.userData = coatData;
      mannequin.add(pocketR);

      // Relaxed drop-shoulder sleeves
      const sleeveL = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.142, 1.14, 20), coatMat);
      sleeveL.position.set(-0.62, 2.35, 0);
      sleeveL.rotation.z = 0.15;
      sleeveL.castShadow = true;
      sleeveL.userData = { colorRole: '🧥 70% Outerwear (Workwear Sleeve)', colorName: c0.name, hexCode: c0.hex, percent: '70%' };
      mannequin.add(sleeveL);

      const handL_sw = createHand(true);
      handL_sw.position.set(-0.71, 1.74, 0.02);
      handL_sw.rotation.z = 0.15;
      mannequin.add(handL_sw);

      const sleeveR = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.142, 1.14, 20), coatMat);
      sleeveR.position.set(0.62, 2.35, 0);
      sleeveR.rotation.z = -0.15;
      sleeveR.castShadow = true;
      sleeveR.userData = { colorRole: '🧥 70% Outerwear (Workwear Sleeve)', colorName: c0.name, hexCode: c0.hex, percent: '70%' };
      mannequin.add(sleeveR);

      const handR_sw = createHand(false);
      handR_sw.position.set(0.71, 1.74, 0.02);
      handR_sw.rotation.z = -0.15;
      mannequin.add(handR_sw);

    } else {
      // -----------------------------------------------------------------------
      // MODERN JAPANESE HAORI / KIMONO DRAPE
      // -----------------------------------------------------------------------
      const robeBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.50, 0.70, 1.70, 32, 1, false, Math.PI * 0.40, Math.PI * 1.2),
        coatMat
      );
      robeBody.position.set(0, 1.86, 0);
      robeBody.castShadow = true;
      robeBody.receiveShadow = true;
      robeBody.userData = { colorRole: '🧥 70% Outerwear (Haori Kimono)', colorName: c0.name, hexCode: c0.hex, percent: '70%' };
      mannequin.add(robeBody);

      // Continuous front crossover collar band (eri)
      const eriBandL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.65, 0.05), coatMat);
      eriBandL.position.set(-0.21, 2.15, 0.22);
      eriBandL.rotation.z = 0.06;
      mannequin.add(eriBandL);

      const eriBandR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.65, 0.05), coatMat);
      eriBandR.position.set(0.21, 2.15, 0.22);
      eriBandR.rotation.z = -0.06;
      mannequin.add(eriBandR);

      // Authentic draped rectangular kimono sleeves (tamoto)
      const haoriSleeveL = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.95, 0.68), coatMat);
      haoriSleeveL.position.set(-0.66, 2.32, 0);
      haoriSleeveL.castShadow = true;
      haoriSleeveL.userData = { colorRole: '🧥 70% Outerwear (Kimono Sleeve)', colorName: c0.name, hexCode: c0.hex, percent: '70%' };
      mannequin.add(haoriSleeveL);

      const handL_h = createHand(true);
      handL_h.position.set(-0.66, 1.80, 0.06);
      mannequin.add(handL_h);

      const haoriSleeveR = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.95, 0.68), coatMat);
      haoriSleeveR.position.set(0.66, 2.32, 0);
      haoriSleeveR.castShadow = true;
      haoriSleeveR.userData = { colorRole: '🧥 70% Outerwear (Kimono Sleeve)', colorName: c0.name, hexCode: c0.hex, percent: '70%' };
      mannequin.add(haoriSleeveR);

      const handR_h = createHand(false);
      handR_h.position.set(0.66, 1.80, 0.06);
      mannequin.add(handR_h);
    }

    scene.add(mannequin);

    // Initial 3/4 Perspective Runway Camera Placement
    camera.position.set(1.2, 2.1, 4.8);
    if (controls) {
      controls.target.set(0, 1.85, 0);
      controls.update();
    }
  }

  function set3DCameraAngle(preset) {
    if (!current3DCamera || !current3DControls) return;
    if (current3DMode === 'interior') {
      if (preset === 'perspective') {
        current3DCamera.position.set(4.6, 3.8, 6.8);
        current3DControls.target.set(0, 1.2, 0.4);
      } else if (preset === 'front') {
        current3DCamera.position.set(0, 1.8, 7.2);
        current3DControls.target.set(0, 1.3, 0);
      } else if (preset === 'top') {
        current3DCamera.position.set(0, 9.2, 0.05);
        current3DControls.target.set(0, 0, 0);
      } else if (preset === 'lounge') {
        current3DCamera.position.set(2.2, 1.6, 3.4);
        current3DControls.target.set(1.2, 0.9, 0.8);
      }
    } else {
      if (preset === 'full' || preset === 'perspective') {
        current3DCamera.position.set(0, 2.1, 5.2);
        current3DControls.target.set(0, 1.85, 0);
      } else if (preset === 'angle' || preset === 'front') {
        current3DCamera.position.set(2.8, 2.2, 4.2);
        current3DControls.target.set(0, 1.85, 0);
      } else if (preset === 'side') {
        current3DCamera.position.set(4.8, 2.0, 0);
        current3DControls.target.set(0, 1.85, 0);
      } else if (preset === 'torso' || preset === 'top') {
        current3DCamera.position.set(0, 2.7, 2.6);
        current3DControls.target.set(0, 2.5, 0);
      }
    }
    current3DControls.update();
    playSound('tick');
  }

  function toggle3DAutoRotate() {
    current3DAutoRotate = !current3DAutoRotate;
    if (current3DControls) {
      current3DControls.autoRotate = current3DAutoRotate;
      current3DControls.autoRotateSpeed = 1.0;
    }
    const btns = document.querySelectorAll('.btn-3d-autorotate');
    btns.forEach(btn => {
      if (current3DAutoRotate) {
        btn.classList.add('bg-[var(--wada-vermilion)]', 'text-white');
        btn.classList.remove('bg-black/75', 'bg-black/80', 'text-white/90');
      } else {
        btn.classList.remove('bg-[var(--wada-vermilion)]', 'text-white');
        btn.classList.add('bg-black/80', 'text-white/90');
      }
    });
    playSound('tick');
  }

  function setQuickInspector3DMode(mode) {
    quickInspector3DMode = mode;
    renderQuickInspectorContent(false);
    playSound('tick');
  }

  function setRealWorld3DMode(mode) {
    realWorld3DMode = mode;
    renderRealWorldLab();
    playSound('tick');
  }

  function renderInteriorSvgOnly(c0, c1, c2, c3, light) {
    return `<svg viewBox="0 0 900 520" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <!-- Lighting Gradients -->
                  <linearGradient id="wallGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="${c0.hex}" stop-opacity="0.92" />
                    <stop offset="100%" stop-color="${c0.hex}" stop-opacity="1" />
                  </linearGradient>

                  <!-- Ceiling Gradient -->
                  <linearGradient id="ceilingGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stop-color="#eae6dd" stop-opacity="0.8" />
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="1" />
                  </linearGradient>

                  <!-- Floor Parquet Hardwood Perspective -->
                  <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#cbbba5" />
                    <stop offset="100%" stop-color="#8c775d" />
                  </linearGradient>

                  <!-- Lamp Cone of Warm Light -->
                  <radialGradient id="lampCone" cx="725" cy="225" r="260" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="${light.lampLightColor}" stop-opacity="${light.lampBeamOpacity}" />
                    <stop offset="40%" stop-color="${light.lampLightColor}" stop-opacity="${Number(light.lampBeamOpacity) * 0.45}" />
                    <stop offset="100%" stop-color="${light.lampLightColor}" stop-opacity="0" />
                  </radialGradient>

                  <!-- Sofa Shadow -->
                  <radialGradient id="sofaShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="${light.shadowColor}" />
                    <stop offset="100%" stop-color="transparent" />
                  </radialGradient>

                  <!-- Wall Art Gradient -->
                  <linearGradient id="artGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="${c1.hex}" />
                    <stop offset="50%" stop-color="${c2.hex}" />
                    <stop offset="100%" stop-color="${c3.hex}" />
                  </linearGradient>
                </defs>

                <!-- CEILING -->
                <polygon points="0,0 900,0 760,60 140,60" fill="url(#ceilingGrad)" />
                <line x1="140" y1="60" x2="760" y2="60" stroke="#d5cebf" stroke-width="2" />

                <!-- BACK ACCENT WALL (60% DOMINANT ENVELOPE) -->
                <rect x="140" y="60" width="620" height="300" fill="url(#wallGradient)" />
                
                <!-- Architectural Wall Wainscoting / Vertical Slats -->
                <g opacity="0.12" stroke="#ffffff" stroke-width="1">
                  <line x1="200" y1="60" x2="200" y2="360" />
                  <line x1="260" y1="60" x2="260" y2="360" />
                  <line x1="320" y1="60" x2="320" y2="360" />
                  <line x1="580" y1="60" x2="580" y2="360" />
                  <line x1="640" y1="60" x2="640" y2="360" />
                  <line x1="700" y1="60" x2="700" y2="360" />
                  <line x1="140" y1="280" x2="760" y2="280" stroke-width="2" />
                </g>

                <!-- LEFT WALL (PERSPECTIVE) WITH SHOJI WINDOW -->
                <polygon points="0,0 140,60 140,360 0,520" fill="#e2dcce" />
                <!-- Shoji Screen Frame on Left Wall -->
                <polygon points="20,70 120,105 120,310 20,360" fill="#ffffff" stroke="#5a4d3f" stroke-width="3" opacity="0.9" />
                <g stroke="#7b6c59" stroke-width="1.5" opacity="0.7">
                  <line x1="20" y1="140" x2="120" y2="155" />
                  <line x1="20" y1="210" x2="120" y2="205" />
                  <line x1="20" y1="280" x2="120" y2="255" />
                  <line x1="70" y1="88" x2="70" y2="335" />
                </g>

                <!-- RIGHT WALL (PERSPECTIVE) -->
                <polygon points="760,60 900,0 900,520 760,360" fill="#cfc7b7" />
                <line x1="760" y1="60" x2="760" y2="360" stroke="#b2a895" stroke-width="2" />

                <!-- FLOOR (PERSPECTIVE HARDWOOD OAK) -->
                <polygon points="0,520 900,520 760,360 140,360" fill="url(#floorGrad)" />
                <!-- Floor Perspective Planks -->
                <g stroke="#6e5c46" stroke-width="1" opacity="0.35">
                  <line x1="140" y1="360" x2="0" y2="520" />
                  <line x1="260" y1="360" x2="150" y2="520" />
                  <line x1="380" y1="360" x2="320" y2="520" />
                  <line x1="450" y1="360" x2="450" y2="520" />
                  <line x1="520" y1="360" x2="580" y2="520" />
                  <line x1="640" y1="360" x2="750" y2="520" />
                  <line x1="760" y1="360" x2="900" y2="520" />
                  <line x1="90" y1="410" x2="810" y2="410" />
                  <line x1="40" y1="465" x2="860" y2="465" />
                </g>
                <!-- Baseboard molding -->
                <polygon points="140,354 760,354 760,360 140,360" fill="#2d261e" />

                <!-- GALLERY WALL ART PIECE (Center) -->
                <rect x="360" y="90" width="180" height="130" fill="#18181b" rx="2" />
                <rect x="370" y="100" width="160" height="110" fill="#faf8f5" />
                <!-- Abstract Geometric Art using palette colors -->
                <g transform="translate(375, 105)">
                  <circle cx="75" cy="50" r="38" fill="${c1.hex}" />
                  <rect x="25" y="25" width="60" height="50" fill="${c2.hex}" opacity="0.85" rx="4" />
                  <circle cx="105" cy="65" r="24" fill="${c3.hex}" opacity="0.9" />
                  <line x1="20" y1="75" x2="130" y2="25" stroke="${c0.hex}" stroke-width="3" />
                </g>

                <!-- DESIGNER OVAL AREA RUG -->
                <ellipse cx="450" cy="445" rx="260" ry="55" fill="${c2.hex}" opacity="0.75" />
                <ellipse cx="450" cy="445" rx="245" ry="50" fill="${c0.hex}" opacity="0.4" stroke="#ffffff" stroke-dasharray="4,4" stroke-width="1.5" />

                <!-- SOFA DROP SHADOW -->
                <ellipse cx="430" cy="425" rx="190" ry="25" fill="url(#sofaShadow)" opacity="0.8" />

                <!-- MODERNIST 3-SEATER SOFA (30% SECONDARY) -->
                <g transform="translate(240, 275)">
                  <!-- Wooden base frame & legs -->
                  <rect x="20" y="115" width="340" height="14" rx="3" fill="#3a2e24" />
                  <polygon points="40,129 35,146 45,146" fill="#2a1f17" />
                  <polygon points="120,129 117,146 125,146" fill="#2a1f17" />
                  <polygon points="260,129 257,146 265,146" fill="#2a1f17" />
                  <polygon points="340,129 335,146 345,146" fill="#2a1f17" />

                  <!-- Sofa Backrest Cushion (Color c1) -->
                  <rect x="25" y="15" width="330" height="75" rx="14" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.12" stroke-width="2" />
                  
                  <!-- Left & Right Armrests -->
                  <rect x="15" y="40" width="35" height="75" rx="10" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />
                  <rect x="330" y="40" width="35" height="75" rx="10" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />

                  <!-- Seat Cushions (3 sections) -->
                  <rect x="48" y="70" width="92" height="48" rx="8" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="1.5" />
                  <rect x="144" y="70" width="92" height="48" rx="8" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="1.5" />
                  <rect x="240" y="70" width="92" height="48" rx="8" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="1.5" />

                  <!-- Accent Throw Cushions (Color c2 & c0) -->
                  <rect x="58" y="45" width="42" height="38" rx="6" fill="${c2.hex}" transform="rotate(-8 58 45)" stroke="#000000" stroke-opacity="0.1" />
                  <rect x="285" y="45" width="40" height="38" rx="6" fill="${c0.hex}" transform="rotate(10 285 45)" stroke="#000000" stroke-opacity="0.1" />
                </g>

                <!-- MODERN MINIMALIST COFFEE TABLE -->
                <g transform="translate(390, 410)">
                  <ellipse cx="60" cy="15" rx="75" ry="20" fill="#2d251e" opacity="0.3" />
                  <!-- Table Top -->
                  <ellipse cx="60" cy="5" rx="70" ry="18" fill="#f5ede3" stroke="#d5c8b7" stroke-width="1.5" />
                  <!-- Fluted base -->
                  <path d="M35,6 C35,25 85,25 85,6" fill="#8c775d" opacity="0.9" />
                  <!-- Ceramic Matcha Vessel & Cup -->
                  <ellipse cx="50" cy="0" rx="9" ry="6" fill="${c2.hex}" />
                  <circle cx="75" cy="2" r="5" fill="${c1.hex}" />
                </g>

                <!-- SCULPTURAL ACCENT ARMCHAIR (10% ACCENT - Color c2) -->
                <g transform="translate(640, 310)">
                  <ellipse cx="60" cy="115" rx="45" ry="14" fill="url(#sofaShadow)" opacity="0.7" />
                  <!-- Armchair Legs -->
                  <line x1="30" y1="90" x2="20" y2="120" stroke="#1f1812" stroke-width="3" stroke-linecap="round" />
                  <line x1="85" y1="90" x2="95" y2="120" stroke="#1f1812" stroke-width="3" stroke-linecap="round" />
                  <!-- Curved Seat Shell (Color c2) -->
                  <path d="M15,40 C10,95 105,95 100,40 C95,15 20,15 15,40 Z" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />
                  <!-- Soft Seat Pillow -->
                  <ellipse cx="58" cy="58" rx="34" ry="16" fill="${c3.hex}" opacity="0.85" />
                </g>

                <!-- ARCHITECTURAL ARC FLOOR LAMP -->
                <g transform="translate(710, 140)">
                  <!-- Lamp Base on Floor -->
                  <ellipse cx="30" cy="275" rx="22" ry="7" fill="#18181b" />
                  <!-- Elegant Curved Arc Stem -->
                  <path d="M30,275 C30,70 15,20 -40,30" fill="none" stroke="#221e1a" stroke-width="4" stroke-linecap="round" />
                  <!-- Parchment Lamp Shade -->
                  <path d="M-55,30 L-25,30 L-20,50 L-60,50 Z" fill="#fff5ea" stroke="#d4c5b2" stroke-width="1.5" />
                  <!-- Inner Light Filament -->
                  <circle cx="-40" cy="42" r="5" fill="${light.lampLightColor}" />
                  <!-- Glowing Cone of Downlight -->
                  <polygon points="-40,48 -140,260 60,260" fill="url(#lampCone)" />
                </g>

                <!-- AMBIENT ATMOSPHERE OVERLAY (Circadian Lighting Filter) -->
                <rect x="0" y="0" width="900" height="520" fill="${light.ambientTint}" pointer-events="none" />
                <rect x="0" y="0" width="900" height="520" fill="${light.floorShine}" mix-blend-mode="overlay" pointer-events="none" />
              </svg>`;
  }

  function renderFashionSvgOnly(c0, c1, c2, c3, fashionSilhouette) {
    return `<svg viewBox="0 0 600 600" class="w-full h-full max-h-[560px]" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <!-- Studio Pedestal Gradient -->
                  <radialGradient id="mannequinPedestal" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#323238" />
                    <stop offset="100%" stop-color="#17171a" />
                  </radialGradient>

                  <!-- Fabric Texture Overlay -->
                  <linearGradient id="fabricShading" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.12" />
                    <stop offset="50%" stop-color="#000000" stop-opacity="0" />
                    <stop offset="100%" stop-color="#000000" stop-opacity="0.25" />
                  </linearGradient>
                </defs>

                <!-- Studio Backdrop & Pedestal -->
                <ellipse cx="300" cy="545" rx="190" ry="24" fill="url(#mannequinPedestal)" />
                <ellipse cx="300" cy="545" rx="140" ry="16" fill="#0d0d0f" opacity="0.6" />

                <!-- MANNEQUIN HEAD & NECK (Minimalist Silhouette) -->
                <ellipse cx="300" cy="85" rx="32" ry="42" fill="#d9d2c5" />
                <path d="M288,122 L312,122 L316,150 L284,150 Z" fill="#c4bcad" />

                ${fashionSilhouette === 'smart' ? `
                  <!-- ============================================== -->
                  <!-- 1. TAILORED SMART CASUAL SILHOUETTE            -->
                  <!-- ============================================== -->
                  
                  <!-- INNER SHIRT & TIE (20% LAYER - Color c1) -->
                  <g>
                    <!-- Shirt Collar & Chest -->
                    <polygon points="275,150 325,150 335,270 265,270" fill="${c1.hex}" />
                    <polygon points="275,150 300,180 280,180" fill="#ffffff" />
                    <polygon points="325,150 300,180 320,180" fill="#ffffff" />
                    <!-- Woven Silk Tie (Color c2 - 10% Accent) -->
                    <polygon points="296,178 304,178 308,275 300,295 292,275" fill="${c2.hex}" />
                  </g>

                  <!-- TAILORED TROUSERS (Color c2 or c0) -->
                  <g>
                    <polygon points="245,310 355,310 365,490 325,490 300,360 275,490 235,490" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <!-- Center Crease Lines -->
                    <line x1="255" y1="330" x2="255" y2="485" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5" />
                    <line x1="345" y1="330" x2="345" y2="485" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5" />
                  </g>

                  <!-- TAILORED OVERCOAT / BLAZER (70% FOUNDATION - Color c0) -->
                  <g>
                    <!-- Left Shoulder & Coat Panel -->
                    <path d="M285,150 L210,180 L195,360 L260,370 L275,220 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <!-- Right Shoulder & Coat Panel -->
                    <path d="M315,150 L390,180 L405,360 L340,370 L325,220 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <!-- Left Lapel -->
                    <polygon points="280,150 250,225 285,250 270,195" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" />
                    <!-- Right Lapel -->
                    <polygon points="320,150 350,225 315,250 330,195" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" />
                    <!-- Silk Pocket Square (Color c3 or c1) -->
                    <polygon points="345,230 360,220 365,232" fill="${c3.hex}" />
                    <!-- Coat Sleeves & Hands -->
                    <path d="M210,180 L175,320 L205,330 L230,220 Z" fill="${c0.hex}" />
                    <ellipse cx="178" cy="335" rx="10" ry="14" fill="#d9d2c5" />
                    <path d="M390,180 L425,320 L395,330 L370,220 Z" fill="${c0.hex}" />
                    <ellipse cx="422" cy="335" rx="10" ry="14" fill="#d9d2c5" />
                  </g>

                  <!-- LEATHER TOTE BAG (Color c1 or c2) -->
                  <g transform="translate(145, 330)">
                    <rect x="0" y="20" width="45" height="55" rx="5" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.3" stroke-width="2" />
                    <path d="M12,20 C12,0 33,0 33,20" fill="none" stroke="#221e1a" stroke-width="3" />
                  </g>

                  <!-- DRESS SHOES / LOAFERS -->
                  <g>
                    <!-- Left Loafer -->
                    <path d="M232,490 L260,490 C265,510 240,520 220,520 L220,505 Z" fill="#1f1a16" />
                    <ellipse cx="235" cy="505" rx="12" ry="4" fill="#ffffff" opacity="0.2" />
                    <!-- Right Loafer -->
                    <path d="M368,490 L340,490 C335,510 360,520 380,520 L380,505 Z" fill="#1f1a16" />
                    <ellipse cx="365" cy="505" rx="12" ry="4" fill="#ffffff" opacity="0.2" />
                  </g>
                ` : fashionSilhouette === 'streetwear' ? `
                  <!-- ============================================== -->
                  <!-- 2. JAPANESE WORKWEAR & STREETWEAR SILHOUETTE   -->
                  <!-- ============================================== -->
                  
                  <!-- OVERSIZED HEAVYWEIGHT TEE (Color c1 - 20% Layer) -->
                  <path d="M250,155 L350,155 L365,300 L235,300 Z" fill="${c1.hex}" />
                  <polygon points="275,155 325,155 300,175" fill="#ffffff" opacity="0.25" />

                  <!-- RELAXED WIDE-LEG CARGO PANTS (Color c2) -->
                  <g>
                    <polygon points="230,290 370,290 380,495 330,495 300,340 270,495 220,495" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.25" stroke-width="2" />
                    <!-- Cargo Pocket Flaps -->
                    <rect x="215" y="360" width="28" height="38" rx="4" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.2" />
                    <rect x="357" y="360" width="28" height="38" rx="4" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.2" />
                  </g>

                  <!-- BOXY UTILITY CHORE JACKET (Color c0 - 70% Foundation) -->
                  <g>
                    <path d="M270,150 L190,185 L180,335 L245,340 L260,200 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <path d="M330,150 L410,185 L420,335 L355,340 L340,200 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <!-- Workwear Pockets -->
                    <rect x="195" y="270" width="38" height="42" rx="4" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" />
                    <rect x="367" y="270" width="38" height="42" rx="4" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" />
                    <!-- Sleeves -->
                    <path d="M190,185 L155,310 L185,320 L210,210 Z" fill="${c0.hex}" />
                    <path d="M410,185 L445,310 L415,320 L390,210 Z" fill="${c0.hex}" />
                  </g>

                  <!-- KNIT BEANIE (Color c3 or c0) -->
                  <path d="M265,75 C265,45 335,45 335,75 Z" fill="${c3.hex}" />
                  <rect x="260" y="70" width="80" height="14" rx="4" fill="${c3.hex}" stroke="#000000" stroke-opacity="0.2" />

                  <!-- RETRO MULTI-PANEL SNEAKERS -->
                  <g>
                    <!-- Left Sneaker -->
                    <path d="M215,495 L265,495 C270,515 235,525 210,525 Z" fill="#ffffff" stroke="#121215" stroke-width="2" />
                    <rect x="220" y="500" width="30" height="8" rx="2" fill="${c0.hex}" />
                    <!-- Right Sneaker -->
                    <path d="M385,495 L335,495 C330,515 365,525 390,525 Z" fill="#ffffff" stroke="#121215" stroke-width="2" />
                    <rect x="350" y="500" width="30" height="8" rx="2" fill="${c0.hex}" />
                  </g>
                ` : `
                  <!-- ============================================== -->
                  <!-- 3. MODERN HAORI & KIMONO DRAPED SILHOUETTE     -->
                  <!-- ============================================== -->
                  
                  <!-- INNER KIMONO TUNIC (Color c1) -->
                  <g>
                    <polygon points="260,150 340,150 360,340 240,340" fill="${c1.hex}" />
                    <polygon points="260,150 320,240 280,240" fill="#fdfbf7" />
                    <!-- WOVEN OBI SASH WRAP (Color c3 or c2) -->
                    <rect x="245" y="275" width="110" height="35" rx="3" fill="${c3.hex}" stroke="#000000" stroke-opacity="0.25" stroke-width="1.5" />
                  </g>

                  <!-- WIDE HAKAMA PLEATED TROUSERS (Color c2) -->
                  <g>
                    <polygon points="245,310 355,310 395,505 325,505 300,360 275,505 205,505" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <line x1="250" y1="320" x2="235" y2="500" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />
                    <line x1="350" y1="320" x2="365" y2="500" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />
                  </g>

                  <!-- FLOWING MODERNIST HAORI JACKET (Color c0 - 70% Foundation) -->
                  <g>
                    <path d="M260,150 L160,195 L145,390 L235,395 L255,240 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" stroke-width="2" />
                    <path d="M340,150 L440,195 L455,390 L365,395 L345,240 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" stroke-width="2" />
                    <!-- Wide Draped Kimono Sleeves -->
                    <path d="M160,195 L105,340 L165,360 L190,230 Z" fill="${c0.hex}" />
                    <path d="M440,195 L495,340 L435,360 L410,230 Z" fill="${c0.hex}" />
                    <!-- Haori Collar Lapel Trim -->
                    <polygon points="260,150 245,395 258,395 272,150" fill="${c2.hex}" />
                    <polygon points="340,150 355,395 342,395 328,150" fill="${c2.hex}" />
                  </g>

                  <!-- LEATHER TABI BOOTS -->
                  <g>
                    <!-- Left Tabi Boot -->
                    <path d="M205,505 L235,505 C238,525 210,530 195,530 Z" fill="#1c1c1f" />
                    <!-- Right Tabi Boot -->
                    <path d="M395,505 L365,505 C362,525 390,530 405,530 Z" fill="#1c1c1f" />
                  </g>
                `}

              </svg>`;
  }


  // TAB: REAL-WORLD DESIGN LAB (INTERIOR ARCHITECTURE & FASHION STYLING)
  // ==========================================================================
  function renderRealWorldLab() {
    const lab = document.getElementById('lab-realworld-content');
    if (!lab) return;

    const combo = currentPalette;
    if (!combo) return;

    const colors = combo.colors;
    const n = colors.length;

    // Slot rotation
    const c0 = colors[(0 + slotOffset) % n];
    const c1 = colors[(1 + slotOffset) % n] || c0;
    const c2 = colors[(2 + slotOffset) % n] || c1;
    const c3 = colors[(3 + slotOffset) % n] || c0;

    const light = LIGHTING_PROFILES[roomLighting] || LIGHTING_PROFILES.warm;

    lab.innerHTML = `
      <div class="flex flex-col gap-6">

        <!-- Real-World Studio Bar -->
        <div class="p-5 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="hanko-seal text-[11px] py-0.5 px-2">空間と服飾</span>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-mono-code font-bold text-base text-[var(--wada-text)]">Palette #${combo.id}</span>
                <span class="text-xs text-[var(--wada-text-muted)] font-medium">• ${combo.color_names.join(' • ')}</span>
                <span class="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[var(--wada-surface-subtle)] text-[var(--wada-text-muted)] border border-[var(--wada-border)]">${combo.combination_type}</span>
              </div>
              <p class="text-xs text-[var(--wada-text-muted)] mt-0.5">
                Real-world translation into architectural interior spaces &amp; sartorial wardrobe styling.
              </p>
            </div>
          </div>

          <!-- Mode Navigation Pills -->
          <div class="flex items-center gap-1.5 p-1 bg-[var(--wada-surface-subtle)] rounded-xl border border-[var(--wada-border)] flex-wrap">
            <button class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${realWorldMode === 'interior' ? 'bg-[var(--wada-surface)] text-[var(--wada-text)] shadow-sm' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setRealWorldMode('interior')">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span>House &amp; Interior</span>
            </button>
            <button class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${realWorldMode === 'fashion' ? 'bg-[var(--wada-surface)] text-[var(--wada-text)] shadow-sm' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setRealWorldMode('fashion')">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>
              <span>Dress &amp; Fashion</span>
            </button>
            <button class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${realWorldMode === 'docs' ? 'bg-[var(--wada-surface)] text-[var(--wada-text)] shadow-sm' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setRealWorldMode('docs')">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>
              <span>Design Guides (.md)</span>
            </button>
          </div>
        </div>

        ${realWorldMode === 'interior' ? renderInteriorView(combo, c0, c1, c2, c3, light) : ''}
        ${realWorldMode === 'fashion' ? renderFashionView(combo, c0, c1, c2, c3) : ''}
        ${realWorldMode === 'docs' ? renderDocsView(combo) : ''}

        <!-- Quick Jump Curated Palettes -->
        <div class="p-5 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] flex flex-col gap-3 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-[var(--wada-text-subtle)]">Curated Real-World Case Studies</span>
            <span class="text-[11px] text-[var(--wada-text-muted)]">Click any palette to inspect live in Interior &amp; Fashion</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            ${[
        { id: 1, label: '#1 Mid-Century Living', type: '2-Color' },
        { id: 2, label: '#2 Art Deco Penthouse', type: '2-Color' },
        { id: 3, label: '#3 Japandi Bedroom', type: '2-Color' },
        { id: 5, label: '#5 Executive Library', type: '2-Color' },
        { id: 8, label: '#8 Artisan Kitchen', type: '2-Color' },
        { id: 11, label: '#11 Spa Onsen Bath', type: '2-Color' },
        { id: 17, label: '#17 Dressing Suite', type: '2-Color' },
        { id: 84, label: '#84 Townhouse Salon', type: '3-Color' },
        { id: 156, label: '#156 Biophilic Dining', type: '3-Color' },
        { id: 212, label: '#212 Seaside Suite', type: '3-Color' },
        { id: 230, label: '#230 Desert Veranda', type: '3-Color' },
        { id: 348, label: '#348 Sovereign Lounge', type: '4-Color' }
      ].map(item => `
              <button 
                class="p-2.5 rounded-xl border text-left transition-all ${combo.id === item.id ? 'border-[var(--wada-btn-primary-bg)] bg-[var(--wada-surface-subtle)] ring-1 ring-[var(--wada-btn-primary-bg)]' : 'border-[var(--wada-border)] hover:border-[var(--wada-border-hover)] bg-[var(--wada-surface)]'}"
                onclick="window.selectStudioPalette(${item.id})"
              >
                <div class="font-mono-code text-[11px] font-bold text-[var(--wada-text)]">${item.label}</div>
                <div class="text-[10px] text-[var(--wada-text-muted)] mt-0.5">${item.type}</div>
              </button>
            `).join('')}
          </div>
        </div>

      </div>
    `;

    setTimeout(() => {
      if (!isQuickInspectorOpen && activeTab === 'realworld') {
        if (realWorldMode === 'interior' && realWorld3DMode === '3d') {
          const stage = document.getElementById('interior-3d-lab-stage');
          if (stage) init3DScene(stage, currentPalette, 'interior');
        } else if (realWorldMode === 'fashion' && realWorld3DMode === '3d') {
          const stage = document.getElementById('fashion-3d-lab-stage');
          if (stage) init3DScene(stage, currentPalette, 'fashion');
        }
      }
    }, 40);
  }

  // --- SUB-VIEW: INTERIOR ARCHITECTURE ---
  function renderInteriorView(combo, c0, c1, c2, c3, light) {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">

        <!-- Left / Center: Interactive SVG Architectural Stage (8 Cols) -->
        <div class="lg:col-span-8 flex flex-col gap-4">
          <div class="p-6 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-4">
            
            <!-- Stage Header Toolbar -->
            <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--wada-border)]">
              <div>
                <h4 class="font-bold text-sm text-[var(--wada-text)] flex items-center gap-2">
                  <span>Architectural Living Room Simulator</span>
                  <span class="text-[10px] font-mono-code font-bold uppercase px-2 py-0.5 rounded-full bg-[var(--wada-surface-subtle)] text-[var(--wada-text-muted)] border border-[var(--wada-border)]">60-30-10 Proportions</span>
                </h4>
                <p class="text-xs text-[var(--wada-text-muted)] mt-0.5">${light.desc}</p>
              </div>

              <!-- 3D vs 2D Mode Switcher & Controls -->
              <div class="flex items-center gap-2 flex-wrap">
                <div class="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] text-xs">
                  <button class="px-2.5 py-1 rounded font-semibold transition-all flex items-center gap-1.5 ${realWorld3DMode === '3d' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setRealWorld3DMode('3d')">
                    ${ICONS.cube3d}
                    <span>3D Model</span>
                  </button>
                  <button class="px-2.5 py-1 rounded font-semibold transition-all flex items-center gap-1.5 ${realWorld3DMode === '2d' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setRealWorld3DMode('2d')">
                    ${ICONS.blueprint2d}
                    <span>2D Blueprint</span>
                  </button>
                </div>

                <button class="btn-wada-secondary text-xs sm:text-sm py-2 px-3.5 rounded-xl font-bold flex items-center gap-1.5 shadow-xs flex-shrink-0" onclick="window.cycleRealWorldSlots()" title="Rotate color assignments across wall, sofa, and accent furniture">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
                  <span>Swap Color Slots</span>
                </button>
              </div>
            </div>

            <!-- Lighting Selector Strip (Touch-Friendly & Full Width) -->
            <div class="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 text-xs">
              <span class="text-[var(--wada-text-subtle)] uppercase font-bold text-[11px] tracking-wider whitespace-nowrap flex-shrink-0">Lighting:</span>
              ${[
        ['warm', `${ICONS.sunWarm} <span>Warm Evening 2700K</span>`],
        ['daylight', `${ICONS.sunDay} <span>Studio Daylight 5000K</span>`],
        ['golden', `${ICONS.sunsetGolden} <span>Golden Hour 3200K</span>`],
        ['sumi', `${ICONS.moonSumi} <span>Sumi Midnight 2200K</span>`]
      ].map(([key, label]) => `
                <button class="px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${roomLighting === key ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] border-[var(--wada-btn-primary-bg)] shadow-xs' : 'bg-[var(--wada-surface-subtle)] text-[var(--wada-text-muted)] border-[var(--wada-border)] hover:text-[var(--wada-text)] hover:bg-[var(--wada-surface-hover)]'}" onclick="window.setRoomLighting('${key}')">
                  ${label}
                </button>
              `).join('')}
            </div>

            <!-- Stage: 3D or 2D -->
            ${realWorld3DMode === '3d' ? `
              <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--wada-border)] bg-[#121215] shadow-inner select-none flex flex-col" style="aspect-ratio: 16/9; min-height: 380px;">
                <div id="interior-3d-lab-stage" class="w-full h-full flex-1"></div>
                <!-- Top-Left Interaction Status Badge -->
                <div class="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 pointer-events-none z-10 flex items-center gap-1.5">
                  <span class="text-[10px] sm:text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white/90 border border-white/10 flex items-center gap-1.5 shadow-sm">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span class="hidden sm:inline">3D Raycast Active • Click any surface to copy hex</span>
                    <span class="sm:hidden">Tap surface to inspect</span>
                  </span>
                </div>
                <!-- Centered Responsive Floating Dock (Prominent & Thumb-Friendly) -->
                <div class="absolute bottom-2.5 sm:bottom-3 inset-x-2 sm:inset-x-3 flex justify-center pointer-events-none z-10">
                  <div class="flex items-center gap-1.5 bg-black/90 backdrop-blur-md p-1.5 sm:p-2 rounded-2xl border border-white/20 shadow-2xl overflow-x-auto no-scrollbar pointer-events-auto max-w-full">
                    <span class="text-xs font-mono-code text-white/70 px-2.5 py-1 flex items-center gap-1.5 whitespace-nowrap hidden sm:flex flex-shrink-0">
                      ${ICONS.orbit}
                      <span>Orbit</span>
                    </span>
                    <div class="w-px h-4 bg-white/25 my-auto flex-shrink-0 hidden sm:block"></div>
                    <button class="btn-3d-autorotate px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold ${current3DAutoRotate ? 'bg-[var(--wada-vermilion)] text-white shadow-md' : 'text-white/90 hover:text-white bg-white/10 hover:bg-white/20'} transition-all flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.toggle3DAutoRotate()" title="Turntable 360° Auto-Rotate">
                      ${ICONS.turntable}
                      <span>Rotate</span>
                    </button>
                    <div class="w-px h-4 bg-white/25 my-auto flex-shrink-0"></div>
                    <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('perspective')">
                      <span class="sm:hidden">45°</span><span class="hidden sm:inline">Perspective</span>
                    </button>
                    <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('front')">
                      <span class="sm:hidden">Front</span><span class="hidden sm:inline">Front View</span>
                    </button>
                    <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('top')">
                      <span class="sm:hidden">Top</span><span class="hidden sm:inline">Top-Down</span>
                    </button>
                    <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('lounge')">
                      <span class="sm:hidden">Lounge</span><span class="hidden sm:inline">Lounge Focus</span>
                    </button>
                  </div>
                </div>
              </div>
            ` : `
            <!-- THE VECTOR ARCHITECTURAL ROOM SVG -->
            <div class="relative w-full rounded-xl overflow-hidden border border-[var(--wada-border)] bg-[#121215] shadow-inner select-none" style="aspect-ratio: 900 / 520;">
              
              <svg viewBox="0 0 900 520" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <!-- Lighting Gradients -->
                  <linearGradient id="wallGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="${c0.hex}" stop-opacity="0.92" />
                    <stop offset="100%" stop-color="${c0.hex}" stop-opacity="1" />
                  </linearGradient>

                  <!-- Ceiling Gradient -->
                  <linearGradient id="ceilingGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stop-color="#eae6dd" stop-opacity="0.8" />
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="1" />
                  </linearGradient>

                  <!-- Floor Parquet Hardwood Perspective -->
                  <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#cbbba5" />
                    <stop offset="100%" stop-color="#8c775d" />
                  </linearGradient>

                  <!-- Lamp Cone of Warm Light -->
                  <radialGradient id="lampCone" cx="725" cy="225" r="260" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="${light.lampLightColor}" stop-opacity="${light.lampBeamOpacity}" />
                    <stop offset="40%" stop-color="${light.lampLightColor}" stop-opacity="${Number(light.lampBeamOpacity) * 0.45}" />
                    <stop offset="100%" stop-color="${light.lampLightColor}" stop-opacity="0" />
                  </radialGradient>

                  <!-- Sofa Shadow -->
                  <radialGradient id="sofaShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="${light.shadowColor}" />
                    <stop offset="100%" stop-color="transparent" />
                  </radialGradient>

                  <!-- Wall Art Gradient -->
                  <linearGradient id="artGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="${c1.hex}" />
                    <stop offset="50%" stop-color="${c2.hex}" />
                    <stop offset="100%" stop-color="${c3.hex}" />
                  </linearGradient>
                </defs>

                <!-- CEILING -->
                <polygon points="0,0 900,0 760,60 140,60" fill="url(#ceilingGrad)" />
                <line x1="140" y1="60" x2="760" y2="60" stroke="#d5cebf" stroke-width="2" />

                <!-- BACK ACCENT WALL (60% DOMINANT ENVELOPE) -->
                <rect x="140" y="60" width="620" height="300" fill="url(#wallGradient)" />
                
                <!-- Architectural Wall Wainscoting / Vertical Slats -->
                <g opacity="0.12" stroke="#ffffff" stroke-width="1">
                  <line x1="200" y1="60" x2="200" y2="360" />
                  <line x1="260" y1="60" x2="260" y2="360" />
                  <line x1="320" y1="60" x2="320" y2="360" />
                  <line x1="580" y1="60" x2="580" y2="360" />
                  <line x1="640" y1="60" x2="640" y2="360" />
                  <line x1="700" y1="60" x2="700" y2="360" />
                  <line x1="140" y1="280" x2="760" y2="280" stroke-width="2" />
                </g>

                <!-- LEFT WALL (PERSPECTIVE) WITH SHOJI WINDOW -->
                <polygon points="0,0 140,60 140,360 0,520" fill="#e2dcce" />
                <!-- Shoji Screen Frame on Left Wall -->
                <polygon points="20,70 120,105 120,310 20,360" fill="#ffffff" stroke="#5a4d3f" stroke-width="3" opacity="0.9" />
                <g stroke="#7b6c59" stroke-width="1.5" opacity="0.7">
                  <line x1="20" y1="140" x2="120" y2="155" />
                  <line x1="20" y1="210" x2="120" y2="205" />
                  <line x1="20" y1="280" x2="120" y2="255" />
                  <line x1="70" y1="88" x2="70" y2="335" />
                </g>

                <!-- RIGHT WALL (PERSPECTIVE) -->
                <polygon points="760,60 900,0 900,520 760,360" fill="#cfc7b7" />
                <line x1="760" y1="60" x2="760" y2="360" stroke="#b2a895" stroke-width="2" />

                <!-- FLOOR (PERSPECTIVE HARDWOOD OAK) -->
                <polygon points="0,520 900,520 760,360 140,360" fill="url(#floorGrad)" />
                <!-- Floor Perspective Planks -->
                <g stroke="#6e5c46" stroke-width="1" opacity="0.35">
                  <line x1="140" y1="360" x2="0" y2="520" />
                  <line x1="260" y1="360" x2="150" y2="520" />
                  <line x1="380" y1="360" x2="320" y2="520" />
                  <line x1="450" y1="360" x2="450" y2="520" />
                  <line x1="520" y1="360" x2="580" y2="520" />
                  <line x1="640" y1="360" x2="750" y2="520" />
                  <line x1="760" y1="360" x2="900" y2="520" />
                  <line x1="90" y1="410" x2="810" y2="410" />
                  <line x1="40" y1="465" x2="860" y2="465" />
                </g>
                <!-- Baseboard molding -->
                <polygon points="140,354 760,354 760,360 140,360" fill="#2d261e" />

                <!-- GALLERY WALL ART PIECE (Center) -->
                <rect x="360" y="90" width="180" height="130" fill="#18181b" rx="2" />
                <rect x="370" y="100" width="160" height="110" fill="#faf8f5" />
                <!-- Abstract Geometric Art using palette colors -->
                <g transform="translate(375, 105)">
                  <circle cx="75" cy="50" r="38" fill="${c1.hex}" />
                  <rect x="25" y="25" width="60" height="50" fill="${c2.hex}" opacity="0.85" rx="4" />
                  <circle cx="105" cy="65" r="24" fill="${c3.hex}" opacity="0.9" />
                  <line x1="20" y1="75" x2="130" y2="25" stroke="${c0.hex}" stroke-width="3" />
                </g>

                <!-- DESIGNER OVAL AREA RUG -->
                <ellipse cx="450" cy="445" rx="260" ry="55" fill="${c2.hex}" opacity="0.75" />
                <ellipse cx="450" cy="445" rx="245" ry="50" fill="${c0.hex}" opacity="0.4" stroke="#ffffff" stroke-dasharray="4,4" stroke-width="1.5" />

                <!-- SOFA DROP SHADOW -->
                <ellipse cx="430" cy="425" rx="190" ry="25" fill="url(#sofaShadow)" opacity="0.8" />

                <!-- MODERNIST 3-SEATER SOFA (30% SECONDARY) -->
                <g transform="translate(240, 275)">
                  <!-- Wooden base frame & legs -->
                  <rect x="20" y="115" width="340" height="14" rx="3" fill="#3a2e24" />
                  <polygon points="40,129 35,146 45,146" fill="#2a1f17" />
                  <polygon points="120,129 117,146 125,146" fill="#2a1f17" />
                  <polygon points="260,129 257,146 265,146" fill="#2a1f17" />
                  <polygon points="340,129 335,146 345,146" fill="#2a1f17" />

                  <!-- Sofa Backrest Cushion (Color c1) -->
                  <rect x="25" y="15" width="330" height="75" rx="14" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.12" stroke-width="2" />
                  
                  <!-- Left & Right Armrests -->
                  <rect x="15" y="40" width="35" height="75" rx="10" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />
                  <rect x="330" y="40" width="35" height="75" rx="10" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />

                  <!-- Seat Cushions (3 sections) -->
                  <rect x="48" y="70" width="92" height="48" rx="8" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="1.5" />
                  <rect x="144" y="70" width="92" height="48" rx="8" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="1.5" />
                  <rect x="240" y="70" width="92" height="48" rx="8" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="1.5" />

                  <!-- Accent Throw Cushions (Color c2 & c0) -->
                  <rect x="58" y="45" width="42" height="38" rx="6" fill="${c2.hex}" transform="rotate(-8 58 45)" stroke="#000000" stroke-opacity="0.1" />
                  <rect x="285" y="45" width="40" height="38" rx="6" fill="${c0.hex}" transform="rotate(10 285 45)" stroke="#000000" stroke-opacity="0.1" />
                </g>

                <!-- MODERN MINIMALIST COFFEE TABLE -->
                <g transform="translate(390, 410)">
                  <ellipse cx="60" cy="15" rx="75" ry="20" fill="#2d251e" opacity="0.3" />
                  <!-- Table Top -->
                  <ellipse cx="60" cy="5" rx="70" ry="18" fill="#f5ede3" stroke="#d5c8b7" stroke-width="1.5" />
                  <!-- Fluted base -->
                  <path d="M35,6 C35,25 85,25 85,6" fill="#8c775d" opacity="0.9" />
                  <!-- Ceramic Matcha Vessel & Cup -->
                  <ellipse cx="50" cy="0" rx="9" ry="6" fill="${c2.hex}" />
                  <circle cx="75" cy="2" r="5" fill="${c1.hex}" />
                </g>

                <!-- SCULPTURAL ACCENT ARMCHAIR (10% ACCENT - Color c2) -->
                <g transform="translate(640, 310)">
                  <ellipse cx="60" cy="115" rx="45" ry="14" fill="url(#sofaShadow)" opacity="0.7" />
                  <!-- Armchair Legs -->
                  <line x1="30" y1="90" x2="20" y2="120" stroke="#1f1812" stroke-width="3" stroke-linecap="round" />
                  <line x1="85" y1="90" x2="95" y2="120" stroke="#1f1812" stroke-width="3" stroke-linecap="round" />
                  <!-- Curved Seat Shell (Color c2) -->
                  <path d="M15,40 C10,95 105,95 100,40 C95,15 20,15 15,40 Z" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />
                  <!-- Soft Seat Pillow -->
                  <ellipse cx="58" cy="58" rx="34" ry="16" fill="${c3.hex}" opacity="0.85" />
                </g>

                <!-- ARCHITECTURAL ARC FLOOR LAMP -->
                <g transform="translate(710, 140)">
                  <!-- Lamp Base on Floor -->
                  <ellipse cx="30" cy="275" rx="22" ry="7" fill="#18181b" />
                  <!-- Elegant Curved Arc Stem -->
                  <path d="M30,275 C30,70 15,20 -40,30" fill="none" stroke="#221e1a" stroke-width="4" stroke-linecap="round" />
                  <!-- Parchment Lamp Shade -->
                  <path d="M-55,30 L-25,30 L-20,50 L-60,50 Z" fill="#fff5ea" stroke="#d4c5b2" stroke-width="1.5" />
                  <!-- Inner Light Filament -->
                  <circle cx="-40" cy="42" r="5" fill="${light.lampLightColor}" />
                  <!-- Glowing Cone of Downlight -->
                  <polygon points="-40,48 -140,260 60,260" fill="url(#lampCone)" />
                </g>

                <!-- AMBIENT ATMOSPHERE OVERLAY (Circadian Lighting Filter) -->
                <rect x="0" y="0" width="900" height="520" fill="${light.ambientTint}" pointer-events="none" />
                <rect x="0" y="0" width="900" height="520" fill="${light.floorShine}" mix-blend-mode="overlay" pointer-events="none" />
              </svg>

            </div>
            `}

            <!-- Proportion Legend Bar -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div class="p-3 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface-subtle)] flex items-center gap-3">
                <span class="w-7 h-7 rounded-lg border border-black/10 flex-shrink-0" style="background-color: ${c0.hex};"></span>
                <div>
                  <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)]">60% Wall Envelope</div>
                  <div class="text-xs font-bold text-[var(--wada-text)]">${c0.name}</div>
                  <div class="text-[10px] font-mono-code opacity-75">${c0.hex}</div>
                </div>
              </div>

              <div class="p-3 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface-subtle)] flex items-center gap-3">
                <span class="w-7 h-7 rounded-lg border border-black/10 flex-shrink-0" style="background-color: ${c1.hex};"></span>
                <div>
                  <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)]">30% Sofa Upholstery</div>
                  <div class="text-xs font-bold text-[var(--wada-text)]">${c1.name}</div>
                  <div class="text-[10px] font-mono-code opacity-75">${c1.hex}</div>
                </div>
              </div>

              <div class="p-3 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface-subtle)] flex items-center gap-3">
                <span class="w-7 h-7 rounded-lg border border-black/10 flex-shrink-0" style="background-color: ${c2.hex};"></span>
                <div>
                  <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)]">10% Accent Furniture &amp; Art</div>
                  <div class="text-xs font-bold text-[var(--wada-text)]">${c2.name}</div>
                  <div class="text-[10px] font-mono-code opacity-75">${c2.hex}</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <!-- Right: Material & Architectural Specifications Card (4 Cols) -->
        <div class="lg:col-span-4 flex flex-col gap-5">
          
          <!-- Spec Breakdown Card -->
          <div class="p-6 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-4">
            <div class="flex items-center justify-between pb-3 border-b border-[var(--wada-border)]">
              <h4 class="font-bold text-sm text-[var(--wada-text)]">Architectural FF&amp;E Specification</h4>
              <button class="btn-wada-secondary text-xs flex items-center gap-1" onclick="window.copyInteriorSpec()">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span>Copy Spec</span>
              </button>
            </div>

            <div class="space-y-3 text-xs">
              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Recommended Space Archetype</span>
                <span class="text-[var(--wada-text)] font-semibold text-sm">
                  ${combo.id === 1 ? 'Mid-Century Architectural Living Room' :
        combo.id === 2 ? 'Art Deco Penthouse Dining Salon' :
          combo.id === 3 ? 'Japandi Minimalist Sanctuary Bedroom' :
            combo.id === 5 ? 'Showa Moody Executive Library' :
              combo.id === 11 ? 'Wabi-Sabi Spa Bathroom & Onsen' :
                combo.id === 348 ? 'Sovereign Biophilic Reception Lounge' :
                  'Modern Contemporary Residence / Open Salon'}
                </span>
              </div>

              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Wall &amp; Architectural Envelope (60%)</span>
                <span class="text-[var(--wada-text)] font-medium">
                  Limewash or Roman Clay in <strong>${c0.name}</strong> (${c0.hex}). Light Reflectance Value tuned for diffuse non-glare daylight bounce.
                </span>
              </div>

              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Primary Furniture &amp; Millwork (30%)</span>
                <span class="text-[var(--wada-text)] font-medium">
                  Low-slung modular seating in <strong>${c1.name}</strong> (${c1.hex}) textured bouclé or saddle leather; smoked oak and hinoki joinery.
                </span>
              </div>

              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Accent Decor &amp; Lighting (10%)</span>
                <span class="text-[var(--wada-text)] font-medium">
                  Hand-thrown glazed stoneware in <strong>${c2.name}</strong> (${c2.hex}), brushed unlacquered brass hardware, and hand-knotted wool area rug.
                </span>
              </div>

              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Curated Materials &amp; Textures</span>
                <div class="flex flex-wrap gap-1.5 mt-1.5">
                  <span class="px-2 py-0.5 rounded bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] text-[11px] font-medium">White Oak</span>
                  <span class="px-2 py-0.5 rounded bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] text-[11px] font-medium">Belgian Linen</span>
                  <span class="px-2 py-0.5 rounded bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] text-[11px] font-medium">Honed Travertine</span>
                  <span class="px-2 py-0.5 rounded bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] text-[11px] font-medium">Unlacquered Brass</span>
                  <span class="px-2 py-0.5 rounded bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] text-[11px] font-medium">Washi Paper</span>
                </div>
              </div>
            </div>

            <div class="pt-3 border-t border-[var(--wada-border)] flex items-center justify-between">
              <a href="docs/INTERIOR_DESIGN_GUIDE.md" target="_blank" class="text-xs font-bold text-[var(--wada-vermilion)] hover:underline flex items-center gap-1">
                <span>Read Full Interior Guide (.md)</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>

        </div>

      </div>
    `;
  }

  // --- SUB-VIEW: FASHION & DRESS STYLING ---
  function renderFashionView(combo, c0, c1, c2, c3) {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">

        <!-- Left: Interactive SVG Outfit Mannequin Stage (7 Cols) -->
        <div class="lg:col-span-7 flex flex-col gap-4">
          <div class="p-6 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-4">
            
            <!-- Stage Header Toolbar -->
            <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--wada-border)]">
              <div>
                <h4 class="font-bold text-sm text-[var(--wada-text)] flex items-center gap-2">
                  <span>Apparel &amp; Wardrobe Mannequin</span>
                  <span class="text-[10px] font-mono-code font-bold uppercase px-2 py-0.5 rounded-full bg-[var(--wada-surface-subtle)] text-[var(--wada-text-muted)] border border-[var(--wada-border)]">70-20-10 Rule</span>
                </h4>
                <p class="text-xs text-[var(--wada-text-muted)] mt-0.5">
                  Inspired by Sanzo Wada's 1954 Academy Award for Best Costume Design.
                </p>
              </div>

              <!-- 3D vs 2D & Silhouette Selector -->
              <div class="flex items-center gap-2 flex-wrap">
                <div class="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] text-xs">
                  <button class="px-2.5 py-1 rounded font-semibold transition-all flex items-center gap-1.5 ${realWorld3DMode === '3d' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setRealWorld3DMode('3d')">
                    ${ICONS.cube3d}
                    <span>3D Mannequin</span>
                  </button>
                  <button class="px-2.5 py-1 rounded font-semibold transition-all flex items-center gap-1.5 ${realWorld3DMode === '2d' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setRealWorld3DMode('2d')">
                    ${ICONS.blueprint2d}
                    <span>2D Runway</span>
                  </button>
                </div>

                <div class="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 text-xs">
                  ${[
          ['smart', `${ICONS.silhouette} <span>Smart Casual</span>`],
          ['streetwear', `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg> <span>Workwear</span>`],
          ['robe', `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3v18"/><path d="M18 3v18"/><path d="M6 8h12"/><path d="M6 16h12"/></svg> <span>Kimono</span>`]
        ].map(([key, label]) => `
                    <button class="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${fashionSilhouette === key ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] border-[var(--wada-btn-primary-bg)] shadow-xs' : 'bg-[var(--wada-surface-subtle)] text-[var(--wada-text-muted)] border-[var(--wada-border)] hover:text-[var(--wada-text)] hover:bg-[var(--wada-surface-hover)]'}" onclick="window.setFashionSilhouette('${key}')">
                      ${label}
                    </button>
                  `).join('')}

                  <button class="btn-wada-secondary text-xs sm:text-sm py-1.5 px-3 rounded-xl font-bold flex items-center gap-1.5 flex-shrink-0 shadow-xs" onclick="window.triggerFashionModelUpload()" title="Load custom realistic 3D human person (.glb / .gltf)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    <span>${customFashionModel ? 'Change 3D Person' : 'Load 3D Person (.glb)'}</span>
                  </button>

                  ${customFashionModel ? `
                    <button class="btn-wada-secondary text-xs py-1.5 px-2 rounded-xl text-rose-500 hover:text-rose-600 shadow-xs flex-shrink-0" onclick="window.resetFashionModel()" title="Reset to procedural silhouette">
                      ${ICONS.close}
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>

            <!-- Stage: 3D or 2D -->
            ${realWorld3DMode === '3d' ? `
              <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--wada-border)] bg-[#121215] shadow-inner select-none flex flex-col" style="aspect-ratio: 16/9; min-height: 380px;">
                <div id="fashion-3d-lab-stage" class="w-full h-full flex-1"></div>
                <!-- Top-Left Interaction Status Badge -->
                <div class="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 pointer-events-none z-10 flex items-center gap-1.5">
                  <span class="text-[10px] sm:text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white/90 border border-white/10 flex items-center gap-1.5 shadow-sm">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span class="hidden sm:inline">Human Runway Model • Click garments to copy hex</span>
                    <span class="sm:hidden">Tap garments to inspect</span>
                  </span>
                </div>
                <!-- Centered Responsive Floating Dock (Prominent & Thumb-Friendly) -->
                <div class="absolute bottom-2.5 sm:bottom-3 inset-x-2 sm:inset-x-3 flex justify-center pointer-events-none z-10">
                  <div class="flex items-center gap-1.5 bg-black/90 backdrop-blur-md p-1.5 sm:p-2 rounded-2xl border border-white/20 shadow-2xl overflow-x-auto no-scrollbar pointer-events-auto max-w-full">
                    <span class="text-xs font-mono-code text-white/70 px-2.5 py-1 flex items-center gap-1.5 whitespace-nowrap hidden sm:flex flex-shrink-0">
                      ${ICONS.orbit}
                      <span>Orbit</span>
                    </span>
                    <div class="w-px h-4 bg-white/25 my-auto flex-shrink-0 hidden sm:block"></div>
                    <button class="btn-3d-autorotate px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold ${current3DAutoRotate ? 'bg-[var(--wada-vermilion)] text-white shadow-md' : 'text-white/90 hover:text-white bg-white/10 hover:bg-white/20'} transition-all flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.toggle3DAutoRotate()" title="Turntable 360° Auto-Rotate">
                      ${ICONS.turntable}
                      <span>Rotate</span>
                    </button>
                    <div class="w-px h-4 bg-white/25 my-auto flex-shrink-0"></div>
                    <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('full')">
                      <span class="sm:hidden">Full</span><span class="hidden sm:inline">Full Body</span>
                    </button>
                    <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('angle')">
                      <span class="sm:hidden">Runway</span><span class="hidden sm:inline">Front Runway</span>
                    </button>
                    <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('side')">
                      <span class="sm:hidden">Profile</span><span class="hidden sm:inline">Profile</span>
                    </button>
                    <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('torso')">
                      <span class="sm:hidden">Torso</span><span class="hidden sm:inline">Torso</span>
                    </button>
                  </div>
                </div>
              </div>
            ` : `
            <!-- THE VECTOR FASHION MANNEQUIN SVG -->
            <div class="relative w-full rounded-xl overflow-hidden border border-[var(--wada-border)] bg-[#17171a] shadow-inner select-none flex items-center justify-center p-4" style="aspect-ratio: 600 / 600;">
              
              <svg viewBox="0 0 600 600" class="w-full h-full max-h-[560px]" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <!-- Studio Pedestal Gradient -->
                  <radialGradient id="mannequinPedestal" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#323238" />
                    <stop offset="100%" stop-color="#17171a" />
                  </radialGradient>

                  <!-- Fabric Texture Overlay -->
                  <linearGradient id="fabricShading" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.12" />
                    <stop offset="50%" stop-color="#000000" stop-opacity="0" />
                    <stop offset="100%" stop-color="#000000" stop-opacity="0.25" />
                  </linearGradient>
                </defs>

                <!-- Studio Backdrop & Pedestal -->
                <ellipse cx="300" cy="545" rx="190" ry="24" fill="url(#mannequinPedestal)" />
                <ellipse cx="300" cy="545" rx="140" ry="16" fill="#0d0d0f" opacity="0.6" />

                <!-- MANNEQUIN HEAD & NECK (Minimalist Silhouette) -->
                <ellipse cx="300" cy="85" rx="32" ry="42" fill="#d9d2c5" />
                <path d="M288,122 L312,122 L316,150 L284,150 Z" fill="#c4bcad" />

                ${fashionSilhouette === 'smart' ? `
                  <!-- ============================================== -->
                  <!-- 1. TAILORED SMART CASUAL SILHOUETTE            -->
                  <!-- ============================================== -->
                  
                  <!-- INNER SHIRT & TIE (20% LAYER - Color c1) -->
                  <g>
                    <!-- Shirt Collar & Chest -->
                    <polygon points="275,150 325,150 335,270 265,270" fill="${c1.hex}" />
                    <polygon points="275,150 300,180 280,180" fill="#ffffff" />
                    <polygon points="325,150 300,180 320,180" fill="#ffffff" />
                    <!-- Woven Silk Tie (Color c2 - 10% Accent) -->
                    <polygon points="296,178 304,178 308,275 300,295 292,275" fill="${c2.hex}" />
                  </g>

                  <!-- TAILORED TROUSERS (Color c2 or c0) -->
                  <g>
                    <polygon points="245,310 355,310 365,490 325,490 300,360 275,490 235,490" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <!-- Center Crease Lines -->
                    <line x1="255" y1="330" x2="255" y2="485" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5" />
                    <line x1="345" y1="330" x2="345" y2="485" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5" />
                  </g>

                  <!-- TAILORED OVERCOAT / BLAZER (70% FOUNDATION - Color c0) -->
                  <g>
                    <!-- Left Shoulder & Coat Panel -->
                    <path d="M285,150 L210,180 L195,360 L260,370 L275,220 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <!-- Right Shoulder & Coat Panel -->
                    <path d="M315,150 L390,180 L405,360 L340,370 L325,220 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <!-- Left Lapel -->
                    <polygon points="280,150 250,225 285,250 270,195" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" />
                    <!-- Right Lapel -->
                    <polygon points="320,150 350,225 315,250 330,195" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" />
                    <!-- Silk Pocket Square (Color c3 or c1) -->
                    <polygon points="345,230 360,220 365,232" fill="${c3.hex}" />
                    <!-- Coat Sleeves & Hands -->
                    <path d="M210,180 L175,320 L205,330 L230,220 Z" fill="${c0.hex}" />
                    <ellipse cx="178" cy="335" rx="10" ry="14" fill="#d9d2c5" />
                    <path d="M390,180 L425,320 L395,330 L370,220 Z" fill="${c0.hex}" />
                    <ellipse cx="422" cy="335" rx="10" ry="14" fill="#d9d2c5" />
                  </g>

                  <!-- LEATHER TOTE BAG (Color c1 or c2) -->
                  <g transform="translate(145, 330)">
                    <rect x="0" y="20" width="45" height="55" rx="5" fill="${c1.hex}" stroke="#000000" stroke-opacity="0.3" stroke-width="2" />
                    <path d="M12,20 C12,0 33,0 33,20" fill="none" stroke="#221e1a" stroke-width="3" />
                  </g>

                  <!-- DRESS SHOES / LOAFERS -->
                  <g>
                    <!-- Left Loafer -->
                    <path d="M232,490 L260,490 C265,510 240,520 220,520 L220,505 Z" fill="#1f1a16" />
                    <ellipse cx="235" cy="505" rx="12" ry="4" fill="#ffffff" opacity="0.2" />
                    <!-- Right Loafer -->
                    <path d="M368,490 L340,490 C335,510 360,520 380,520 L380,505 Z" fill="#1f1a16" />
                    <ellipse cx="365" cy="505" rx="12" ry="4" fill="#ffffff" opacity="0.2" />
                  </g>
                ` : fashionSilhouette === 'streetwear' ? `
                  <!-- ============================================== -->
                  <!-- 2. JAPANESE WORKWEAR & STREETWEAR SILHOUETTE   -->
                  <!-- ============================================== -->
                  
                  <!-- OVERSIZED HEAVYWEIGHT TEE (Color c1 - 20% Layer) -->
                  <path d="M250,155 L350,155 L365,300 L235,300 Z" fill="${c1.hex}" />
                  <polygon points="275,155 325,155 300,175" fill="#ffffff" opacity="0.25" />

                  <!-- RELAXED WIDE-LEG CARGO PANTS (Color c2) -->
                  <g>
                    <polygon points="230,290 370,290 380,495 330,495 300,340 270,495 220,495" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.25" stroke-width="2" />
                    <!-- Cargo Pocket Flaps -->
                    <rect x="215" y="360" width="28" height="38" rx="4" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.2" />
                    <rect x="357" y="360" width="28" height="38" rx="4" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.2" />
                  </g>

                  <!-- BOXY UTILITY CHORE JACKET (Color c0 - 70% Foundation) -->
                  <g>
                    <path d="M270,150 L190,185 L180,335 L245,340 L260,200 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <path d="M330,150 L410,185 L420,335 L355,340 L340,200 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <!-- Workwear Pockets -->
                    <rect x="195" y="270" width="38" height="42" rx="4" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" />
                    <rect x="367" y="270" width="38" height="42" rx="4" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" />
                    <!-- Sleeves -->
                    <path d="M190,185 L155,310 L185,320 L210,210 Z" fill="${c0.hex}" />
                    <path d="M410,185 L445,310 L415,320 L390,210 Z" fill="${c0.hex}" />
                  </g>

                  <!-- KNIT BEANIE (Color c3 or c0) -->
                  <path d="M265,75 C265,45 335,45 335,75 Z" fill="${c3.hex}" />
                  <rect x="260" y="70" width="80" height="14" rx="4" fill="${c3.hex}" stroke="#000000" stroke-opacity="0.2" />

                  <!-- RETRO MULTI-PANEL SNEAKERS -->
                  <g>
                    <!-- Left Sneaker -->
                    <path d="M215,495 L265,495 C270,515 235,525 210,525 Z" fill="#ffffff" stroke="#121215" stroke-width="2" />
                    <rect x="220" y="500" width="30" height="8" rx="2" fill="${c0.hex}" />
                    <!-- Right Sneaker -->
                    <path d="M385,495 L335,495 C330,515 365,525 390,525 Z" fill="#ffffff" stroke="#121215" stroke-width="2" />
                    <rect x="350" y="500" width="30" height="8" rx="2" fill="${c0.hex}" />
                  </g>
                ` : `
                  <!-- ============================================== -->
                  <!-- 3. MODERN HAORI & KIMONO DRAPED SILHOUETTE     -->
                  <!-- ============================================== -->
                  
                  <!-- INNER KIMONO TUNIC (Color c1) -->
                  <g>
                    <polygon points="260,150 340,150 360,340 240,340" fill="${c1.hex}" />
                    <polygon points="260,150 320,240 280,240" fill="#fdfbf7" />
                    <!-- WOVEN OBI SASH WRAP (Color c3 or c2) -->
                    <rect x="245" y="275" width="110" height="35" rx="3" fill="${c3.hex}" stroke="#000000" stroke-opacity="0.25" stroke-width="1.5" />
                  </g>

                  <!-- WIDE HAKAMA PLEATED TROUSERS (Color c2) -->
                  <g>
                    <polygon points="245,310 355,310 395,505 325,505 300,360 275,505 205,505" fill="${c2.hex}" stroke="#000000" stroke-opacity="0.2" stroke-width="2" />
                    <line x1="250" y1="320" x2="235" y2="500" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />
                    <line x1="350" y1="320" x2="365" y2="500" stroke="#000000" stroke-opacity="0.15" stroke-width="2" />
                  </g>

                  <!-- FLOWING MODERNIST HAORI JACKET (Color c0 - 70% Foundation) -->
                  <g>
                    <path d="M260,150 L160,195 L145,390 L235,395 L255,240 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" stroke-width="2" />
                    <path d="M340,150 L440,195 L455,390 L365,395 L345,240 Z" fill="${c0.hex}" stroke="#000000" stroke-opacity="0.25" stroke-width="2" />
                    <!-- Wide Draped Kimono Sleeves -->
                    <path d="M160,195 L105,340 L165,360 L190,230 Z" fill="${c0.hex}" />
                    <path d="M440,195 L495,340 L435,360 L410,230 Z" fill="${c0.hex}" />
                    <!-- Haori Collar Lapel Trim -->
                    <polygon points="260,150 245,395 258,395 272,150" fill="${c2.hex}" />
                    <polygon points="340,150 355,395 342,395 328,150" fill="${c2.hex}" />
                  </g>

                  <!-- LEATHER TABI BOOTS -->
                  <g>
                    <!-- Left Tabi Boot -->
                    <path d="M205,505 L235,505 C238,525 210,530 195,530 Z" fill="#1c1c1f" />
                    <!-- Right Tabi Boot -->
                    <path d="M395,505 L365,505 C362,525 390,530 405,530 Z" fill="#1c1c1f" />
                  </g>
                `}

              </svg>

            </div>
            `}

            <!-- Sartorial 70-20-10 Legend Strip -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div class="p-3 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface-subtle)] flex items-center gap-3">
                <span class="w-7 h-7 rounded-lg border border-black/10 flex-shrink-0" style="background-color: ${c0.hex};"></span>
                <div>
                  <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)]">70% Foundation Outer</div>
                  <div class="text-xs font-bold text-[var(--wada-text)]">${c0.name}</div>
                  <div class="text-[10px] font-mono-code opacity-75">${c0.hex}</div>
                </div>
              </div>

              <div class="p-3 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface-subtle)] flex items-center gap-3">
                <span class="w-7 h-7 rounded-lg border border-black/10 flex-shrink-0" style="background-color: ${c1.hex};"></span>
                <div>
                  <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)]">20% Inner Layer</div>
                  <div class="text-xs font-bold text-[var(--wada-text)]">${c1.name}</div>
                  <div class="text-[10px] font-mono-code opacity-75">${c1.hex}</div>
                </div>
              </div>

              <div class="p-3 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface-subtle)] flex items-center gap-3">
                <span class="w-7 h-7 rounded-lg border border-black/10 flex-shrink-0" style="background-color: ${c2.hex};"></span>
                <div>
                  <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)]">10% Punctuation &amp; Pants</div>
                  <div class="text-xs font-bold text-[var(--wada-text)]">${c2.name}</div>
                  <div class="text-[10px] font-mono-code opacity-75">${c2.hex}</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <!-- Right: Sartorial Specs Card (5 Cols) -->
        <div class="lg:col-span-5 flex flex-col gap-5">
          
          <div class="p-6 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-4">
            <div class="flex items-center justify-between pb-3 border-b border-[var(--wada-border)]">
              <h4 class="font-bold text-sm text-[var(--wada-text)]">Sartorial Formula &amp; Wardrobe Guide</h4>
              <button class="btn-wada-secondary text-xs flex items-center gap-1" onclick="window.copyFashionSpec()">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span>Copy Outfit Spec</span>
              </button>
            </div>

            <div class="space-y-3.5 text-xs">
              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Style Archetype</span>
                <span class="text-[var(--wada-text)] font-semibold text-sm">
                  ${fashionSilhouette === 'smart' ? 'Tokyo Creative Director & Tailored Sartorialism' :
        fashionSilhouette === 'streetwear' ? 'Japanese Modern Utilitarian & Workwear' :
          'Avant-Garde Draped Haori & Minimalist Kimono'}
                </span>
              </div>

              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Outerwear Foundation (70%)</span>
                <span class="text-[var(--wada-text)] font-medium">
                  Heavyweight Irish linen or wool melton in <strong>${c0.name}</strong> (${c0.hex}). Creates the dominant architectural silhouette.
                </span>
              </div>

              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Inner Focal Layer (20%)</span>
                <span class="text-[var(--wada-text)] font-medium">
                  Fine-gauge merino knit or poplin shirting in <strong>${c1.name}</strong> (${c1.hex}). Provides visual breathing room and high-frequency harmony.
                </span>
              </div>

              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Trousers &amp; Footwear Punctuation (10%)</span>
                <span class="text-[var(--wada-text)] font-medium">
                  Tailored trousers in <strong>${c2.name}</strong> (${c2.hex}), grounded by burnished cordovan calfskin footwear and silk accessories.
                </span>
              </div>

              <div>
                <span class="text-[var(--wada-text-subtle)] font-bold uppercase text-[10px] block">Recommended Fabric Weights &amp; Textures</span>
                <div class="grid grid-cols-2 gap-2 mt-1.5">
                  <div class="p-2 rounded-lg bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)]">
                    <span class="font-bold text-[11px] block">Outer Layer</span>
                    <span class="text-[10px] text-[var(--wada-text-muted)]">380gsm Melton Wool / Raw Selvedge Twill</span>
                  </div>
                  <div class="p-2 rounded-lg bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)]">
                    <span class="font-bold text-[11px] block">Base Layer</span>
                    <span class="text-[10px] text-[var(--wada-text-muted)]">240gsm Combed Cotton / Mulberry Silk</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="pt-3 border-t border-[var(--wada-border)] flex items-center justify-between">
              <a href="docs/FASHION_STYLING_GUIDE.md" target="_blank" class="text-xs font-bold text-[var(--wada-vermilion)] hover:underline flex items-center gap-1">
                <span>Read Full Fashion Guide (.md)</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>

        </div>

      </div>
    `;
  }

  // --- SUB-VIEW: DESIGN GUIDES & DOCUMENTATION (.MD) ---
  function renderDocsView(combo) {
    return `
      <div class="flex flex-col gap-6">

        <div class="p-5 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="hanko-seal text-xs py-1 px-2.5">指針帖</span>
            <div>
              <h4 class="font-bold text-base text-[var(--wada-text)]">Sanzo Wada Architectural &amp; Styling Specifications (.md)</h4>
              <p class="text-xs text-[var(--wada-text-muted)] mt-0.5">Three complete, standalone design manuals available in native GitHub Markdown and local text format.</p>
            </div>
          </div>
          <a href="https://github.com/kaushalboii/color-combinations" target="_blank" class="btn-wada-secondary text-xs flex items-center justify-center gap-1.5 whitespace-nowrap self-start sm:self-auto py-2 px-3.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            <span>View GitHub Repository</span>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <!-- Doc 1: Interior Design Guide -->
          <div class="p-6 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col justify-between gap-5">
            <div>
              <div class="flex items-center gap-2 mb-2.5">
                <span class="hanko-seal text-[10px] py-0.5 px-2">空間指針</span>
                <span class="text-[11px] font-mono-code text-[var(--wada-text-muted)]">INTERIOR_DESIGN_GUIDE.md</span>
              </div>
              <h3 class="font-bold text-base text-[var(--wada-text)]">Interior Design &amp; Architectural Manual</h3>
              <p class="text-xs text-[var(--wada-text-muted)] mt-2 leading-relaxed">
                Comprehensive guide to the 60-30-10 rule, 5 room blueprints (Living Room, Bedroom, Kitchen, Library, Spa Onsen Bath), material translations (oak, walnut, travertine, brass, washi), and lighting color temperatures (2200K–5000K).
              </p>
            </div>
            <div class="pt-4 border-t border-[var(--wada-border)] flex flex-col gap-2">
              <a href="https://github.com/kaushalboii/color-combinations/blob/main/INTERIOR_DESIGN_GUIDE.md" target="_blank" class="btn-wada-primary text-xs w-full text-center py-2 flex items-center justify-center gap-1.5 shadow-xs">
                <span>Read Formatted on GitHub (.md)</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
              </a>
              <a href="INTERIOR_DESIGN_GUIDE.md" target="_blank" class="btn-wada-secondary text-[11px] w-full text-center py-1.5 flex items-center justify-center gap-1 font-mono-code">
                <span>Open Local File</span>
              </a>
            </div>
          </div>

          <!-- Doc 2: Fashion Styling Guide -->
          <div class="p-6 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col justify-between gap-5">
            <div>
              <div class="flex items-center gap-2 mb-2.5">
                <span class="hanko-seal text-[10px] py-0.5 px-2">服飾指針</span>
                <span class="text-[11px] font-mono-code text-[var(--wada-text-muted)]">FASHION_STYLING_GUIDE.md</span>
              </div>
              <h3 class="font-bold text-base text-[var(--wada-text)]">Fashion Styling &amp; Apparel Guide</h3>
              <p class="text-xs text-[var(--wada-text-muted)] mt-2 leading-relaxed">
                Sartorial rules celebrating Wada's 1954 Oscar-winning costume design for <em>Gate of Hell</em>. Explores the 70-20-10 wardrobe ratio, fabric physics (melton wool, mulberry silk, Irish linen, cordovan leather), and 10-piece capsule wardrobes.
              </p>
            </div>
            <div class="pt-4 border-t border-[var(--wada-border)] flex flex-col gap-2">
              <a href="https://github.com/kaushalboii/color-combinations/blob/main/FASHION_STYLING_GUIDE.md" target="_blank" class="btn-wada-primary text-xs w-full text-center py-2 flex items-center justify-center gap-1.5 shadow-xs">
                <span>Read Formatted on GitHub (.md)</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
              </a>
              <a href="FASHION_STYLING_GUIDE.md" target="_blank" class="btn-wada-secondary text-[11px] w-full text-center py-1.5 flex items-center justify-center gap-1 font-mono-code">
                <span>Open Local File</span>
              </a>
            </div>
          </div>

          <!-- Doc 3: Color Combinations Lookbook -->
          <div class="p-6 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col justify-between gap-5">
            <div>
              <div class="flex items-center gap-2 mb-2.5">
                <span class="hanko-seal text-[10px] py-0.5 px-2">配色見本帖</span>
                <span class="text-[11px] font-mono-code text-[var(--wada-text-muted)]">COLOR_COMBINATIONS_LOOKBOOK.md</span>
              </div>
              <h3 class="font-bold text-base text-[var(--wada-text)]">Design Lookbook: Interiors &amp; Outfits</h3>
              <p class="text-xs text-[var(--wada-text-muted)] mt-2 leading-relaxed">
                Curated master lookbook covering 25+ iconic Wada combinations across 2, 3, and 4-color palettes. Each palette features an exact Interior Blueprint + Complete Outfit Formulation with material and fabric specs.
              </p>
            </div>
            <div class="pt-4 border-t border-[var(--wada-border)] flex flex-col gap-2">
              <a href="https://github.com/kaushalboii/color-combinations/blob/main/COLOR_COMBINATIONS_LOOKBOOK.md" target="_blank" class="btn-wada-primary text-xs w-full text-center py-2 flex items-center justify-center gap-1.5 shadow-xs">
                <span>Read Formatted on GitHub (.md)</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
              </a>
              <a href="COLOR_COMBINATIONS_LOOKBOOK.md" target="_blank" class="btn-wada-secondary text-[11px] w-full text-center py-1.5 flex items-center justify-center gap-1 font-mono-code">
                <span>Open Local File</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    `;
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
    const surfaceBg = isDark ? '#161619' : '#ffffff';
    const surfaceText = isDark ? '#f4f4f6' : '#18181b';
    const surfaceMuted = isDark ? '#a1a1aa' : '#71717a';
    const surfaceBorder = isDark ? '#29292e' : '#e4e4e7';

    lab.innerHTML = `
      <div class="flex flex-col gap-6">
        <!-- Lab Header Toolbar -->
        <div class="flex flex-wrap items-center justify-between gap-4 p-4 bg-[var(--wada-surface)] rounded-xl border border-[var(--wada-border)]">
          <div class="flex items-center gap-3">
            <span class="font-mono-code text-lg font-bold text-[var(--wada-text)]">Palette #${combo.id}</span>
            <div class="flex h-5 w-20 rounded overflow-hidden">
              ${c.map((col) => `<span class="flex-1" style="background-color: ${col.hex}"></span>`).join('')}
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-[var(--wada-text-muted)]">Surface Theme:</span>
            <button class="btn-wada-secondary text-xs ${!isDark ? 'btn-wada-primary' : ''}" onclick="window.setSimulatorTheme('light')">Light Surface</button>
            <button class="btn-wada-secondary text-xs ${isDark ? 'btn-wada-primary' : ''}" onclick="window.setSimulatorTheme('dark')">Dark Surface</button>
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
              <div class="h-16 w-full rounded-lg mb-5 flex items-end gap-2 p-2" style="background: rgba(0,0,0,0.04);">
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
                <button class="text-xs flex items-center" style="color: ${primary.hex};">${ICONS.heart(true)}</button>
              </div>
              <p class="text-xs mb-4" style="color: ${surfaceMuted};">Sanzo Wada Collection (1930s)</p>
              <div class="w-full h-1.5 rounded-full mb-4 overflow-hidden" style="background: rgba(0,0,0,0.08);">
                <div class="h-full rounded-full" style="width: 62%; background-color: ${primary.hex};"></div>
              </div>
              <div class="flex justify-between items-center text-xs font-mono-code" style="color: ${surfaceMuted};">
                <span>02:18</span>
                <div class="flex gap-4 items-center">
                  <button class="hover:opacity-80 flex items-center" title="Previous">${ICONS.mediaPrev}</button>
                  <button class="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md" style="background-color: ${primary.hex};" title="Play">${ICONS.mediaPlay}</button>
                  <button class="hover:opacity-80 flex items-center" title="Next">${ICONS.mediaNext}</button>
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
                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded" style="background-color: ${primary.hex}25; color: ${primary.hex};">Artisan Edition</span>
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
                <span class="text-xs font-serif text-[var(--wada-text-muted)]">昭和初期の配色設計</span>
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
                <div class="font-serif-jp text-xs tracking-widest text-[var(--wada-text-muted)]">A DICTIONARY OF COLOR COMBINATIONS</div>
                <h2 class="font-serif-jp text-3xl font-extrabold mt-1 text-[var(--wada-text)] tracking-wide">№ ${combo.id}</h2>
              </div>
              <div class="text-right font-mono-code text-xs text-[var(--wada-text-muted)]">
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
            <div class="z-10 bg-[var(--wada-surface)]/95 backdrop-blur-md p-4 rounded-xl border border-[var(--wada-border)]">
              <div class="flex h-6 rounded-md overflow-hidden mb-2 shadow-inner">
                ${c.map((col) => `<span class="flex-1" style="background-color: ${col.hex};"></span>`).join('')}
              </div>
              <div class="text-xs font-serif-jp text-[var(--wada-text)] flex justify-between font-bold">
                <span>${combo.color_names.join(' ・ ')}</span>
              </div>
            </div>
          </div>

          <div class="mt-4 flex gap-3">
            <button class="btn-wada-primary text-xs" onclick="window.downloadPaletteCardPng(${combo.id})">
              ${ICONS.download}
              <span>Download High-Res Poster (PNG)</span>
            </button>
          </div>
        </div>

        <!-- Generative Gradient Studio -->
        <div class="flex flex-col gap-6">
          <div class="bg-[var(--wada-surface)] p-6 rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-4">
            <h3 class="font-bold text-base text-[var(--wada-text)]">CSS Mesh Gradient</h3>
            <div class="w-full h-44 rounded-xl shadow-inner border border-black/10 transition-all" style="background: ${gradientCss};"></div>
            <div class="flex justify-between items-center mt-1">
              <span class="text-xs font-mono-code text-[var(--wada-text-muted)] truncate max-w-xs">${gradientCss}</span>
              <button class="btn-wada-secondary text-xs" onclick="window.copyText('background: ${gradientCss};', 'Copied CSS Mesh Gradient!')">
                ${ICONS.copy}
                <span>Copy CSS</span>
              </button>
            </div>
          </div>

          <div class="bg-[var(--wada-surface)] p-6 rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-3">
            <h3 class="font-bold text-base text-[var(--wada-text)]">Color DNA</h3>
            ${c.map((col) => `
              <div class="flex items-center justify-between p-2.5 rounded-lg border border-[var(--wada-border)] bg-[var(--wada-surface-subtle)]">
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-md border" style="background-color: ${col.hex};"></span>
                  <span class="text-xs font-bold text-[var(--wada-text)]">${col.name}</span>
                </div>
                <div class="flex items-center gap-3 font-mono-code text-xs text-[var(--wada-text-muted)]">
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
        <div class="p-4 bg-[var(--wada-surface)] rounded-xl border border-[var(--wada-border)] flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div>
            <h4 class="font-bold text-sm text-[var(--wada-text)]">Color Vision Simulator</h4>
            <p class="text-xs text-[var(--wada-text-muted)]">Preview Palette #${combo.id} as perceived by individuals with color vision deficiencies.</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${[
        ['normal', 'Normal Vision'],
        ['protanopia', 'Protanopia (Red-blind)'],
        ['deuteranopia', 'Deuteranopia (Green-blind)'],
        ['tritanopia', 'Tritanopia (Blue-blind)'],
        ['achromatopsia', 'Achromatopsia (Monochrome)']
      ].map(([key, name]) => `
              <button class="btn-wada-secondary text-xs ${visionFilter === key ? 'btn-wada-primary' : ''}" onclick="window.setVisionFilter('${key}')">${name}</button>
            `).join('')}
          </div>
        </div>

        <!-- Simulated Swatches Bar -->
        <div class="bg-[var(--wada-surface)] p-6 rounded-2xl border border-[var(--wada-border)] shadow-sm">
          <div class="text-xs font-bold uppercase tracking-wider text-[var(--wada-text-subtle)] mb-3">Simulated Spectrum (${visionFilter.toUpperCase()})</div>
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
        <div class="bg-[var(--wada-surface)] p-6 rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-4">
          <div class="flex justify-between items-center">
            <div>
              <h4 class="font-bold text-sm text-[var(--wada-text)]">WCAG 2.1 Pairwise Contrast Matrix</h4>
              <p class="text-xs text-[var(--wada-text-muted)] mt-0.5">Tested against normal body text (4.5:1 AA / 7.0:1 AAA) and large display text (3.0:1).</p>
            </div>
            <span class="text-xs font-mono-code font-bold bg-[var(--wada-surface-subtle)] text-[var(--wada-text)] px-2.5 py-1 rounded-md border border-[var(--wada-border)]">Max Contrast: ${combo.max_contrast}:1</span>
          </div>

          <div class="overflow-x-auto border border-[var(--wada-border)] rounded-xl">
            <table class="w-full text-left border-collapse text-xs">
              <thead class="bg-[var(--wada-surface-subtle)] border-b border-[var(--wada-border)] uppercase tracking-wider text-[var(--wada-text-muted)] font-semibold">
                <tr>
                  <th class="p-3.5">Color Pair</th>
                  <th class="p-3.5">Contrast Ratio</th>
                  <th class="p-3.5">WCAG AA</th>
                  <th class="p-3.5">WCAG AAA</th>
                  <th class="p-3.5">Live Text Preview</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--wada-border)]">
                ${(combo.contrasts || []).map((ct) => {
        const c1 = combo.colors[ct.pair[0]];
        const c2 = combo.colors[ct.pair[1]];
        return `
                    <tr>
                      <td class="p-3.5">
                        <div class="flex items-center gap-2">
                          <span class="w-4 h-4 rounded-full border border-black/10" style="background-color: ${c1.hex};"></span>
                          <span class="font-bold text-[var(--wada-text)]">${c1.name}</span>
                          <span class="text-[var(--wada-text-subtle)]">vs</span>
                          <span class="w-4 h-4 rounded-full border border-black/10" style="background-color: ${c2.hex};"></span>
                          <span class="font-bold text-[var(--wada-text)]">${c2.name}</span>
                        </div>
                      </td>
                      <td class="p-3.5 font-mono-code font-bold text-[var(--wada-text)] text-sm">${ct.ratio}:1</td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded text-[11px] font-bold ${ct.wcag_aa ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'}">
                          ${ct.wcag_aa ? `<span class="inline-flex items-center gap-1">${ICONS.check} PASS</span>` : `<span class="inline-flex items-center gap-1">${ICONS.close} FAIL</span>`}
                        </span>
                      </td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded text-[11px] font-bold ${ct.wcag_aaa ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'}">
                          ${ct.wcag_aaa ? `<span class="inline-flex items-center gap-1">${ICONS.check} PASS</span>` : `<span class="inline-flex items-center gap-1">${ICONS.close} FAIL</span>`}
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

  // Copy Palette Export Snippet
  function copyPaletteExport(type) {
    const combo = currentPalette;
    if (!combo) return;
    if (type === 'css') {
      const code = `:root {\n` + combo.colors.map((c, i) => `  --wada-color-${i + 1}: ${c.hex}; /* ${c.name} */`).join('\n') + `\n}`;
      copyText(code, `Copied Palette #${combo.id} CSS Variables!`);
    } else if (type === 'tailwind') {
      const code = `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n        wada: {\n` + combo.colors.map((c, i) => `          '${i + 1}': '${c.hex}', // ${c.name}`).join('\n') + `\n        }\n      }\n    }\n  }\n};`;
      copyText(code, `Copied Palette #${combo.id} Tailwind Config!`);
    } else if (type === 'scss') {
      const code = combo.colors.map((c, i) => `$wada-color-${i + 1}: ${c.hex}; // ${c.name}`).join('\n');
      copyText(code, `Copied Palette #${combo.id} SCSS Variables!`);
    } else if (type === 'json') {
      const code = JSON.stringify(combo, null, 2);
      copyText(code, `Copied Palette #${combo.id} JSON Data!`);
    }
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
        <div class="bg-[var(--wada-surface)] p-6 rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="font-bold text-xs uppercase tracking-wider text-[var(--wada-text-subtle)]">CSS Custom Properties</span>
            <button class="btn-wada-secondary text-xs" onclick="window.copyPaletteExport('css')">${ICONS.copy}<span>Copy CSS</span></button>
          </div>
          <pre class="bg-[var(--wada-code-bg)] text-[var(--wada-code-text)] p-4 rounded-xl text-xs font-mono-code overflow-x-auto border border-[var(--wada-border)]"><code>${cssCode}</code></pre>
        </div>

        <!-- Tailwind Configuration -->
        <div class="bg-[var(--wada-surface)] p-6 rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="font-bold text-xs uppercase tracking-wider text-[var(--wada-text-subtle)]">Tailwind Config Preset</span>
            <button class="btn-wada-secondary text-xs" onclick="window.copyPaletteExport('tailwind')">${ICONS.copy}<span>Copy Tailwind</span></button>
          </div>
          <pre class="bg-[var(--wada-code-bg)] text-[var(--wada-code-text)] p-4 rounded-xl text-xs font-mono-code overflow-x-auto border border-[var(--wada-border)]"><code>${tailwindCode}</code></pre>
        </div>

        <!-- SCSS Variables -->
        <div class="bg-[var(--wada-surface)] p-6 rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="font-bold text-xs uppercase tracking-wider text-[var(--wada-text-subtle)]">SCSS / SASS Variables</span>
            <button class="btn-wada-secondary text-xs" onclick="window.copyPaletteExport('scss')">${ICONS.copy}<span>Copy SCSS</span></button>
          </div>
          <pre class="bg-[var(--wada-code-bg)] text-[var(--wada-code-text)] p-4 rounded-xl text-xs font-mono-code overflow-x-auto border border-[var(--wada-border)]"><code>${scssCode}</code></pre>
        </div>

        <!-- Raw JSON -->
        <div class="bg-[var(--wada-surface)] p-6 rounded-2xl border border-[var(--wada-border)] shadow-sm flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="font-bold text-xs uppercase tracking-wider text-[var(--wada-text-subtle)]">JSON Data</span>
            <button class="btn-wada-secondary text-xs" onclick="window.copyPaletteExport('json')">${ICONS.copy}<span>Copy JSON</span></button>
          </div>
          <pre class="bg-[var(--wada-code-bg)] text-[var(--wada-code-text)] p-4 rounded-xl text-xs font-mono-code max-h-48 overflow-y-auto border border-[var(--wada-border)]"><code>${jsonCode}</code></pre>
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

    const isDarkCanvas = activeTheme === 'dark';
    ctx.fillStyle = isDarkCanvas ? '#0d0d0f' : '#fbf9f5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = isDarkCanvas ? '#29292e' : '#e6e2da';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    ctx.fillStyle = '#c83b2b';
    ctx.font = 'bold 20px serif';
    ctx.fillText('和田 三造', 80, 100);

    ctx.fillStyle = isDarkCanvas ? '#f5f4f2' : '#18181b';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(`A Dictionary of Color Combinations — № ${combo.id}`, 80, 150);

    ctx.fillStyle = isDarkCanvas ? '#a3a19b' : '#71717a';
    ctx.font = '16px monospace';
    ctx.fillText(`TOKYO 1930s • ${combo.color_count} HARMONIZED COLORS`, 80, 185);

    const swatchWidth = (canvas.width - 160) / combo.color_count;
    const swatchY = 220;
    const swatchHeight = 360;

    combo.colors.forEach((col, idx) => {
      const x = 80 + idx * swatchWidth;
      ctx.fillStyle = col.hex;
      ctx.fillRect(x, swatchY, swatchWidth, swatchHeight);

      ctx.fillStyle = isDarkCanvas ? '#161619' : '#ffffff';
      ctx.fillRect(x, swatchY + swatchHeight - 80, swatchWidth, 80);

      ctx.strokeStyle = isDarkCanvas ? '#29292e' : '#e6e2da';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, swatchY + swatchHeight - 80, swatchWidth, 80);

      ctx.fillStyle = isDarkCanvas ? '#f5f4f2' : '#18181b';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(col.name, x + 20, swatchY + swatchHeight - 48);

      ctx.fillStyle = isDarkCanvas ? '#a3a19b' : '#71717a';
      ctx.font = '14px monospace';
      ctx.fillText(col.hex.toUpperCase(), x + 20, swatchY + swatchHeight - 24);
    });

    ctx.fillStyle = isDarkCanvas ? '#706e68' : '#a1a1aa';
    ctx.font = '14px monospace';
    ctx.fillText('Sanzo Wada Color Studio • kaushalboii.github.io/color-combinations', 80, 680);

    const link = document.createElement('a');
    link.download = `sanzo-wada-palette-${combo.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast(`Exported Palette #${combo.id} PNG Card!`, ICONS.download);
  }

  // Switch Studio Tab
  function switchStudioTab(tabName) {
    if (tabName === 'guides') {
      activeTab = 'realworld';
      realWorldMode = 'docs';
      document.querySelectorAll('.studio-nav-tab').forEach((tab) => {
        tab.classList.toggle('active', tab.getAttribute('data-tab') === 'guides');
      });
      document.getElementById('panel-gallery').classList.add('hidden');
      const panelRw = document.getElementById('panel-realworld');
      if (panelRw) panelRw.classList.remove('hidden');
      document.getElementById('panel-simulator').classList.add('hidden');
      document.getElementById('panel-poster').classList.add('hidden');
      document.getElementById('panel-accessibility').classList.add('hidden');
      document.getElementById('panel-export').classList.add('hidden');
      playSound('tick');
      renderRealWorldLab();
      return;
    }
    activeTab = tabName;
    document.querySelectorAll('.studio-nav-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.getAttribute('data-tab') === tabName);
    });

    // Toggle panels
    document.getElementById('panel-gallery').classList.toggle('hidden', tabName !== 'gallery');
    const panelRw = document.getElementById('panel-realworld');
    if (panelRw) panelRw.classList.toggle('hidden', tabName !== 'realworld');
    document.getElementById('panel-simulator').classList.toggle('hidden', tabName !== 'simulator');
    document.getElementById('panel-poster').classList.toggle('hidden', tabName !== 'poster');
    document.getElementById('panel-accessibility').classList.toggle('hidden', tabName !== 'accessibility');
    document.getElementById('panel-export').classList.toggle('hidden', tabName !== 'export');

    playSound('tick');

    if (tabName === 'realworld') renderRealWorldLab();
    if (tabName === 'simulator') renderSimulatorLab();
    if (tabName === 'poster') renderPosterLab();
    if (tabName === 'accessibility') renderAccessibilityLab();
    if (tabName === 'export') renderExportLab();
  }

  // Public Methods for Inline Event Handlers
  window.switchStudioTab = switchStudioTab;
  window.selectStudioPalette = selectPalette;
  window.downloadPaletteCardPng = downloadPaletteCardPng;
  window.toggleStudioTheme = toggleTheme;

  // Real-World Lab Public Handlers
  window.setRealWorldMode = function (mode) {
    realWorldMode = mode;
    renderRealWorldLab();
    playSound('tick');
  };

  window.setRoomLighting = function (lighting) {
    roomLighting = lighting;
    renderRealWorldLab();
    playSound('tick');
  };

  window.setFashionSilhouette = function (silhouette) {
    fashionSilhouette = silhouette;
    renderRealWorldLab();
    playSound('tick');
  };

  window.cycleRealWorldSlots = function () {
    if (!currentPalette) return;
    slotOffset = (slotOffset + 1) % currentPalette.colors.length;
    renderRealWorldLab();
    playSound('pop');
    showToast(`Swapped color slot distribution!`, ICONS.dice);
  };

  window.copyInteriorSpec = function () {
    const combo = currentPalette;
    if (!combo) return;
    const colors = combo.colors;
    const n = colors.length;
    const c0 = colors[(0 + slotOffset) % n];
    const c1 = colors[(1 + slotOffset) % n] || c0;
    const c2 = colors[(2 + slotOffset) % n] || c1;
    const text = `# Sanzo Wada Architectural Interior Specification\n` +
      `Palette #${combo.id} • ${combo.color_names.join(' • ')} (${combo.combination_type})\n` +
      `--------------------------------------------------\n` +
      `• 60% Wall / Architectural Envelope: ${c0.name} (${c0.hex})\n` +
      `• 30% Major Upholstery / Furniture: ${c1.name} (${c1.hex})\n` +
      `• 10% Accent Decor / Art / Rug: ${c2.name} (${c2.hex})\n` +
      `• Recommended Lighting: 2700K Warm Incandescent or 3000K Soft White\n` +
      `• Key Materials: Rift-Sawn White Oak, Belgian Linen, Honed Travertine, Unlacquered Brass\n` +
      `Reference: docs/INTERIOR_DESIGN_GUIDE.md`;
    copyText(text, `Copied Palette #${combo.id} Interior Spec!`);
  };

  window.copyFashionSpec = function () {
    const combo = currentPalette;
    if (!combo) return;
    const colors = combo.colors;
    const n = colors.length;
    const c0 = colors[(0 + slotOffset) % n];
    const c1 = colors[(1 + slotOffset) % n] || c0;
    const c2 = colors[(2 + slotOffset) % n] || c1;
    const text = `# Sanzo Wada Fashion & Wardrobe Specification\n` +
      `Palette #${combo.id} • ${combo.color_names.join(' • ')} (${combo.combination_type})\n` +
      `--------------------------------------------------\n` +
      `• 70% Foundation Outerwear / Suit: ${c0.name} (${c0.hex})\n` +
      `• 20% Focal Layer / Knit / Shirt: ${c1.name} (${c1.hex})\n` +
      `• 10% Punctuation / Trousers / Shoes: ${c2.name} (${c2.hex})\n` +
      `• Recommended Fabrics: 380gsm Melton Wool, Combed Cotton, Mulberry Silk, Cordovan Leather\n` +
      `Reference: docs/FASHION_STYLING_GUIDE.md`;
    copyText(text, `Copied Palette #${combo.id} Outfit Spec!`);
  };

  // ==========================================================================
  // IN-PLACE QUICK INSPECTOR (EXPLORE RIGHT WHERE YOU ARE)
  // ==========================================================================
  function openQuickInspector(id = null, tab = null) {
    if (id) {
      quickInspectorPaletteId = id;
      selectPalette(id, false);
    } else if (!quickInspectorPaletteId) {
      quickInspectorPaletteId = currentPaletteId;
    }
    if (tab) {
      quickInspectorActiveTab = tab;
    }

    renderQuickInspectorContent(true);

    const modal = document.getElementById('quick-inspector-modal');
    if (modal) {
      modal.classList.remove('hidden');
      isQuickInspectorOpen = true;
      document.body.style.overflow = 'hidden';
    }
    playSound('pop');
  }

  function closeQuickInspector() {
    cleanup3DScene();
    const modal = document.getElementById('quick-inspector-modal');
    if (modal) {
      modal.classList.add('hidden');
      isQuickInspectorOpen = false;
      document.body.style.overflow = '';
    }
    playSound('tick');
  }

  function setQuickInspectorTab(tab) {
    if (quickInspectorActiveTab === tab) return;
    quickInspectorActiveTab = tab;
    renderQuickInspectorContent(false);
    playSound('tick');
  }

  function navQuickInspectorPalette(delta) {
    let nextId = quickInspectorPaletteId + delta;
    if (nextId < 1) nextId = 348;
    if (nextId > 348) nextId = 1;
    quickInspectorPaletteId = nextId;
    selectPalette(nextId, false);
    renderQuickInspectorContent(true);
    playSound('tick');
  }

  function jumpToTopStudio(id) {
    selectPalette(id);
    closeQuickInspector();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Jumped to Palette #${id} in Top Studio`, ICONS.arrowUp);
  }

  function updateStickyDock() {
    const dock = document.getElementById('sticky-palette-dock');
    if (!dock) return;

    const combo = currentPalette;
    if (!combo) return;

    const isScrolled = window.scrollY > 350;
    if (isScrolled && activeTab === 'gallery') {
      dock.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
      dock.classList.add('translate-y-0', 'opacity-100');
    } else {
      dock.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
      dock.classList.remove('translate-y-0', 'opacity-100');
    }

    dock.innerHTML = `
      <button class="btn-wada-icon w-7 h-7" onclick="window.navQuickInspectorPalette(-1)" title="Previous Palette (Left Arrow)">
        ${ICONS.arrowLeft}
      </button>

      <div class="flex items-center gap-2 cursor-pointer px-2 py-0.5 rounded-full hover:bg-[var(--wada-surface-hover)] transition-colors" onclick="window.openQuickInspector(${combo.id})">
        <div class="flex h-4 w-10 rounded overflow-hidden shadow-xs border border-black/10">
          ${combo.colors.map(c => `<span class="flex-1" style="background-color: ${c.hex}"></span>`).join('')}
        </div>
        <span class="font-mono-code font-bold text-xs text-[var(--wada-text)]">№ ${combo.id}</span>
        <span class="text-xs text-[var(--wada-text-muted)] truncate max-w-[140px] hidden sm:inline">${combo.color_names.join(' • ')}</span>
      </div>

      <button class="btn-wada-primary text-xs py-1 px-3 flex items-center gap-1.5 shadow-sm" onclick="window.openQuickInspector(${combo.id})">
        ${ICONS.eye}
        <span>Explore Here</span>
      </button>

      <button class="btn-wada-secondary text-xs py-1 px-2.5 hidden sm:inline-flex items-center gap-1" onclick="window.openQuickInspector(${combo.id}, 'interior')">
        ${ICONS.interiorRoom}
        <span>Room</span>
      </button>

      <button class="btn-wada-secondary text-xs py-1 px-2.5 hidden sm:inline-flex items-center gap-1" onclick="window.openQuickInspector(${combo.id}, 'fashion')">
        ${ICONS.fashionOutfit}
        <span>Outfit</span>
      </button>

      <button class="btn-wada-icon w-7 h-7" onclick="window.navQuickInspectorPalette(1)" title="Next Palette (Right Arrow)">
        ${ICONS.arrowRight}
      </button>

      <button class="btn-wada-icon w-7 h-7 ml-1" onclick="window.scrollTo({top: 0, behavior: 'smooth'})" title="Scroll to Top Studio">
        ${ICONS.arrowUp}
      </button>
    `;
  }

  function renderQuickInspectorContent(forceFull = false) {
    const card = document.getElementById('quick-inspector-card');
    if (!card) return;

    const combo = window.COMBINATIONS ? window.COMBINATIONS.find(c => c.id === quickInspectorPaletteId) : currentPalette;
    if (!combo) return;

    const colors = combo.colors;
    const n = colors.length;
    const c0 = colors[(0 + slotOffset) % n];
    const c1 = colors[(1 + slotOffset) % n] || c0;
    const c2 = colors[(2 + slotOffset) % n] || c1;
    const c3 = colors[(3 + slotOffset) % n] || c0;
    const light = LIGHTING_PROFILES[roomLighting] || LIGHTING_PROFILES.warm;
    const colorNamesStr = combo.color_names ? combo.color_names.join(' • ') : '';

    let tabBodyHtml = '';

    if (quickInspectorActiveTab === 'interior') {
      tabBodyHtml = `
        <div class="flex flex-col gap-4">
          <!-- Controls Toolbar: 3D/2D Mode, Lighting & Actions -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5 p-3 sm:p-3.5 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-xs">
            <!-- Left: 3D vs 2D Mode Switcher -->
            <div class="grid grid-cols-2 sm:flex items-center gap-1 p-1 rounded-xl bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] w-full md:w-auto">
              <button class="px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer ${quickInspector3DMode === '3d' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setQuickInspector3DMode('3d')">
                ${ICONS.cube3d}
                <span>3D Room</span>
              </button>
              <button class="px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer ${quickInspector3DMode === '2d' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setQuickInspector3DMode('2d')">
                ${ICONS.blueprint2d}
                <span>2D Vector</span>
              </button>
            </div>

            <!-- Middle: Lighting Selector Strip (2x2 grid on mobile, flex on desktop) -->
            <div class="grid grid-cols-2 sm:flex sm:items-center gap-1.5 w-full md:w-auto text-xs py-0.5">
              <span class="text-[11px] font-bold uppercase text-[var(--wada-text-subtle)] tracking-wider mr-1 hidden lg:inline">Lighting:</span>
              ${[
                ['warm', `${ICONS.sunWarm} <span>Warm 2700K</span>`],
                ['daylight', `${ICONS.sunDay} <span>Daylight 5000K</span>`],
                ['golden', `${ICONS.sunsetGolden} <span>Golden 3200K</span>`],
                ['sumi', `${ICONS.moonSumi} <span>Sumi 2200K</span>`]
              ].map(([k, lbl]) => `
                <button class="px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${roomLighting === k ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] border-[var(--wada-btn-primary-bg)] shadow-xs' : 'bg-[var(--wada-surface)] text-[var(--wada-text-muted)] border-[var(--wada-border)] hover:text-[var(--wada-text)]'}" onclick="window.setRoomLighting('${k}'); window.renderQuickInspectorContent();">${lbl}</button>
              `).join('')}
            </div>

            <!-- Right: Color Slot Swap -->
            <button class="btn-wada-secondary text-xs sm:text-sm py-1.5 px-3.5 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-xs w-full md:w-auto" onclick="window.cycleRealWorldSlots(); window.renderQuickInspectorContent();" title="Rotate color assignments across wall, sofa, and accent furniture">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
              <span>Swap Slots</span>
            </button>
          </div>

          <!-- Stage: 3D Viewport or 2D Vector SVG -->
          ${quickInspector3DMode === '3d' ? `
            <div class="relative w-full rounded-2xl overflow-hidden bg-[#121215] border border-[var(--wada-border)] shadow-md flex flex-col" style="aspect-ratio: 16/9; min-height: 350px; max-height: 520px;">
              <div id="quick-inspector-3d-stage" class="w-full h-full flex-1"></div>
              
              <!-- Top-Left Interaction Status Badge -->
              <div class="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 pointer-events-none z-10 flex items-center gap-1.5">
                <span class="text-[10px] sm:text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white/90 border border-white/10 flex items-center gap-1.5 shadow-sm">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span class="hidden sm:inline">3D Raycast Active • Tap surface to inspect color</span>
                  <span class="sm:hidden">Tap surface to inspect</span>
                </span>
              </div>

              <!-- Centered Responsive Floating Dock (Prominent & Thumb-Friendly) -->
              <div class="absolute bottom-2.5 sm:bottom-3 inset-x-2 sm:inset-x-3 flex justify-center pointer-events-none z-10">
                <div class="flex items-center gap-1.5 bg-black/90 backdrop-blur-md p-1.5 sm:p-2 rounded-2xl border border-white/20 shadow-2xl overflow-x-auto no-scrollbar pointer-events-auto max-w-full">
                  <span class="text-xs font-mono-code text-white/70 px-2.5 py-1 flex items-center gap-1.5 whitespace-nowrap hidden sm:flex flex-shrink-0">
                    ${ICONS.orbit}
                    <span>Orbit</span>
                  </span>
                  <div class="w-px h-4 bg-white/25 my-auto flex-shrink-0 hidden sm:block"></div>
                  <button class="btn-3d-autorotate px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold ${current3DAutoRotate ? 'bg-[var(--wada-vermilion)] text-white shadow-md' : 'text-white/90 hover:text-white bg-white/10 hover:bg-white/20'} transition-all flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.toggle3DAutoRotate()" title="Turntable 360° Auto-Rotate">
                    ${ICONS.turntable}
                    <span>Rotate</span>
                  </button>
                  <div class="w-px h-4 bg-white/25 my-auto flex-shrink-0"></div>
                  <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('perspective')">
                    <span class="sm:hidden">45°</span><span class="hidden sm:inline">Perspective</span>
                  </button>
                  <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('front')">
                    <span class="sm:hidden">Front</span><span class="hidden sm:inline">Front View</span>
                  </button>
                  <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('top')">
                    <span class="sm:hidden">Top</span><span class="hidden sm:inline">Top-Down</span>
                  </button>
                  <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('lounge')">
                    <span class="sm:hidden">Lounge</span><span class="hidden sm:inline">Lounge Focus</span>
                  </button>
                </div>
              </div>
            </div>
          ` : `
            <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--wada-border)] bg-[#121215] shadow-inner select-none" style="aspect-ratio: 900 / 520;">
              ${renderInteriorSvgOnly(c0, c1, c2, c3, light)}
            </div>
          `}

          <!-- 60-30-10 Proportion Legend Cards (Clean, Symmetrical, Aligned) -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-3.5 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface)] flex items-center gap-3 shadow-xs">
              <span class="w-9 h-9 rounded-lg border border-black/10 flex-shrink-0 shadow-xs" style="background-color: ${c0.hex};"></span>
              <div class="min-w-0">
                <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)] tracking-wider">60% Wall Envelope</div>
                <div class="text-xs font-bold text-[var(--wada-text)] truncate">${c0.name}</div>
                <div class="text-[11px] font-mono-code text-[var(--wada-text-subtle)]">${c0.hex}</div>
              </div>
            </div>

            <div class="p-3.5 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface)] flex items-center gap-3 shadow-xs">
              <span class="w-9 h-9 rounded-lg border border-black/10 flex-shrink-0 shadow-xs" style="background-color: ${c1.hex};"></span>
              <div class="min-w-0">
                <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)] tracking-wider">30% Sofa Upholstery</div>
                <div class="text-xs font-bold text-[var(--wada-text)] truncate">${c1.name}</div>
                <div class="text-[11px] font-mono-code text-[var(--wada-text-subtle)]">${c1.hex}</div>
              </div>
            </div>

            <div class="p-3.5 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface)] flex items-center gap-3 shadow-xs">
              <span class="w-9 h-9 rounded-lg border border-black/10 flex-shrink-0 shadow-xs" style="background-color: ${c2.hex};"></span>
              <div class="min-w-0">
                <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)] tracking-wider">10% Armchair &amp; Pillows</div>
                <div class="text-xs font-bold text-[var(--wada-text)] truncate">${c2.name}</div>
                <div class="text-[11px] font-mono-code text-[var(--wada-text-subtle)]">${c2.hex}</div>
              </div>
            </div>
          </div>

          <!-- Architectural Material Notes Collapsible/Card -->
          <div class="p-4 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface)] flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
            <div>
              <span class="font-bold text-[var(--wada-text)]">Architectural FF&amp;E:</span>
              <span class="text-[var(--wada-text-muted)] ml-1">Limewash wall in <strong>${c0.name}</strong>, textured wool sofa in <strong>${c1.name}</strong>, glazed ceramic &amp; pillows in <strong>${c2.name}</strong>.</span>
            </div>
            <div class="flex items-center gap-2 flex-shrink-0">
              <button class="btn-wada-secondary text-[11px] py-1 px-2.5 flex items-center gap-1" onclick="window.copyInteriorSpec()">
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span>Copy Spec</span>
              </button>
              <a href="docs/INTERIOR_DESIGN_GUIDE.md" target="_blank" class="text-[11px] font-bold text-[var(--wada-vermilion)] hover:underline flex items-center gap-1">
                <span>Read Guide</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      `;
    } else if (quickInspectorActiveTab === 'fashion') {
      tabBodyHtml = `
        <div class="flex flex-col gap-4">
          <!-- Controls Toolbar: 3D/2D Mode, Silhouette & Actions -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5 p-3 sm:p-3.5 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-xs">
            <!-- Left: 3D vs 2D Mode Switcher -->
            <div class="grid grid-cols-2 sm:flex items-center gap-1 p-1 rounded-xl bg-[var(--wada-surface-subtle)] border border-[var(--wada-border)] w-full md:w-auto">
              <button class="px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer ${quickInspector3DMode === '3d' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setQuickInspector3DMode('3d')">
                ${ICONS.cube3d}
                <span>3D Runway</span>
              </button>
              <button class="px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer ${quickInspector3DMode === '2d' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)]'}" onclick="window.setQuickInspector3DMode('2d')">
                ${ICONS.blueprint2d}
                <span>2D Vector</span>
              </button>
            </div>

            <!-- Middle: Silhouette Selector Strip -->
            <div class="grid grid-cols-3 sm:flex items-center gap-1 sm:gap-1.5 text-xs py-0.5 w-full md:w-auto">
              <span class="text-[11px] font-bold uppercase text-[var(--wada-text-subtle)] tracking-wider mr-1 hidden lg:inline">Cut:</span>
              ${[
                ['smart', `${ICONS.silhouette} <span>Smart Casual</span>`],
                ['streetwear', `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg> <span>Workwear</span>`],
                ['robe', `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3v18"/><path d="M18 3v18"/><path d="M6 8h12"/><path d="M6 16h12"/></svg> <span>Kimono</span>`]
              ].map(([k, lbl]) => `
                <button class="px-2 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${fashionSilhouette === k ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] border-[var(--wada-btn-primary-bg)] shadow-xs' : 'bg-[var(--wada-surface)] text-[var(--wada-text-muted)] border-[var(--wada-border)] hover:text-[var(--wada-text)]'}" onclick="window.setFashionSilhouette('${k}'); window.renderQuickInspectorContent();">${lbl}</button>
              `).join('')}
            </div>

            <!-- Right: Actions (Swap Slots & Load Custom 3D Person Model) -->
            <div class="grid grid-cols-2 sm:flex items-center gap-1.5 sm:gap-2 w-full md:w-auto">
              <button class="btn-wada-secondary text-xs sm:text-sm py-1.5 px-2.5 sm:px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-xs w-full sm:w-auto" onclick="window.cycleRealWorldSlots(); window.renderQuickInspectorContent();" title="Rotate color assignments across outerwear, inner layer, and trousers">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
                <span>Swap Slots</span>
              </button>

              <button class="btn-wada-secondary text-xs sm:text-sm py-1.5 px-2.5 sm:px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-xs w-full sm:w-auto truncate" onclick="window.triggerFashionModelUpload()" title="Load custom realistic 3D human person (.glb / .gltf)">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                <span class="truncate">${customFashionModel ? 'Change 3D' : 'Load 3D (.glb)'}</span>
              </button>

              ${customFashionModel ? `
                <button class="btn-wada-secondary text-xs py-1.5 px-2 rounded-xl text-rose-500 hover:text-rose-600 shadow-xs" onclick="window.resetFashionModel()" title="Reset to procedural silhouette">
                  ${ICONS.close}
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Stage: 3D Viewport or 2D Vector SVG -->
          ${quickInspector3DMode === '3d' ? `
            <div class="relative w-full rounded-2xl overflow-hidden bg-[#121215] border border-[var(--wada-border)] shadow-md flex flex-col" style="aspect-ratio: 16/9; min-height: 350px; max-height: 520px;">
              <div id="quick-inspector-3d-stage-fashion" class="w-full h-full flex-1"></div>
              
              <!-- Top-Left Interaction Status Badge -->
              <div class="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 pointer-events-none z-10 flex items-center gap-1.5">
                <span class="text-[10px] sm:text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white/90 border border-white/10 flex items-center gap-1.5 shadow-sm">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span class="hidden sm:inline">Human Runway Model • Tap garments to inspect color</span>
                  <span class="sm:hidden">Tap garments to inspect</span>
                </span>
              </div>

              <!-- Centered Responsive Floating Dock (Prominent & Thumb-Friendly) -->
              <div class="absolute bottom-2.5 sm:bottom-3 inset-x-2 sm:inset-x-3 flex justify-center pointer-events-none z-10">
                <div class="flex items-center gap-1.5 bg-black/90 backdrop-blur-md p-1.5 sm:p-2 rounded-2xl border border-white/20 shadow-2xl overflow-x-auto no-scrollbar pointer-events-auto max-w-full">
                  <span class="text-xs font-mono-code text-white/70 px-2.5 py-1 flex items-center gap-1.5 whitespace-nowrap hidden sm:flex flex-shrink-0">
                    ${ICONS.orbit}
                    <span>Orbit</span>
                  </span>
                  <div class="w-px h-4 bg-white/25 my-auto flex-shrink-0 hidden sm:block"></div>
                  <button class="btn-3d-autorotate px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold ${current3DAutoRotate ? 'bg-[var(--wada-vermilion)] text-white shadow-md' : 'text-white/90 hover:text-white bg-white/10 hover:bg-white/20'} transition-all flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.toggle3DAutoRotate()" title="Turntable 360° Auto-Rotate">
                    ${ICONS.turntable}
                    <span>Rotate</span>
                  </button>
                  <div class="w-px h-4 bg-white/25 my-auto flex-shrink-0"></div>
                  <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('full')">
                    <span class="sm:hidden">Full</span><span class="hidden sm:inline">Full Body</span>
                  </button>
                  <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('angle')">
                    <span class="sm:hidden">Runway</span><span class="hidden sm:inline">Front Runway</span>
                  </button>
                  <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('side')">
                    <span class="sm:hidden">Profile</span><span class="hidden sm:inline">Profile</span>
                  </button>
                  <button class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all whitespace-nowrap flex-shrink-0 cursor-pointer" onclick="window.set3DCameraAngle('torso')">
                    <span class="sm:hidden">Torso</span><span class="hidden sm:inline">Torso</span>
                  </button>
                </div>
              </div>
            </div>
          ` : `
            <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--wada-border)] bg-[#17171a] shadow-inner select-none flex items-center justify-center p-4" style="aspect-ratio: 600 / 600; max-height: 520px;">
              ${renderFashionSvgOnly(c0, c1, c2, c3, fashionSilhouette)}
            </div>
          `}

          <!-- 70-20-10 Proportion Legend Cards (Clean, Symmetrical, Aligned) -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-3.5 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface)] flex items-center gap-3 shadow-xs">
              <span class="w-9 h-9 rounded-lg border border-black/10 flex-shrink-0 shadow-xs" style="background-color: ${c0.hex};"></span>
              <div class="min-w-0">
                <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)] tracking-wider">70% Tailored Outerwear</div>
                <div class="text-xs font-bold text-[var(--wada-text)] truncate">${c0.name}</div>
                <div class="text-[11px] font-mono-code text-[var(--wada-text-subtle)]">${c0.hex}</div>
              </div>
            </div>

            <div class="p-3.5 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface)] flex items-center gap-3 shadow-xs">
              <span class="w-9 h-9 rounded-lg border border-black/10 flex-shrink-0 shadow-xs" style="background-color: ${c1.hex};"></span>
              <div class="min-w-0">
                <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)] tracking-wider">20% Inner Layer</div>
                <div class="text-xs font-bold text-[var(--wada-text)] truncate">${c1.name}</div>
                <div class="text-[11px] font-mono-code text-[var(--wada-text-subtle)]">${c1.hex}</div>
              </div>
            </div>

            <div class="p-3.5 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface)] flex items-center gap-3 shadow-xs">
              <span class="w-9 h-9 rounded-lg border border-black/10 flex-shrink-0 shadow-xs" style="background-color: ${c2.hex};"></span>
              <div class="min-w-0">
                <div class="text-[10px] uppercase font-bold text-[var(--wada-text-muted)] tracking-wider">10% Trousers &amp; Bag</div>
                <div class="text-xs font-bold text-[var(--wada-text)] truncate">${c2.name}</div>
                <div class="text-[11px] font-mono-code text-[var(--wada-text-subtle)]">${c2.hex}</div>
              </div>
            </div>
          </div>

          <!-- Sartorial Notes Card -->
          <div class="p-4 rounded-xl border border-[var(--wada-border)] bg-[var(--wada-surface)] flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
            <div>
              <span class="font-bold text-[var(--wada-text)]">Sartorial Formula:</span>
              <span class="text-[var(--wada-text-muted)] ml-1">Melton wool in <strong>${c0.name}</strong>, fine-gauge knit in <strong>${c1.name}</strong>, tailored slacks in <strong>${c2.name}</strong>.</span>
            </div>
            <div class="flex items-center gap-2 flex-shrink-0">
              <button class="btn-wada-secondary text-[11px] py-1 px-2.5 flex items-center gap-1" onclick="window.copyFashionSpec()">
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span>Copy Spec</span>
              </button>
              <a href="docs/FASHION_STYLING_GUIDE.md" target="_blank" class="text-[11px] font-bold text-[var(--wada-vermilion)] hover:underline flex items-center gap-1">
                <span>Read Guide</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      `;
    } else if (quickInspectorActiveTab === 'swatches') {
      tabBodyHtml = `
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-${n <= 3 ? n : 4} gap-4">
          ${combo.colors.map((c, idx) => {
            const textCol = getTextContrastColor(c.hex);
            const isDarkText = textCol === '#141416';
            return `
              <div class="bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] overflow-hidden shadow-sm flex flex-col justify-between">
                <div class="h-28 w-full p-3.5 flex flex-col justify-between ${isDarkText ? 'text-zinc-900' : 'text-white'}" style="background-color: ${c.hex};">
                  <span class="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${isDarkText ? 'bg-black/10' : 'bg-black/30 backdrop-blur-sm'} self-start">Color ${idx + 1}</span>
                  <div>
                    <div class="font-bold text-sm leading-tight drop-shadow-xs">${c.name}</div>
                    <div class="font-mono-code text-[11px] opacity-90">${c.hex}</div>
                  </div>
                </div>
                <div class="p-3.5 space-y-2 text-xs">
                  <div class="flex justify-between items-center py-1 border-b border-[var(--wada-border)]">
                    <span class="text-[var(--wada-text-muted)]">HEX:</span>
                    <button class="font-mono-code font-bold text-[var(--wada-text)] hover:underline inline-flex items-center gap-1" onclick="window.copyText('${c.hex}', 'Copied ${c.hex}!')"><span>${c.hex}</span> <span class="opacity-60 hover:opacity-100">${ICONS.copy}</span></button>
                  </div>
                  <div class="flex justify-between items-center py-1 border-b border-[var(--wada-border)]">
                    <span class="text-[var(--wada-text-muted)]">RGB:</span>
                    <button class="font-mono-code text-[var(--wada-text)] hover:underline inline-flex items-center gap-1" onclick="window.copyText('rgb(${c.rgb.join(', ')})', 'Copied RGB!')"><span>rgb(${c.rgb.join(', ')})</span> <span class="opacity-60 hover:opacity-100">${ICONS.copy}</span></button>
                  </div>
                  <div class="flex justify-between items-center py-1 border-b border-[var(--wada-border)]">
                    <span class="text-[var(--wada-text-muted)]">CMYK:</span>
                    <button class="font-mono-code text-[var(--wada-text)] hover:underline inline-flex items-center gap-1" onclick="window.copyText('cmyk(${c.cmyk.join(', ')})', 'Copied CMYK!')"><span>cmyk(${c.cmyk.join(', ')})</span> <span class="opacity-60 hover:opacity-100">${ICONS.copy}</span></button>
                  </div>
                  <div class="flex justify-between items-center py-1">
                    <span class="text-[var(--wada-text-muted)]">HSL:</span>
                    <button class="font-mono-code text-[var(--wada-text)] hover:underline inline-flex items-center gap-1" onclick="window.copyText('hsl(${c.hsl.join(', ')})', 'Copied HSL!')"><span>hsl(${c.hsl.join(', ')})</span> <span class="opacity-60 hover:opacity-100">${ICONS.copy}</span></button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (quickInspectorActiveTab === 'simulator') {
      const isDark = simulatorTheme === 'dark';
      const surfaceBg = isDark ? '#161619' : '#ffffff';
      const surfaceText = isDark ? '#f4f4f6' : '#18181b';
      const surfaceMuted = isDark ? '#a1a1aa' : '#71717a';
      const surfaceBorder = isDark ? '#29292e' : '#e4e4e7';

      tabBodyHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="rounded-2xl p-6 border shadow-lg" style="background-color: ${surfaceBg}; color: ${surfaceText}; border-color: ${surfaceBorder};">
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded" style="background-color: ${c0.hex}25; color: ${c0.hex};">App Navigation</span>
            <h4 class="font-bold text-base mt-2" style="color: ${c0.hex};">Palette #${combo.id} • ${colorNamesStr}</h4>
            <p class="text-xs mt-1" style="color: ${surfaceMuted};">Live interactive preview of button interactions, badges, and surfaces.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <button class="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm" style="background-color: ${c0.hex};">Primary Action</button>
              <button class="px-4 py-2 rounded-xl text-xs font-bold shadow-sm" style="background-color: ${c1.hex}; color: #ffffff;">Secondary</button>
              <button class="px-3 py-2 rounded-xl text-xs font-semibold border" style="border-color: ${c2.hex}; color: ${c2.hex};">Outline</button>
            </div>
          </div>

          <div class="rounded-2xl p-6 border shadow-lg flex flex-col justify-between" style="background-color: ${c0.hex}; color: #ffffff;">
            <div>
              <span class="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-black/30 backdrop-blur-sm">Hero Surface</span>
              <h3 class="font-serif text-xl font-bold mt-2">Palette #${combo.id}</h3>
              <p class="text-xs opacity-90 mt-1">${colorNamesStr}</p>
            </div>
            <div class="p-3 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-between mt-4">
              <span class="text-xs font-medium">Max Contrast: <strong>${combo.max_contrast}:1</strong></span>
              <span class="text-[11px] font-mono-code">${c0.hex}</span>
            </div>
          </div>
        </div>
      `;
    } else if (quickInspectorActiveTab === 'contrast') {
      tabBodyHtml = `
        <div class="bg-[var(--wada-surface)] p-5 rounded-2xl border border-[var(--wada-border)] overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="border-b border-[var(--wada-border)] text-[var(--wada-text-muted)] uppercase tracking-wider font-semibold">
                <th class="p-3">Pair</th>
                <th class="p-3">Contrast Ratio</th>
                <th class="p-3">WCAG AA</th>
                <th class="p-3">WCAG AAA</th>
                <th class="p-3">Sample Text</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--wada-border)]">
              ${(combo.contrasts || []).map(ct => {
                const cA = combo.colors[ct.pair[0]];
                const cB = combo.colors[ct.pair[1]];
                return `
                  <tr>
                    <td class="p-3 font-semibold text-[var(--wada-text)]">${cA.name} <span class="text-[var(--wada-text-subtle)]">vs</span> ${cB.name}</td>
                    <td class="p-3 font-mono-code font-bold text-sm">${ct.ratio}:1</td>
                    <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${ct.wcag_aa ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${ct.wcag_aa ? 'PASS' : 'FAIL'}</span></td>
                    <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${ct.wcag_aaa ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-100 text-zinc-600'}">${ct.wcag_aaa ? 'PASS' : 'FAIL'}</span></td>
                    <td class="p-3"><span class="px-2.5 py-1 rounded text-xs font-semibold" style="background-color: ${cA.hex}; color: ${cB.hex};">The quick brown fox</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (quickInspectorActiveTab === 'guides') {
      tabBodyHtml = `
        <div class="flex flex-col gap-6">
          <div class="p-4 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div class="flex items-center gap-2.5">
              <span class="hanko-seal text-[10px] py-0.5 px-2">指針帖</span>
              <div>
                <h4 class="font-bold text-sm text-[var(--wada-text)]">Sanzo Wada Standalone Design Manuals (.md)</h4>
                <p class="text-xs text-[var(--wada-text-muted)]">Complete historical &amp; modern architectural, wardrobe, and combination manuals.</p>
              </div>
            </div>
            <a href="https://github.com/kaushalboii/color-combinations" target="_blank" class="btn-wada-secondary text-xs flex items-center justify-center gap-1.5 whitespace-nowrap self-start sm:self-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              <span>GitHub Repo</span>
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <!-- Guide 1 -->
            <div class="p-5 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <span class="hanko-seal text-[10px] py-0.5 px-2">空間指針</span>
                  <span class="text-[11px] font-mono-code text-[var(--wada-text-muted)]">INTERIOR_DESIGN_GUIDE.md</span>
                </div>
                <h5 class="font-bold text-sm text-[var(--wada-text)]">Interior Design &amp; Architectural Manual</h5>
                <p class="text-xs text-[var(--wada-text-muted)] mt-2 leading-relaxed">
                  Architectural 60-30-10 rule, 5 room blueprints (Living, Bedroom, Kitchen, Library, Onsen Bath), materials &amp; 3D WebGL specifications.
                </p>
              </div>
              <div class="pt-3 border-t border-[var(--wada-border)] flex flex-col gap-2">
                <a href="https://github.com/kaushalboii/color-combinations/blob/main/INTERIOR_DESIGN_GUIDE.md" target="_blank" class="btn-wada-primary text-xs w-full text-center py-2 flex items-center justify-center gap-1.5 shadow-xs">
                  <span>Read on GitHub (.md)</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                </a>
                <a href="INTERIOR_DESIGN_GUIDE.md" target="_blank" class="btn-wada-secondary text-[11px] w-full text-center py-1.5 flex items-center justify-center gap-1 font-mono-code">
                  <span>Direct Raw File</span>
                </a>
              </div>
            </div>

            <!-- Guide 2 -->
            <div class="p-5 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <span class="hanko-seal text-[10px] py-0.5 px-2">服飾指針</span>
                  <span class="text-[11px] font-mono-code text-[var(--wada-text-muted)]">FASHION_STYLING_GUIDE.md</span>
                </div>
                <h5 class="font-bold text-sm text-[var(--wada-text)]">Fashion Styling &amp; Apparel Guide</h5>
                <p class="text-xs text-[var(--wada-text-muted)] mt-2 leading-relaxed">
                  Sartorial 70-20-10 wardrobe rule, Wada's 1954 Oscar-winning costume design for <em>Gate of Hell</em>, fabric physics &amp; 3D runway specifications.
                </p>
              </div>
              <div class="pt-3 border-t border-[var(--wada-border)] flex flex-col gap-2">
                <a href="https://github.com/kaushalboii/color-combinations/blob/main/FASHION_STYLING_GUIDE.md" target="_blank" class="btn-wada-primary text-xs w-full text-center py-2 flex items-center justify-center gap-1.5 shadow-xs">
                  <span>Read on GitHub (.md)</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                </a>
                <a href="FASHION_STYLING_GUIDE.md" target="_blank" class="btn-wada-secondary text-[11px] w-full text-center py-1.5 flex items-center justify-center gap-1 font-mono-code">
                  <span>Direct Raw File</span>
                </a>
              </div>
            </div>

            <!-- Guide 3 -->
            <div class="p-5 bg-[var(--wada-surface)] rounded-2xl border border-[var(--wada-border)] shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <span class="hanko-seal text-[10px] py-0.5 px-2">配色見本帖</span>
                  <span class="text-[11px] font-mono-code text-[var(--wada-text-muted)]">COLOR_COMBINATIONS_LOOKBOOK.md</span>
                </div>
                <h5 class="font-bold text-sm text-[var(--wada-text)]">Curated Master Lookbook</h5>
                <p class="text-xs text-[var(--wada-text-muted)] mt-2 leading-relaxed">
                  25+ iconic Wada combinations across 2, 3, and 4-color palettes with exact Architectural Blueprints + Fashion Formulations.
                </p>
              </div>
              <div class="pt-3 border-t border-[var(--wada-border)] flex flex-col gap-2">
                <a href="https://github.com/kaushalboii/color-combinations/blob/main/COLOR_COMBINATIONS_LOOKBOOK.md" target="_blank" class="btn-wada-primary text-xs w-full text-center py-2 flex items-center justify-center gap-1.5 shadow-xs">
                  <span>Read on GitHub (.md)</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                </a>
                <a href="COLOR_COMBINATIONS_LOOKBOOK.md" target="_blank" class="btn-wada-secondary text-[11px] w-full text-center py-1.5 flex items-center justify-center gap-1 font-mono-code">
                  <span>Direct Raw File</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    const tabBody = document.getElementById('quick-inspector-tab-body');
    const isMounted = !forceFull && tabBody && card.dataset.paletteId === String(combo.id);

    if (isMounted) {
      tabBody.innerHTML = tabBodyHtml;

      const tabBtns = card.querySelectorAll('[data-inspector-tab]');
      tabBtns.forEach(btn => {
        const t = btn.getAttribute('data-inspector-tab');
        if (t === quickInspectorActiveTab) {
          btn.className = 'px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm cursor-pointer bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs border border-[var(--wada-btn-primary-bg)]';
        } else {
          btn.className = 'px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm cursor-pointer text-[var(--wada-text-muted)] hover:text-[var(--wada-text)] bg-[var(--wada-surface-subtle)] hover:bg-[var(--wada-surface-hover)] border border-[var(--wada-border)]';
        }
      });
    } else {
      card.dataset.paletteId = String(combo.id);
      card.innerHTML = `
      <!-- Sticky Modal Top Header (Clean, Aligned, Responsive) -->
      <div class="sticky top-0 z-30 px-3 sm:px-6 py-2.5 sm:py-3.5 border-b border-[var(--wada-border)] bg-[var(--wada-surface)]/95 backdrop-blur-md flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 sm:gap-3 min-w-0">
          <span class="hanko-seal text-[10px] py-0.5 px-1.5 sm:px-2 flex-shrink-0">見本帖</span>
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <h3 class="font-mono-code font-bold text-sm sm:text-lg text-[var(--wada-text)]">Palette #${combo.id}</h3>
              <span class="text-xs sm:text-sm font-semibold text-[var(--wada-text-muted)] truncate max-w-[130px] sm:max-w-xs">${colorNamesStr}</span>
              <span class="hidden sm:inline text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[var(--wada-surface-subtle)] text-[var(--wada-text-muted)] border border-[var(--wada-border)] flex-shrink-0">${combo.color_count} Colors</span>
            </div>
            <div class="text-[10px] sm:text-[11px] text-[var(--wada-text-muted)] mt-0.5 truncate">
              Historical Japanese Harmony • Contrast: <strong class="text-[var(--wada-text)]">${combo.max_contrast}:1</strong>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <!-- Prev / Next Navigation -->
          <div class="flex items-center rounded-lg border border-[var(--wada-border)] bg-[var(--wada-surface-subtle)] p-0.5 text-xs">
            <button class="p-1 sm:px-2 sm:py-1 rounded hover:bg-[var(--wada-surface)] text-[var(--wada-text)] flex items-center gap-1 font-mono-code transition-colors" onclick="window.navQuickInspectorPalette(-1)" title="Previous Palette (Left Arrow)">
              ${ICONS.arrowLeft}
              <span class="hidden md:inline">Prev</span>
            </button>
            <span class="text-[var(--wada-text-subtle)] px-0.5">|</span>
            <button class="p-1 sm:px-2 sm:py-1 rounded hover:bg-[var(--wada-surface)] text-[var(--wada-text)] flex items-center gap-1 font-mono-code transition-colors" onclick="window.navQuickInspectorPalette(1)" title="Next Palette (Right Arrow)">
              <span class="hidden md:inline">Next</span>
              ${ICONS.arrowRight}
            </button>
          </div>

          <!-- Open Fullscreen Lab Button -->
          <button class="btn-wada-primary text-xs py-1.5 px-2 sm:px-3 flex items-center gap-1 sm:gap-1.5 shadow-xs whitespace-nowrap" onclick="window.selectPalette(${combo.id}); window.switchStudioTab('realworld'); window.closeQuickInspector();" title="Open in Fullscreen Interior &amp; Fashion Lab">
            ${ICONS.interiorRoom}
            <span class="hidden sm:inline">Open Full Lab</span>
            <span class="sm:hidden">Lab</span>
          </button>

          <!-- Close Modal (Esc) -->
          <button class="btn-wada-icon w-8 h-8 rounded-full flex-shrink-0" onclick="window.closeQuickInspector()" title="Close Inspector (Esc)">
            ${ICONS.close}
          </button>
        </div>
      </div>

      <!-- Quick Swatches Bar with Dynamic Text Contrast -->
      <div class="px-5 sm:px-6 pt-4 pb-3 bg-[var(--wada-surface)]">
        <div class="flex h-14 sm:h-16 rounded-xl overflow-hidden shadow-xs border border-[var(--wada-border)]">
          ${combo.colors.map(c => {
            const textCol = getTextContrastColor(c.hex);
            const isDarkText = textCol === '#141416';
            return `
              <div class="flex-1 flex flex-col justify-end p-2 sm:p-2.5 cursor-pointer transition-transform hover:opacity-95" style="background-color: ${c.hex};" onclick="window.copyText('${c.hex}', 'Copied ${c.name} (${c.hex})!')" title="Click to copy ${c.hex}">
                <span class="text-[11px] sm:text-xs font-bold truncate ${isDarkText ? 'text-zinc-900 drop-shadow-xs' : 'text-white drop-shadow-sm'}">${c.name}</span>
                <span class="font-mono-code text-[10px] sm:text-[11px] font-semibold ${isDarkText ? 'text-zinc-800/90' : 'text-white/90'}">${c.hex}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- In-Place View Tabs (Prominent, High-Contrast, Responsive Grid on mobile) -->
      <div id="quick-inspector-tab-bar" class="p-2 sm:px-6 sm:py-2.5 border-b border-[var(--wada-border)] bg-[var(--wada-surface)] grid grid-cols-3 sm:flex sm:items-center gap-1 sm:gap-2">
        <button data-inspector-tab="interior" class="px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm cursor-pointer ${quickInspectorActiveTab === 'interior' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs border border-[var(--wada-btn-primary-bg)]' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)] bg-[var(--wada-surface-subtle)] hover:bg-[var(--wada-surface-hover)] border border-[var(--wada-border)]'}" onclick="window.setQuickInspectorTab('interior')">
          ${ICONS.interiorRoom}
          <span class="hidden md:inline">Interior Room</span><span class="md:hidden">Interior</span>
        </button>
        <button data-inspector-tab="fashion" class="px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm cursor-pointer ${quickInspectorActiveTab === 'fashion' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs border border-[var(--wada-btn-primary-bg)]' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)] bg-[var(--wada-surface-subtle)] hover:bg-[var(--wada-surface-hover)] border border-[var(--wada-border)]'}" onclick="window.setQuickInspectorTab('fashion')">
          ${ICONS.fashionOutfit}
          <span class="hidden md:inline">Fashion Outfit</span><span class="md:hidden">Fashion</span>
        </button>
        <button data-inspector-tab="swatches" class="px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm cursor-pointer ${quickInspectorActiveTab === 'swatches' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs border border-[var(--wada-btn-primary-bg)]' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)] bg-[var(--wada-surface-subtle)] hover:bg-[var(--wada-surface-hover)] border border-[var(--wada-border)]'}" onclick="window.setQuickInspectorTab('swatches')">
          ${ICONS.swatches}
          <span class="hidden md:inline">Swatches &amp; Values</span><span class="md:hidden">Swatches</span>
        </button>
        <button data-inspector-tab="simulator" class="px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm cursor-pointer ${quickInspectorActiveTab === 'simulator' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs border border-[var(--wada-btn-primary-bg)]' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)] bg-[var(--wada-surface-subtle)] hover:bg-[var(--wada-surface-hover)] border border-[var(--wada-border)]'}" onclick="window.setQuickInspectorTab('simulator')">
          ${ICONS.uiMockup}
          <span>UI Mockup</span>
        </button>
        <button data-inspector-tab="contrast" class="px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm cursor-pointer ${quickInspectorActiveTab === 'contrast' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs border border-[var(--wada-btn-primary-bg)]' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)] bg-[var(--wada-surface-subtle)] hover:bg-[var(--wada-surface-hover)] border border-[var(--wada-border)]'}" onclick="window.setQuickInspectorTab('contrast')">
          ${ICONS.wcagContrast}
          <span class="hidden md:inline">WCAG Contrast</span><span class="md:hidden">Contrast</span>
        </button>
        <button data-inspector-tab="guides" class="px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm cursor-pointer ${quickInspectorActiveTab === 'guides' ? 'bg-[var(--wada-btn-primary-bg)] text-[var(--wada-btn-primary-text)] shadow-xs border border-[var(--wada-btn-primary-bg)]' : 'text-[var(--wada-text-muted)] hover:text-[var(--wada-text)] bg-[var(--wada-surface-subtle)] hover:bg-[var(--wada-surface-hover)] border border-[var(--wada-border)]'}" onclick="window.setQuickInspectorTab('guides')">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>
          <span class="hidden md:inline">Design Guides (.md)</span><span class="md:hidden">Guides (.md)</span>
        </button>
      </div>

      <!-- Tab Body -->
      <div id="quick-inspector-tab-body" class="p-4 sm:p-6 flex-1 bg-[var(--wada-surface-subtle)]">
        ${tabBodyHtml}
      </div>

      <!-- Footer Actions -->
      <div class="px-5 sm:px-6 py-3.5 border-t border-[var(--wada-border)] bg-[var(--wada-surface)] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-2">
          <button class="btn-wada-secondary text-xs py-1.5 px-3 flex items-center gap-1" onclick="window.togglePaletteBookmark(${combo.id})">
            ${ICONS.heart(bookmarks.has(combo.id))}
            <span>${bookmarks.has(combo.id) ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
          <button class="btn-wada-secondary text-xs py-1.5 px-3 font-mono-code" onclick="window.copyPaletteCss(${combo.id})">
            ${ICONS.copy}
            <span>Copy CSS</span>
          </button>
          <button class="btn-wada-secondary text-xs py-1.5 px-3" onclick="window.downloadPaletteCardPng(${combo.id})">
            ${ICONS.download}
            <span>PNG Card</span>
          </button>
        </div>

        <div class="flex items-center gap-3 font-mono-code text-[11px]">
          <span class="text-[var(--wada-text-muted)] hidden sm:inline">Use ← / → keys to browse</span>
          <button class="btn-wada-primary text-xs py-1.5 px-5 font-bold" onclick="window.closeQuickInspector()">
            Done
          </button>
        </div>
      </div>
    `;
    }

    setTimeout(() => {
      if (isQuickInspectorOpen) {
        if (quickInspectorActiveTab === 'interior' && quickInspector3DMode === '3d') {
          const stage = document.getElementById('quick-inspector-3d-stage');
          if (stage) init3DScene(stage, combo, 'interior');
        } else if (quickInspectorActiveTab === 'fashion' && quickInspector3DMode === '3d') {
          const stage = document.getElementById('quick-inspector-3d-stage-fashion');
          if (stage) init3DScene(stage, combo, 'fashion');
        }
      }
    }, 40);
  }

  // Public Exports for In-Place Quick Inspector
  window.triggerFashionModelUpload = triggerFashionModelUpload;
  window.resetFashionModel = resetFashionModel;
  window.loadFashionModelFile = loadFashionModelFile;
  window.openQuickInspector = openQuickInspector;
  window.closeQuickInspector = closeQuickInspector;
  window.setQuickInspectorTab = setQuickInspectorTab;
  window.navQuickInspectorPalette = navQuickInspectorPalette;
  window.jumpToTopStudio = jumpToTopStudio;
  window.renderQuickInspectorContent = renderQuickInspectorContent;
  window.updateStickyDock = updateStickyDock;
  window.init3DScene = init3DScene;
  window.cleanup3DScene = cleanup3DScene;
  window.set3DCameraAngle = set3DCameraAngle;
  window.setQuickInspector3DMode = setQuickInspector3DMode;
  window.setRealWorld3DMode = setRealWorld3DMode;
  window.toggle3DAutoRotate = toggle3DAutoRotate;
  window.getTextContrastColor = getTextContrastColor;
  window.copyPaletteExport = copyPaletteExport;
  window.copyText = copyText;
  window.selectPalette = selectPalette;
  window.selectStudioPalette = selectPalette;
  window.showToast = showToast;
  window.playSound = playSound;

  window.togglePaletteBookmark = function (id) {
    if (bookmarks.has(id)) {
      bookmarks.delete(id);
      showToast(`Removed Palette #${id} from bookmarks`, ICONS.heart(false));
    } else {
      bookmarks.add(id);
      showToast(`Saved Palette #${id} to bookmarks!`, ICONS.heart(true));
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

    // Theme toggle button
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', toggleTheme);
    }

    // Sound toggle
    const soundBtn = document.getElementById('btn-sound-toggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem('wada_sound', soundEnabled);
        soundBtn.innerHTML = soundEnabled ? `${ICONS.soundOn}<span>Sound On</span>` : `${ICONS.soundOff}<span>Muted</span>`;
        showToast(soundEnabled ? 'Audio feedback enabled' : 'Audio muted', soundEnabled ? ICONS.soundOn : ICONS.soundOff);
      });
    }

    // Random Palette Button
    const randomBtn = document.getElementById('btn-random-hero');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        playSound('chime');
        const randomId = Math.floor(Math.random() * window.COMBINATIONS.length) + 1;
        selectPalette(randomId);
        showToast(`Rolled Palette #${randomId}!`, ICONS.dice);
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
            showToast('Please enter an ID between 1 and 348', ICONS.check);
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
        viewGrid.classList.add('btn-wada-primary');
        viewPoster.classList.remove('btn-wada-primary');
        viewTable.classList.remove('btn-wada-primary');
        renderGallery();
      });
    }
    if (viewPoster) {
      viewPoster.addEventListener('click', () => {
        activeViewMode = 'poster';
        viewPoster.classList.add('btn-wada-primary');
        viewGrid.classList.remove('btn-wada-primary');
        viewTable.classList.remove('btn-wada-primary');
        renderGallery();
      });
    }
    if (viewTable) {
      viewTable.addEventListener('click', () => {
        activeViewMode = 'table';
        viewTable.classList.add('btn-wada-primary');
        viewGrid.classList.remove('btn-wada-primary');
        viewPoster.classList.remove('btn-wada-primary');
        renderGallery();
      });
    }

    // Dedicated copy button click delegation
    document.addEventListener('click', (e) => {
      const copyEl = e.target.closest('[data-copy-val]');
      if (copyEl) {
        if (copyEl.tagName === 'BUTTON' || copyEl.getAttribute('data-copy-only') === 'true') {
          e.stopPropagation();
        }
        const val = copyEl.getAttribute('data-copy-val');
        copyText(val, `Copied ${val}!`);
      }
    });

    // Global Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      // In-Place Quick Inspector Keyboard Navigation
      if (isQuickInspectorOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeQuickInspector();
          return;
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          navQuickInspectorPalette(-1);
          return;
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          navQuickInspectorPalette(1);
          return;
        }
      }

      if (e.code === 'Space') {
        e.preventDefault();
        const randomBtn = document.getElementById('btn-random-hero');
        if (randomBtn) randomBtn.click();
      } else if (e.key === '/') {
        e.preventDefault();
        const s = document.getElementById('search-input');
        if (s) s.focus();
      } else if (e.key === 't' || e.key === 'T') {
        toggleTheme();
      } else if (e.key === '1') {
        switchStudioTab('gallery');
      } else if (e.key === '2') {
        switchStudioTab('realworld');
      } else if (e.key === '3') {
        switchStudioTab('simulator');
      } else if (e.key === '4') {
        switchStudioTab('poster');
      } else if (e.key === '5') {
        switchStudioTab('accessibility');
      } else if (e.key === '6') {
        switchStudioTab('export');
      }
    });

    // Window scroll handler for infinite scroll & sticky dock
    window.addEventListener('scroll', () => {
      updateStickyDock();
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
    applyTheme(activeTheme);
    checkUrlHash();
    selectPalette(currentPaletteId, false);
    renderGallery();
    updateStickyDock();
    setupListeners();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
