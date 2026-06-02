import type { JSX } from 'react';
import {
  PlaceholderPage,
  type PlaceholderNavigationProps,
} from './PlaceholderPage';

export function ReviewPage({
  onNavigate,
}: PlaceholderNavigationProps): JSX.Element {
  return (
    <PlaceholderPage
      nextScreen="final"
      onNavigate={onNavigate}
      title="Review Placeholder"
      description="review page"
    />
  );
}
