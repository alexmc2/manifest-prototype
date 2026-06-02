import type { JSX } from 'react';
import { Icon } from '../components/Icon';
import { PageFrame, PageHeader } from '../components/PageFrame';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Field, Input, Label } from '../components/ui/FormFields';
import { DatePicker } from '../components/DatePicker';
import { templates } from '../data/templates';
import { cn } from '../lib/classNames';
import type { FlowScreen, Session, TemplateId } from '../types';

interface SetupPageProps {
  session: Session;
  onNavigate: (nextScreen: FlowScreen) => void;
  onSelectTemplate: (templateId: TemplateId) => void;
  onUpdateSession: (updates: Partial<Session>) => void;
}

export function SetupPage({
  session,
  onNavigate,
  onSelectTemplate,
  onUpdateSession,
}: SetupPageProps): JSX.Element {
  const canContinue = Boolean(
    session.template &&
      session.studentName.trim() &&
      session.organisation.trim() &&
      session.sessionDate,
  );

  const updateSession = (updates: Parameters<typeof onUpdateSession>[0]) => {
    onUpdateSession(updates);
  };

  const selectTemplate = (templateId: Parameters<typeof onSelectTemplate>[0]) => {
    onSelectTemplate(templateId);
  };

  return (
    <PageFrame>
      <PageHeader
        subtitle="Select the action plan format and capture the session details."
        title="New Session"
      />

      <div className="space-y-6">
        <section>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-text-secondary">
            Choose Template
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {templates.map((template) => {
              const selected = session.template === template.id;

              return (
                <button
                  className={cn(
                    'group relative rounded-lg border-2 bg-bg-card p-6 text-left transition-colors',
                    selected
                      ? 'border-primary/70 bg-primary-soft'
                      : 'border-border hover:border-primary/70 hover:bg-bg-hover',
                  )}
                  key={template.id}
                  onClick={() => selectTemplate(template.id)}
                  type="button"
                >
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon name={template.icon} size={24} />
                  </span>
                  <span className="block font-display text-xl font-bold tracking-normal text-text-primary">
                    {template.name}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-text-secondary">
                    {template.description}
                  </span>
                  <span
                    className={cn(
                      'absolute right-4 top-4 rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground opacity-0 transition',
                      selected && 'opacity-100',
                    )}
                  >
                    Selected
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {session.template ? (
          <Card>
            <h2 className="mb-5 font-display text-xl font-bold tracking-normal text-text-primary">
              Session Details
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              <Field>
                <Label required>Student / Client Name</Label>
                <Input
                  onChange={(event) =>
                    updateSession({ studentName: event.target.value })
                  }
                  placeholder="Enter full name"
                  value={session.studentName}
                />
              </Field>
              <Field>
                <Label required>Organisation</Label>
                <Input
                  onChange={(event) =>
                    updateSession({ organisation: event.target.value })
                  }
                  placeholder="School, college, or organisation"
                  value={session.organisation}
                />
              </Field>
              <Field>
                <Label required>Date</Label>
                <DatePicker
                  onChange={(sessionDate) => updateSession({ sessionDate })}
                  value={session.sessionDate}
                />
              </Field>
            </div>
          </Card>
        ) : (
          <Card>
            <h2 className="mb-2 font-display text-xl font-bold tracking-normal text-text-primary">
              Session Details
            </h2>
            <p className="text-sm leading-6 text-text-secondary">
              Select a template to enter the session details.
            </p>
          </Card>
        )}

        <div className="flex justify-end">
          <Button
            disabled={!canContinue}
            icon="arrowRight"
            iconPosition="right"
            onClick={() => onNavigate('consent')}
          >
            Continue
          </Button>
        </div>
      </div>
    </PageFrame>
  );
}
