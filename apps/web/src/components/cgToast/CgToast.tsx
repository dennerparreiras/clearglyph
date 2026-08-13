import type { ReactNode } from 'react';

import './CgToast.scss';

export type CgToastProps = Readonly<{
  message: string;
  politeness?: 'polite' | 'assertive';
}>;

/**
 * Status message host. Important outcomes should also remain in persistent UI.
 *
 * @param props - Message and live-region politeness.
 * @returns A status live region.
 */
export function CgToast({ message, politeness = 'polite' }: CgToastProps): ReactNode {
  if (message === '') {
    return null;
  }
  return (
    <div className="cg-toast" role="status" aria-live={politeness}>
      {message}
    </div>
  );
}
