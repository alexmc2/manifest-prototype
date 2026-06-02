import type { IconName } from './components/Icon';

export type FlowScreen = 'setup' | 'consent' | 'audio' | 'output' | 'review' | 'final';
export type TemplateId = 'elev8' | 'manifest';
export type Theme = 'dark' | 'light';

export interface Session {
  template: TemplateId | null;
  studentName: string;
  organisation: string;
  sessionDate: string;
}

export interface Template {
  id: TemplateId;
  name: string;
  shortName: string;
  icon: IconName;
  description: string;
}
