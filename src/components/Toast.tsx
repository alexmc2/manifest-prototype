import type { JSX } from 'react';
import { Icon } from './Icon';

interface ToastProps {
  message: string;
}

export function Toast({ message }: ToastProps): JSX.Element {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex max-w-sm animate-slide-up items-center gap-3 rounded-lg border border-primary/40 bg-bg-card px-4 py-3 text-sm font-semibold text-text-primary shadow-(--shadow-lg)">
      <Icon className="text-primary" name="checkCircle" size={18} />
      {message}
    </div>
  );
}
