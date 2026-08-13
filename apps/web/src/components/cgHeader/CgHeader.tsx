import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './CgHeader.scss';

export type CgHeaderProps = Readonly<{
  tools: ReactNode;
}>;

/**
 * Site header with the product name and utility tools.
 *
 * @param props - Language/theme controls.
 * @returns A banner landmark with one `h1`.
 */
export function CgHeader({ tools }: CgHeaderProps): ReactNode {
  const { t } = useTranslation();
  return (
    <header className="cg-header">
      <div className="cg-header__inner">
        <div>
          <p className="cg-header__name">{t('app.name')}</p>
          <h1 className="cg-header__title">{t('inspector.title')}</h1>
          <p className="cg-header__tagline">{t('app.tagline')}</p>
        </div>
        <div className="cg-header__tools">{tools}</div>
      </div>
    </header>
  );
}
