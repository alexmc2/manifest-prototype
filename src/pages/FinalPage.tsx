import type { JSX } from 'react';
import {
  PlaceholderPage,
  type PlaceholderNavigationProps,
} from './PlaceholderPage';

export function FinalPage({
  onNavigate,
}: PlaceholderNavigationProps): JSX.Element {
  return (
    <PlaceholderPage
      onNavigate={onNavigate}
      title="Export Placeholder"
      description="export page"
    />
  );
}
