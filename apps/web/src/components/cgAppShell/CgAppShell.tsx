import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './CgAppShell.scss';

export type CgAppShellProps = Readonly<{
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
  banner?: ReactNode;
}>;

/**
 * Application landmarks: skip link, header, main, and footer.
 *
 * @param props - Landmark regions.
 * @returns Page shell with a skip link targeting main content.
 */
export function CgAppShell({ header, footer, children, banner }: CgAppShellProps): ReactNode {
  const { t } = useTranslation();
  return (
    <div className="cg-app-shell">
      <a className="cg-app-shell__skip" href="#inspector">
        {t('app.skipToContent')}
      </a>
      {banner}
      {header}
      <main id="inspector" className="cg-app-shell__main" tabIndex={-1}>
        {children}
      </main>
      {footer}
    </div>
  );
}
