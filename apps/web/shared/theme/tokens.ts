export const COLOR_TOKENS = {
  INK: '#101828',
  INK_MUTED: '#475467',
  INK_FAINT: '#98A2B3',
  SURFACE: '#FFFFFF',
  SURFACE_MUTED: '#F2F4F7',
  LINE: '#E4E7EC',
  ACCENT: '#1D4ED8',
  ACCENT_SOFT: '#EFF4FF',
  SUCCESS: '#12B76A',
  WARNING: '#F79009',
  DANGER: '#E0483A',
  WHITE: '#FFFFFF',
} as const;

export type TColorToken = keyof typeof COLOR_TOKENS;

export const FONT_WEIGHTS = {
  REGULAR: 400,
  MEDIUM: 500,
  SEMIBOLD: 600,
  BOLD: 700,
} as const;

export type TFontWeight = keyof typeof FONT_WEIGHTS;

export const SHADOW_TOKENS = {
  CARD: '0 1px 2px rgba(16, 24, 40, 0.06)',
  CARD_HOVER: '0 4px 12px rgba(16, 24, 40, 0.1)',
} as const;

export type TShadowToken = keyof typeof SHADOW_TOKENS;
