import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './CgOfflineBanner.scss';

export type CgOfflineBannerProps = Readonly<{
  offline: boolean;
}>;

/**
 * Announces offline status once when it changes. Does not cover content.
 *
 * @param props - Whether the browser is offline.
 * @returns A status banner, or null when online.
 */
export function CgOfflineBanner({ offline }: CgOfflineBannerProps): ReactNode {
  const { t } = useTranslation();
  if (!offline) {
    return null;
  }
  return (
    <div className="cg-offline-banner" role="status">
      {t('status.offline')}
    </div>
  );
}
