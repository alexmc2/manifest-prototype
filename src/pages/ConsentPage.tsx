import type { JSX } from 'react';
import {
  PlaceholderPage,
  type PlaceholderNavigationProps,
} from './PlaceholderPage';

export function ConsentPage({
  onNavigate,
}: PlaceholderNavigationProps): JSX.Element {
  return (
    <PlaceholderPage
      nextScreen="audio"
      onNavigate={onNavigate}
      title="Consent Placeholder"
      description="consent page"
    />
  );
}
