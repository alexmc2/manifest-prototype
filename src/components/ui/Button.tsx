import type { ButtonHTMLAttributes, JSX, ReactNode } from 'react';
import type { IconName } from '../Icon';
import { Icon } from '../Icon';
import { cn } from '../../lib/classNames';

const variants = {
  primary:
    'bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover focus-visible:ring-primary/35 disabled:hover:bg-primary',
  secondary:
    'border border-border bg-bg-input text-text-primary hover:bg-bg-hover focus-visible:ring-primary/20',
  ghost:
    'text-text-secondary hover:bg-bg-hover hover:text-text-primary focus-visible:ring-primary/20',
  danger:
    'border border-danger/30 bg-danger-soft text-danger hover:bg-danger-soft focus-visible:ring-danger/20',
} as const;

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  icon: 'h-10 w-10 p-0',
} as const;

type ButtonVariant = keyof typeof variants;
type ButtonSize = keyof typeof sizes;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export function Button({
  children,
  className,
  icon,
  iconPosition = 'left',
  size = 'md',
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps): JSX.Element {
  return (
    <button
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-300 ease-out focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50',
        sizes[size],
        variants[variant],
        className,
      )}
      type={type}
      {...props}
    >
      {icon && iconPosition === 'left' && <Icon name={icon} size={16} />}
      {children}
      {icon && iconPosition === 'right' && <Icon name={icon} size={16} />}
    </button>
  );
}
