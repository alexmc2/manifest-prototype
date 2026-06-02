import type { JSX } from 'react';
import { PageFrame, PageHeader } from '../components/PageFrame';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import type { FlowScreen } from '../types';

export interface PlaceholderNavigationProps {
  onNavigate: (nextScreen: FlowScreen) => void;
}

interface PlaceholderPageProps extends PlaceholderNavigationProps {
  nextScreen?: FlowScreen;
  title: string;
  description: string;
}

export function PlaceholderPage({
  nextScreen,
  onNavigate,
  title,
  description,
}: PlaceholderPageProps): JSX.Element {
  return (
    <PageFrame>
      <PageHeader
        subtitle={`This screen will be the ${description}`}
        title={title}
      />

      <div className="space-y-6">
        <Card>
          <p className="text-sm leading-6 text-text-secondary">
            The {description} content will be displayed here.
          </p>
        </Card>

        {nextScreen && (
          <div className="flex justify-end">
            <Button
              icon="arrowRight"
              iconPosition="right"
              onClick={() => onNavigate(nextScreen)}
            >
              Continue
            </Button>
          </div>
        )}
      </div>
    </PageFrame>
  );
}
