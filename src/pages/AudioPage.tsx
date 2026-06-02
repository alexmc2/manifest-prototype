import type { JSX } from 'react';
import {
  PlaceholderPage,
  type PlaceholderNavigationProps,
} from './PlaceholderPage';

export function AudioPage({ onNavigate }: PlaceholderNavigationProps): JSX.Element {
  return (
    <PlaceholderPage
      nextScreen="output"
      onNavigate={onNavigate}
      title="Audio Placeholder"
      description="audio page"
    />
  );
}
