import styled from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const StyledForm = styled.form`
  width: 100%;
  max-width: 45rem;
  margin: 0 auto;
  padding: 0 1.5rem 4rem;
`;

export const StyledField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const StyledLabel = styled.label`
  ${pickThemeFontStyles('14', '20', 'SEMIBOLD')};

  color: ${pickThemeColor('INK')};
`;

export const StyledRow = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const StyledInput = styled.input<{ $hasError: boolean }>`
  ${pickThemeFontStyles('16', '24')};

  flex: 1 1 14rem;
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid
    ${({ $hasError }) => ($hasError ? pickThemeColor('DANGER') : pickThemeColor('LINE'))};
  background: ${pickThemeColor('SURFACE')};
  color: ${pickThemeColor('INK')};

  &::placeholder {
    color: ${pickThemeColor('INK_FAINT')};
  }

  &:focus-visible {
    outline: 2px solid ${pickThemeColor('ACCENT')};
    outline-offset: 2px;
  }
`;

export const StyledHint = styled.p`
  ${pickThemeFontStyles('12', '16')};

  margin: 0;
  color: ${pickThemeColor('INK_MUTED')};
`;

export const StyledError = styled.p`
  ${pickThemeFontStyles('12', '16', 'MEDIUM')};

  margin: 0;
  color: ${pickThemeColor('DANGER')};
`;
