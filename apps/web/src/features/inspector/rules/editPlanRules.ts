/**
 * Build and apply source-validated, non-overlapping UTF-16 edits.
 *
 * Edits are applied in descending start order so earlier replacements cannot
 * invalidate later ranges. Complexity is O(k log k + n) for k edits.
 */

import type { EditPlan, TextEdit, TextFinding } from '../types/inspection';
import { getCharacterPolicy } from './unicodePolicy';

export class StaleInspectionError extends Error {
  public constructor(message: string) {
    super(message);
    this.name = 'StaleInspectionError';
  }
}

export class OverlappingEditError extends Error {
  public constructor(message: string) {
    super(message);
    this.name = 'OverlappingEditError';
  }
}

/**
 * Build the conservative safe-clean plan.
 *
 * @param text - Text that produced `findings`.
 * @param findings - Findings from the same revision and policy.
 * @returns Descending, non-overlapping edits. `review`/`preserve` are excluded.
 */
export function buildSafeCleanPlan(text: string, findings: readonly TextFinding[]): EditPlan {
  const edits = findings
    .filter((finding) => finding.safeDisposition === 'remove')
    .map((finding) => toEdit(text, finding, ''));
  return {
    mode: 'safe',
    edits: sortAndValidate(text, edits),
    policyVersion: getCharacterPolicy().unicodeVersion,
  };
}

/**
 * Build a strict plan that includes review findings and protected consequences.
 *
 * Confusable findings remain non-destructive.
 *
 * @param text - Text that produced `findings`.
 * @param findings - Findings from the same revision and policy.
 * @returns Edits that remove configured invisible findings after confirmation.
 */
export function buildStrictCleanPlan(text: string, findings: readonly TextFinding[]): EditPlan {
  const edits = findings
    .filter((finding) => finding.category !== 'confusable' && finding.category !== 'privateUse')
    .filter((finding) => finding.safeDisposition !== 'replace')
    .filter((finding) => finding.category !== 'unusualSpace')
    .map((finding) => toEdit(text, finding, ''));
  return {
    mode: 'strict',
    edits: sortAndValidate(text, edits),
    policyVersion: getCharacterPolicy().unicodeVersion,
  };
}

/**
 * Replace selected unusual spaces with ASCII spaces.
 *
 * @param text - Current text.
 * @param findings - Selected unusual-space findings.
 * @returns Replacement plan.
 */
export function buildReplaceSpacesPlan(text: string, findings: readonly TextFinding[]): EditPlan {
  const edits = findings
    .filter((finding) => finding.category === 'unusualSpace')
    .map((finding) => toEdit(text, finding, ' '));
  return {
    mode: 'replaceSpaces',
    edits: sortAndValidate(text, edits),
    policyVersion: getCharacterPolicy().unicodeVersion,
  };
}

/**
 * Remove selected bidi controls.
 *
 * @param text - Current text.
 * @param findings - Selected bidi findings.
 * @returns Removal plan.
 */
export function buildRemoveBidiPlan(text: string, findings: readonly TextFinding[]): EditPlan {
  const edits = findings
    .filter((finding) => finding.category === 'bidiControl')
    .map((finding) => toEdit(text, finding, ''));
  return {
    mode: 'removeBidi',
    edits: sortAndValidate(text, edits),
    policyVersion: getCharacterPolicy().unicodeVersion,
  };
}

/**
 * Remove caller-selected findings.
 *
 * @param text - Current text.
 * @param findings - Findings the user selected.
 * @returns Removal plan. Confusables are ignored.
 */
export function buildRemoveSelectedPlan(text: string, findings: readonly TextFinding[]): EditPlan {
  const edits = findings
    .filter((finding) => finding.category !== 'confusable')
    .map((finding) => toEdit(text, finding, ''));
  return {
    mode: 'removeSelected',
    edits: sortAndValidate(text, edits),
    policyVersion: getCharacterPolicy().unicodeVersion,
  };
}

/**
 * Apply a validated edit plan to `text`.
 *
 * @param text - Source text whose slices must match each edit `source`.
 * @param plan - Non-overlapping plan.
 * @returns New string. The input is not mutated.
 * @throws {@link StaleInspectionError} When a range no longer matches.
 * @throws {@link OverlappingEditError} When ranges overlap.
 */
export function applyTextEdits(text: string, plan: EditPlan): string {
  const edits = sortAndValidate(text, plan.edits);
  let result = text;
  for (const edit of edits) {
    const actual = result.slice(edit.utf16Range.start, edit.utf16Range.end);
    if (actual !== edit.source) {
      throw new StaleInspectionError('Edit source does not match the current text.');
    }
    result =
      result.slice(0, edit.utf16Range.start) + edit.replacement + result.slice(edit.utf16Range.end);
  }
  return result;
}

function toEdit(text: string, finding: TextFinding, replacement: string): TextEdit {
  const source = text.slice(finding.utf16Range.start, finding.utf16Range.end);
  if (source !== finding.source) {
    throw new StaleInspectionError('Finding source does not match the inspected text.');
  }
  return {
    utf16Range: finding.utf16Range,
    source,
    replacement,
    findingId: finding.id,
    protectedContext: finding.protectedContext,
  };
}

function sortAndValidate(text: string, edits: readonly TextEdit[]): readonly TextEdit[] {
  const sorted = [...edits].sort((left, right) => right.utf16Range.start - left.utf16Range.start);
  for (let index = 0; index < sorted.length; index += 1) {
    const current = sorted[index];
    const next = sorted[index + 1];
    if (!current) {
      continue;
    }
    if (current.utf16Range.start < 0 || current.utf16Range.end > text.length) {
      throw new StaleInspectionError('Edit range is outside the text.');
    }
    if (next && current.utf16Range.start < next.utf16Range.end) {
      throw new OverlappingEditError('Edit ranges overlap.');
    }
  }
  return sorted;
}
