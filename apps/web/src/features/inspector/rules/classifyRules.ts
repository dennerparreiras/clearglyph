/**
 * Data-driven classification of a single scalar or unpaired surrogate.
 *
 * Classification does not infer authorship. Complexity is O(1) expected via
 * named-code-point lookup plus a small number of range scans.
 */

import type {
  FindingCategory,
  FindingReasonCode,
  FindingSeverity,
  SafeDisposition,
} from '../types/inspection';
import {
  formatCodePoint,
  getCharacterPolicy,
  inRanges,
  isTagCharacter,
  isVariationSelector,
  namedCodePoint,
} from './unicodePolicy';

export type ClassifiedScalar = Readonly<{
  category: FindingCategory;
  severity: FindingSeverity;
  safeDisposition: SafeDisposition;
  reasonCode: FindingReasonCode;
  name: string;
  confidence: 'high' | 'medium' | 'low';
}>;

/**
 * Classify one decoded unit against the pinned Unicode policy.
 *
 * @param codePoint - Scalar value or isolated surrogate code unit.
 * @param unpaired - Whether the unit is an unpaired UTF-16 surrogate.
 * @returns Classification, or `null` when the unit is ordinary text.
 */
export function classifyScalar(codePoint: number, unpaired: boolean): ClassifiedScalar | null {
  if (unpaired) {
    return {
      category: 'invalidUtf16',
      severity: 'high',
      safeDisposition: 'remove',
      reasonCode: 'unpaired_surrogate',
      name: 'UNPAIRED SURROGATE',
      confidence: 'high',
    };
  }
  const named = namedCodePoint(codePoint);
  if (named) {
    return {
      category: named.findingCategory,
      severity: named.severity,
      safeDisposition: named.defaultDisposition,
      reasonCode: reasonForNamed(named.findingCategory, named.defaultDisposition),
      name: named.name,
      confidence: 'high',
    };
  }
  const policy = getCharacterPolicy();
  if (isVariationSelector(codePoint)) {
    return {
      category: 'variationSelector',
      severity: 'low',
      safeDisposition: 'review',
      reasonCode: 'variation_orphan',
      name: 'VARIATION SELECTOR',
      confidence: 'high',
    };
  }
  if (isTagCharacter(codePoint)) {
    return {
      category: 'tag',
      severity: 'medium',
      safeDisposition: 'review',
      reasonCode: 'tag_orphan',
      name: 'TAG CHARACTER',
      confidence: 'high',
    };
  }
  if (inRanges(codePoint, policy.noncharacterRanges)) {
    return {
      category: 'noncharacter',
      severity: 'low',
      safeDisposition: 'review',
      reasonCode: 'noncharacter',
      name: 'NONCHARACTER',
      confidence: 'high',
    };
  }
  if (inRanges(codePoint, policy.privateUseRanges)) {
    return {
      category: 'privateUse',
      severity: 'info',
      safeDisposition: 'preserve',
      reasonCode: 'private_use',
      name: 'PRIVATE USE CHARACTER',
      confidence: 'high',
    };
  }
  if (inRanges(codePoint, policy.ranges)) {
    return {
      category: 'defaultIgnorable',
      severity: 'low',
      safeDisposition: 'review',
      reasonCode: 'default_ignorable',
      name: 'DEFAULT IGNORABLE CODE POINT',
      confidence: 'medium',
    };
  }
  return null;
}

function reasonForNamed(
  category: FindingCategory,
  disposition: SafeDisposition,
): FindingReasonCode {
  if (category === 'c0Control' && disposition === 'preserve') {
    return 'permitted_break';
  }
  if (category === 'c0Control' || category === 'c1Control') {
    return 'disallowed_control';
  }
  if (category === 'zeroWidthFormatting' && disposition === 'remove') {
    return 'bom_signature';
  }
  if (category === 'zeroWidthFormatting') {
    return 'isolated_zero_width';
  }
  if (category === 'joinControl') {
    return 'join_control_isolated';
  }
  if (category === 'bidiControl') {
    return 'bidi_malformed';
  }
  if (category === 'unusualSpace') {
    return 'unusual_space';
  }
  if (category === 'softHyphen') {
    return 'soft_hyphen';
  }
  if (category === 'variationSelector') {
    return 'variation_orphan';
  }
  if (category === 'tag') {
    return 'tag_orphan';
  }
  return 'default_ignorable';
}

export function codePointLabel(codePoint: number): string {
  return formatCodePoint(codePoint);
}
