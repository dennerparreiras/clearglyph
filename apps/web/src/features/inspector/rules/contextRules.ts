/**
 * Contextual safety adjustments for joiners, emoji, tags, ZWSP, and bidi.
 *
 * Ambiguous cases remain `review`. This module never infers authorship.
 * Complexity is O(n) over decoded units.
 */

import type { CodeUnit, TextFinding } from '../types/inspection';
import {
  isExtendedPictographic,
  isJoiningScript,
  isTagCharacter,
  isVariationSelector,
  isZwspScript,
  scriptForCodePoint,
} from './unicodePolicy';

const ZWJ = 0x200d;
const ZWNJ = 0x200c;
const ZWSP = 0x200b;
const VS16 = 0xfe0f;
const CANCEL_TAG = 0xe007f;
const WAVING_BLACK_FLAG = 0x1f3f4;
const LRE = 0x202a;
const RLE = 0x202b;
const PDF = 0x202c;
const LRO = 0x202d;
const RLO = 0x202e;
const LRI = 0x2066;
const RLI = 0x2067;
const FSI = 0x2068;
const PDI = 0x2069;

/**
 * Apply conservative context rules to already classified findings.
 *
 * @param units - Decoded units for the same text.
 * @param findings - Mutable copies of findings aligned to those units.
 * @returns New finding array with updated dispositions and reason codes.
 */
export function applyContextRules(
  units: readonly CodeUnit[],
  findings: readonly TextFinding[],
): readonly TextFinding[] {
  const byStart = new Map<number, TextFinding>();
  for (const finding of findings) {
    byStart.set(finding.utf16Range.start, finding);
  }
  const next = findings.map((finding) => ({ ...finding }));
  const indexByStart = new Map<number, number>();
  next.forEach((finding, index) => {
    indexByStart.set(finding.utf16Range.start, index);
  });

  markEmojiAndJoiners(units, next, indexByStart);
  markVariationSequences(units, next, indexByStart);
  markTagSequences(units, next, indexByStart);
  markZwspScriptContext(units, next, indexByStart);
  markBidiStructure(units, next, indexByStart);
  return next;
}

function update(
  findings: Array<TextFinding | { [key: string]: unknown }>,
  indexByStart: Map<number, number>,
  utf16Start: number,
  patch: Partial<TextFinding>,
): void {
  const index = indexByStart.get(utf16Start);
  if (index === undefined) {
    return;
  }
  const current = findings[index];
  if (current === undefined) {
    return;
  }
  findings[index] = { ...current, ...patch };
}

function previousNonFindingUnit(units: readonly CodeUnit[], index: number): CodeUnit | null {
  let cursor = index - 1;
  while (cursor >= 0) {
    const unit = units[cursor];
    if (unit && !isVariationSelector(unit.codePoint) && !isTagCharacter(unit.codePoint)) {
      return unit;
    }
    cursor -= 1;
  }
  return null;
}

function nextNonFindingUnit(units: readonly CodeUnit[], index: number): CodeUnit | null {
  let cursor = index + 1;
  while (cursor < units.length) {
    const unit = units[cursor];
    if (
      unit &&
      unit.codePoint !== ZWJ &&
      unit.codePoint !== ZWNJ &&
      !isVariationSelector(unit.codePoint)
    ) {
      return unit;
    }
    cursor += 1;
  }
  return null;
}

function markEmojiAndJoiners(
  units: readonly CodeUnit[],
  findings: TextFinding[],
  indexByStart: Map<number, number>,
): void {
  for (let index = 0; index < units.length; index += 1) {
    const unit = units[index];
    if (!unit || (unit.codePoint !== ZWJ && unit.codePoint !== ZWNJ)) {
      continue;
    }
    const previous = previousNonFindingUnit(units, index);
    const nextUnit = nextNonFindingUnit(units, index);
    if (
      unit.codePoint === ZWJ &&
      previous &&
      nextUnit &&
      (isExtendedPictographic(previous.codePoint) || previous.codePoint === VS16) &&
      isExtendedPictographic(nextUnit.codePoint)
    ) {
      update(findings, indexByStart, unit.utf16Start, {
        safeDisposition: 'preserve',
        reasonCode: 'join_control_emoji',
        protectedContext: true,
        confidence: 'high',
      });
      continue;
    }
    const previousScript = previous ? scriptForCodePoint(previous.codePoint) : null;
    const nextScript = nextUnit ? scriptForCodePoint(nextUnit.codePoint) : null;
    if (
      previous &&
      nextUnit &&
      isJoiningScript(previousScript) &&
      isJoiningScript(nextScript) &&
      previousScript === nextScript
    ) {
      update(findings, indexByStart, unit.utf16Start, {
        safeDisposition: 'preserve',
        reasonCode: 'join_control_orthographic',
        protectedContext: true,
        confidence: 'medium',
      });
    }
  }
}

