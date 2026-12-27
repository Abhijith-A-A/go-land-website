import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react';

export type ButtonVariant = 'ember' | 'pine' | 'laser' | 'secondary' | 'outlineInverse' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'icon';

const variantStyles: Record<ButtonVariant, string> = {
  ember: 'bg-ember text-white hover:bg-ember-hover',
  pine: 'bg-pine text-ink-inverse hover:bg-pine-deep',
  laser: 'bg-laser text-ink-inverse hover:opacity-90',
  secondary: 'bg-elevated text-ink border border-field hover:bg-container',
  outlineInverse:
    'bg-inverse/75 text-ink-inverse border border-hairline-inverse hover:bg-elevated hover:text-ink',
  ghost: 'bg-transparent text-ink hover:bg-container',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 text-sm rounded-full',
  md: 'min-h-12 px-6 text-sm rounded-full',
  icon: 'h-11 w-11 rounded-full shrink-0',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'ember', size = 'md', className = '', type = 'button', children, ...rest }, ref) => (
    <button
      ref={ref}
      type={type}
      className={`pressable inline-flex items-center justify-center gap-2 font-bold whitespace-nowrap ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
);
Button.displayName = 'Button';

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function LinkButton({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <a
      className={`pressable inline-flex items-center justify-center gap-2 font-bold whitespace-nowrap ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
