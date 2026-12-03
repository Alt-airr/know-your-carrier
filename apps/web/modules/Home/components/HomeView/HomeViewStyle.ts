import styled from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const StyledPage = styled.main`
  max-width: 45rem;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const StyledTitle = styled.h1`
  ${pickThemeFontStyles('32', '40', 'BOLD')};

  margin: 0;
  color: ${pickThemeColor('INK')};
`;

export const StyledTagline = styled.p`
  ${pickThemeFontStyles('16', '24')};

  margin: 0;
  color: ${pickThemeColor('INK_MUTED')};
`;

export const StyledStatus = styled.p<{ $isOk: boolean }>`
  ${pickThemeFontStyles('14', '20', 'SEMIBOLD')};

  margin: 0;
  color: ${({ $isOk }) => ($isOk ? pickThemeColor('SUCCESS') : pickThemeColor('WARNING'))};
`;