function markVariationSequences(
  units: readonly CodeUnit[],
  findings: TextFinding[],
  indexByStart: Map<number, number>,
): void {
  for (let index = 1; index < units.length; index += 1) {
    const unit = units[index];
    const previous = units[index - 1];
    if (!unit || !previous || !isVariationSelector(unit.codePoint)) {
      continue;
    }
    if (previous.unpaired) {
      continue;
    }
    update(findings, indexByStart, unit.utf16Start, {
      safeDisposition: 'preserve',
      reasonCode: 'variation_sequence',
      protectedContext: true,
      confidence: 'high',
    });
  }
}

function markTagSequences(
  units: readonly CodeUnit[],
  findings: TextFinding[],
  indexByStart: Map<number, number>,
): void {
  for (let index = 0; index < units.length; index += 1) {
    const unit = units[index];
    if (!unit || unit.codePoint !== WAVING_BLACK_FLAG) {
      continue;
    }
    let cursor = index + 1;
    let sawTag = false;
    while (cursor < units.length) {
      const current = units[cursor];
      if (!current) {
        break;
      }
      if (current.codePoint >= 0xe0020 && current.codePoint <= 0xe007e) {
        sawTag = true;
        cursor += 1;
        continue;
      }
      if (current.codePoint === CANCEL_TAG && sawTag) {
        for (let inner = index + 1; inner <= cursor; inner += 1) {
          const tagged = units[inner];
          if (tagged) {
            update(findings, indexByStart, tagged.utf16Start, {
              safeDisposition: 'preserve',
              reasonCode: 'tag_sequence',
              protectedContext: true,
              confidence: 'high',
            });
          }
        }
      }
      break;
    }
  }
}

function markZwspScriptContext(
  units: readonly CodeUnit[],
  findings: TextFinding[],
  indexByStart: Map<number, number>,
): void {
  for (let index = 0; index < units.length; index += 1) {
    const unit = units[index];
    if (!unit || unit.codePoint !== ZWSP) {
      continue;
    }
    const previous = previousNonFindingUnit(units, index);
    const nextUnit = nextNonFindingUnit(units, index);
    if (
      previous &&
      nextUnit &&
      isZwspScript(scriptForCodePoint(previous.codePoint)) &&
      isZwspScript(scriptForCodePoint(nextUnit.codePoint))
    ) {
      update(findings, indexByStart, unit.utf16Start, {
        safeDisposition: 'preserve',
        reasonCode: 'zwsp_script_context',
        protectedContext: true,
        confidence: 'medium',
      });
    }
  }
}

function markBidiStructure(
  units: readonly CodeUnit[],
  findings: TextFinding[],
  indexByStart: Map<number, number>,
): void {
  const isolateStack: number[] = [];
  const embedStack: number[] = [];
  const validStarts = new Set<number>();
  for (const unit of units) {
    if (unit.codePoint === LRI || unit.codePoint === RLI || unit.codePoint === FSI) {
      isolateStack.push(unit.utf16Start);
    } else if (unit.codePoint === PDI) {
      const start = isolateStack.pop();
      if (start !== undefined) {
        validStarts.add(start);
        validStarts.add(unit.utf16Start);
      }
    } else if (
      unit.codePoint === LRE ||
      unit.codePoint === RLE ||
      unit.codePoint === LRO ||
      unit.codePoint === RLO
    ) {
      embedStack.push(unit.utf16Start);
    } else if (unit.codePoint === PDF) {
      const start = embedStack.pop();
      if (start !== undefined) {
        validStarts.add(start);
        validStarts.add(unit.utf16Start);
      }
    }
  }
  for (const start of validStarts) {
    update(findings, indexByStart, start, {
      safeDisposition: 'preserve',
      reasonCode: 'bidi_valid_structure',
      protectedContext: true,
      confidence: 'medium',
    });
  }
}
