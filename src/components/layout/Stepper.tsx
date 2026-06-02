import type { JSX } from 'react';
import type { FlowScreen } from '../../types';
import { Icon } from '../Icon';
import { cn } from '../../lib/classNames';

const steps = [
  { id: 'setup', label: 'Setup' },
  { id: 'consent', label: 'Consent' },
  { id: 'audio', label: 'Audio' },
  { id: 'output', label: 'Output' },
  { id: 'review', label: 'Review' },
  { id: 'final', label: 'Export' },
] satisfies Array<{ id: FlowScreen; label: string }>;

interface StepperProps {
  currentScreen: FlowScreen;
  furthestScreenIndex?: number;
  onNavigate?: (screen: FlowScreen) => void;
}

export function Stepper({
  currentScreen,
  furthestScreenIndex = 0,
  onNavigate,
}: StepperProps): JSX.Element {
  const currentIndex = steps.findIndex((step) => step.id === currentScreen);

  return (
    <nav className="border-b border-border bg-bg-secondary">
      <ol className="mx-auto flex max-w-7xl items-center overflow-x-auto px-4 py-4 sm:px-6 lg:px-8">
        {steps.map((step, index) => {
          const active = index === currentIndex;
          const unlocked = index <= furthestScreenIndex;
          const canNavigate =
            !active && unlocked && typeof onNavigate === 'function';

          return (
            <li className="flex items-center" key={step.id}>
              {index > 0 && (
                <div
                  className={cn(
                    'mx-2 h-0.5 w-8 shrink-0 rounded-full bg-border',
                    index <= furthestScreenIndex && 'bg-primary/60',
                  )}
                />
              )}
              <button
                aria-current={active ? 'step' : undefined}
                className={cn(
                  'flex items-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold text-text-secondary transition focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/20',
                  canNavigate && 'cursor-pointer hover:text-primary',
                  !unlocked && 'cursor-not-allowed',
                  active && 'text-text-primary',
                  unlocked && !active && 'text-text-primary/75',
                )}
                disabled={!canNavigate}
                onClick={() => canNavigate && onNavigate(step.id)}
                type="button"
              >
                <span
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full border border-border bg-bg-input text-xs text-text-muted',
                    active && 'border-primary bg-primary text-white',
                    unlocked &&
                      !active &&
                      'border-primary/25 bg-primary-soft text-primary',
                  )}
                >
                  {unlocked && !active ? (
                    <Icon name="check" size={14} />
                  ) : (
                    index + 1
                  )}
                </span>
                {step.label}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
