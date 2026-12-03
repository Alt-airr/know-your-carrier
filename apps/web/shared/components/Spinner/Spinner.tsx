import type { FC } from 'react';

import { StyledCircle, StyledText, StyledWrap } from './SpinnerStyle';

export interface ISpinnerProps {
  text?: string;
}

const Spinner: FC<ISpinnerProps> = ({ text }) => (
  <StyledWrap role="progressbar" aria-label={text ?? 'loading'}>
    <StyledCircle aria-hidden />
    {text ? <StyledText>{text}</StyledText> : null}
  </StyledWrap>
);

export default Spinner;
