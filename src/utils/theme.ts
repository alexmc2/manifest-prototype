import type { Theme } from '../types';

const storageKey = 'manifest-theme';

export function getActiveTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function initialiseTheme(): Theme {
  const savedTheme = window.localStorage.getItem(storageKey);
  const theme: Theme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';

  document.documentElement.classList.toggle('dark', theme === 'dark');
  return theme;
}

export function setActiveTheme(theme: Theme): void {
  document.documentElement.classList.add('theme-switching');
  document.documentElement.classList.toggle('dark', theme === 'dark');
  window.localStorage.setItem(storageKey, theme);

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      document.documentElement.classList.remove('theme-switching');
    });
  });
}
