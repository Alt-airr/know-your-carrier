import type { ButtonHTMLAttributes, FC, ReactNode } from 'react';

import { StyledButton } from './ButtonStyle';

export interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
}

const Button: FC<IButtonProps> = ({ children, variant = 'primary', type = 'button', ...rest }) => (
  <StyledButton $variant={variant} type={type} {...rest}>
    {children}
  </StyledButton>
);

export default Button;
