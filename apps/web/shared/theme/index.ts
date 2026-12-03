import { css } from 'styled-components';

import { COLOR_TOKENS, FONT_WEIGHTS, SHADOW_TOKENS } from './tokens';
import type { TColorToken, TFontWeight, TShadowToken } from './tokens';

export const pickThemeColor = (token: TColorToken): string => COLOR_TOKENS[token];

export const pickThemeShadow = (token: TShadowToken): string => SHADOW_TOKENS[token];

/** Font sizes/line heights are passed in px names but rendered in rem (16px root). */
export const pickThemeFontStyles = (
  fontSize: string,
  lineHeight: string,
  weight: TFontWeight = 'REGULAR',
) => css`
  font-size: ${Number(fontSize) / 16}rem;
  line-height: ${Number(lineHeight) / 16}rem;
  font-weight: ${FONT_WEIGHTS[weight]};
`;

export { COLOR_TOKENS, FONT_WEIGHTS, SHADOW_TOKENS } from './tokens';
export type { TColorToken, TFontWeight, TShadowToken } from './tokens';
