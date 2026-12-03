import styled, { keyframes } from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const StyledWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 2rem;
`;

export const StyledCircle = styled.span`
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  border: 2px solid ${pickThemeColor('LINE')};
  border-top-color: ${pickThemeColor('ACCENT')};
  animation: ${spin} 0.7s linear infinite;
`;

export const StyledText = styled.span`
  ${pickThemeFontStyles('13', '18')};

  color: ${pickThemeColor('INK_MUTED')};
`;
