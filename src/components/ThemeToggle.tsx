import { useState, type JSX } from 'react';
import { Icon } from './Icon';
import { getActiveTheme, setActiveTheme } from '../utils/theme';

export function ThemeToggle(): JSX.Element {
  const [theme, setTheme] = useState(getActiveTheme);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    setActiveTheme(nextTheme);
    setTheme(nextTheme);
  };

  return (
    <button
      aria-label="Toggle colour theme"
      className="group relative h-7 w-12 cursor-pointer rounded-full border border-border bg-bg-input transition-[background-color,border-color] focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/25"
      onClick={toggleTheme}
      type="button"
    >
      <span className="absolute left-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-105 dark:translate-x-5">
        <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={12} />
      </span>
    </button>
  );
}
