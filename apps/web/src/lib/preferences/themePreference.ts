/**
 * Persist locale and theme only.
 */

const THEME_KEY = 'cg.theme';

export type ThemeName = 'light' | 'dark';

export function readTheme(): ThemeName {
  const value = window.localStorage.getItem(THEME_KEY);
  return value === 'dark' ? 'dark' : 'light';
}

export function writeTheme(theme: ThemeName): void {
  window.localStorage.setItem(THEME_KEY, theme);
  document.documentElement.dataset.theme = theme;
}
