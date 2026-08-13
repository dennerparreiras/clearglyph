import { describe, expect, it } from 'vitest';

import { readTheme, writeTheme } from './themePreference';

describe('themePreference', () => {
  it('defaults to light and persists dark', () => {
    window.localStorage.clear();
    expect(readTheme()).toBe('light');
    writeTheme('dark');
    expect(readTheme()).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
