import { createGlobalStyle } from 'styled-components';

import { pickThemeColor } from '@/theme';

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: ${pickThemeColor('SURFACE_MUTED')};
    color: ${pickThemeColor('INK')};
  }
`;
