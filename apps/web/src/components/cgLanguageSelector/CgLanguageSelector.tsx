import type { ChangeEvent, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './CgLanguageSelector.scss';

export type CgLanguageSelectorProps = Readonly<{
  value: string;
  onChange: (locale: string) => void;
}>;

/**
 * Locale selector. Language names appear in their own language.
 *
 * @param props - Current locale and change handler.
 * @returns A labeled native select.
 */
export function CgLanguageSelector({ value, onChange }: CgLanguageSelectorProps): ReactNode {
  const { t } = useTranslation();
  const handleChange = (event: ChangeEvent<HTMLSelectElement>): void => {
    onChange(event.target.value);
  };
  return (
    <label className="cg-language-selector">
      <span>{t('app.language')}</span>
      <select value={value} onChange={handleChange}>
        <option value="en">English</option>
        <option value="pt-BR">Português (Brasil)</option>
        <option value="es">Español</option>
      </select>
    </label>
  );
}
