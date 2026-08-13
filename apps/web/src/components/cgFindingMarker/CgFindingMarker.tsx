import type { ReactNode } from 'react';

import './CgFindingMarker.scss';

export type CgFindingMarkerProps = Readonly<{
  label: string;
  title: string;
}>;

/**
 * Compact visible marker used in lists and stories. Color is never the only signal.
 *
 * @param props - Short label and accessible title.
 * @returns A marked span.
 */
export function CgFindingMarker({ label, title }: CgFindingMarkerProps): ReactNode {
  return (
    <span className="cg-finding-marker" title={title}>
      {label}
    </span>
  );
}
