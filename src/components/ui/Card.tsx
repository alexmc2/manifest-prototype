import type { JSX, ReactNode } from 'react';
import { cn } from '../../lib/classNames';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps): JSX.Element {
  return (
    <section
      className={cn(
        'rounded-lg border border-border bg-bg-card p-6',
        className,
      )}
    >
      {children}
    </section>
  );
}
