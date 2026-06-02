import type { JSX, ReactNode } from 'react';
import type { FlowScreen, Session, Template } from '../../types';
import { Logo } from '../Logo';
import { Stepper } from './Stepper';
import { ThemeToggle } from '../ThemeToggle';

interface AppShellProps {
  children: ReactNode;
  furthestScreenIndex: number;
  onNavigate: (screen: FlowScreen) => void;
  screen: FlowScreen;
  session: Session;
  selectedTemplate: Template;
}

export function AppShell({
  children,
  furthestScreenIndex,
  onNavigate,
  screen,
  session,
  selectedTemplate,
}: AppShellProps): JSX.Element {
  const subtitle = [
    selectedTemplate?.name,
    session.studentName || null,
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <header className="sticky top-0 z-30 border-b border-border bg-bg-secondary/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo compact />
          <div className="flex items-center gap-4">
            <div className="hidden text-right text-xs font-medium text-text-muted sm:block">
              {subtitle.join(' - ')}
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <Stepper
        currentScreen={screen}
        furthestScreenIndex={furthestScreenIndex}
        onNavigate={onNavigate}
      />
      {children}
    </div>
  );
}
