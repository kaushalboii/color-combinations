/**
 * Wada Color Studio (和田 三造 色彩研究所)
 * ES Module Entry Point
 */

import wada from './index.js';

export const COMBINATIONS = wada.COMBINATIONS;
export const COLORS = wada.COLORS;
export const getPalette = wada.getPalette;
export const getRandomPalette = wada.getRandomPalette;
export const searchPalettes = wada.searchPalettes;
export const getAccessiblePair = wada.getAccessiblePair;
export const applyTheme = wada.applyTheme;
export const getUiTokens = wada.getUiTokens;
export const applyUiTheme = wada.applyUiTheme;
export const getTextContrastColor = wada.getTextContrastColor;
export const calculateContrastRatio = wada.calculateContrastRatio;

export default wada;
