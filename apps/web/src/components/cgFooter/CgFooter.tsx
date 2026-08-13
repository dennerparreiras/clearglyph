import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './CgFooter.scss';

/**
 * Supporting footer with the privacy reminder.
 *
 * @returns Contentinfo landmark.
 */
export function CgFooter(): ReactNode {
  const { t } = useTranslation();
  return (
    <footer className="cg-footer">
      <p>{t('app.footerPrivacy')}</p>
    </footer>
  );
}
