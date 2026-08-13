/**
 * Loads the pinned Unicode 17 character policy. Runtime never fetches UCD data.
 */

import policyJson from '@shared/unicode/character-policy.v17.json';

import type { FindingCategory, FindingSeverity, SafeDisposition } from '../types/inspection';

export type NamedCodePoint = Readonly<{
  codePoint: number;
  hex: string;
  name: string;
  generalCategory: string;
  findingCategory: FindingCategory;
  severity: FindingSeverity;
  defaultDisposition: SafeDisposition;
  bidiClass: string;
  defaultIgnorable: boolean;
}>;

export type PolicyRange = Readonly<{
  start: number;
  end: number;
  findingCategory?: FindingCategory;
  severity?: FindingSeverity;
  defaultDisposition?: SafeDisposition;
  defaultIgnorable?: boolean;
}>;

export type CharacterPolicy = Readonly<{
  schemaVersion: number;
  unicodeVersion: string;
  namedCodePoints: Readonly<Record<string, NamedCodePoint>>;
  ranges: readonly PolicyRange[];
  extendedPictographicRanges: readonly PolicyRange[];
  variationSelectorSupplement: PolicyRange;
  tagRange: PolicyRange;
  privateUseRanges: readonly PolicyRange[];
  noncharacterRanges: readonly PolicyRange[];
  joiningScriptCodes: readonly string[];
  zwspScriptCodes: readonly string[];
  scriptRanges: Readonly<Record<string, readonly (readonly number[])[]>>;
  confusablePairs: readonly Readonly<{
    latin: string;
    lookalike: string;
    script: string;
    name: string;
  }>[];
  sentinels: Readonly<Record<string, number>>;
}>;

function parsePolicy(raw: unknown): CharacterPolicy {
  if (typeof raw !== 'object' || raw === null) {
    throw new Error('Unicode policy is missing.');
  }
  const candidate = raw as CharacterPolicy;
  if (candidate.unicodeVersion !== '17.0.0' || candidate.sentinels.zwsp !== 0x200b) {
    throw new Error('Unicode policy sentinels failed.');
  }
  return candidate;
}

const policy = parsePolicy(policyJson);

/**
 * Return the committed Unicode character policy.
 *
 * @returns Immutable policy object bundled at build time.
 */
export function getCharacterPolicy(): CharacterPolicy {
  return policy;
}

/**
 * Format a scalar value as `U+XXXX` or `U+XXXXX`.
 *
 * @param codePoint - Unicode scalar or isolated surrogate unit.
 * @returns Stable uppercase code-point label.
 */
export function formatCodePoint(codePoint: number): string {
  if (codePoint <= 0xffff) {
    return `U+${codePoint.toString(16).toUpperCase().padStart(4, '0')}`;
  }
  return `U+${codePoint.toString(16).toUpperCase().padStart(5, '0')}`;
}

/**
 * Look up a named policy record by scalar value.
 *
 * @param codePoint - Scalar to resolve.
 * @returns Named record or `undefined`.
 */
export function namedCodePoint(codePoint: number): NamedCodePoint | undefined {
  const hex = codePoint
    .toString(16)
    .toUpperCase()
    .padStart(codePoint <= 0xffff ? 4 : 5, '0');
  return policy.namedCodePoints[hex];
}

export function inRanges(codePoint: number, ranges: readonly PolicyRange[]): boolean {
  for (const range of ranges) {
    if (codePoint >= range.start && codePoint <= range.end) {
      return true;
    }
  }
  return false;
}

export function isExtendedPictographic(codePoint: number): boolean {
  return inRanges(codePoint, policy.extendedPictographicRanges);
}

export function isVariationSelector(codePoint: number): boolean {
  return (
    (codePoint >= 0xfe00 && codePoint <= 0xfe0f) ||
    (codePoint >= policy.variationSelectorSupplement.start &&
      codePoint <= policy.variationSelectorSupplement.end)
  );
}

export function isTagCharacter(codePoint: number): boolean {
  return codePoint >= policy.tagRange.start && codePoint <= policy.tagRange.end;
}

export function scriptForCodePoint(codePoint: number): string | null {
  for (const [script, ranges] of Object.entries(policy.scriptRanges)) {
    for (const range of ranges) {
      const start = range[0];
      const end = range[1];
      if (start !== undefined && end !== undefined && codePoint >= start && codePoint <= end) {
        return script;
      }
    }
  }
  return null;
}

export function isJoiningScript(script: string | null): boolean {
  return script !== null && policy.joiningScriptCodes.includes(script);
}

export function isZwspScript(script: string | null): boolean {
  return script !== null && policy.zwspScriptCodes.includes(script);
}

export function confusableLookalikes(): ReadonlyMap<string, string> {
  const map = new Map<string, string>();
  for (const pair of policy.confusablePairs) {
    map.set(pair.lookalike, pair.latin);
  }
  return map;
}
