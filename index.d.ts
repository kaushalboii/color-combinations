/**
 * Wada Color Studio TypeScript Definitions
 */

export interface WadaColor {
  color_id: number;
  name: string;
  hex: string;
  rgb: [number, number, number];
  hsl: [number, number, number];
  cmyk: [number, number, number, number];
  lab: [number, number, number];
  swatch: number;
  hue_family: string;
}

export interface WadaContrastPair {
  pair: [number, number];
  ratio: number;
  c1: string;
  c2: string;
  wcag_aa: boolean;
  wcag_aaa: boolean;
}

export interface WadaPalette {
  id: number;
  combination_type: string;
  color_count: number;
  tags: string[];
  hue_families: string[];
  max_contrast: number;
  hex_codes: string[];
  color_names: string[];
  colors: WadaColor[];
  contrasts: WadaContrastPair[];
}

export interface AppliedTheme {
  primary: string;
  secondary: string;
  accent: string;
  neutral: string;
  textOnPrimary: string;
  textOnSecondary: string;
  textOnAccent: string;
  maxContrast: number;
}

export interface AccessiblePair {
  background: string;
  text: string;
  ratio: number;
  passesAA: boolean;
  passesAAA: boolean;
}

export interface UiThemeTokens {
  paletteId: number;
  paletteNames: string[];
  combinationType: string;
  mode: 'light' | 'dark';
  bg: string;
  surface: string;
  surfaceSubtle: string;
  border: string;
  text: string;
  textMuted: string;
  primary: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  accent: string;
  onAccent: string;
  neutral: string;
  onNeutral: string;
  accessiblePair: AccessiblePair;
  textContrastRatio: number;
  mutedContrastRatio: number;
}

export interface UiThemePair {
  paletteId: number;
  paletteNames: string[];
  light: UiThemeTokens;
  dark: UiThemeTokens;
}

export const COMBINATIONS: WadaPalette[];
export const COLORS: WadaColor[];

export function getPalette(id: number | string): WadaPalette | null;
export function getRandomPalette(filter?: {
  colorCount?: number;
  hueFamily?: string;
  minContrast?: number;
}): WadaPalette;
export function searchPalettes(query: string): WadaPalette[];
export function getAccessiblePair(paletteOrId: WadaPalette | number): AccessiblePair;
export function applyTheme(paletteOrId: WadaPalette | number, targetElement?: HTMLElement | null): AppliedTheme | null;
export function getUiTokens(paletteOrId: WadaPalette | number, mode?: 'both'): UiThemePair | null;
export function getUiTokens(paletteOrId: WadaPalette | number, mode: 'light' | 'dark'): UiThemeTokens | null;
export function applyUiTheme(paletteOrId: WadaPalette | number, mode?: 'light' | 'dark', targetElement?: HTMLElement | null): UiThemeTokens | null;
export function getTextContrastColor(hex: string): string;
export function calculateContrastRatio(hex1: string, hex2: string): number;

declare const wadaColorStudio: {
  COMBINATIONS: WadaPalette[];
  COLORS: WadaColor[];
  getPalette: typeof getPalette;
  getRandomPalette: typeof getRandomPalette;
  searchPalettes: typeof searchPalettes;
  getAccessiblePair: typeof getAccessiblePair;
  applyTheme: typeof applyTheme;
  getUiTokens: typeof getUiTokens;
  applyUiTheme: typeof applyUiTheme;
  getTextContrastColor: typeof getTextContrastColor;
  calculateContrastRatio: typeof calculateContrastRatio;
};

export default wadaColorStudio;
