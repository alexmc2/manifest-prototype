import type { JSX } from 'react';
import {
  PlaceholderPage,
  type PlaceholderNavigationProps,
} from './PlaceholderPage';

export function OutputPage({
  onNavigate,
}: PlaceholderNavigationProps): JSX.Element {
  return (
    <PlaceholderPage
      nextScreen="review"
      onNavigate={onNavigate}
      title="Output Placeholder"
      description="output page"
    />
  );
}
