/**
 * Locale-independent inspector domain contracts.
 *
 * Coordinate systems are explicit: UTF-16 offsets are used for JavaScript
 * slicing and CodeMirror, while scalar and grapheme indexes are reported
 * separately. See `docs/architecture/unicode-engine.md`.
 */

export const FINDING_CATEGORIES = [
  'zeroWidthFormatting',
  'joinControl',
  'bidiControl',
  'variationSelector',
  'tag',
  'softHyphen',
  'c0Control',
  'c1Control',
  'unusualSpace',
  'defaultIgnorable',
  'invalidUtf16',
  'privateUse',
  'noncharacter',
  'confusable',
] as const;

export type FindingCategory = (typeof FINDING_CATEGORIES)[number];

export const FINDING_SEVERITIES = ['info', 'low', 'medium', 'high'] as const;

export type FindingSeverity = (typeof FINDING_SEVERITIES)[number];

export const SAFE_DISPOSITIONS = ['preserve', 'remove', 'replace', 'review'] as const;

export type SafeDisposition = (typeof SAFE_DISPOSITIONS)[number];

export const FINDING_REASON_CODES = [
  'isolated_zero_width',
  'bom_signature',
  'join_control_isolated',
  'join_control_emoji',
  'join_control_orthographic',
  'bidi_malformed',
  'bidi_valid_structure',
  'variation_orphan',
  'variation_sequence',
  'tag_orphan',
  'tag_sequence',
  'soft_hyphen',
  'disallowed_control',
  'permitted_break',
  'unusual_space',
  'default_ignorable',
  'unpaired_surrogate',
  'private_use',
  'noncharacter',
  'mixed_script_confusable',
  'zwsp_script_context',
] as const;

export type FindingReasonCode = (typeof FINDING_REASON_CODES)[number];

/**
 * Inclusive UTF-16 index range into the inspected JavaScript string.
 */
export type Utf16Range = Readonly<{
  start: number;
  end: number;
}>;

/**
 * One immutable finding produced by `inspectText`.
 */
export type TextFinding = Readonly<{
  id: string;
  category: FindingCategory;
  severity: FindingSeverity;
  safeDisposition: SafeDisposition;
  reasonCode: FindingReasonCode;
  utf16Range: Utf16Range;
  codePointIndex: number;
  graphemeIndex: number | null;
  line: number;
  column: number;
  codePoints: readonly string[];
  source: string;
  confidence: 'high' | 'medium' | 'low';
  protectedContext: boolean;
}>;

/**
 * Aggregate inspection metrics that never include the source text.
 */
export type TextMetrics = Readonly<{
  utf16Length: number;
  scalarCount: number;
  graphemeCount: number | null;
  lineCount: number;
  byteLengthUtf8: number;
}>;

export type FindingCounts = Readonly<Record<FindingCategory, number>>;

/**
 * Complete inspection result for one text revision and policy version.
 */
export type InspectionResult = Readonly<{
  findings: readonly TextFinding[];
  counts: FindingCounts;
  unicodeVersion: string;
  inputMetrics: TextMetrics;
}>;

/**
 * One source-validated edit. Ranges are UTF-16 and must match `source`.
 */
export type TextEdit = Readonly<{
  utf16Range: Utf16Range;
  source: string;
  replacement: string;
  findingId: string;
  protectedContext: boolean;
}>;

export type EditPlan = Readonly<{
  mode: 'safe' | 'strict' | 'replaceSpaces' | 'removeBidi' | 'removeSelected';
  edits: readonly TextEdit[];
  policyVersion: string;
}>;

export type CodeUnit = Readonly<{
  codePoint: number;
  utf16Start: number;
  utf16End: number;
  unpaired: boolean;
  scalarIndex: number;
  line: number;
  column: number;
}>;
