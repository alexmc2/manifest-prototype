import type { JSX } from 'react';
import { Icon } from './Icon';

interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps): JSX.Element {
  return (
    <div className="flex items-center gap-3 font-display text-xl font-bold tracking-normal text-text-primary">
      <Icon className="text-primary" name="logo" size={compact ? 26 : 32} />
      <span>Manifest</span>
    </div>
  );
}
