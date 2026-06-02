import type { JSX, ReactNode } from 'react';
import { cn } from '../../lib/classNames';

const variants = {
  primary:
    'bg-primary-soft text-primary ring-primary/25',
  success:
    'bg-success-soft text-success ring-success/25',
  warning:
    'bg-warning-soft text-warning ring-warning/25',
  danger:
    'bg-danger-soft text-danger ring-danger/25',
  neutral:
    'bg-bg-input text-text-secondary ring-border',
} as const;

type BadgeVariant = keyof typeof variants;

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: BadgeVariant;
}

export function Badge({
  children,
  className,
  variant = 'primary',
}: BadgeProps): JSX.Element {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
