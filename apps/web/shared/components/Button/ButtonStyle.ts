import styled, { css } from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const StyledButton = styled.button<{ $variant: 'primary' | 'ghost' }>`
  ${pickThemeFontStyles('14', '20', 'SEMIBOLD')};

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid transparent;
  cursor: pointer;
  transition:
    background 0.12s ease,
    border-color 0.12s ease;

  ${({ $variant }) =>
    $variant === 'primary'
      ? css`
          background: ${pickThemeColor('ACCENT')};
          color: ${pickThemeColor('WHITE')};

          &:hover {
            background: ${pickThemeColor('INK')};
          }
        `
      : css`
          background: transparent;
          border-color: ${pickThemeColor('LINE')};
          color: ${pickThemeColor('INK')};

          &:hover {
            border-color: ${pickThemeColor('ACCENT')};
          }
        `};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${pickThemeColor('ACCENT')};
    outline-offset: 2px;
  }
`;
