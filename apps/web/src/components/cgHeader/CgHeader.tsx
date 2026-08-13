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
 * @returns A compact banner landmark; the page heading belongs to the hero.
 */
export function CgHeader({ tools }: CgHeaderProps): ReactNode {
  const { t } = useTranslation();
  return (
    <header className="cg-header">
      <div className="cg-header__inner">
        <div className="cg-header__brand">
          <img
            className="cg-header__mark"
            src="/icons/icon-192.png"
            width="44"
            height="44"
            alt=""
          />
          <div>
            <p className="cg-header__name">{t('app.name')}</p>
            <p className="cg-header__tagline">{t('app.tagline')}</p>
          </div>
        </div>
        <div className="cg-header__tools">{tools}</div>
      </div>
    </header>
  );
}
