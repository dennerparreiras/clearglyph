import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { CgButton } from '../cgButton';
import './CgThemeToggle.scss';

export type CgThemeToggleProps = Readonly<{
  theme: 'light' | 'dark';
  onChange: (theme: 'light' | 'dark') => void;
}>;

/**
 * Toggle between light and dark themes. Preference may be persisted.
 *
 * @param props - Current theme and setter.
 * @returns A button that switches theme.
 */
export function CgThemeToggle({ theme, onChange }: CgThemeToggleProps): ReactNode {
  const { t } = useTranslation();
  const next = theme === 'light' ? 'dark' : 'light';
  const label = theme === 'light' ? t('app.themeDark') : t('app.themeLight');
  return (
    <div className="cg-theme-toggle">
      <CgButton variant="ghost" onClick={() => onChange(next)} aria-pressed={theme === 'dark'}>
        {t('app.theme')}: {label}
      </CgButton>
    </div>
  );
}
