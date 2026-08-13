/**
 * Locale-independent finding description used by UI translation keys.
 */

import type { TextFinding } from '../types/inspection';
import { namedCodePoint } from './unicodePolicy';

export type FindingDescription = Readonly<{
  reasonCode: TextFinding['reasonCode'];
  category: TextFinding['category'];
  unicodeName: string;
  recommendedAction: 'preserve' | 'remove' | 'replace' | 'review';
}>;

/**
 * Describe a finding without localized prose.
 *
 * @param finding - Immutable finding.
 * @returns Translation-key inputs and the Unicode name.
 */
export function describeFinding(finding: TextFinding): FindingDescription {
  const first = finding.codePoints[0];
  const named = first ? namedCodePoint(Number.parseInt(first.replace('U+', ''), 16)) : undefined;
  return {
    reasonCode: finding.reasonCode,
    category: finding.category,
    unicodeName: named?.name ?? 'UNKNOWN CHARACTER',
    recommendedAction: finding.safeDisposition,
  };
}
