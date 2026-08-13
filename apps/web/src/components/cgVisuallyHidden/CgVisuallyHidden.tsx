import type { ReactNode } from 'react';

import './CgVisuallyHidden.scss';

export type CgVisuallyHiddenProps = Readonly<{
  children: ReactNode;
}>;

/**
 * Hide content visually while keeping it available to assistive technology.
 *
 * @param props - Visible-hidden children.
 * @returns A span that is clipped from the visual layout.
 */
export function CgVisuallyHidden({ children }: CgVisuallyHiddenProps): ReactNode {
  return <span className="cg-visually-hidden">{children}</span>;
}
