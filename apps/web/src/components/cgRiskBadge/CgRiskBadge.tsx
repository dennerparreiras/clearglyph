import type { ReactNode } from 'react';

import './CgRiskBadge.scss';

export type CgRiskLevel = 'info' | 'low' | 'medium' | 'high';

export type CgRiskBadgeProps = Readonly<{
  severity: CgRiskLevel;
  label: string;
}>;

/**
 * Severity badge that does not rely on color alone.
 *
 * @param props - Severity and already-translated label.
 * @returns A text badge with a severity modifier.
 */
export function CgRiskBadge({ severity, label }: CgRiskBadgeProps): ReactNode {
  return <span className={`cg-risk-badge cg-risk-badge--${severity}`}>{label}</span>;
}
