import type { FC } from 'react';

import { StyledText, StyledWrap } from './EmptyStateStyle';

export interface IEmptyStateProps {
  text: string;
}

const EmptyState: FC<IEmptyStateProps> = ({ text }) => (
  <StyledWrap>
    <StyledText>{text}</StyledText>
  </StyledWrap>
);

export default EmptyState;
