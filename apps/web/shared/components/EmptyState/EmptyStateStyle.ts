import styled from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const StyledWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
  border: 1px dashed ${pickThemeColor('LINE')};
  border-radius: 0.75rem;
`;

export const StyledText = styled.p`
  ${pickThemeFontStyles('14', '20')};

  margin: 0;
  color: ${pickThemeColor('INK_MUTED')};
  text-align: center;
`;
