import { describe, expect, it } from 'vitest';

import { applyTextEdits, buildSafeCleanPlan, buildStrictCleanPlan } from './editPlanRules';
import { inspectText } from './inspectText';
import { sanitizeFilenameBase } from './filenameRules';
import { cacheStrategyForRequest, isAllowedPreferenceKey } from './privacyCacheRules';
import { normalizeLineEndingsToLf, normalizeToNfc, trimTrailingWhitespace } from './transformRules';

describe('inspectText', () => {
  it('does not mutate the input string', () => {
    const input = `Hello\u200Bworld`;
    const copy = input;
    inspectText(input);
    expect(input).toBe(copy);
  });

  it('reports no findings for ordinary English, Portuguese, and Spanish', () => {
    expect(inspectText('Hello world').findings).toHaveLength(0);
    expect(inspectText('Ação São Paulo').findings).toHaveLength(0);
    expect(inspectText('¡Qué día! niño').findings).toHaveLength(0);
  });

  it('does not normalize composed or decomposed text on ingest', () => {
    const composed = 'é';
    const decomposed = 'e\u0301';
    expect(inspectText(composed).findings).toHaveLength(0);
    expect(inspectText(decomposed).findings).toHaveLength(0);
    expect(composed).not.toBe(decomposed);
  });

  it('flags isolated ZWSP in Latin prose as review', () => {
    const result = inspectText('Hello\u200Bworld');
    expect(result.findings).toHaveLength(1);
    const finding = result.findings[0];
    expect(finding?.category).toBe('zeroWidthFormatting');
    expect(finding?.safeDisposition).toBe('review');
    expect(finding?.utf16Range).toEqual({ start: 5, end: 6 });
    expect(finding?.line).toBe(1);
    expect(finding?.column).toBe(6);
  });

  it('removes BOM in safe clean', () => {
    const text = `\uFEFFhello`;
    const inspection = inspectText(text);
    const plan = buildSafeCleanPlan(text, inspection.findings);
    expect(applyTextEdits(text, plan)).toBe('hello');
  });

  it('preserves ZWJ inside an emoji family sequence', () => {
    const family = '👨\u200D👩\u200D👧';
    const inspection = inspectText(family);
    const zwj = inspection.findings.filter((finding) => finding.category === 'joinControl');
    expect(zwj.length).toBeGreaterThan(0);
    expect(zwj.every((finding) => finding.safeDisposition === 'preserve')).toBe(true);
    const plan = buildSafeCleanPlan(family, inspection.findings);
    expect(applyTextEdits(family, plan)).toBe(family);
  });

  it('preserves ZWNJ between Arabic letters', () => {
    const text = 'م\u200Cا';
    const inspection = inspectText(text);
    const joiners = inspection.findings.filter((finding) => finding.category === 'joinControl');
    expect(joiners[0]?.safeDisposition).toBe('preserve');
  });

  it('preserves ZWSP between Thai letters', () => {
    const text = 'ก\u200Bข';
    const inspection = inspectText(text);
    expect(inspection.findings[0]?.reasonCode).toBe('zwsp_script_context');
    expect(inspection.findings[0]?.safeDisposition).toBe('preserve');
  });

  it('preserves matched bidi isolates and flags a lone RLO as review', () => {
    const valid = `\u2067עברית\u2069`;
    const validInspection = inspectText(valid);
    expect(
      validInspection.findings.every((finding) => finding.safeDisposition === 'preserve'),
    ).toBe(true);
    const malformed = `abc\u202Edef`;
    const malformedInspection = inspectText(malformed);
    expect(malformedInspection.findings[0]?.reasonCode).toBe('bidi_malformed');
  });

  it('preserves variation selector 16 after a pictograph', () => {
    const text = '❤\uFE0F';
    const inspection = inspectText(text);
    const vs = inspection.findings.find((finding) => finding.category === 'variationSelector');
    expect(vs?.safeDisposition).toBe('preserve');
  });

  it('flags unpaired surrogates without crashing', () => {
    const text = `ok${String.fromCharCode(0xd800)}end`;
    const inspection = inspectText(text);
    expect(inspection.findings[0]?.category).toBe('invalidUtf16');
    expect(inspection.findings[0]?.safeDisposition).toBe('remove');
  });

  it('flags unusual spaces but does not delete them in safe clean', () => {
    const text = 'a\u00A0b';
    const inspection = inspectText(text);
    expect(inspection.findings[0]?.category).toBe('unusualSpace');
    const plan = buildSafeCleanPlan(text, inspection.findings);
    expect(applyTextEdits(text, plan)).toBe(text);
  });

  it('removes disallowed C0 controls in safe clean and keeps tab/lf', () => {
    const text = 'a\u0007b\tc\nd';
    const inspection = inspectText(text);
    const plan = buildSafeCleanPlan(text, inspection.findings);
    expect(applyTextEdits(text, plan)).toBe('ab\tc\nd');
  });

  it('keeps confusables non-destructive even in strict mode', () => {
    const text = 'pаypal';
    const inspection = inspectText(text);
    expect(inspection.findings.some((finding) => finding.category === 'confusable')).toBe(true);
    const plan = buildStrictCleanPlan(text, inspection.findings);
    expect(applyTextEdits(text, plan)).toBe(text);
  });

  it('is idempotent for safe clean', () => {
    const text = 'a\u0000b\uFEFFc';
    const first = applyTextEdits(text, buildSafeCleanPlan(text, inspectText(text).findings));
    const second = applyTextEdits(first, buildSafeCleanPlan(first, inspectText(first).findings));
    expect(second).toBe(first);
  });

  it('records supplementary-plane code points with two UTF-16 units', () => {
    const text = 'a😀b';
    const inspection = inspectText(text);
    expect(inspection.inputMetrics.utf16Length).toBe(4);
    expect(inspection.inputMetrics.scalarCount).toBe(3);
  });
});

describe('transforms', () => {
  it('normalizes line endings only when asked', () => {
    expect(normalizeLineEndingsToLf('a\r\nb\rc')).toBe('a\nb\nc');
  });

  it('applies NFC only when asked', () => {
    const decomposed = 'e\u0301';
    expect(normalizeToNfc(decomposed)).toBe('é');
  });

  it('trims trailing whitespace per line', () => {
    expect(trimTrailingWhitespace('ab  \ncd\t\n')).toBe('ab\ncd\n');
  });
});

describe('filename and privacy rules', () => {
  it('sanitizes traversal and reserved names', () => {
    expect(sanitizeFilenameBase('')).toBe('clearglyph-cleaned');
    expect(sanitizeFilenameBase('CON')).toBe('file-con');
    expect(sanitizeFilenameBase('..\\..\\windows\\system32')).toBe('windows-system32');
  });

  it('never persists inspected text keys', () => {
    expect(isAllowedPreferenceKey('cg.locale')).toBe(true);
    expect(isAllowedPreferenceKey('cg.theme')).toBe(true);
    expect(isAllowedPreferenceKey('cg.text')).toBe(false);
  });

  it('forces NetworkOnly for API and non-GET traffic', () => {
    expect(cacheStrategyForRequest('POST', '/api/exports/pdf')).toBe('NetworkOnly');
    expect(cacheStrategyForRequest('GET', '/api/health')).toBe('NetworkOnly');
    expect(cacheStrategyForRequest('GET', '/index.html')).toBe('AppShell');
  });
});
