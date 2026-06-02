import { useEffect, useMemo, useState, type JSX } from 'react';
import { AppShell } from './components/layout/AppShell';
import { getTemplateData, templates } from './data/templates';
import { AudioPage } from './pages/AudioPage';
import { ConsentPage } from './pages/ConsentPage';
import { FinalPage } from './pages/FinalPage';
import { OutputPage } from './pages/OutputPage';
import { ReviewPage } from './pages/ReviewPage';
import { SetupPage } from './pages/SetupPage';
import type { FlowScreen, Session, TemplateId } from './types';

const flowScreens: FlowScreen[] = [
  'setup',
  'consent',
  'audio',
  'output',
  'review',
  'final',
];

const initialSession = (): Session => ({
  template: null,
  studentName: '',
  organisation: '',
  sessionDate: new Date().toISOString().slice(0, 10),
});

export default function App(): JSX.Element {
  const [screen, setScreen] = useState<FlowScreen>('setup');
  const [furthestScreenIndex, setFurthestScreenIndex] = useState(
    flowScreens.length - 1,
  );
  const [session, setSession] = useState(initialSession);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  const selectedTemplate = useMemo(
    () => getTemplateData(session.template) ?? templates[0],
    [session.template],
  );

  const updateSession = (updates: Partial<Session>) => {
    setSession((current) => ({ ...current, ...updates }));
  };

  const selectTemplate = (templateId: TemplateId) => {
    updateSession({ template: templateId });
  };

  const navigate = (nextScreen: FlowScreen) => {
    const nextIndex = flowScreens.indexOf(nextScreen);

    if (nextIndex >= 0) {
      setFurthestScreenIndex((current) => Math.max(current, nextIndex));
    }

    setScreen(nextScreen);
  };

  const renderPage = (): JSX.Element => {
    switch (screen) {
      case 'setup':
        return (
          <SetupPage
            onNavigate={navigate}
            onSelectTemplate={selectTemplate}
            onUpdateSession={updateSession}
            session={session}
          />
        );
      case 'consent':
        return <ConsentPage onNavigate={navigate} />;
      case 'audio':
        return <AudioPage onNavigate={navigate} />;
      case 'output':
        return <OutputPage onNavigate={navigate} />;
      case 'review':
        return <ReviewPage onNavigate={navigate} />;
      case 'final':
        return <FinalPage onNavigate={navigate} />;
    }
  };

  return (
    <AppShell
      furthestScreenIndex={furthestScreenIndex}
      onNavigate={navigate}
      screen={screen}
      session={session}
      selectedTemplate={selectedTemplate}
    >
      {renderPage()}
    </AppShell>
  );
}
