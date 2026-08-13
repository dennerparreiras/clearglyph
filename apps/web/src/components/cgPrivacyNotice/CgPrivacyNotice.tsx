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
    <section className="cg-privacy-notice" aria-labelledby="privacy-title">
      <h2 id="privacy-title">{t('privacy.title')}</h2>
      <p>{t('privacy.summary')}</p>
      <p>{t('privacy.local')}</p>
      <p>{t('privacy.server')}</p>
    </section>
  );
}
