/**
 * Non-destructive mixed-script confusable warnings from a curated UTS #39 sample.
 *
 * Confusables are never auto-replaced. Complexity is O(n) over decoded units.
 */

import type { CodeUnit, TextFinding } from '../types/inspection';
import { confusableLookalikes, formatCodePoint, scriptForCodePoint } from './unicodePolicy';

/**
 * Append confusable findings when lookalikes mix with Latin letters.
 *
 * @param text - Original string.
 * @param units - Decoded units.
 * @param findings - Existing findings.
 * @returns Combined findings. Confusable entries use `preserve` disposition.
 */
export function applyConfusableWarnings(
  text: string,
  units: readonly CodeUnit[],
  findings: readonly TextFinding[],
): readonly TextFinding[] {
  const lookalikes = confusableLookalikes();
  const extra: TextFinding[] = [];
  const occupied = new Set(findings.map((finding) => finding.utf16Range.start));
  let sawLatin = false;
  let sawLookalike = false;
  for (const unit of units) {
    const script = scriptForCodePoint(unit.codePoint);
    const char = text.slice(unit.utf16Start, unit.utf16End);
    if (script === null && char.toLowerCase() !== char.toUpperCase() && unit.codePoint < 0x0080) {
      sawLatin = true;
    }
    if (lookalikes.has(char)) {
      sawLookalike = true;
    }
  }
  if (!sawLatin || !sawLookalike) {
    return findings;
  }
  for (const unit of units) {
    const char = text.slice(unit.utf16Start, unit.utf16End);
    if (!lookalikes.has(char) || occupied.has(unit.utf16Start)) {
      continue;
    }
    extra.push({
      id: `f-${unit.utf16Start}-${formatCodePoint(unit.codePoint)}-confusable`,
      category: 'confusable',
      severity: 'low',
      safeDisposition: 'preserve',
      reasonCode: 'mixed_script_confusable',
      utf16Range: { start: unit.utf16Start, end: unit.utf16End },
      codePointIndex: unit.scalarIndex,
      graphemeIndex: null,
      line: unit.line,
      column: unit.column,
      codePoints: [formatCodePoint(unit.codePoint)],
      source: char,
      confidence: 'medium',
      protectedContext: true,
    });
  }
  return extra.length === 0 ? findings : [...findings, ...extra];
}
