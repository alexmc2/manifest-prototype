import type { Template, TemplateId } from '../types';

export const templates = [
  {
    id: 'elev8',
    name: 'Elev8 CAP',
    shortName: 'Elev8',
    icon: 'zap',
    description:
      'A careers action plan focused on discussion notes, next steps, post-18 planning, and resources.',
  },
  {
    id: 'manifest',
    name: 'Manifest CAP',
    shortName: 'Manifest',
    icon: 'clock',
    description:
      'A guidance plan using Explore, Focus, and Action stages with summaries, barriers, and SMART actions.',
  },
] satisfies Template[];

export function getTemplateData(templateId: TemplateId | null): Template | null {
  return templates.find((template) => template.id === templateId) ?? null;
}
