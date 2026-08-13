import type { ReactNode } from 'react';

import './CgDisclosure.scss';

export type CgDisclosureProps = Readonly<{
  title: string;
  children: ReactNode;
}>;

/**
 * Native disclosure for supporting explanations.
 *
 * @param props - Summary title and details content.
 * @returns A `details` element.
 */
export function CgDisclosure({ title, children }: CgDisclosureProps): ReactNode {
  return (
    <details className="cg-disclosure">
      <summary>{title}</summary>
      <div className="cg-disclosure__body">{children}</div>
    </details>
  );
}
