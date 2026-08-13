import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './CgPrivacyNotice.scss';

/**
 * Always-available capability and privacy disclosure.
 *
 * @returns A region explaining literal Unicode vs statistical watermarks.
 */
export function CgPrivacyNotice(): ReactNode {
  const { t } = useTranslation();
  return (
    <details className="cg-privacy-notice">
      <summary>
        <span>{t('privacy.title')}</span>
        <span className="cg-privacy-notice__hint">{t('privacy.learnMore')}</span>
      </summary>
      <div className="cg-privacy-notice__body">
        <p>{t('privacy.summary')}</p>
        <p>{t('privacy.local')}</p>
        <p>{t('privacy.server')}</p>
      </div>
    </details>
  );
}
