/**
 * Inspect text for literal hidden or unusual Unicode without mutating it.
 *
 * @remarks Runs in O(n + k) time and O(n + k) space where n is UTF-16 length
 * and k is the finding count. It performs no I/O and never infers authorship.
 */

import type {
  FindingCategory,
  FindingCounts,
  InspectionResult,
  TextFinding,
} from '../types/inspection';
import { FINDING_CATEGORIES } from '../types/inspection';
import { classifyScalar } from './classifyRules';
import { applyContextRules } from './contextRules';
import { applyConfusableWarnings } from './confusableRules';
import { buildTextMetrics } from './textMetricsRules';
import { getCharacterPolicy } from './unicodePolicy';
import { decodeCodeUnits, graphemeIndexByUtf16 } from './utf16Rules';
import { formatCodePoint } from './unicodePolicy';

/**
 * Analyze `text` under the pinned Unicode policy.
 *
 * Inspection never mutates the input string. Ordinary letters, including
 * Portuguese and Spanish diacritics, do not produce hidden-character findings.
 *
 * @param text - JavaScript string to inspect. May contain unpaired surrogates.
 * @returns Immutable findings, counts, metrics, and policy version.
 */
export function inspectText(text: string): InspectionResult {
  const policy = getCharacterPolicy();
  const units = decodeCodeUnits(text);
  const graphemes = graphemeIndexByUtf16(text);
  const raw: TextFinding[] = [];
  for (const unit of units) {
    const classified = classifyScalar(unit.codePoint, unit.unpaired);
    if (classified === null) {
      continue;
    }
    const source = text.slice(unit.utf16Start, unit.utf16End);
    raw.push({
      id: `f-${unit.utf16Start}-${formatCodePoint(unit.codePoint)}`,
      category: classified.category,
      severity: classified.severity,
      safeDisposition: classified.safeDisposition,
      reasonCode: classified.reasonCode,
      utf16Range: { start: unit.utf16Start, end: unit.utf16End },
      codePointIndex: unit.scalarIndex,
      graphemeIndex: graphemes?.[unit.utf16Start] ?? null,
      line: unit.line,
      column: unit.column,
      codePoints: [formatCodePoint(unit.codePoint)],
      source,
      confidence: classified.confidence,
      protectedContext: classified.safeDisposition === 'preserve',
    });
  }
  const withContext = applyContextRules(units, raw);
  const findings = applyConfusableWarnings(text, units, withContext);
  return {
    findings,
    counts: countFindings(findings),
    unicodeVersion: policy.unicodeVersion,
    inputMetrics: buildTextMetrics(text, units, graphemes),
  };
}

function countFindings(findings: readonly TextFinding[]): FindingCounts {
  const counts = Object.fromEntries(FINDING_CATEGORIES.map((category) => [category, 0])) as Record<
    FindingCategory,
    number
  >;
  for (const finding of findings) {
    counts[finding.category] += 1;
  }
  return counts;
}
