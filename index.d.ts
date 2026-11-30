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
  getTextContrastColor: typeof getTextContrastColor;
  calculateContrastRatio: typeof calculateContrastRatio;
};

export default wadaColorStudio;
