import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { CgButton } from '../cgButton';
import './CgUpdatePrompt.scss';

export type CgUpdatePromptProps = Readonly<{
  available: boolean;
  onReload: () => void;
  onDismiss: () => void;
}>;

/**
 * User-controlled update prompt. Never reloads silently while text exists.
 *
 * @param props - Availability and actions.
 * @returns A dialog-like prompt, or null.
 */
export function CgUpdatePrompt({ available, onReload, onDismiss }: CgUpdatePromptProps): ReactNode {
  const { t } = useTranslation();
  if (!available) {
    return null;
  }
  return (
    <div className="cg-update-prompt" role="alertdialog" aria-labelledby="update-title">
      <p id="update-title">{t('status.update')}</p>
      <CgButton variant="primary" onClick={onReload}>
        {t('status.reload')}
      </CgButton>
      <CgButton onClick={onDismiss}>{t('status.later')}</CgButton>
    </div>
  );
}
