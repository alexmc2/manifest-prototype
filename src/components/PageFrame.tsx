import type { JSX, ReactNode } from 'react';
import { cn } from '../lib/classNames';

interface PageFrameProps {
  children: ReactNode;
  wide?: boolean;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export function PageFrame({
  children,
  wide = false,
}: PageFrameProps): JSX.Element {
  return (
    <main
      className={cn(
        'mx-auto w-full animate-fade-up px-4 pb-8 pt-12 sm:px-6 lg:px-8 lg:pt-16',
        wide ? 'max-w-7xl' : 'max-w-5xl',
      )}
    >
      {children}
    </main>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: PageHeaderProps): JSX.Element {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        {eyebrow && (
          <div className="mb-2 text-xs font-bold uppercase tracking-wide text-primary">
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-3xl font-bold tracking-normal text-text-primary">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
